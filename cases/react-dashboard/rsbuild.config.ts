import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { port, sourceMap } from './settings.mjs';

export default defineConfig({
  css: true,
  plugins: [pluginReact()],
  html: { template: './index-template.html' },
  // Use Rspack's ordinary shared-chunk rules, without Rsbuild's vendor presets.
  splitChunks: { preset: 'none', chunks: 'async' },
  output: {
    sourceMap: { js: sourceMap ? 'source-map' : false, css: sourceMap },
    dataUriLimit: 0,
  },
  tools: {
    htmlPlugin: { minify: false },
    rspack: {
      experiments: { newCache: process.env.RSBUILD_NEW_CACHE !== 'false' },
    },
  },
  performance: { buildCache: true, printFileSize: false },
  server: { port, strictPort: true },
});
