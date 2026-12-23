# Maintaining ySwatch

Run these commands from the repository root.

The source for Beyond the Happy Path lives in ySkills. Run `python3 scripts/sync-yskill.py /path/to/ySkills` to import the local archive, update its checksums and rebuild the ChatGPT ZIP. Edit the original in ySkills. The plugin includes its own copy for offline use.

Run `python3 scripts/package-chatgpt.py` after changing shared guides or the ChatGPT instructions. The site serves the generated archive from `site/public/yswatch.zip`.

```
plugin/   the plugin
site/     the showcase page
evals/    briefs, runs and verdicts
```

```sh
pnpm install
pnpm validate      # manifests, links, imported skill and ChatGPT ZIP (uses Python 3)
pnpm test          # capture and check, against good and bad pages
cd site && pnpm install && pnpm dev
```

The public address is set in `site/src/config.js`.
