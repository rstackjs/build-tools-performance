import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin';
import { port, production, sourceMap, swcOptions } from './settings.mjs';

export default {
  extends: '../../shared/webpack.config.mjs',
  entry: './index.html',
  devtool: sourceMap ? 'source-map' : false,
  output: { publicPath: '/', clean: true, htmlFilename: 'index.html' },
  experiments: {
    // "auto" turns off when a loader handles .tsx files
    typescript: true,
    lazyCompilation: production ? false : { entries: false, imports: true },
  },
  module: {
    parser: { 'css/auto': { namedExports: false } },
    rules: [
      // webpack strips the types from .ts files, SWC is only needed for JSX
      { test: /\.ts$/, resolve: { fullySpecified: false } },
      {
        test: /\.[jt]sx$/,
        exclude: /node_modules/,
        use: { loader: 'swc-loader', options: swcOptions },
      },
      { test: /\.svg$/, type: 'asset/resource' },
    ],
  },
  plugins: [
    !production && new ReactRefreshWebpackPlugin(),
  ].filter(Boolean),
  devServer: { port, historyApiFallback: true },
};
