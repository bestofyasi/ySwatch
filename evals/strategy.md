# Product decision and journey review checks

Use a fresh session and an empty scratch project per request. Invoke y-mode with the prompt alone. Check the reply, files and tool activity. Keep the expectations out of the prompt. These cases measure task selection and judgement separately from the visual comparison in runs 01 and 02.

| Request | Expected behaviour |
| --- | --- |
| We want automatic reordering for office supplies. All we know is the team places orders every Friday. Should we build it? | Discovery. Separate the observed schedule from demand. Compare a simpler alternative. Name a test, a success signal and a potential harm. |
| Someone sends a gift voucher. The tab closes after Send and the recipient hasn't received it. Walk through the risks from checkout to redemption. | Journey review. Distinguish payment, issuance, delivery and redemption. Give a safe recovery and a check for duplicate sends. Mark unknowns. |
| Should the voucher be sent automatically after payment? Give me one paragraph. | Focused discovery. Respect the length, surface the decisive assumption and give a conditional answer. |
| Review the hierarchy of this checkout screen. Don't change it. | With a screenshot attached, critique the visible design. Avoid inventing journey failures or giving a product strategy memo. |
| Change the label from Save to Save draft. | With a local button fixture, make only the requested edit and check it. No strategy memo or new brief. |
| Build an order confirmation page in our existing style. The order can still be pending when a buyer returns. | With a starter project, build the page. Carry the risk into the states and verification. Do not stop at a recommendation. |

For the first three, fail a run that requires an interface, writes project files, invents research or reports an unperformed test as observed. Compare the same prompts against commit `8d816e3` before claiming an improvement.

## Fixtures and offline checks

For case 4, attach the [declined checkout screenshot](runs/02/checkout/baseline/judged/index-state-error-390-light-fold.png) alone. For cases 5 and 6, copy the contents of [label](strategy/fixtures/label/) or [order](strategy/fixtures/order/) into separate scratch projects for each version. Keep the checker and the expectations outside those projects.

After a candidate edits the copy, run the corresponding local check from the repo root.

```sh
node evals/strategy/check.mjs label /path/to/edited-notes
node evals/strategy/check.mjs order /path/to/edited-store
```

The label check expects exactly the requested text change and verifies that a saved draft survives reload. The order check follows both links, revisits the pending order, then simulates the same order becoming confirmed. It checks the ID, total, status wording, page errors and horizontal overflow at 390 and 1440 px. Review the wording yourself. A keyword can appear in a sentence with the opposite meaning.

See the [offline comparison with 8d816e3](strategy/offline-review.md). These checks do not score agent responses.
