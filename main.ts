// Contest entry: one short note of thanks for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const text =
  "The left text is followed to its last word, then the right, and their places change so the hearing can begin again. A line that seemed slight is given the whole length of the second time through. Far past the thousandth pair, the hand still waits out the one that will not go on. The sheet is smoothed once, corner to corner, and set down flat, the only thing left on the desk.";

if ([...text].length < 1 || [...text].length > 1000 || text.trim().length === 0) {
  throw new Error("entry text must be 1-1000 characters and not blank");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text, { encoding: "utf8" });
