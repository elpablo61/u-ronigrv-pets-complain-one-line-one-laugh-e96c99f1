import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_FILE = "entry.txt";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, ENTRY_FILE), join(outDir, ENTRY_FILE));
