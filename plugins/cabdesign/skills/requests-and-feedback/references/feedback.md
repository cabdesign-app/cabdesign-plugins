# Feedback and bug reports (reference of the `requests-and-feedback` skill)

Formerly the `feedback` skill; its command /cabdesign:feedback is now /cabdesign:requests-and-feedback. When to read this file: Write a bug report or feedback for the CabDesign team from the conversation, ready for the person to send in CabDesign (the Report a bug button, or Send Feedback on the Feedback page) or by email, and tell them where they see what they sent and where each one stands. `feedback_submit_bug_report` and `feedback_submit_feedback` send it to the CabDesign team in the same call, once the person says yes in the chat, and the answer gives its ticket id; a sent one cannot be taken back. `feedback_list_my_submissions` reads that list. Use when the person invokes /feedback, says something in CabDesign or this AI connection is wrong or broken, wants to report a bug, wants to send an idea, a wish, something confusing or praise to the CabDesign team, asks whether the team saw a report, what its status is or whether it was fixed, wants to take back or change a report they sent, or wants to change how they hear back about one.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `feedback_submit_bug_report` | `find_tools` with `feedback_submit_bug_report`, then `run_change` |
| `feedback_submit_feedback` | `find_tools` with `feedback_submit_feedback`, then `run_change` |
| `feedback_list_my_submissions` | `find_tools` with `feedback_list_my_submissions`, then `run_read` |

Three tasks: write a bug report, write feedback, and tell the person where they see what they sent and where each one stands. You write it from the conversation; `feedback_submit_bug_report` or `feedback_submit_feedback` sends it to the CabDesign team in the same call, so you show the person exactly what will be sent and ask once first, because a sent one cannot be taken back; `feedback_list_my_submissions` reads what they sent. Nothing in their designs, library or shop changes.

## Tools

Call only these CabDesign tools:

- Reading: `feedback_list_my_submissions`
- Sending: `feedback_submit_bug_report`, `feedback_submit_feedback`

## House rules

The house rules in SKILL.md apply.

## Where these are in CabDesign

- **Report a bug**: the small bug icon on every CabDesign page while signed in (on the Designer it sits in the black bar on the left). Its box asks three things: What is the bug, in one line? (3 to 140 characters), What happened? (10 to 4000 characters) and What did you expect to happen? (optional). It asks how they want updates (Email Me Updates, or Updates On cabdesign.app Only), then Send the report.
- **Send Feedback**: the button at the top of the Feedback page. Its box takes one note of at most 2000 characters and asks how they want to hear back (the same two choices), then Send.
- **The Feedback page**: the account menu, Feedback (https://cabdesign.app/feedback.html; in StackDesign, https://stackdesign.app/feedback.html). Under What You Sent it lists every bug report and feedback they sent from CabDesign, newest first, each with its status, the steps it has been through and How should we update you?.
- **CabDesign's own AI chat** can send a bug report or feedback and read that list too, with a card to say Yes to first, on pages such as the Materials page and the Cut List page and in StackDesign. The Designer's chat cannot yet.
- **Email**: support@cabdesign.app (StackDesign: support@stackdesign.app), for a person who cannot sign in or would rather email.

The person picks how they hear back in those boxes. Never pick it for them.

## Task: a bug report

Something in CabDesign, or in this AI connection, that does not work as it should.

1. If the conversation already shows what went wrong, do not ask again. Otherwise ask one question: what were you doing, and what did CabDesign do instead?
2. Write the report yourself from the conversation, in the three boxes Report a bug asks for. Use the person's own words and numbers where they gave them; never quiz them on it.
   - **What is the bug, in one line?** Short and plain, under 140 characters, like "Cut list prints the wrong door height".
   - **What happened?** A few short sentences: what they did and what they saw, with the page and the project when known. When the problem came through this AI connection, add which AI app this is, the CabDesign tools you called, what they answered in their own words, and the `change_id` when a change was involved. Mark a guess at the cause as a guess.
   - **What did you expect to happen?** Only when the person said it or it is plain from what they said; otherwise leave it blank.
   - Leave out what the team does not need to understand the problem, such as their customers' names and prices. Never add a size, a number or a step the person did not give.
3. Show the three boxes in one short block and ask once how they want to hear back, by email (`email`) or on cabdesign.app only (`site`), and whether to send it now: a sent report reaches the CabDesign team at once and cannot be taken back. Never pick it for them. When they say, send `feedback_submit_bug_report` with `title`, `what_happened`, `expected` (only when step 2 has it) and `updates`. Say what the answer says was sent, with its ticket id: it shows on their Feedback page. They can also send it themselves in CabDesign with Report a bug: paste each box, pick how they want updates, and press Send the report.
4. When they cannot sign in or would rather email, give this link and ask them to paste the report into the email: `mailto:support@cabdesign.app?subject=<CabDesign bug: the one-line title, URL-encoded>`.
5. When they want changes, revise and show it again. Then stop.

A free month for a bug that leads to a fix is the team's to mark, and it shows on the Feedback page when it is earned. Never promise one.

## Task: feedback

An idea, a wish, something confusing, or what worked well: anything that is not a fault. A fault is a bug report (above).

1. If the conversation already shows what they want to say, do not ask again. Otherwise ask one question: what is the one thing that would make CabDesign better for you?
2. Write one note in the person's own words, a few short sentences, under 2000 characters. Leave out their customers' names and prices. Never say a feature exists, is coming or is planned.
3. Show the note and ask once how they want to hear back, by email (`email`) or on cabdesign.app only (`site`), and whether to send it now: sent feedback reaches the CabDesign team at once and cannot be taken back. Never pick it for them. When they say, send `feedback_submit_feedback` with `message` (the note) and `updates`. Say what the answer says was sent, with its ticket id. They can also send it themselves on the Feedback page in CabDesign: press Send Feedback at the top, paste the note, pick how they want to hear back, and press Send. It then shows on that page under What You Sent.
4. When they cannot sign in or would rather email, give `mailto:support@cabdesign.app?subject=CabDesign%20feedback` and ask them to paste the note into the email.
5. When they want changes, revise and show it again. Then stop.

## Task: where each one stands

Read them with `feedback_list_my_submissions` (`kind` `bug` or `feedback` to narrow it). Never say or guess a status it does not give.

1. Give each one they asked about: what it says, its `stage` in the words below, and when it got there (`stage_at`). Only their own come back. The Feedback page in CabDesign (the account menu, Feedback) shows the same list: under What You Sent, each bug report and feedback they sent shows its status and the steps so far, newest first.
2. When they ask what a status means, use these words:

| Status | What it means |
| --- | --- |
| Received (`received`) | CabDesign has it; nobody has read it yet. |
| Acknowledged (`acknowledged`, `task_requested`, `task_made`) | The team read it. |
| Queued (`queued`) | It is lined up for work. |
| Being Worked On (`working`) | Someone is on it now. |
| Fixed (`fixed`) | It is done and live. |
| Not Planned (`not_planned`) | The team decided not to do it, or it repeats another report. |

3. Stop.

## Not done from here

No tool does these. Say so in one sentence and name the place:

- **Change or take back a report already sent**: a sent report stays as it was sent. Offer to write a new bug report or feedback that says what changed; the team reads both. Say all three in the reply: it cannot be deleted or changed, you can write a new report or note saying what changed (send it only when they say so), and the team reads both the old report and the new one.
- **How they hear back about a report already sent**: on the Feedback page, under that report, How should we update you?: Email Me Updates, or Updates On cabdesign.app Only.
- **Acknowledge a report, make a task from it or mark it fixed**: the CabDesign team does that, and each step shows on the Feedback page as it happens.

## Done

One sentence: what you sent and its ticket id, or where each one stands. This reaches the team that builds CabDesign; it does not change anything in CabDesign or fix the problem, so say so if the person expects that. Then stop.
