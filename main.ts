import { mkdir, writeFile } from "node:fs/promises";

const pitch =
  "RECEIPT: A shopkeeping game where customers pay in future favors; accept too many, and your town comes to collect at once.";

if (pitch.length < 1 || pitch.length > 140 || pitch.trim().length === 0) {
  throw new Error("pitch must be 1–140 non-whitespace characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(`${outputDir}/entry.txt`, pitch, "utf8");
