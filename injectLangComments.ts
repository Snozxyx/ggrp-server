const fs = require("fs");
const path = require("path");
const ts = require("typescript");

// CONFIG
const langJsonPath = path.resolve(__dirname, "src/shared/lang/en.json");
const srcDir = path.resolve(__dirname, "src");
const removeComments = process.argv.includes("--clean");

const translationFunctions = ["LangString", "langString", "langStringDefault"];
const fileExtensions = [".ts", ".tsx"];
const langData = JSON.parse(fs.readFileSync(langJsonPath, "utf8"));

function getAllFiles(dir: string, files: string[] = []): string[] {
  for (const file of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, files);
    } else if (fileExtensions.some(ext => fullPath.endsWith(ext))) {
      files.push(fullPath);
    }
  }
  return files;
}

function processFile(filePath: string): void {
  const code = fs.readFileSync(filePath, "utf8");
  const source = ts.createSourceFile(filePath, code, ts.ScriptTarget.Latest, true);
  const lines = code.split("\n");

  let modified = false;

  function updateLine(node: any): void {
    const start = node.getStart(source);
    const { line: startLine } = source.getLineAndCharacterOfPosition(start);
    const text = node.getText(source);
    const match = new RegExp(
      `\\b(${translationFunctions.join("|")})\\(\\s*["'\`]([^"'\`]+)["'\`]\\s*\\)`
    ).exec(text);

    if (!match) return;

    const [, , key] = match;
    const value = langData[key] ?? "❌ MISSING";

    const comment = `// 🈶 "${value}"`;
    const lineText = lines[startLine];

    if (removeComments) {
      lines[startLine] = lineText.replace(/\s*\/\/\s*🈶.*$/, "");
      modified = true;
    } else if (!lineText.includes(`// 🈶`)) {
      lines[startLine] = lineText + " " + comment;
      modified = true;
    }
  }

  function walk(node: any): void {
    if (ts.isCallExpression(node)) updateLine(node);
    ts.forEachChild(node, walk);
  }

  walk(source);

  if (modified) {
    fs.writeFileSync(filePath, lines.join("\n"), "utf8");
    console.log(`✅ Updated: ${filePath}`);
  }
}

for (const file of getAllFiles(srcDir)) {
  processFile(file);
}

console.log(removeComments ? "🧹 Comments removed." : "✨ Injection complete.");