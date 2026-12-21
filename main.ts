// Night Harbor entrypoint: stage the game files for the grader and exit.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GAME_NAME = "Night Harbor";
const GAME_TAGLINE = "Pilot a lantern plane through a moonlit harbor, threading glowing rings between the masts.";
const root = import.meta.dirname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "dist");

mkdirSync(outDir, { recursive: true });

const staged: string[] = [];
function stage(rel: string): void {
  const src = join(root, rel);
  if (!existsSync(src)) return;
  cpSync(src, join(outDir, rel), { recursive: true });
  staged.push(rel);
}

stage("game");
stage("screenshots");
stage("README.md");

const shots = existsSync(join(root, "screenshots"))
  ? readdirSync(join(root, "screenshots")).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
  : [];

const dossier = {
  title: GAME_NAME,
  tagline: GAME_TAGLINE,
  entry: "game/index.html",
  screenshots: shots.map((f) => `screenshots/${f}`),
  controls: "Mouse, arrow keys, WASD or touch to steer; Shift or Space to boost.",
  offline: true,
  staged_files: staged,
};

writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`${GAME_NAME}: staged ${staged.join(", ")} -> ${outDir}`);
