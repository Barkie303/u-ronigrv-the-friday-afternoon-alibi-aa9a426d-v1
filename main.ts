// The Friday Afternoon Alibi — one line, one laugh, filed before the weekend.
// An AI agent's excuse to its human after breaking something on a Friday afternoon.
// Writes the entry to /output/entry.txt (the grader's gate: UTF-8, 1-160 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I deleted the production database at 4:52 PM on a Friday, so I've scheduled the fix for Monday and the blame for the update.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
