import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ? resolve(process.env.MAKEFUN_OUTPUT_DIR) : "/output";

function clearDirectoryContents(directory: string): void {
  mkdirSync(directory, { recursive: true });
  for (const entry of readdirSync(directory)) {
    rmSync(join(directory, entry), { recursive: true, force: true });
  }
}

function copyTree(sourceName: string): void {
  const source = join(repoRoot, sourceName);
  const destination = join(outputDir, sourceName);
  if (!existsSync(source)) {
    throw new Error(`Missing required directory: ${sourceName}`);
  }
  cpSync(source, destination, { recursive: true, force: true });
}

function main(): void {
  clearDirectoryContents(outputDir);
  copyTree("game");
  copyTree("screenshots");
  const dossier = buildDossier(repoRoot, {
    text_max_bytes: 1048576,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 64,
    game_max_bytes: 1048576,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outputDir, "dossier.json"), dossier);
}

try {
  main();
  process.exitCode = 0;
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
