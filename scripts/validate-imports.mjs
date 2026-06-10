import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const src = path.join(root, "src");
const exts = [".ts", ".tsx", ".js", ".jsx"];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(fullPath, files);
    else if (/\.(tsx?|jsx?)$/.test(entry.name)) files.push(fullPath);
  }
  return files;
}

function resolveImport(importPath) {
  if (!importPath.startsWith("@/")) return { ok: true };
  const base = path.join(src, importPath.slice(2));
  for (const ext of exts) {
    if (fs.existsSync(base + ext)) return { ok: true, resolved: base + ext };
  }
  for (const ext of [".ts", ".tsx"]) {
    const indexPath = path.join(base, `index${ext}`);
    if (fs.existsSync(indexPath)) return { ok: true, resolved: indexPath };
  }
  return { ok: false, base };
}

const broken = [];

for (const file of walk(src)) {
  const content = fs.readFileSync(file, "utf8");
  const pattern = /from\s+["'](@\/[^"']+)["']/g;
  let match;
  while ((match = pattern.exec(content))) {
    const result = resolveImport(match[1]);
    if (!result.ok) {
      broken.push({ file: path.relative(root, file), import: match[1] });
    }
  }
}

if (broken.length) {
  console.error("Broken imports found:");
  for (const item of broken) {
    console.error(`- ${item.file} -> ${item.import}`);
  }
  process.exit(1);
}

console.log(`All @/ imports resolve successfully (${walk(src).length} files scanned).`);
