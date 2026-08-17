const path = require('path');
const { composePlugins, withNx } = require('@nx/webpack');

module.exports = composePlugins(withNx(), (config) => ({
  ...config,

  mode: 'production',

  output: {
    ...config.output,
    path: path.resolve(__dirname, '../../dist/libs/simple-modal'),
    filename: 'simple-modal.min.js',
    library: {
      name: 'simpleModal',
      type: 'window',
    },
  },

  devtool: 'source-map',

  optimization: {
    ...config.optimization,
    minimize: true,
  },
}));