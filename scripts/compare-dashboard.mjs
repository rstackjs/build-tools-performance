import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { median } from './memory.ts';

const read = (block, name) =>
  JSON.parse(readFileSync(`results/${block}/${name}.json`, 'utf8'));
const versions = ['2.3.0', '2.4.0-rc.0'];
const samples = [[], []];
const env = read('1A', 'environment');
const metrics = [
  ['Cold build (ms)', 'prodBuild'],
  ['Persistent cache build (ms)', 'prodHotBuild'],
  ['Cold build peak (MiB)', 'buildColdPeak'],
  ['HMR (ms)', 'hmr'],
  ['HMR, root (ms)', 'rootHmr'],
  ['HMR, leaf (ms)', 'leafHmr'],
];
let retries = 0;
for (const block of ['1A', '2B', '3B', '4A']) {
  const index = block.endsWith('A') ? 0 : 1;
  assert.deepEqual(read(block, 'environment'), env);
  const runs = read(block, 'runs').slice(env.warmupTimes);
  assert.equal(runs.length, env.runTimes);
  retries += read(block, 'attempts').filter(a => !a.succeeded).length;
  for (const row of runs) {
    const sample = row['Rspack CLI ' + versions[index]];
    for (const [, key] of metrics) assert.ok(Number.isFinite(sample[key]) && sample[key] > 0, key);
    samples[index].push(sample);
  }
}
console.log('# Rspack on react-dashboard');
console.log(`\nOne macOS runner · ${env.cpuModel} · ${env.cpus} CPUs · Node ${env.node}\n`);
console.log(`Order A B B A. Each block uses ${env.warmupTimes} timing warmup and ${env.runTimes} measured iterations. Values are medians over ${samples[0].length} iterations per version. Retries across all passes: ${retries}.\n`);
console.log('Each HMR round alternates five root and five leaf edits. Latency runs from the file write to the updated code executing in Chrome. The overall round score averages the two medians. Peak memory uses a separate process-tree physical footprint pass.\n');
console.log('| Metric | 2.3.0 (A) | 2.4.0-rc.0 (B) | Change vs A |');
console.log('|---|---:|---:|---:|');
for (const [label, key] of metrics) {
  const [a,b] = samples.map(rows => median(rows.map(row => row[key])));
  console.log(`| ${label} | ${a.toFixed(2)} | ${b.toFixed(2)} | ${((b/a-1)*100).toFixed(1)}% |`);
}
console.log('\n## Measured samples in run order\n');
console.log('| Metric | 2.3.0 | 2.4.0-rc.0 |\n|---|---|---|');
for (const [label, key] of metrics) {
  const cells = samples.map(rows => rows.map(row => row[key].toFixed(2)).join(', '));
  console.log(`| ${label} | ${cells.join(' | ')} |`);
}
