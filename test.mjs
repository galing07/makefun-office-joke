import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "office-"));
execFileSync("node", ["--experimental-strip-types", "main.ts"], {
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
});
const text = readFileSync(join(dir, "entry.txt"), "utf8");
if (text.includes("\n")) throw new Error("entry must be one line");
const chars = [...text].length;
if (chars < 1 || chars > 199) throw new Error(`bad length ${chars}`);
console.log(`ok: ${chars} chars`);
