// Captures both builds of every brief and deals them into unlabelled judge packets.
import { execFileSync } from "node:child_process";
import { randomInt } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const run = process.argv[2];
if (!run) {
  console.error("Usage: node evals/packet.mjs <run>");
  process.exit(2);
}
const runDir = join(here, "runs", run);
const ARMS = ["baseline", "yswatch"];
const STATES = { dashboard: ["", "?state=empty", "?state=error"], checkout: ["", "?state=error", "?state=done"], marketing: [""] };
const JUDGES = 3;

for (const [brief, states] of Object.entries(STATES)) {
  for (const arm of ARMS) {
    const page = join(runDir, brief, arm, "index.html");
    if (!existsSync(page)) throw new Error(`Missing build: ${page}`);
    const out = join(runDir, brief, arm, "judged");
    rmSync(out, { recursive: true, force: true });
    execFileSync(
      process.execPath,
      [
        join(here, "../plugin/scripts/capture.mjs"),
        ...states.map((state) => page + state),
        "--out", out, "--widths", "390,1440", "--themes", "light", "--no-motion-shot",
      ],
      { stdio: "inherit" },
    );
  }
}

const key = [];
for (let judge = 0; judge < JUDGES; judge += 1) {
  const packet = mkdtempSync(join(tmpdir(), "design-review-"));
  const labels = {};
  for (const brief of Object.keys(STATES)) {
    const order = randomInt(2) ? ARMS : [...ARMS].reverse();
    labels[brief] = { A: order[0], B: order[1] };
    mkdirSync(join(packet, brief));
    copyFileSync(join(here, "briefs", `${brief}.md`), join(packet, brief, "brief.md"));
    for (const [label, arm] of Object.entries(labels[brief])) {
      const shots = join(runDir, brief, arm, "judged");
      for (const file of readdirSync(shots)) copyFileSync(join(shots, file), join(packet, brief, `${label}-${file}`));
    }
  }
  copyFileSync(join(here, "judge.md"), join(packet, "judge.md"));
  key.push({ packet, labels });
}
writeFileSync(join(runDir, "key.json"), JSON.stringify(key, null, 2));
console.log(key.map(({ packet }, index) => `judge ${index + 1}: ${packet}`).join("\n"));
