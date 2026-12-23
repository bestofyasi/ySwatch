# ySwatch in Claude Code

Claude Code and Cursor share the same skills. Only a few names differ. Read this once per session.

`<yswatch>` is the plugin folder, the one that holds `skills/`, `agents/` and `scripts/`.

## Commands and agents

Claude Code adds the plugin name as a prefix.

| In the skills | In Claude Code |
| --- | --- |
| `/y-mode` | `/yswatch:y-mode` |
| `/beyond-the-happy-path` | `/yswatch:beyond-the-happy-path` |
| `/swatch`, `/look`, `/critique`, `/unsame`, `/tokens` | `/yswatch:swatch` and so on |
| **yswatch-agent**, **yswatch-critic** | `yswatch:yswatch-agent`, `yswatch:yswatch-critic` |
| Run the **name** skill | Read `<yswatch>/skills/<name>/SKILL.md` and follow it. These skills are started by a person, so the `Skill` tool may refuse them. |

## Tools

| In the skills | In Claude Code |
| --- | --- |
| The host's question tool | `AskUserQuestion`. In `-p` mode there is none, so pick the direction yourself and say so. |
| The todo list | The session's task or todo tool. If there is none, keep the list in your reply. |
| A subagent | `Agent`. Leave `model` unset unless the person named one. |
| The critic's `readonly: true` | Claude Code ignores this field. Add "do not edit files" to the brief and check `git status` afterwards. |
| The host's browser tools | A browser MCP server, if one is connected. Otherwise Playwright is required for captures. Say so if both are missing, and do not claim to have looked. |

## Paths

Project files stay in `.yswatch/` in both hosts. Add it to `.gitignore` unless the team wants the briefs in the repository.
