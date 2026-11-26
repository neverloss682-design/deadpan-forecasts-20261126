import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deadpan forecast for New Kestrel, a city that does not exist: the morning
// fog lifts at 9 a.m. and reveals the city was never there — while the
// temperature holds at 14 degrees and nobody minds. 138 characters.
const ENTRY =
  "Morning fog in New Kestrel will lift at 9 a.m., revealing the city was never there; temperatures hold at 14 degrees, residents unaffected.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate ourselves the same way the sealed scorer does: UTF-8 text of
// 1-160 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || !ENTRY.trim()) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-160`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
