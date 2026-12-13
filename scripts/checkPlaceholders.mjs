// Fails the web build while placeholder copy (e.g. "[N] students", "[verify]") would reach the page.
// Comments are ignored, so pending items can be listed in content files without shipping them.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("../apps/web/src/", import.meta.url).pathname;
const scanDirs = ["content", "pages", "components/landing"];
const placeholder = /\[(N|X|verify|manual process|Name|Role|30)\]|\[Two or three sentences/;

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " ")).replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
}

const problems = [];
for (const file of scanDirs.flatMap((d) => files(join(root, d)))) {
  stripComments(readFileSync(file, "utf8")).split("\n").forEach((line, i) => {
    if (placeholder.test(line)) problems.push(`${relative(root, file)}:${i + 1}: ${line.trim()}`);
  });
}

if (problems.length) {
  console.error("Placeholder copy would ship. Fill it in or remove it before building:\n" + problems.join("\n"));
  process.exit(1);
}
console.log("No placeholder copy found.");
