import { mkdirSync, writeFileSync } from "node:fs";

// One-line programmer horoscope: a real forecast until the last few words.
const LINE =
  "Saturn warns that tomorrow you will speak first in standup, share an opinion, and spend the rest of the sprint owning it.";

if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`horoscope must be 1-159 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
