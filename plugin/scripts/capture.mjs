#!/usr/bin/env node
// Screenshots a page at each width, in light, dark and reduced motion.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { launch, loadSteps, openTargets, parseArgs, parseWidths, viewport, visit } from "./lib/browser.mjs";

const USAGE = `Usage: node capture.mjs <url|file> [more...] [options]

  --mode <name>      quick or balanced for light first screens, deep for full coverage (CLI default)
  --out <dir>        Where images go. Default .yswatch/shots
  --widths <list>    Default 390,768,1440
  --themes <list>    Default light,dark
  --do <file>        Script to run on the page first: export default async (page) => { ... }
  --fold             Only the first screen
  --no-motion-shot   Skip the reduced motion captures

Writes <page>-<width>-<theme>.png for the full page, -fold.png for the first screen as it
lands, and -part-1.png onwards when a phone page is too tall to read in one image.
Dark and reduced motion images are skipped when they match the light one.`;

const options = parseArgs(process.argv.slice(2), {
  mode: "string",
  out: "string",
  widths: "list",
  themes: "list",
  do: "string",
  fold: "boolean",
  "no-motion-shot": "boolean",
  help: "boolean",
});
if (options.help || !options.targets.length) {
  console.log(USAGE);
  process.exit(options.help ? 0 : 2);
}

const PART_HEIGHT = 1300;
const MAX_PARTS = 10;
const out = resolve(options.out ?? ".yswatch/shots");
const mode = options.mode ?? "deep";
if (!["quick", "balanced", "deep"].includes(mode)) {
  console.error("--mode expects quick, balanced or deep");
  process.exit(2);
}
const widths = parseWidths(options.widths, mode === "quick" ? [390] : mode === "balanced" ? [390, 1440] : [390, 768, 1440]);
const themes = options.themes ?? (mode === "deep" ? ["light", "dark"] : ["light"]);
if (mode !== "deep") {
  options.fold = true;
  options["no-motion-shot"] = true;
}
const steps = await loadSteps(options.do);
mkdirSync(out, { recursive: true });

const browser = await launch();
const { pages, close } = await openTargets(options.targets);
const comparer = await (await browser.newContext()).newPage();

// Compares pixels, because two renders of one design are rarely byte-identical.
async function looksSame(a, b) {
  if (a.equals(b)) return true;
  return comparer.evaluate(
    async ([first, second]) => {
      const load = async (data) => createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
      const [one, two] = await Promise.all([load(first), load(second)]);
      if (one.width !== two.width || Math.abs(one.height - two.height) > 2) return false;
      const width = 400;
      const height = Math.round((one.height / one.width) * width);
      const [x, y] = [one, two].map((bitmap) => {
        const context = new OffscreenCanvas(width, height).getContext("2d");
        context.drawImage(bitmap, 0, 0, width, height);
        return context.getImageData(0, 0, width, height).data;
      });
      let changed = 0;
      for (let i = 0; i < x.length; i += 4) {
        if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 24) changed += 1;
      }
      return changed / (x.length / 4) < 0.0005;
    },
    [a.toString("base64"), b.toString("base64")],
  );
}

async function shoot({ url, slug }, width, colorScheme, reducedMotion) {
  const context = await browser.newContext({
    viewport: viewport(width),
    deviceScaleFactor: width < 600 ? 2 : 1,
    hasTouch: width < 600,
    colorScheme,
    reducedMotion,
  });
  const page = await context.newPage();
  const problems = [];
  page.on("pageerror", (error) => problems.push(`script error: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400 && !response.url().endsWith("/favicon.ico")) {
      problems.push(`${response.status()} for ${response.url()}`);
    }
  });
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) {
      problems.push(`console error: ${message.text()}`);
    }
  });
  await visit(page, url);
  if (steps) {
    await steps(page);
    await page.mouse.move(0, 0);
  }
  await page.waitForTimeout(500);
  // Taken before any scrolling, so it shows where the page really puts the user.
  const fold = await page.screenshot({ animations: "disabled" });
  let full = null;
  const parts = [];
  if (!options.fold) {
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.documentElement.scrollHeight && y < 40000; y += step) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((done) => setTimeout(done, 60));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(400);
    full = await page.screenshot({ fullPage: true, animations: "disabled" });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    if (width < 600 && height > PART_HEIGHT * 1.3) {
      for (let y = 0; y < height && parts.length < MAX_PARTS; y += PART_HEIGHT) {
        const clip = { x: 0, y, width, height: Math.min(PART_HEIGHT, height - y) };
        parts.push(await page.screenshot({ fullPage: true, clip, animations: "disabled" }));
      }
    }
  }
  await context.close();
  const suffix = reducedMotion === "reduce" ? "reduced" : colorScheme;
  return { base: join(out, `${slug}-${width}-${suffix}`), fold, full, parts, problems };
}

function save(shot, { everything }) {
  const files = [];
  if (shot.full) files.push([`${shot.base}.png`, shot.full]);
  if (everything || !shot.full) files.push([`${shot.base}-fold.png`, shot.fold]);
  if (everything) shot.parts.forEach((part, index) => files.push([`${shot.base}-part-${index + 1}.png`, part]));
  for (const [path, image] of files) {
    writeFileSync(path, image);
    console.log(path);
  }
}

let failed = false;
try {
  for (const target of pages) {
    const problems = new Set();
    let hasDark = false;
    for (const width of widths) {
      const [firstTheme, ...otherThemes] = themes;
      const main = await shoot(target, width, firstTheme, "no-preference");
      save(main, { everything: true });
      const others = [];
      for (const theme of otherThemes) others.push(await shoot(target, width, theme, "no-preference"));
      if (!options["no-motion-shot"]) others.push(await shoot(target, width, firstTheme, "reduce"));
      for (const shot of others) {
        const same = await looksSame(main.full ?? main.fold, shot.full ?? shot.fold);
        if (!same) save(shot, { everything: false });
        if (!same && shot.base.endsWith("dark")) hasDark = true;
      }
      for (const shot of [main, ...others]) shot.problems.forEach((problem) => problems.add(problem));
    }
    if (themes.length > 1 && !hasDark) console.log(`note: ${target.slug} looks the same in dark, so it has no dark theme`);
    for (const problem of problems) console.log(`problem: ${problem}`);
  }
} catch (error) {
  console.error(error.message);
  failed = true;
}
await browser.close();
close();
process.exit(failed ? 1 : 0);
