import { rspack } from '@rspack/core';
import { ReactRefreshRspackPlugin } from '@rspack/plugin-react-refresh';
import { port, production, sourceMap, swcOptions } from './settings.mjs';

const measureHmr = process.env.MEASURE_HMR === '1' && !production;

export default {
  ...(measureHmr && { cache: { type: 'memory' } }),
  extends: '../../shared/rspack.config.mjs',
  entry: './src/index.tsx',
  devtool: sourceMap ? 'source-map' : false,
  output: { publicPath: '/', clean: production },
  lazyCompilation: production ? false : { entries: false, imports: true },
  module: {
    parser: { 'css/auto': { namedExports: false } },
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: { loader: 'builtin:swc-loader', options: swcOptions },
      },
      { test: /\.svg$/, type: 'asset/resource' },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({
      template: './index-template.html',
      minify: false,
    }),
    !production && new ReactRefreshRspackPlugin(),
    measureHmr && {
      apply(compiler) {
        compiler.hooks.done.tap('HmrBenchmark', (stats) => {
          const files = [...(compiler.modifiedFiles ?? [])];
          if (!files.length) return;
          const { startTime, endTime } = stats.compilation;
          console.log(
            'HMR_STATS ' +
              JSON.stringify({
                files,
                startTime,
                endTime,
                errors: stats.hasErrors(),
                cache: compiler.options.cache.type,
              }),
          );
        });
      },
    },
  ].filter(Boolean),
  devServer: { port, historyApiFallback: true },
};
