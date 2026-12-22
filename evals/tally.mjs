// Matches verdicts to the key, measures both builds, and writes result.json.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const run = process.argv[2];
const runDir = join(here, "runs", run ?? "");
const read = (name) => JSON.parse(readFileSync(join(runDir, name), "utf8"));
const key = read("key.json");
const verdicts = key.map((_, index) => read(`verdict-${index + 1}.json`));
const SCORES = ["job", "hierarchy", "craft", "identity", "states"];
const mean = (values) => Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10;

const briefs = {};
for (const brief of Object.keys(key[0].labels)) {
  const votes = verdicts.map((verdict, index) => key[index].labels[brief][verdict[brief].winner]);
  const arms = {};
  for (const arm of ["baseline", "yswatch"]) {
    const sheets = verdicts.map((verdict, index) => {
      const { labels } = key[index];
      return verdict[brief][labels[brief].A === arm ? "A" : "B"];
    });
    const states = { dashboard: ["", "?state=empty", "?state=error"], checkout: ["", "?state=error", "?state=done"] };
    const page = join(runDir, brief, arm, "index.html");
    const check = spawnSync(
      process.execPath,
      [join(here, "../plugin/scripts/check.mjs"), ...(states[brief] ?? [""]).map((s) => page + s), "--json"],
      { encoding: "utf8", maxBuffer: 1e8 },
    );
    if (check.status > 1) throw new Error(check.stderr);
    arms[arm] = {
      scores: Object.fromEntries(SCORES.map((name) => [name, mean(sheets.map((sheet) => sheet[name]))])),
      check: JSON.parse(check.stdout).totals,
      flaws: sheets.map((sheet) => sheet.flaw),
    };
  }
  briefs[brief] = {
    votes,
    winner: votes.filter((vote) => vote === "yswatch").length > votes.length / 2 ? "yswatch" : "baseline",
    reasons: verdicts.map((verdict) => verdict[brief].reason),
    ...arms,
  };
}
const wins = Object.values(briefs).filter(({ winner }) => winner === "yswatch").length;
const failures = Object.values(briefs).reduce((sum, { yswatch }) => sum + yswatch.check.fail, 0);
const result = { run, pass: wins >= 2 && failures === 0, wins, failures, briefs };
writeFileSync(join(runDir, "result.json"), JSON.stringify(result, null, 2));
for (const [name, { votes, yswatch, baseline }] of Object.entries(briefs)) {
  console.log(name, votes.join(" "), "\n  yswatch ", JSON.stringify(yswatch.scores), JSON.stringify(yswatch.check));
  console.log("  baseline", JSON.stringify(baseline.scores), JSON.stringify(baseline.check));
}
console.log(`${wins}/3 wins, ${failures} check failures, ${result.pass ? "PASS" : "NOT YET"}`);
