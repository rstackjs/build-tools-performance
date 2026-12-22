export const config = {
  supportedTools: [
    'rspack',
    'rsbuild',
    'vite',
    'webpack',
    'farm',
    'parcel',
    'utoo',
  ],
  // Farm and Utoo are disabled by default due to CI failures.
  defaultTools: ['rspack', 'rsbuild', 'vite', 'webpack', 'parcel'],
  rootFile: 'f0.jsx',
  leafFile: 'd0/d0/d0/f0.jsx',
};
