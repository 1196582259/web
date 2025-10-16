import { fileURLToPath } from 'url';
import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';

// 获取当前文件的目录路径，替代 __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  entry: './test/index.tsx', // 入口文件
  mode: 'development', // 开发模式
  devtool: 'source-map',
  output: {
    clean: true, // 打包前清理dist目录
    path: __dirname + '/dist', // 输出目录
    filename: 'main.js', // 输出文件名
  },
  devServer: {
    historyApiFallback: true
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'babel-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      }
    ],
  },
      plugins: [
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, 'src', 'index.html'),
        filename: 'index.html'
      })
    ],
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
  },
}