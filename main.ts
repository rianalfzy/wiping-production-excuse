// Deterministic entry: one fixed production-wipe excuse on every run; no network, randomness, clock, or input.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Good news: the database is now perfectly consistent. Bad news: it consistently has no users, orders, or evidence we ever existed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
