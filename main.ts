import { mkdirSync, writeFileSync } from "node:fs";

// Planet Earth v2.0 patch note entry.
//
// The joke, kept dry: after 4.5 billion years of beta, rain finally learns
// to aim at crops — but only 73% of the time. The old behaviour (rain on
// freshly washed cars and outdoor weddings) is not removed, it is just
// given a smaller share of the schedule. A fix that is deliberately
// incomplete, which is exactly how a real v2.0 changelog reads.
const ENTRY =
  "Fixed: rain now targets crops 73% of the time; the remaining 27% is still reserved for freshly washed cars and outdoor weddings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
