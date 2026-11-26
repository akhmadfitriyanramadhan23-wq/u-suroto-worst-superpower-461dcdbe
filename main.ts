// Worst Superpower — bounty u-suroto-worst-superpower-461dcdbe
// Writes one line (max 140 chars) inventing the most useless superpower:
// naming the power is the whole joke — rule, literal violation, flat
// consequence, specific and named, concrete ending.
// Revision: the ending now measures the uselessness — the fridge is nine
// steps away, so the teleport saves exactly nothing.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My power: I can teleport anywhere I have already been, so I mostly " +
  "teleport from my couch to my fridge, nine steps away.";

const length = [...line].length;
if (length < 1 || length > 140) {
  throw new Error(`entry must be 1-140 code points, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
