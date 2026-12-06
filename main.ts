import { mkdirSync, writeFileSync } from "node:fs";

// One sentence: the stand-up outlasts the furniture.
const entry =
  "Our Monday stand-up ran so long that the office plant put in for overtime and the whiteboard asked to be excused.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, entry);
