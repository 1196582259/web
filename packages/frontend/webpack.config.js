import { fileURLToPath } from 'url';
import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';

// 获取当前文件的目录路径，替代 __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  entry: './src/index.tsx', // 入口文件
  mode: 'development', // 开发模式
  devtool: 'source-map',
  output: {
    clean: true, // 打包前清理dist目录
    path: __dirname + '/dist', // 输出目录
    filename: 'main.js' // 输出文件名
  },
  devServer: {
    historyApiFallback: true // 开启历史路由模式
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: [
          {
            loader: 'ts-loader'
          }
        ],
        exclude: /node_modules/
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html'
    })
  ],
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '/': path.resolve(__dirname),
      '@learn/x-ui': path.resolve(__dirname, '../x-ui/src')
    }
  }
};
