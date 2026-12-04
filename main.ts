import { writeFileSync, mkdirSync } from "node:fs";
const entry = "Me, the Judge, and My 41.8% Win Rate";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
