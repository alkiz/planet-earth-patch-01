// Planet Earth v2.0 Patch Notes — the whole program ships one line.
// A fix that finally landed, with the small print that gives it away.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a shipped fix with three conditions that shrink it to nothing.
// 14,000 feet, Tuesdays only, seat 23B — each one more specific than the last.
const PATCH_NOTE =
  "Fixed: in-flight Wi-Fi now works at 14,000 feet, on Tuesdays only, and exclusively for the passenger in seat 23B.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// a single line, not only white space. Fail loudly here rather than
// shipping a line the gate would refuse.
if (PATCH_NOTE.length < 1 || PATCH_NOTE.length > 180) {
  throw new Error(
    `patch note must be 1-180 characters, got ${PATCH_NOTE.length}`,
  );
}
if (PATCH_NOTE.trim().length === 0 || /[\n\r]/.test(PATCH_NOTE)) {
  throw new Error("patch note must be one non-blank line");
}

// The grader provides /output; MAKEFUN_OUTPUT_DIR lets the same file run
// locally against a scratch directory instead.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PATCH_NOTE, "utf8");
