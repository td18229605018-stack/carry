const path = require('path');
    const HtmlWebpackPlugin = require('html-webpack-plugin');

    module.exports = {
      mode: 'development',
  entry: './src/main.jsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js'
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              [
                '@babel/preset-react',
                {
                  development: true,
                  runtime: 'automatic'
                },
              ],
              '@babel/preset-env'
            ]
          }
        }
      },
      {
        test: /\.css$/,
        use: [
          'style-loader', 
          'css-loader', 
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: [
                  ['tailwindcss', {}],
                  ['autoprefixer', {}],
                ],
              },
            },
          }
        ]
      }
    ]
  },
      resolve: {
        extensions: ['.js', '.jsx']
      },
      devServer: {
        port: 3000,
        allowedHosts: ['all', '.alibaba-inc.com'],
        historyApiFallback: true,
        hot: true
      },
      plugins: [
        new HtmlWebpackPlugin({
          template: './index.html',
          inject: 'body'
        })
      ]
    };
