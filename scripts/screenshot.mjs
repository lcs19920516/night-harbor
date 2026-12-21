// Capture real gameplay screenshots with Playwright Chromium (dev-only tool).
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "screenshots");
mkdirSync(outDir, { recursive: true });
const { chromium } = await import("playwright");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on("pageerror", (e) => console.error("pageerror:", e.message));
const shot = async (n) => { await page.screenshot({ path: join(outDir, n), type: "jpeg", quality: 82 }); console.log(n); };
await page.goto(pathToFileURL(join(root, "game/index.html")).href);
await page.waitForTimeout(1600); await shot("01-menu.jpg");
await page.click("#startBtn");
await page.mouse.move(820, 300, { steps: 24 }); await page.waitForTimeout(3400); await shot("02-gameplay.jpg");
await page.keyboard.down("Shift"); await page.mouse.move(470, 250, { steps: 24 });
await page.waitForTimeout(2600); await page.keyboard.press(" "); await page.waitForTimeout(700);
await shot("03-boost-drop.jpg"); await page.keyboard.up("Shift");
await page.evaluate(() => { invuln = 9999; });
for (let i = 0; i < 6; i++) { await page.mouse.move(640 + 360 * Math.sin(i * 1.1), 330 + 120 * Math.cos(i * 1.4), { steps: 18 }); await page.waitForTimeout(1500); }
await shot("04-night-run.jpg");
console.log("state:", await page.evaluate(() => ({ state, score: Math.floor(score), hull, cargo })));
await browser.close();
