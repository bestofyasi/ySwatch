import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const run = (script, ...args) =>
  spawnSync(process.execPath, [join(here, "..", script), ...args], { encoding: "utf8" });
const check = (page) => {
  const result = run("check.mjs", join(here, page), "--json");
  return { status: result.status, ...JSON.parse(result.stdout) };
};

test("a sound page has no failures or warnings", () => {
  const { status, report } = check("good.html");
  assert.deepEqual(report[0].findings, []);
  assert.equal(status, 0);
});

test("each planted mistake is reported", () => {
  const { status, report } = check("bad.html");
  const has = (rule, text) =>
    report[0].findings.some((f) => f.rule === rule && `${f.where} ${f.detail}`.includes(text));
  assert.equal(status, 1);
  assert.ok(has("contrast", "Pale text"), "pale text");
  assert.ok(has("contrast", "Faded text"), "text faded by opacity");
  assert.ok(has("overflow", "div.wide"), "wide block");
  assert.ok(has("collision", "15:00"), "colliding text");
  assert.ok(has("target", "button.tiny"), "tiny target");
  assert.ok(has("focus", "button.numb"), "missing focus style");
  assert.ok(has("name", "no accessible name"), "unnamed button");
  assert.ok(has("name", "placeholder is not a label"), "unlabelled input");
  assert.ok(has("name", "no alt"), "missing alt");
  assert.ok(has("name", "lang"), "missing lang");
  assert.ok(has("zoom", "blocks zooming"), "zoom blocked");
  assert.ok(has("token", "raw colour"), "raw colour");
  assert.ok(has("token", "off-scale space 13px"), "off-scale space");
});

test("overflow is reported only where it happens", () => {
  const { report } = check("bad.html");
  const overflow = report[0].findings.find((f) => f.rule === "overflow");
  assert.ok(overflow.views.every((view) => view.startsWith("390")));
});

test("--do runs steps before the check", () => {
  const steps = join(mkdtempSync(join(tmpdir(), "yswatch-")), "steps.mjs");
  writeFileSync(steps, 'export default (page) => page.evaluate(() => { document.querySelector("h1").style.color = "#eee"; });');
  const result = run("check.mjs", join(here, "good.html"), "--do", steps, "--themes", "light", "--json");
  assert.ok(JSON.parse(result.stdout).report[0].findings.some((f) => f.rule === "contrast"));
});

test("capture writes each view and skips images that match the light one", () => {
  const out = mkdtempSync(join(tmpdir(), "yswatch-"));
  try {
    const good = run("capture.mjs", join(here, "good.html"), "--out", out, "--widths", "390");
    assert.equal(good.status, 0, good.stderr);
    assert.deepEqual(readdirSync(out).sort(), ["good-390-dark.png", "good-390-light-fold.png", "good-390-light.png"]);
    const bad = run("capture.mjs", join(here, "bad.html"), "--out", out, "--widths", "390");
    assert.match(bad.stdout, /no dark theme/);
    assert.ok(!readdirSync(out).includes("bad-390-dark.png"));
  } finally {
    rmSync(out, { recursive: true });
  }
});

test("capture modes bound first-screen output and allow targeted widths", () => {
  const page = join(here, "good.html");
  assert.equal(run("capture.mjs", page, "--mode", "typo").status, 2);
  for (const [mode, extra, widths] of [
    ["quick", [], [390]],
    ["balanced", [], [390, 1440]],
    ["quick", ["--widths", "768"], [768]],
  ]) {
    const out = mkdtempSync(join(tmpdir(), "yswatch-"));
    try {
      const result = run("capture.mjs", page, "--mode", mode, "--out", out, ...extra);
      assert.equal(result.status, 0, result.stderr);
      assert.deepEqual(readdirSync(out).sort(), widths.map(w => `good-${w}-light-fold.png`).sort());
    } finally {
      rmSync(out, { recursive: true });
    }
  }
});
