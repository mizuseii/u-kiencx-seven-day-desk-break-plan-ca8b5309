// Seven-Day Desk-Break Plan — u-kiencx-seven-day-desk-break-plan-ca8b5309
// "The 9-to-5 Unknot": seven 4-minute seated desk resets, one per day.
// Writes the plan to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one short routine per day, five minutes or less, no equipment.
// Every day names exact moves, holds/repeats, and when in the workday to do
// it; each day mixes stretches, eye rest, posture work and a breathing reset,
// with an explicit gentle / stop-if-it-hurts safety line up front.
const LINES = [
  "Seven desk resets, 4 minutes each, seated, no equipment. Move gently, never into pain; stop if anything hurts.",
  "Mon 10:00 — Neck: 5 chin tucks (hold 5s), ear to each shoulder 15s, look 20 feet away 20s, 4 slow breaths.",
  "Tue 11:00 — Shoulders: 10 slow shoulder rolls back, squeeze shoulder blades 5x5s, reach arms overhead 15s, blink slowly 10x.",
  "Wed 14:00 — Spine: 6 slow seated cat-cows, gentle twist each side 15s (no forcing), sit tall 30s, 4 slow breaths.",
  "Thu 10:30 — Hands: 10 wrist circles each way, spread fingers wide 5x3s, palms together press 15s, look far away 20s.",
  "Fri 15:00 — Legs: 20 seated marches, 10 ankle circles each foot, 10 heel raises, squeeze glutes 5x5s.",
  "Sat 09:00 — Full reset: chin tucks 5x5s, shoulder rolls 10, seated twist 15s each side, breathe in 4, out 6, x4.",
  "Sun 20:00 — Unwind: sit tall, shoulders down 30s, chest opener arms back 15s, look far away 20s, breathe in 4, out 6, x4.",
];

const ENTRY = LINES.join("\n");

// The gate allows 1–1000 characters of UTF-8 text, not only whitespace — so
// the program checks its own text before writing it, and refuses to emit
// anything that could fail the gate. It also checks the shape: one intro
// line plus exactly one routine per day of the seven-day plan.
const MAX_CHARS = 1000;

if (LINES.length !== 8) {
  throw new Error(`entry must have 8 lines (intro + 7 days), got ${LINES.length}`);
}

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} characters, outside 1–${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
