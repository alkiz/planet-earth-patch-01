// planetearth-01: writes one original patch note for Planet Earth v2.0
// to /output/entry.txt.
// Runtime: Node 22 (the grader runs Node 22). Plain TypeScript, no
// dependencies, fully deterministic — the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one specific scene, two odd times, and the twist in the
// final clause. The 3:04 a.m. dread finally ships with a snooze button
// — and pressing it only reschedules the same dread for 3:05 a.m.
const LINE =
  "Fixed: the 3:04 a.m. dread now ships with a snooze button; pressing it reschedules the same dread for 3:05 a.m.";

// The competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 180 characters, a single line, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 180;

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
// The gate counts characters of the file; the file holds exactly LINE,
// no trailing newline, so the file length equals LINE.length.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
