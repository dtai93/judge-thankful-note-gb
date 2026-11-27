// Contest entry: one short note for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Two unnamed pages arrive together. You read one, then the other, then you trade their places and read them again. The sentence that holds in both seats rests in the palm afterward, a small stone worn smooth, still cool.";

const length = [...text].length;
if (length < 1 || length > 1000 || text.trim().length === 0) {
  throw new Error("entry text must be 1-1000 non-blank characters");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text, "utf8");
