import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", 'Fine, I fake a coma every night at nine because five of you stream in 4K, then hold a family meeting about my attitude.' + "\n");
