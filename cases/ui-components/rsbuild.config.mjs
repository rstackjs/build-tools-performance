// @ts-check
import { defineConfig } from '@rsbuild/core';

export default defineConfig({
  css: true,
  performance: {
    chunkSplit: {
      strategy: 'all-in-one',
    },
    buildCache: true,
  },
});
