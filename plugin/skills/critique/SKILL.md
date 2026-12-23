---
name: critique
description: "Send a screen to a critic who has not heard your reasoning, then return ranked findings with location, evidence, user impact and fix. Use for /critique, 'review this design', 'what's wrong with this screen', or before shipping a new surface."
disable-model-invocation: true
---

# Critique

The person who built a screen sees what they meant. A critic sees what is there.

## 1. Prepare the packet

- `.yswatch/critic-brief.md`, a new file with only the user, moment, job, content and constraints. Never send `brief.md`, because it holds your ranking and your point of view.
- Current captures from **look** (reuse unchanged views): narrow, wide, and each state, with the first-screen images. Include what opens on a press: the form, the confirmation, the validation errors. Use `--do` to reach them.
- For a redesign, the "before" captures at the same sizes.

Leave out the code, your intentions, known problems, and which parts you are proud of. If the critic needs an explanation, the user would have needed it too.

## 2. Send it

Start one **yswatch-critic** with the packet's file paths. If that type is not registered, start a general agent and tell it to follow the critic's file below. If you cannot start one, work through the critic's file at `../../agents/yswatch-critic.md` yourself, from the images only. That is a second look, not a critique, because you know what you meant. Say so in the reply.

## 3. Verify

Go through every finding against the image or the live page.

- Drop what you cannot see or reproduce.
- Merge findings that share a cause.
- Correct the severity if the harm to the job is larger or smaller than stated.
- Keep the ones that sting. "That was deliberate" does not answer a finding. If a deliberate choice confused a fresh reader, the choice has a cost, and you should state it.

| Severity | Meaning |
| --- | --- |
| **blocker** | The user cannot finish the job, or will do the wrong thing. |
| **major** | They finish, but slower, less sure, or trusting the product less. |
| **minor** | They would not notice, but the quality suffers. |

## 4. Report

One sentence of verdict, then the findings in order of harm:

> **major: the total is the quietest number on the page.** `checkout-390-light.png`, lower third. It is 14 px grey while the item prices are 20 px black. People check the total before they pay, and here they have to hunt for it. Give it the largest figure on the screen and drop item prices to body size.

Then what works and should be protected, and what could not be judged from stills.

In a build playbook, fix blockers and majors and capture again. On its own, `/critique` changes nothing.
