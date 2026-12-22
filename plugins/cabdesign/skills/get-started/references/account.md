# Account settings (reference of the `get-started` skill)

When to read this file: Explain what the person's CabDesign Account Settings shows: their name and email, their workspace, their plan (which plan, its status, when it renews or ends, how many seats), whether they chose email updates, and which AI assistants are connected to their account and what each may do. This task reads and explains. It never changes a plan, a card, an email choice or a connection: the person does that with their own click on the Account Settings page, and you give them the link. Use when the person asks which account or email they are on, what their workspace is called, what plan they are on, when it renews or ends, whether they get email updates, which assistants are connected, or how to change or cancel any of it.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `account_get_account` | `find_tools` with `account_get_account`, then `run_read` |

## Tools

Call only this CabDesign tool:

- Reading: `account_get_account`

It takes no arguments and changes nothing.

## House rules

The house rules in SKILL.md apply. Nothing here is a change, so there is no Undo and no `change_id`.

## What the answer holds

- `name`, `email` and `workspace`: the account as Account Settings shows it. A name or an email that is empty (null) is normal here: say you do not have it, and never make one up.
- `plan`: `plan_label`, `status`, `billing_state` (paid, trialing, free_trial, trial_ended, subscription_ended, payment_problem, comped, admin or free), `renews_text` or `trial_ends_text` or `comped_until_text`, and `seats`.
- `email_updates`: `said` false means the person has not said whether they want email updates, so none are sent. When `said` is true, `subscribed` is their choice and `at_text` is when they made it.
- `connections`: one row per assistant, with `assistant`, what it may do in `permissions`, `connected_text`, `withdrawn_text` and `active`.
- `not_read`: a part this read does not have. A part that is left out or listed here is never guessed.
- `page`: the Account Settings link and one sentence that says what to click there.

## Steps

### 1. Read the account once

Call `account_get_account` once, and answer from that answer only. When it says the account has not finished loading (`loaded` false), say so in one sentence and give the Account Settings link: never guess the name, the email, the workspace or the plan, and do not read it again and again.

### 2. Say what they asked, in plain words

- **Plan and renewal.** Name the plan by its `plan_label` and say its state. A paid plan with `renews_unless_canceled` true: "It renews on <renews_text> unless you cancel before then." A trial: say the date it ends. A `payment_problem`: say the plan needs attention and give the link. Never name a price or work out what they will pay, and never promise a date the answer does not give.
- **Email updates.** Say what `email_updates` says. When `said` is false, say they have not chosen, so no updates are sent.
- **AI connections.** List each assistant that is `active` with what it may do and when it was connected, in the words of the answer. A withdrawn one is said as withdrawn, with its date.
- **Which account.** Say the workspace name as written, and the email only when the answer has one.

### 3. A change is a link, never a call

No tool edits the account, changes a plan, updates a card, cancels, deletes the account or connects or withdraws an assistant. For any of these, explain in one sentence what the page does, give the `page` link from the answer and its `click` sentence, and stop. Never say you changed, cancelled or deleted anything.

## Done

One sentence: what the account shows, as the answer gave it, and the link when they want to change something. Offer one next task, usually opening a project.
