// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space, one English line in the umbrella's own voice.
// Deterministic: no input, no randomness, no clock, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I left because every downpour you snapped me open like a parachute, closed me on my own bent rib, then blamed me for leaking — the café stand at least lets me drip with dignity.";

// Craft note: parachute, bent rib and leaking are all things only
// an umbrella suffers, so the excuse stays umbrella-specific; the
// café stand gives the vanishing a destination, and dripping with
// dignity is the quotable final image inside the 280-char gate.
const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
