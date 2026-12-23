# Evals

Does ySwatch make the result better, or only longer? These evals build the same brief with and without it, on the same model, and have the two judged without labels.

## Method

1. Each brief in `briefs/` is built twice. Both builders get the same brief and the same delivery rules (`task.md`). One is also told to follow `y-mode`.
2. `node evals/packet.mjs <run>` captures both builds at the same sizes and states, then copies the images into three packets under random A and B labels. The key stays outside the packets.
3. Three judges each receive one packet and `judge.md`. They see images and briefs only.
4. `node evals/tally.mjs <run>` matches the verdicts to the key, runs `check.mjs` on both builds, and writes `result.json`.

## Pass

ySwatch wins at least 2 of 3 briefs by majority, and its builds have no failures in `check.mjs`.

## Runs

- **01.** First version of the plugin. 2 of 3, with a unanimous loss on the ferry checkout: the declined state kept the happy layout, so the message fell below the first phone screen. The builders' own complaints about the plugin are the other source of the changes that followed.
- **02.** Revised plugin, new ySwatch builds, same plain builds as 01, new judges. 3 of 3, with all nine votes and no check failures. After this run, small wording changes were made from its notes. They have not been tested by a third run.

## Limits

Three briefs and three judges are a smoke test, not a study. The plugin was revised after run 01 and tested on the same three briefs, so run 02 partly measures how well it learned them. New briefs are the fair next test. The judges' instructions also changed between runs, to include first-screen images.

`check.mjs` counts raw colours and off-scale spacing as well as access faults. The plain builder was never told about tokens, so compare its totals with care. The judges run on the same model as the builders, so they may share its taste. A person looking at the images in `runs/` is worth more than the score.

For product strategy and routing, use the separate [review cases](strategy.md).
