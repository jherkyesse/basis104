const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const InlineChunkHtmlPlugin = require('react-dev-utils/InlineChunkHtmlPlugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');

module.exports = (_env, argv) => {
  // `webpack serve` runs in development; `npm run build` passes --mode production.
  // webpack sets process.env.NODE_ENV for the bundle from the mode.
  const isProduction = argv.mode === 'production';
  const isDevServer = !isProduction;

  return {
    mode: isProduction ? 'production' : 'development',
    context: path.resolve(__dirname, 'src'),
    devtool: isProduction ? 'source-map' : 'cheap-module-source-map',
    entry: './index.tsx',
    output: {
      path: path.join(__dirname, 'dist'),
      filename: '[name]-[contenthash].js',
      chunkFilename: '[name]-[chunkhash].chunk.js',
      // Relative in production, so the build works from any folder (GitHub
      // Pages serves it under /basis104/); pages are routed by the hash.
      publicPath: isProduction ? './' : '/',
      pathinfo: false,
      hashDigestLength: 8,
      clean: true,
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx|ts|tsx)$/,
          exclude: /node_modules/,
          use: [
            {
              loader: 'babel-loader',
              options: {
                plugins: isDevServer ? ['react-refresh/babel'] : [],
              },
            },
          ],
        },
        {
          test: /\.css$/,
          use: [MiniCssExtractPlugin.loader, 'css-loader'],
        },
        {
          test: /\.(scss|sass)$/,
          use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'],
        },
        {
          test: /\.(png|jpe?g|webp|svg)$/,
          type: 'asset/resource',
          generator: { filename: 'images/[contenthash][ext]' },
        },
      ],
    },
    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
      modules: [path.resolve(__dirname, 'src'), 'node_modules'],
    },
    plugins: [
      new MiniCssExtractPlugin({ filename: 'style/[contenthash].css' }),
      new HtmlWebpackPlugin({
        inject: true,
        filename: './index.html',
        template: './index.html',
      }),
      new InlineChunkHtmlPlugin(HtmlWebpackPlugin, [/runtime-.+[.]js/]),
      isDevServer && new ReactRefreshWebpackPlugin(),
    ].filter(Boolean),
    performance: {
      // The demo bundles React, react-virtualized and the icon sets in one chunk.
      maxAssetSize: 1024 * 1024,
      maxEntrypointSize: 1024 * 1024,
    },
    devServer: {
      hot: true,
      compress: true,
      client: {
        logging: 'error',
        overlay: { errors: true, warnings: false },
      },
      static: './dist',
      historyApiFallback: true,
      port: 3000,
    },
  };
};
