# CabDesign setup guide

CabDesign is a skills plugin. It bundles no local server and no credentials: every tool comes from the hosted CabDesign connector at `https://studio.cabdesign.app/v1`, declared in the plugin's `.mcp.json`, and you sign in with your CabDesign account.

The guided jobs come only with the plugin. Connecting the CabDesign connector on its own gives your AI the CabDesign tools but none of these skills.

## What you need

- A CabDesign account with at least one saved project. No tool creates a project from outside CabDesign yet, so create and save one in CabDesign first.
- An AI app that can add an MCP server: Claude (claude.ai, the desktop app, Cowork), Claude Code, Codex, or the Gemini CLI.

## Install the plugin

### Claude Code

```
/plugin marketplace add BespokeWoodcraftStudio/cabdesign-plugins
/plugin install cabdesign@cabdesign
```

Or from your shell:

```bash
claude plugin marketplace add BespokeWoodcraftStudio/cabdesign-plugins
claude plugin install cabdesign@cabdesign
```

Then type `/mcp`, pick the CabDesign server, and choose **Authenticate**. Your browser opens the CabDesign sign-in page.

### Claude (claude.ai, the desktop app and Cowork)

1. Open **Customize > Plugins**.
2. Choose **Add > Add marketplace** and enter `BespokeWoodcraftStudio/cabdesign-plugins`, then enable **CabDesign**.
3. Start a **new** chat or Cowork task. A conversation that is already open keeps the skills it started with.
4. Type `/` and check that the ten `/cabdesign:` commands are listed, `/cabdesign:get-started` first to try.

### Codex

1. Clone this repository and open it in Codex, so Codex finds `.agents/plugins/marketplace.json`.
2. Restart Codex, open the plugin directory, choose the **CabDesign** marketplace and install **cabdesign**.

### Gemini CLI

```bash
gemini extensions install https://github.com/BespokeWoodcraftStudio/cabdesign-plugins
```

Then run `/mcp auth cabdesign` and sign in. The jobs are the commands `/get-started`, `/design-room`, `/edit-cabinets`, `/materials`, `/hardware`, `/cut-list`, `/quote-and-reports`, `/stackdesign`, `/shop-standards` and `/requests-and-feedback`.

## The tool list, and `?tools=all`

The connector's address, `https://studio.cabdesign.app/v1`, lists 14 everyday tools and a small front door: `find_tools` finds any other CabDesign tool by plain words or its exact name, and `run_read`, `run_add` and `run_change` run it. A session starts cheap and every tool stays reachable, and a change through the front door waits for your Yes exactly like any other.

`https://studio.cabdesign.app/v1?tools=all` lists every tool instead. Use it for an app that searches tools itself, such as Claude Code, or when you want a permission rule for each tool:

```bash
claude mcp add --transport http cabdesign "https://studio.cabdesign.app/v1?tools=all"
```

The plugin's own `.mcp.json` stays on the default address. The skills work at either one.

## Connect CabDesign once

If CabDesign is already connected as a connector in your AI app (for example under **Customize > Connectors** in Claude), leave the plugin's own CabDesign connector off: the plugin still supplies the skills. Two connections to the same CabDesign account show every tool twice.

## Signing in and the permissions

When you sign in, CabDesign lists what the AI may do. Reading lets it read your designs and your material library. "Change a saved design one named step at a time" lets it ask for changes. Without it, your AI can look but cannot even ask.

Every read is written to your account's log, and you can withdraw an AI's access at any time in your CabDesign account settings.

## How approvals work

1. Your AI asks for a change. CabDesign checks it first; a request it cannot make is refused straight back to the AI, and nothing reaches you.
2. The request shows in CabDesign as a card saying who asked and what, on the page that makes the change: a Designer change on the Designer, a materials change on the Materials page, a cut list change on the Cut List page.
3. **Yes, do it** makes the change exactly the way CabDesign's own chat would, as one step you can undo. **No** changes nothing.
4. Your AI reads the outcome: waiting, declined, made, or stopped partway.

## What works from outside CabDesign today

- Reading your designs (`list_projects`, `get_project`), a Designer project the way CabDesign reads it, its parts list and cut list totals (before nesting), the Designer's estimate, Shop Details, and your material library.
- Asking for any change, which waits for your Yes.
- Some things are read only on a page in CabDesign: the sheet layout and its cost on the Cut List page, the customer quote on the Outputs page, the hardware library on the Hardware page, and the StackDesign job as it stands open on the StackDesign page (your AI reads the saved job). Your AI sends you to that page for them.
- A project with more than one room is read one room at a time: the first read names the rooms, and your AI asks which one.

## Tested with

The skills are tested with `claude plugin eval` on Claude Sonnet. A smaller model may skip steps, so choose Sonnet or Opus.
