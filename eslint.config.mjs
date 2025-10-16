import eslintPluginReact from 'eslint-plugin-react';
import eslintJs from '@eslint/js';
import tsEslint from 'typescript-eslint';

export default tsEslint.config([
  {
    extends: [eslintJs.configs.recommended, eslintPluginReact.configs.recommended, ...tsEslint.configs.recommended],
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['node_modules/**'],
    languageOptions: {
      parser: tsEslint.parser, // 解析 TypeScript 代码

      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        project: './tsconfig.json',
        // 根目录
        tsconfigRootDir: import.meta.dirname,
      }
    },
  },
  {
    rules: {
      semi: ['error', 'always'], // 要求使用分号
      'no-console': 'warn', // 禁止使用 console
      'prefer-const': 'warn', // 建议使用 const 声明变量
      'no-unused-vars': 'warn', // 禁止使用未定义的变量
      'no-shadow': 'warn' // 禁止变量名遮蔽
    }
  }
]);
