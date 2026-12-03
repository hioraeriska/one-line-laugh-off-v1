import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const line = "My smart fridge texted me at 2 a.m.: 'You ate the leftovers. I kept the receipt.'";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = resolve(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, line, "utf8");
