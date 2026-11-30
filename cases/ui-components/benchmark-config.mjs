export const config = {
  supportedTools: [
    'rspack',
    'rsbuild',
    'vite',
    // Rollup timeout on GitHub Actions
    // 'rollup',
    // Failed to bundle CSS
    // 'rolldown',
    'webpack',
    'esbuild',
    'farm',
    // Parcel 3.0.0-alpha.5 bundles antd Form but throws when assigning useForm.
    // 'parcel',
    'utoo',
  ],
  dev: false,
};
