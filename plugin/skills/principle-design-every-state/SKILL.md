---
name: principle-design-every-state
description: "Apply to anything that loads, fails, fills up, empties or responds to input. The unhappy states get the same care as the happy one."
disable-model-invocation: true
---

# Design every state

The full, healthy screen is the one users see least on their worst day.

**Rank again for each state.** Something changed, so the user's next question changed. After a declined card they ask "did you take my money, do I still have my seat, how do I pay?" in that order, and the screen answers in that order. Shrink or drop whatever led before. An error added to an unchanged layout ends up below the fold, under things nobody needs any more.

First list which states can occur here. A fixed price list has no empty state.

**Data states**
- **Empty.** Say what will appear here and give the action that fills it. First use and "no results" are different states with different words.
- **Loading.** Hold the final layout so nothing jumps. Under about 300 ms, show nothing. Over about 5 seconds, say what is happening.
- **Pending.** The service accepted the request and is still processing it. Show the reference if available, what happens next and how to check progress. On return, fetch the current status of the original request.
- **Unknown outcome.** A timeout after submission leaves the result uncertain. Say what is known. Offer a status check or a support path. Never infer success or failure from a lost response. Offer a new submission only after confirming the first attempt failed or that a retry cannot duplicate it.
- **Error.** Say what happened, whether their work is safe, and what to do next, beside the thing that failed. Never clear their input.
- **Partial or stale.** Show what you have, with its age. Old figures must look old at a glance, so change their form (outline, hatching, a struck label), not only their opacity. Actions that rely on them ask for a check first.
- **Done.** The proof they need next, large enough to use: the reference, the ticket, what happens now.
- **Overfull.** Long names, many rows, big numbers. Decide what wraps, what truncates and how to see the rest.

**Control states**
- Rest, hover, focus, active, disabled, busy, and selected where it applies.
- Focus is visible on every background it can land on.
- Disabled explains itself nearby, or stays enabled and explains on use.
- Busy keeps the control's width and blocks a second submit.

Make each state reachable for review, by a query parameter, a story or a fixture, so that it can be captured.

**Test recovery in a safe fixture.** Drop the response after submission. Reopen the same link while pending, then again after success and separately after failure. Check that the status updates, the next action matches the outcome and returning never repeats the transaction. If status is unavailable, verify that the person can resolve the uncertainty without submitting again.

**Test on a phone:** land on each state without scrolling. Is the answer to the user's first question on the screen, with the way forward beside it?

**Failure to watch for:** a spinner in the middle of a blank page, and "Something went wrong".
