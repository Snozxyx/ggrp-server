const fs = require("fs");
const path = require("path");
const ts = require("typescript");

// CONFIG
const langJsonPath = path.resolve(__dirname, "src/shared/lang/en.json");

// You can add more directories here
const scanDirs = [
  path.resolve(__dirname, "src/cef/")
];

const removeComments = process.argv.includes("--clean");
const verbose = process.argv.includes("--verbose");

const translationFunctions = ["LangString", "langString", "langStringDefault"];
const fileExtensions = [".ts", ".tsx"];
const langData = JSON.parse(fs.readFileSync(langJsonPath, "utf8"));

function getAllFiles(dir, files = []) {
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

function isNodeInJsxContext(node) {
  let current = node;
  while (current) {
    if (
      ts.isJsxExpression(current) ||
      ts.isJsxElement(current) ||
      ts.isJsxFragment(current)
    ) {
      return true;
    }
    current = current.parent;
  }
  return false;
}

function processFile(filePath) {
  const code = fs.readFileSync(filePath, "utf8");
  const source = ts.createSourceFile(filePath, code, ts.ScriptTarget.Latest, true);
  const lines = code.replace(/\r\n/g, "\n").split("\n");

  let modified = false;

  function updateLine(node) {
  const start = node.getStart(source);
  const { line: startLine } = source.getLineAndCharacterOfPosition(start);
  const text = node.getText(source);

  const match = new RegExp(
    `\\b(${translationFunctions.join("|")})\\(\\s*["'\`]([^"'\`]+)["'\`]\\s*\\)`
  ).exec(text);

  if (!match) return;

  const [, , key] = match;
  const value = langData[key] !== undefined ? langData[key] : "❌ MISSING";
  const isInJsx = isNodeInJsxContext(node);
  const lineText = lines[startLine];
  if (lineText === undefined) return; // 🛡️ Fix crash on invalid index

  if (removeComments) {
if (isInJsx) {
  lines[startLine] = lineText.replace(
    /(\{LangString\(.*?\)\})/,
    `{/* 🈶 "${value}" */} $1`
  );
} else {
  lines[startLine] = lineText + " // 🈶 \"" + value + "\"";
}

    modified = true;
  } else if (!lineText.includes("🈶")) {
    const comment = isInJsx
      ? `{/* 🈶 "${value}" */}`
      : `// 🈶 "${value}"`;

    if (isInJsx) {
      lines[startLine] = lineText.replace(
        /(\{LangString\(.*?\)\})/,
        `${comment} $1`
      );
    } else {
      lines[startLine] = lineText + " " + comment;
    }
    modified = true;
  }
}


  function walk(node) {
    if (ts.isCallExpression(node)) updateLine(node);
    ts.forEachChild(node, walk);
  }

  walk(source);

  if (modified) {
    fs.writeFileSync(filePath, lines.join("\n"), "utf8");
    console.log(`${removeComments ? "🧹 Cleaned" : "✅ Updated"}: ${filePath}`);
  } else if (verbose) {
    console.log(`ℹ️  Skipped (no changes): ${filePath}`);
  }
}

// Run script
for (const dir of scanDirs) {
  const files = getAllFiles(dir);
  for (const file of files) {
    processFile(file);
  }
}

console.log(removeComments ? "🧼 All comments removed." : "✨ Injection complete.");
