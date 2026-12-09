import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const sentence =
  "Drop a jammy six-and-a-half-minute egg into the bowl and let its golden yolk melt into the broth, turning plain noodles into a silky, restaurant-rich comfort.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, sentence, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort on filesystems that do not support it
}

void __dirname;
