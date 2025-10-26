import * as ts from "typescript";

const program = ts.createProgram(["src/types.ts"], {});
const checker = program.getTypeChecker();

// 遍历所有接口声明
for (const sourceFile of program.getSourceFiles()) {
  ts.forEachChild(sourceFile, (node) => {
    if (ts.isInterfaceDeclaration(node)) {
      const interfaceName = node.name.getText();
      const properties: string[] = [];

      // 提取接口属性
      node.members.forEach((member) => {
        if (ts.isPropertySignature(member) && member.name) {
          const propName = member.name.getText();
          const propType = checker.getTypeFromTypeNode(member.type!).toString();
          properties.push(`- ${propName}: ${propType}`);
        }
      });

      // 生成 Markdown 片段
      console.log(`## 接口：${interfaceName}`);
      console.log("属性：");
      console.log(properties.join("\n"));
    }
  });
}