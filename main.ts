// Deterministic entry program: writes one fixed umbrella excuse line.
// Gate: /output/entry.txt must be UTF-8, non-blank, 1-280 characters,
// a single line in the umbrella's own voice. No randomness, no
// network, no clock reads, so every run is byte-identical.
// Craft note: "retired" reframes abandonment as dignity, and the
// bent rib plus dripping canopy keep the excuse umbrella-specific.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't vanish in the rain, I retired to the café stand with a bent rib and a dripping canopy, because being flipped inside-out twice is not weather, it's a performance review.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
