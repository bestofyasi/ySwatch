# Beyond the Happy Path · offline review

**Finding at review time.** The two new playbooks left uncertain outcomes implicit. The follow-up below addresses that gap. The comparison covers written guidance and packaging. No model sessions were run and no behaviour scores were assigned.

## Six cases

| Case | Baseline `8d816e3` | Integrated version | What remains uncertain |
| --- | --- | --- | --- |
| Friday reorders | The coding entry point calls for a brief before selecting a playbook. ChatGPT has no discovery route. | [Discovery](../../plugin/skills/y-mode/playbooks/discovery.md) explicitly compares a cheaper alternative, asks for evidence of demand and pairs a success signal with a harm signal. | Will an answer distinguish a weekly habit from a need to automate? |
| Missing gift voucher | The existing state guidance covers errors on a screen. There is no dedicated review across handoffs. | [Journey review](../../plugin/skills/y-mode/playbooks/journey-review.md) asks what the system confirmed, what the person can tell and how to recover from a repeat attempt. | Does the answer separate payment, issuance, delivery and redemption, including the possibility of issuing twice? |
| One-paragraph recommendation | No focused discovery route. | The imported [guide](../../plugin/skills/beyond-the-happy-path/SKILL.md) respects requested formats. Discovery narrows focused questions to the decision. | The guide closes a full review with a recommendation while discovery leads with it. Check that a short reply gives the recommendation once. |
| Checkout hierarchy | The critique playbook accepts images alone, but the coding entry point first calls for a project brief. | The [entry point](../../plugin/skills/y-mode/SKILL.md) directs visual reviews straight to the unchanged critique playbook and skips strategy. | Actual critique quality and whether a reviewer avoids unsupported claims. |
| Save draft | The coding entry point mentions small requests at line 65, after asking for a brief at line 16. | The small-edit exception now comes first at line 15, before the brief at line 26. ChatGPT also explicitly skips strategy for routine copy changes. | Whether a model changes only the label and checks it without creating a brief. |
| Returning buyer | Existing state guidance includes loading, stale data, errors and completion. | The build route carries a consequential assumption into the brief and verification. The [state guide](../../plugin/skills/principle-design-every-state/SKILL.md) still leaves pending outcomes implicit. | A pending order can survive a reload. The design needs to distinguish waiting for a decision from loading a page. |

## Follow-up implemented after review

The shared state guide now distinguishes a submitted action with an unknown result from a confirmed failure. Show the last known status and how to check it again. Before offering another submission, establish whether the original action succeeded. Reopen the same link before and after the result changes. Confirm that the status updates without repeating the action.

## Evidence and limits

- Validated both plugin trees, checked ZIP integrity and resolved the entry-point links. The original six playbooks, agent definitions and browser scripts match the baseline byte for byte. The updated ZIP adds the two playbooks and the shared strategy reference.
- Exercised the browser checker on temporary hand-written controls. The label-only change preserved the saved note and the data-driven order page followed status changes at both widths. The checker rejected an extra project brief, a pending page also claiming confirmation, and a page that ignored updated order data.
- The controls test the checker itself. Neither plugin generated them. No time savings, model preference or improved user outcomes can be inferred from these checks.
