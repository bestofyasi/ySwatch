---
name: principle-real-content-first
description: "Apply before layout and whenever copy or data is missing. Design from the actual words, numbers and images, including the longest, shortest and strangest."
disable-model-invocation: true
---

# Real content first

Layouts built on placeholder text fit placeholder text.

- Collect the real content before drawing: the product's own nouns, actual records, true labels. Search the codebase, fixtures and docs first.
- Without real data, write plausible specifics and mark them as sample data. "Invoice 2291, Halvorsen Marine, 14 days late" tests a layout. "Item 1" does not.
- Always try the hard cases: a 60-character name, a zero, a seven-digit number, one item, two hundred items, a language 40% longer than English.
- Words are interface. Buttons say what happens ("Send refund"), errors say what to do next, and headings say something only this product could say.
- If a choice uses a word the user may not know, explain it beside the choice and offer "not sure" as a real answer.
- Do not show a conclusion before the user has given you the facts for it. An example answer is labelled as an example.
- When the job depends on rules the brief leaves out, such as medical, legal or tax rules, use the published standard and mark it `[needs: sign-off]` in your reply.
- Never invent proof. Testimonials, customer logos, awards and metrics are real or absent.

**Test:** read only the text, top to bottom. It should make sense and sound like one person.

**Failure to watch for:** a headline with no information in it, such as "Work smarter, not harder". If the opposite claim would be absurd, the claim says nothing.
