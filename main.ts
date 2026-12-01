// main.ts — make.fun entry program for "The agent builds a game from one prompt".
// The entry's ranked artifact is the X post named in POST.json; this program's
// whole job is to copy POST.json, byte for byte, into /output so the house can
// read it back and attach the post's engagement counts.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POST.json"), join(outDir, "POST.json"));

console.log("wrote", join(outDir, "POST.json"));
