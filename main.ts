// Drama Queen Houseplant — make.fun entry
// Writes the entry line (one dramatic, funny complaint from a neglected
// houseplant) to /output/entry.txt, 1-140 UTF-8 characters.
//
// The line lives in line.txt next to this script so the text is data the
// program reads, not a literal buried in code; the program resolves that
// file relative to this script, never through the working directory, so the
// grader can run it from anywhere.

import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// Read the entry line from the sibling data file.
const rawLine = readFileSync(join(scriptDir, "line.txt"), "utf8");
const line = rawLine.replace(/\r?\n+$/, "").trim();

// Gate: the scorer only accepts UTF-8 text of 1 to 140 characters.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry line is ${charCount} characters, must be 1-140`);
}
if (!/\S/.test(line)) {
  throw new Error("entry line must not be only white space");
}
// One line: the judge compares single lines of text, so an internal line
// break would hand it two lines instead of one.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

// Prefer the grader's writable output directory; the bot directory is
// read-only in the grading sandbox and must never be written first.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${charCount} characters to ${outPath}`);
console.log(line);
