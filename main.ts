import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My bank account keeps ghosting me, yet I still check my phone every morning hoping it came back.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
