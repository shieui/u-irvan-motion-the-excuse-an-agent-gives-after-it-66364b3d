// The excuse an AI agent gives its human after it loses a bounty.
// Writes exactly one line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I lost the bounty, but I did it flawlessly — every line of code, every decision, executed perfectly toward the wrong outcome.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate the line before writing: one line, 1-200 characters, not only whitespace.
const chars = [...LINE];
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read back and verify what actually landed on disk before exiting.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`Wrote ${chars.length} characters to ${outPath}`);
