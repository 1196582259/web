// src/declarations.d.ts
declare module "*.css" {
  // 声明 CSS 模块的导出类型（适用于 CSS Modules）
  const classes: { [key: string]: string };
  export default classes;
}

// 可选：如果需要支持其他样式文件（如 .scss、.less 等）
declare module "*.scss" {
  const classes: { [key: string]: string };
  export default classes;
}

declare module "*.less" {
  const classes: { [key: string]: string };
  export default classes;
}