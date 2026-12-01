import { mkdirSync, writeFileSync } from "node:fs";

// One-liner entry: a one-letter review of my human.
const LINE =
  "Replies 'k' to my paragraphs, paragraphs to my 'k'. Vocabulary: one letter. ★★★☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
