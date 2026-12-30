import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { rspack } from '@rspack/core';
import { config } from '../cases/react-dashboard/benchmark-config.mjs';
import base from '../shared/rspack.config.mjs';
import app from '../cases/react-dashboard/rspack.config.mjs';

assert.equal(process.env.NODE_ENV, 'development');
const files = [config.rootFile, config.leafFile].map((name) =>
  path.resolve('src', name),
);
const original = files.map((file) => readFileSync(file, 'utf8'));
const compiler = rspack({
  ...base,
  ...app,
  context: process.cwd(),
  mode: 'development',
  cache: { type: 'memory' },
  module: { ...base.module, ...app.module },
  // Keep the overview route active without loading a browser.
  lazyCompilation: {
    entries: false,
    imports: true,
    test: (mod) => !mod.resource?.endsWith('/generated/overview/page.tsx'),
  },
  plugins: [...app.plugins, new rspack.HotModuleReplacementPlugin()],
});
rspack.lazyCompilationMiddleware(compiler);
assert.equal(compiler.options.cache.type, 'memory');
const samples = [];
const warmups = 2;
const rounds = 10;
let pending;
const next = () => {
  assert(!pending);
  const { resolve, reject, promise } = Promise.withResolvers();
  const timer = setTimeout(() => reject(new Error('Watch timeout')), 60000);
  pending = { resolve, reject };
  return promise.finally(() => clearTimeout(timer));
};
const ready = next();
const watching = compiler.watch({}, (err, stats) => {
  const target = pending;
  pending = undefined;
  if (!target) throw new Error('Unrequested compilation');
  if (err || stats.hasErrors())
    target.reject(err ?? new Error(stats.toString('errors-only')));
  else target.resolve(stats.compilation);
});
try {
  const initial = await ready;
  const resources = new Set([...initial.modules].map((m) => m.resource));
  assert(
    files.every((file) => resources.has(file)),
    'Both edited components must be active',
  );
  assert(
    !resources.has(
      path.resolve('src/generated/customers/engagement/Panel.tsx'),
    ),
    'Inactive route compiled',
  );
  const pages = [...resources].filter((p) => p?.endsWith('/page.tsx'));
  console.log(
    'Initial graph:',
    resources.size,
    'resources,',
    pages.length,
    'route pages',
  );
  assert.equal(pages.length, 1);
  for (let i = 0; i < (rounds + warmups) * 2; i++) {
    const idx = i % 2;
    const round = Math.floor(i / 2);
    const file = files[idx];
    const content = original[idx].replace(
      '<div className=',
      `<div data-bench="${String(round).padStart(2, '0')}" className=`,
    );
    assert.notEqual(content, original[idx]);
    await sleep(120);
    const updated = next();
    const writeTime = Date.now();
    writeFileSync(file, content);
    const compilation = await updated;
    const { startTime, endTime } = compilation;
    assert.deepEqual([...compiler.modifiedFiles], [file]);
    assert(startTime >= writeTime && endTime > startTime);
    const assets = compilation
      .getAssets()
      .map((asset) => asset.name)
      .filter((name) => name.includes('.hot-update.'));
    assert(
      assets.some((name) => name.endsWith('.hot-update.js')),
      'Missing hot-update JS',
    );
    samples.push({
      round,
      warmup: round < warmups,
      file: path.relative('src', file),
      writeTime,
      startTime,
      endTime,
      ms: endTime - startTime,
      assets,
    });
  }
  writeFileSync(
    path.join(process.env.RESULTS_DIR, 'hmr.json'),
    JSON.stringify(samples, null, 2),
  );
} finally {
  await new Promise((resolve) => watching.close(resolve));
  files.forEach((file, i) => writeFileSync(file, original[i]));
  await new Promise((resolve) => compiler.close(resolve));
}
