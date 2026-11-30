// Importing settings generates sources before startup/build timing and memory sampling.
import { port } from './settings.mjs';

export const config = {
  port,
  supportedTools: ['rspack', 'rsbuild', 'vite', 'webpack', 'utoo', 'parcel'],
  // Parcel 3.0.0-alpha.5's production bundle fails to render react-markdown.
  devOnlyTools: ['parcel'],
  rootFile: 'app/Shell.tsx',
  leafFile: 'generated/overview/summary/Metric.tsx',
  readySelector: '[data-benchmark-ready="true"] [data-insights-ready="true"]',
};
