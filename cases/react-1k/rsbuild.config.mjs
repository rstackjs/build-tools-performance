// @ts-check
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  css: true,
  plugins: [pluginReact()],
  performance: {
    buildCache: true,
  },
});
