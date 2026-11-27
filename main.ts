// Contest entry: one short note of thanks for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const text =
  "You take the left text to its last word, then the right, then you trade their places and begin again. A sentence that seemed slight the first time is given the whole length of the second. Far past the thousandth pair, your hand still waits for the final word of the one that will not go on. That sheet is smoothed once, corner to corner, and left flat.";

if ([...text].length < 1 || [...text].length > 1000 || text.trim().length === 0) {
  throw new Error("entry text must be 1-1000 characters and not blank");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text, { encoding: "utf8" });
