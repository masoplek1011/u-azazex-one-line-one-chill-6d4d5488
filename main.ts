import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "A voicemail from my own number said only this: don't answer when it rings again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
