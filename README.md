<p align="center">
  <img src="assets/yswatch.png" width="480" alt="ySwatch">
</p>

**ySwatch is a design plugin for ChatGPT, Codex, Claude Code and Cursor.** Use it to question a feature idea, compare design directions or find where a user journey breaks.

**[Explore the ySwatch website →](https://yswatch.bestofyasi.chatgpt.site/)** to see how it works, browse the eight design playbooks and find example prompts.

> What if someone pays for a ferry ticket and loses connection before the confirmation appears?

ySwatch traces what the passenger knows, what the booking system can confirm and how to recover without paying twice.

## Get started

<details>
<summary><strong>ChatGPT</strong></summary>

[Download the plugin ZIP](https://github.com/bestofyasi/yswatch/raw/refs/heads/main/site/public/yswatch.zip). On the web, choose **Plugins → Add ZIP file** if your workspace allows it. Upload the ZIP without extracting it.

Select `@yswatch` and describe a flow or attach a screenshot.

</details>

<details>
<summary><strong>Codex</strong></summary>

```sh
codex plugin marketplace add bestofyasi/yswatch &&
codex plugin add yswatch@yswatch-plugins
```

Start a new thread and type `$yswatch:y-mode` followed by your request.

</details>

<details>
<summary><strong>Claude Code</strong></summary>

```sh
claude plugin marketplace add bestofyasi/yswatch &&
claude plugin install yswatch@yswatch-plugins
```

Type `/yswatch:y-mode` followed by your request.

</details>

<details>
<summary><strong>Cursor</strong></summary>

```sh
git clone https://github.com/bestofyasi/yswatch ~/yswatch &&
mkdir -p ~/.cursor/plugins/local &&
ln -s ~/yswatch/plugin ~/.cursor/plugins/local/yswatch
```

Restart Cursor and type `/y-mode` followed by your request.

</details>

## Choose how much to explore

**Balanced** is the default. It builds one direction and checks the main screen on mobile and desktop, plus the riskiest changed state.

- `/y-mode quick Fix the spacing on the mobile seat map.` Checks the affected view once.
- `/y-mode deep Design a family seat picker.` Explores three options when the visual direction is open, then runs a broader review.

Use your platform’s command above. You can ask for a specific number of alternatives in any mode.

## Try it

- “Should we send a reminder when someone leaves a booking unfinished?”
- “Show me two ways to pick seats for a family. Use our design system.”
- “Review this checkout on mobile. Show me what breaks before changing anything.”

For browser checks, your coding agent needs [Playwright](https://playwright.dev) and a browser.

[Skills](plugin/skills/) · [Evaluations](evals/README.md) · [Development](scripts/README.md) · [MIT licence](LICENSE)
