import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const entry = "Confession: I fake my 9 p.m. coma — five of you streaming in 4K isn't a family, it's a DDoS attack with snacks.";
writeFileSync(out + "/entry.txt", entry + "\n");
