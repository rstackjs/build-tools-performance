import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { median } from './memory.ts';

const read = (block, name) =>
  JSON.parse(readFileSync(`results/${block}/${name}.json`, 'utf8'));
const versions = ['2.3.0', '2.4.0-rc.0'];
const samples = [[], []];
const env = read('0A', 'environment');
const metrics = [
  ['Cold build (ms)', 'prodBuild'],
  ['Persistent cache build (ms)', 'prodHotBuild'],
  ['Cold build peak (MiB)', 'buildColdPeak'],
  ['HMR (ms)', 'hmr'],
  ['HMR, root (ms)', 'rootHmr'],
  ['HMR, leaf (ms)', 'leafHmr'],
];
let retries = 0;
const order = ['AB', 'BA', 'BA', 'AB', 'BA', 'AB', 'AB', 'BA'];
for (const block of order.flatMap((pair, i) => [...pair].map(c => (i+1)+c))) {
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
console.log(`A = 2.3.0, B = 2.4.0-rc.0. One warmup per version (0A and 0B, excluded), then ${order.join(' ')}. Each pair runs serially. All ${order.length} pairs are included. Measured retries: ${retries}.\n`);
console.log('The change is the median of the eight within-pair percentage changes (B/A − 1). The version columns show separate medians. Lower is better. Each HMR round averages the medians of five root and five leaf edits, from file write to execution in Chrome. Production peak memory is sampled separately.\n');
console.log('| Metric | 2.3.0 | 2.4.0-rc.0 | Paired change | B lower | AB change | BA change |');
console.log('|---|---:|---:|---:|---:|---:|---:|');
const pct = x => x.toFixed(1) + '%';
for (const [label, key] of metrics) {
  const [a,b] = samples.map(rows => rows.map(row => row[key]));
  const changes = a.map((v,i) => (b[i]/v-1)*100);
  const grouped = ['AB','BA'].map(mode => median(changes.filter((_,i) => order[i]===mode)));
  console.log(`| ${label} | ${median(a).toFixed(2)} | ${median(b).toFixed(2)} | ${pct(median(changes))} | ${changes.filter(x=>x<0).length}/8 | ${pct(grouped[0])} | ${pct(grouped[1])} |`);
}
console.log('\n## Measured samples by pair number\n');
console.log('| Metric | 2.3.0 | 2.4.0-rc.0 |\n|---|---|---|');
for (const [label, key] of metrics) {
  const cells = samples.map(rows => rows.map(row => row[key].toFixed(2)).join(', '));
  console.log(`| ${label} | ${cells.join(' | ')} |`);
}
