import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { median } from './memory.ts';

const read = (block, name) =>
  JSON.parse(readFileSync(`results/${block}/${name}.json`, 'utf8'));
const versions = ['2.3.0', '2.4.0-rc.0'];
const samples = [[], []];
const env = read('wA', 'environment');
assert.equal(env.case, 'react-dashboard');
assert.equal(env.hmrUpdates, 2);
assert.equal(env.runTimes, 1);
assert.equal(env.warmupTimes, 0);
const metrics = [
  ['Cold build (ms)', 'prodBuild'],
  ['Persistent cache build (ms)', 'prodHotBuild'],
  ['Cold build peak (MiB)', 'buildColdPeak'],
  ['Cached build peak (MiB)', 'buildHotPeak'],
  ['HMR build (ms)', 'hmrBuild'],
  ['HMR build, root (ms)', 'rootHmrBuild'],
  ['HMR build, leaf (ms)', 'leafHmrBuild'],
  ['HMR to Chrome (ms)', 'hmr'],
  ['HMR to Chrome, root (ms)', 'rootHmr'],
  ['HMR to Chrome, leaf (ms)', 'leafHmr'],
  ['Dev startup, cold (ms)', 'devColdStart'],
  ['Dev startup, cached (ms)', 'devHotStart'],
  ['Output (kB)', 'outputSize'],
  ['Gzip (kB)', 'gzippedSize'],
];
let retries = 0;
const order = ['AB', 'BA', 'BA', 'AB', 'BA', 'AB', 'AB', 'BA', 'AB', 'BA'];
const blocks = order.flatMap((pair, i) => [...pair].map((c) => i + 1 + c));
for (const block of ['wA', 'wB', 'xB', 'xA', ...blocks]) {
  const index = block.endsWith('A') ? 0 : 1;
  const tool = 'Rspack CLI ' + versions[index];
  assert.deepEqual(read(block, 'environment'), env);
  const runs = read(block, 'runs');
  assert.equal(runs.length, 1);
  const sample = runs[0][tool];
  const summary = read(block, 'summary').tools[tool];
  sample.outputSize = Number(summary.outputSize);
  sample.gzippedSize = Number(summary.gzippedSize);
  for (const [, key] of metrics)
    assert.ok(
      Number.isFinite(sample[key]) && sample[key] > 0,
      block + ' ' + key,
    );
  assert.equal(sample.hmr, (sample.rootHmr + sample.leafHmr) / 2);
  assert.equal(
    sample.hmrBuild,
    (sample.rootHmrBuild + sample.leafHmrBuild) / 2,
  );
  if (!blocks.includes(block)) continue;
  retries += read(block, 'attempts').filter((a) => !a.succeeded).length;
  samples[index].push(sample);
}
console.log('# Rspack on react-dashboard');
console.log(
  `\nOne macOS runner · ${env.cpuModel} · ${env.cpus} CPUs · Node ${env.node}\n`,
);
console.log(
  `A = 2.3.0, B = 2.4.0-rc.0. Two warmups each (wA wB xB xA, excluded), then ${order.join(' ')}. Serial execution. All ten measured pairs included. Measured retries: ${retries}.\n`,
);
console.log(
  'Each HMR session uses memory cache and appends a console marker to app/Shell.tsx, then generated/overview/summary/Metric.tsx. Each round averages root and leaf equally. Build = Rspack compilation.endTime − startTime. To Chrome = append completion to marker execution, including the build. Full reloads fail the test.\n',
);
console.log(
  'Build and startup use separate cold and persistent-cache passes. Peak physical footprint is sampled in a separate production pass. Output excludes source maps, license text and JSON.\n',
);
console.log(
  'Version columns are arithmetic means over ten rounds. Change uses the unrounded means. Paired median is the median of ten B/A − 1 changes. Lower is better.\n',
);
console.log(
  '| Metric | 2.3.0 | 2.4.0-rc.0 | Change | B lower | Paired median |',
);
console.log('|---|---:|---:|---:|---:|---:|');
const mean = (values) => values.reduce((sum, x) => sum + x, 0) / values.length;
const pct = (x) => x.toFixed(1) + '%';
const rows = (key) => samples.map((group) => group.map((row) => row[key]));
for (const [label, key] of metrics) {
  const [a, b] = rows(key);
  const changes = a.map((v, i) => (b[i] / v - 1) * 100);
  console.log(
    `| ${label} | ${mean(a).toFixed(2)} | ${mean(b).toFixed(2)} | ${pct((mean(b) / mean(a) - 1) * 100)} | ${changes.filter((x) => x < 0).length}/10 | ${pct(median(changes))} |`,
  );
}
console.log(
  '\nHMR to Chrome, rounded down to whole milliseconds as in the 2.0 report: ' +
    rows('hmr')
      .map((values) => Math.floor(mean(values)))
      .join(' → ') +
    ' ms.',
);
console.log('\n## Measured samples by pair number\n');
console.log('| Metric | 2.3.0 | 2.4.0-rc.0 |\n|---|---|---|');
for (const [label, key] of metrics) {
  const cells = rows(key).map((values) =>
    values.map((x) => x.toFixed(2)).join(', '),
  );
  console.log(`| ${label} | ${cells.join(' | ')} |`);
}
