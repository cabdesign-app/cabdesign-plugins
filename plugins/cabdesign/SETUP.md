# CabDesign setup guide

CabDesign is a skills plugin. It bundles no local server and no credentials: every tool comes from the hosted CabDesign connector at `https://studio.cabdesign.app/v1`, declared in the plugin's `.mcp.json`, and you sign in with your CabDesign account.

The guided tasks come only with the plugin. Connecting the CabDesign connector on its own gives your AI the CabDesign tools but none of these skills.

## What you need

- A CabDesign account. Your AI can start a Designer project or a StackDesign project itself, or work in one you already have.
- An AI app that can add an MCP server: Claude (claude.ai, the desktop app, Cowork), Claude Code, Codex, or the Gemini CLI.

## Install the plugin

### Claude Code

```
/plugin marketplace add cabdesign-app/cabdesign-plugins
/plugin install cabdesign@cabdesign
```

Or from your shell:

```bash
claude plugin marketplace add cabdesign-app/cabdesign-plugins
claude plugin install cabdesign@cabdesign
```

Then type `/mcp`, pick the CabDesign server, and choose **Authenticate**. Your browser opens the CabDesign sign-in page.

### Claude (claude.ai, the desktop app and Cowork)

1. Open **Customize > Plugins**.
2. Choose **Add > Add marketplace** and enter `cabdesign-app/cabdesign-plugins`, then enable **CabDesign**.
3. Start a **new** chat or Cowork task. A conversation that is already open keeps the skills it started with.
4. Type `/` and check that the ten `/cabdesign:` commands are listed, `/cabdesign:get-started` first to try.

### Codex

1. Clone this repository and open it in Codex, so Codex finds `.agents/plugins/marketplace.json`.
2. Restart Codex, open the plugin directory, choose the **CabDesign** marketplace and install **cabdesign**.

### Gemini CLI

Install the extension from this repository, `https://github.com/cabdesign-app/cabdesign-plugins`, the way the Gemini CLI's own guide to extensions says: [geminicli.com/docs/extensions](https://geminicli.com/docs/extensions/).

Then run `/mcp auth cabdesign` and sign in. The tasks are the commands `/get-started`, `/design-room`, `/edit-cabinets`, `/materials`, `/hardware`, `/cut-list`, `/quote-and-reports`, `/stackdesign`, `/shop-standards` and `/requests-and-feedback`.

## The tool list, and `?tools=all`

The connector's address, `https://studio.cabdesign.app/v1`, lists 13 everyday tools and a small front door: `find_tools` finds any other CabDesign tool by plain words or its exact name, and `run_read`, `run_add` and `run_change` run it. A session starts cheap and every tool stays reachable, and a change through the front door is made at once, exactly like any other.

`https://studio.cabdesign.app/v1?tools=all` lists every tool instead. Use it for an app that searches tools itself, such as Claude Code, or when you want a permission rule for each tool:

```bash
claude mcp add --transport http cabdesign "https://studio.cabdesign.app/v1?tools=all"
```

The plugin's own `.mcp.json` stays on the default address. The skills work at either one.

## Connect CabDesign once

If CabDesign is already connected as a connector in your AI app (for example under **Customize > Connectors** in Claude), leave the plugin's own CabDesign connector off: the plugin still supplies the skills. Two connections to the same CabDesign account show every tool twice.

## Signing in and the permissions

When you sign in, CabDesign lists what the AI may do. Reading lets it read your designs and your material library. The permission to change your designs lets it make changes: to your designs, your material library, your shop settings and your StackDesign projects. Creating, copying, renaming and archiving a cut list project or a StackDesign project is a permission of its own. Without the change permission, your AI can look but cannot change anything; when it tries something it has no permission for, it says which one to tick when you connect again.

Every read is written to your account's log, and you can withdraw an AI's access at any time in your CabDesign account settings.

## How changes work

Your AI works in CabDesign the way it would through any real connection: a call does the thing and answers what it made.

1. Your AI makes a change, or a whole set of changes in one call. CabDesign makes it on its own servers, whether or not CabDesign is open, exactly the way CabDesign's own tools would. There is no request to approve and nothing waits for you.
2. CabDesign checks every step first. A step it cannot make is refused straight back to the AI with the reason, and nothing of that call is written: a call is made whole or not at all.
3. The answer tells your AI what was made: each step, the new ids, and the design as it now stands, so it checks its own work before the next step.
4. A CabDesign page you have open shows the change within seconds. Your account settings list each change your AI made under AI Connections.
5. Almost every change can be undone: ask your AI to undo it, or press Undo on the change in CabDesign. When you have edited the same work since, CabDesign says so and names the saved version from before the change. For a Designer project your AI can restore that version: CabDesign keeps the project as it is first as a safety copy, so one Undo puts it back. A few things cannot be taken back: a quote marked given, accepted or declined, a quote email that went out, the offcut rack updated after a cut, a bug report or feedback sent to the CabDesign team, and a downloaded file. Your AI does those only on your word.

Your AI app may ask you to allow a tool before it runs it. That is your app's own question, and you can let it allow a tool always.

## What works from outside CabDesign today

Your AI reaches every page of CabDesign and StackDesign that a connection can reach: your projects and their versions (including restoring one), your account, the Designer (walls, cabinets, the catalog, floating shelves, plan colors, the Problems list, drawing sheets), the shop's styles, sets and joinery types, your materials and hardware libraries, the cut list and the CNC shop pack, StackDesign projects and their inventory, the estimate, quotes and every report. It reads what a page shows, makes each change at once, and undoes almost any of them on request.

- Reading: your projects, a Designer project the way CabDesign reads it, its parts list and cut list totals, the estimate, quotes and reports, Shop Details, your material library and your hardware library.
- Making changes, at once, almost all with Undo.
- A few steps stay yours, on the page, and your AI sends you to them: restoring a version as a new design (Version History) or a StackDesign project's version (its Versions button), printing the shop floor labels from the report's Print button, the 3D page of the print packet, the Project Intake form, and placing a saved named cabinet from the Catalog's Saved Cabinets.
- A project with more than one room is read one room at a time: the first read names the rooms, and your AI asks which one.
- A file your AI asks for (the CNC shop pack, an export, a drawing sheet, a printed report) comes back in the answer, or, when it is over 40 KB, as a download link that works for one hour.

[COVERAGE.md](COVERAGE.md) lists every page, the tools and skill for it, and what is left for you to do on the page.

## Tested with

The skills are tested with `claude plugin eval` on Claude Sonnet. A smaller model may skip steps, so choose Sonnet or Opus.
