import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { median } from './memory.ts';

const read = (block, name) =>
  JSON.parse(readFileSync(`results/${block}/${name}.json`, 'utf8'));
const versions = ['2.3.0', '2.4.0-rc.0'];
const samples = [[], []];
const env = read('wA', 'environment');
assert.equal(env.case, 'react-dashboard');
assert.equal(env.hmrUpdates, 24);
assert.equal(env.browserIsolation, 'no browser');
assert.equal(env.runTimes, 1);
assert.equal(env.warmupTimes, 0);
const metrics = [
  ['Cold build (ms)', 'prodBuild'],
  ['Persistent cache build (ms)', 'prodHotBuild'],
  ['Cold build peak (MiB)', 'buildColdPeak'],
  ['HMR build (ms)', 'hmrBuild'],
  ['HMR build, root (ms)', 'rootHmrBuild'],
  ['HMR build, leaf (ms)', 'leafHmrBuild'],
  ['Output (kB)', 'outputSize'],
  ['Gzip (kB)', 'gzippedSize'],
];
let retries = 0;
const order = ['AB', 'BA', 'BA', 'AB', 'BA', 'AB', 'AB', 'BA', 'AB', 'BA'];
const mean = (values) => values.reduce((sum, x) => sum + x, 0) / values.length;
const blocks = order.flatMap((pair, i) => [...pair].map((c) => i + 1 + c));
for (const block of ['wA', 'wB', 'xB', 'xA', ...blocks]) {
  const index = block.endsWith('A') ? 0 : 1;
  const tool = 'Rspack CLI ' + versions[index];
  assert.deepEqual(read(block, 'environment'), env);
  const runs = read(block, 'runs');
  assert.equal(runs.length, 1);
  const sample = runs[0][tool];
  const summary = read(block, 'summary').tools[tool];
  const edits = read(block, 'hmr');
  assert.equal(edits.length, 24);
  for (const [i, edit] of edits.entries()) {
    assert.equal(edit.warmup, i < 4);
    assert.equal(
      edit.file,
      i % 2 ? 'generated/overview/summary/Metric.tsx' : 'app/Shell.tsx',
    );
    assert.equal(edit.ms, edit.endTime - edit.startTime);
    assert.ok(
      edit.ms > 0 &&
        edit.assets.some((name) => name.endsWith('.hot-update.js')),
    );
  }
  const times = edits.slice(4).map((edit) => edit.ms);
  sample.rootHmrBuild = mean(times.filter((_, i) => i % 2 === 0));
  sample.leafHmrBuild = mean(times.filter((_, i) => i % 2 === 1));
  sample.hmrBuild = mean(times);
  assert.equal(sample.prodBuild > 0 && sample.prodHotBuild > 0, true);
  assert.equal(sample.hmr, undefined);

  const bytes = read(block, 'bytes');
  for (const key of ['outputSize', 'gzippedSize']) {
    sample[key] = bytes[key] / 1000;
    assert.equal(sample[key].toFixed(1), summary[key]);
  }
  for (const [, key] of metrics)
    assert.ok(
      Number.isFinite(sample[key]) && sample[key] > 0,
      block + ' ' + key,
    );
  assert.ok(
    Math.abs(
      sample.hmrBuild - (sample.rootHmrBuild + sample.leafHmrBuild) / 2,
    ) < 1e-8,
  );
  if (!blocks.includes(block)) continue;
  retries += read(block, 'attempts').filter((a) => !a.succeeded).length;
  samples[index].push(sample);
}
console.log('# Rspack on react-dashboard');
console.log(
  `\nOne ${env.platform} ${env.arch} runner · ${env.cpuModel} · ${env.cpus} CPUs · Node ${env.node}\n`,
);
console.log(
  `A = 2.3.0, B = 2.4.0-rc.0. Two warmups each (wA wB xB xA, excluded), then ${order.join(' ')}. Serial execution. All ten measured pairs included. Measured retries: ${retries}.\n`,
);
console.log(
  'Only the overview route is active in watch mode. Each session has two warmup and ten measured pairs of JSX edits in app/Shell.tsx and generated/overview/summary/Metric.tsx. HMR uses memory cache. Each edit must emit hot-update JavaScript. Time = compilation.endTime − startTime. No browser runs. Each session averages its 20 measured edits.\n',
);
console.log(
  'Production builds cover all routes. Cold and persistent-cache timings use separate CLI processes. Peak process-tree RSS is sampled separately every 50 ms. Output sums asset bytes and per-file gzip bytes, excluding source maps, license text and JSON.\n',
);
console.log(
  'Version columns are arithmetic means over ten rounds. Change uses the unrounded means. Paired median is the median of ten B/A − 1 changes. Lower is better.\n',
);
console.log(
  '| Metric | 2.3.0 | 2.4.0-rc.0 | Change | B lower | Paired median |',
);
console.log('|---|---:|---:|---:|---:|---:|');
const pct = (x) => x.toFixed(1) + '%';
const rows = (key) => samples.map((group) => group.map((row) => row[key]));
for (const [label, key] of metrics) {
  const [a, b] = rows(key);
  const changes = a.map((v, i) => (b[i] / v - 1) * 100);
  console.log(
    `| ${label} | ${mean(a).toFixed(2)} | ${mean(b).toFixed(2)} | ${pct((mean(b) / mean(a) - 1) * 100)} | ${changes.filter((x) => x < 0).length}/10 | ${pct(median(changes))} |`,
  );
}
console.log('\n## Measured samples by pair number\n');
console.log('| Metric | 2.3.0 | 2.4.0-rc.0 |\n|---|---|---|');
for (const [label, key] of metrics) {
  const cells = rows(key).map((values) =>
    values.map((x) => x.toFixed(2)).join(', '),
  );
  console.log(`| ${label} | ${cells.join(' | ')} |`);
}
