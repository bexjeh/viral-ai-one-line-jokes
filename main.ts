import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE = "I told my AI to act more human, so now it confidently gives wrong answers, misses deadlines, and blames the Wi-Fi.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
