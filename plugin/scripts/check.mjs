#!/usr/bin/env node
// Measures the mistakes that can be measured. A pass does not mean the design is good.
import { readFileSync } from "node:fs";
import { audit, auditFocus, auditTokens } from "./lib/audit.mjs";
import { launch, loadSteps, openTargets, parseArgs, parseWidths, viewport, visit } from "./lib/browser.mjs";

const USAGE = `Usage: node check.mjs <url|file> [more...] [options]

  --widths <list>    Default 390,1440
  --themes <list>    Default light,dark
  --tokens <file>    CSS file that defines the tokens. Default is every custom property on :root
  --do <file>        Script to run on the page first: export default async (page) => { ... }
  --json             Print findings as JSON

Checks contrast, horizontal overflow, colliding text, target size, visible focus,
accessible names, zoom, and colours or spacing that bypass the tokens.
Exits 1 when anything fails, 0 when there are only warnings and notes.`;

const options = parseArgs(process.argv.slice(2), {
  widths: "list",
  themes: "list",
  tokens: "string",
  do: "string",
  json: "boolean",
  help: "boolean",
});
if (options.help || !options.targets.length) {
  console.log(USAGE);
  process.exit(options.help ? 0 : 2);
}
const widths = parseWidths(options.widths, [390, 1440]);
const themes = options.themes ?? ["light", "dark"];
const tokenNames = options.tokens
  ? [...new Set(readFileSync(options.tokens, "utf8").match(/--[\w-]+(?=\s*:)/g) ?? [])]
  : null;
const steps = await loadSteps(options.do);

const browser = await launch();
const { pages, close } = await openTargets(options.targets);
const report = [];
let broken = false;

try {
  for (const { url, slug } of pages) {
    const merged = new Map();
    const record = (list, view) => {
      for (const finding of list) {
        const key = [finding.level, finding.rule, finding.where, finding.detail].join("|");
        if (!merged.has(key)) merged.set(key, { ...finding, views: [] });
        const { views } = merged.get(key);
        if (!views.includes(view)) views.push(view);
      }
    };
    for (const width of widths) {
      for (const colorScheme of themes) {
        const context = await browser.newContext({
          viewport: viewport(width),
          hasTouch: width < 600,
          colorScheme,
          reducedMotion: "reduce",
        });
        const page = await context.newPage();
        await visit(page, url);
        await steps?.(page);
        await page.addStyleTag({
          content: "*,*::before,*::after{transition:none!important;scroll-behavior:auto!important}",
        });
        await page.evaluate(() => {
          for (const animation of document.getAnimations()) {
            try {
              animation.finish();
            } catch {
              animation.cancel();
            }
          }
        });
        const view = `${width} ${colorScheme}`;
        record(await page.evaluate(audit, { touch: width < 600 }), view);
        await page.keyboard.press("Tab");
        record(await page.evaluate(auditFocus), view);
        if (width === widths[0] && colorScheme === themes[0]) {
          record(await page.evaluate(auditTokens, { tokenNames }), "source");
        }
        await context.close();
      }
    }
    report.push({ page: slug, url, findings: [...merged.values()] });
  }
} catch (error) {
  console.error(error.message);
  broken = true;
}
await browser.close();
close();
if (broken) process.exit(2);

const count = (level) =>
  report.reduce((sum, { findings }) => sum + findings.filter((f) => f.level === level).length, 0);
const totals = { fail: count("fail"), warn: count("warn"), note: count("note") };

if (options.json) console.log(JSON.stringify({ totals, report }, null, 2));
else {
  for (const { page, findings } of report) {
    console.log(`\n${page}`);
    if (!findings.length) console.log("  clear");
    for (const level of ["fail", "warn", "note"]) {
      for (const f of findings.filter((item) => item.level === level)) {
        console.log(`  ${level}  ${f.rule.padEnd(9)} ${f.where}\n         ${f.detail} (${f.views.join(", ")})`);
      }
    }
  }
  const plural = (number, word) => `${number} ${word}${number === 1 ? "" : "s"}`;
  console.log(`\n${plural(totals.fail, "failure")}, ${plural(totals.warn, "warning")}, ${plural(totals.note, "note")}`);
}
process.exit(totals.fail ? 1 : 0);
