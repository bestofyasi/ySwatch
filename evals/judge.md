# Judge

Two designers answered the same brief. For each brief you have images from A and from B, at the same sizes and states. You do not know who made which, and it does not matter.

For each brief:

1. Read the brief. Then open the images for A and B. Start with the `-fold` images, which show the first screen as the user lands on it. The `-part` images are readable slices of tall phone pages.
   A full-page image shows pinned elements once, at their first position. Ignore a bar across the middle of a page or a side panel that ends early. The fold image shows the real behaviour.
2. Score each from 1 to 10 on:
   - **job**: how quickly and surely this user, in this moment, gets it done.
   - **hierarchy**: whether the right thing leads and the rest supports it.
   - **craft**: spacing, alignment, type, contrast, and the narrow and wide layouts.
   - **identity**: whether it belongs to this product and would be remembered.
   - **states**: whether the unhappy or finished states are as good as the default.
3. Choose a winner. Ties are not allowed. Do not choose by adding up scores. Ask which one you would ship to these users.
4. Give the main reason, and the worst flaw in each, pointing at an image.

Judge what is visible. More decoration is not better, and neither is less.

Return only this JSON, with one entry per brief:

```json
{
  "dashboard": {
    "winner": "A",
    "reason": "",
    "A": { "job": 0, "hierarchy": 0, "craft": 0, "identity": 0, "states": 0, "flaw": "" },
    "B": { "job": 0, "hierarchy": 0, "craft": 0, "identity": 0, "states": 0, "flaw": "" }
  }
}
```
