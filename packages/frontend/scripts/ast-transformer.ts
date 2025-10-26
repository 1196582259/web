// scripts/ast-transformer.ts
import * as ts from 'typescript';

// 自定义 AST 转换逻辑：为所有函数添加 async 关键字
export function customTransformer(program: ts.Program): ts.TransformerFactory<ts.SourceFile> {
  return (context: ts.TransformationContext): ts.Transformer<ts.SourceFile> => {
    const visitor: ts.Visitor = (node) => {
      // 匹配所有函数声明（排除function foo() {}`）
      if (ts.isFunctionDeclaration(node)) {
        return ts.factory.updateFunctionDeclaration(
          node,
          // 添加 async 修饰符（如果还没有）
          node.modifiers?.some((m) => m.kind === ts.SyntaxKind.AsyncKeyword)
            ? node.modifiers
            : [...(node.modifiers || []), ts.factory.createModifier(ts.SyntaxKind.AsyncKeyword)],
          node.asteriskToken,
          node.name,
          node.typeParameters,
          node.parameters,
          node.type,
          node.body
        );
      }
      // 递归处理子节点
      return ts.visitEachChild(node, visitor, context);
    };
    return (sourceFile) => ts.visitNode(sourceFile, visitor) as ts.SourceFile;
  };
}
