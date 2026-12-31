export const config = {
  supportedTools: [
    'rspack',
    'rsbuild',
    'vite',
    'rollup',
    'rolldown',
    'webpack',
    'esbuild',
    // Farm 2.0.2 produces a bundle that throws on Zod's $constructor at runtime.
    // 'farm',
    'utoo',
    'parcel',
  ],
  dev: false,
};
