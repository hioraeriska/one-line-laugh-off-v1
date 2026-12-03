import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My smart fridge texted me at 2 a.m.: 'You ate the leftovers. I kept the receipt.'";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
