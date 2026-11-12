# CabDesign

Cabinet design workflows for your own AI app, powered by your CabDesign account through the hosted CabDesign connector at `https://studio.cabdesign.app/v1`.

The connector gives an AI app CabDesign's tools: about 90 of them, the same ones CabDesign's own assistant uses. This plugin adds the jobs: which tools to call, in what order, when to ask the person, and when to stop. Every change your AI asks for goes to CabDesign as a request with **Yes** and **No**, and nothing changes until you say yes there.

## What you get

Start with `/cabdesign:onboard`. It checks the connection, opens one of your saved projects, and offers one next job:

| Skill | The job | CabDesign tools it uses |
| --- | --- | --- |
| `onboard` | First run: check the connection, explain approvals, open a project, offer one next job | 5 |
| `design-room` | Walls and cabinets from your pictures and words: read the pictures, ask once for what is missing, show the plan, send the requests, read the design back | 20 |
| `set-materials` | The job's board for each part and its edgebanding, or a supplier quote into your material library as one request | 12 |
| `cut-list` | Send the design to the cut list, lay out the sheets, report parts, sheets and cost as CabDesign shows them | 10 |
| `cnc-pack` | The CNC shop pack (DXF files, parts list, hole list) for the shop that runs the CNC | 6 |
| `quote` | The job estimate and customer quote as CabDesign shows them, and your shop rates on your word | 6 |
| `stack-cabinet` | A StackDesign Systainer cabinet: boxes by catalog code, your inventory, the cut list | 15 |
| `check-approvals` | What happened to a request: waiting, declined, made, or stopped partway | 3 |
| `feedback` | A short report for the CabDesign team, for you to send to support@cabdesign.app | 0 |

## Quick start

1. Install the plugin. In Claude Code:

   ```
   /plugin install cabdesign --marketplace BespokeWoodcraftStudio/cabdesign-plugins
   ```

   [SETUP.md](SETUP.md) has the steps for Claude, Claude Code, Codex and the Gemini CLI.
2. Start a new chat and run `/cabdesign:onboard`.
3. Sign in to CabDesign when your AI app asks, and allow the permissions you want. To let your AI ask for changes, allow "Change a saved design one named step at a time".
4. Answer each request in CabDesign with **Yes, do it** or **No**.

## Design principles

- **Ask before changing.** Every change is a request you answer in CabDesign. The skills never say a change is done until CabDesign says it was made.
- **Only real values.** Sizes, prices, ids and catalog codes come from CabDesign or from you, never from a guess. A size seen only in a picture is asked for.
- **Your unit, your settings.** Sizes are said in your project's unit, and your own project defaults, shop rates and material names come first.
- **Short and one step at a time.** Replies are a sentence or two, with one next job.

## Tested with

Measured with `claude plugin eval` (see `evals/`) on Claude Sonnet. The skills are written for Claude Sonnet or Opus; a smaller model may skip steps.

## Support

support@cabdesign.app · [Privacy](https://cabdesign.app/privacy) · [Terms](https://cabdesign.app/terms)
