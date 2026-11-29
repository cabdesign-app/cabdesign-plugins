---
name: feedback
description: "Write a bug report or feedback for the CabDesign team from the conversation, ready for the person to send in CabDesign (the Report a bug button, or Send Feedback on the Feedback page) or by email, and tell them where they see what they sent and where each one stands, since no tool here sends a report or reads that list yet. Use when the person invokes /feedback, says something in CabDesign or this AI connection is wrong or broken, wants to report a bug, wants to send an idea, a wish, something confusing or praise to the CabDesign team, asks whether the team saw a report, what its status is or whether it was fixed, wants to take back or change a report they sent, or wants to change how they hear back about one."
---

# Feedback and bug reports

Three jobs: write a bug report, write feedback, and tell the person where they see what they sent and where each one stands. No CabDesign tool here sends a report or reads the list yet, so you write it and the person sends it in CabDesign. Nothing is filed as a request and nothing in CabDesign changes.

## Tools

None. This skill calls no CabDesign tool, files no request and changes nothing in CabDesign.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Where these are in CabDesign

- **Report a bug**: the small bug icon on every CabDesign page while signed in (on the Designer it sits in the black bar on the left). Its box asks three things: What is the bug, in one line? (3 to 140 characters), What happened? (10 to 4000 characters) and What did you expect to happen? (optional). It asks how they want updates (Email Me Updates, or Updates On cabdesign.app Only), then Send the report.
- **Send Feedback**: the button at the top of the Feedback page. Its box takes one note of at most 2000 characters and asks how they want to hear back (the same two choices), then Send.
- **The Feedback page**: the account menu, Feedback (https://cabdesign.app/feedback.html; in StackDesign, https://stackdesign.app/feedback.html). Under What You Sent it lists every bug report and feedback they sent from CabDesign, newest first, each with its status, the steps it has been through and How should we update you?.
- **CabDesign's own AI chat** can send a bug report or feedback and read that list too, with a card to say Yes to first, on pages such as the Materials page and the Cut List page and in StackDesign. The Designer's chat cannot yet.
- **Email**: support@cabdesign.app (StackDesign: support@stackdesign.app), for a person who cannot sign in or would rather email.

The person picks how they hear back in those boxes. Never pick it for them.

## Job: a bug report

Something in CabDesign, or in this AI connection, that does not work as it should.

1. If the conversation already shows what went wrong, do not ask again. Otherwise ask one question: what were you doing, and what did CabDesign do instead?
2. Write the report yourself from the conversation, in the three boxes Report a bug asks for. Use the person's own words and numbers where they gave them; never quiz them on it.
   - **What is the bug, in one line?** Short and plain, under 140 characters, like "Cut list prints the wrong door height".
   - **What happened?** A few short sentences: what they did and what they saw, with the page and the project when known. When the problem came through this AI connection, add which AI app this is, the CabDesign tools you called, what they answered in their own words, and the `proposal_id` when a request was involved. Mark a guess at the cause as a guess.
   - **What did you expect to happen?** Only when the person said it or it is plain from what they said; otherwise leave it blank.
   - Leave out what the team does not need to understand the problem, such as their customers' names and prices. Never add a size, a number or a step the person did not give.
3. Show the three boxes in one short block, then say: nothing has been sent, because no tool here sends a bug report yet. They send it in CabDesign with Report a bug: paste each box, pick how they want updates, and press Send the report. It then shows on their Feedback page.
4. When they cannot sign in or would rather email, give this link and ask them to paste the report into the email: `mailto:support@cabdesign.app?subject=<CabDesign bug: the one-line title, URL-encoded>`.
5. When they want changes, revise and show it again. Then stop.

A free month for a bug that leads to a fix is the team's to mark, and it shows on the Feedback page when it is earned. Never promise one.

## Job: feedback

An idea, a wish, something confusing, or what worked well: anything that is not a fault. A fault is a bug report (above).

1. If the conversation already shows what they want to say, do not ask again. Otherwise ask one question: what is the one thing that would make CabDesign better for you?
2. Write one note in the person's own words, a few short sentences, under 2000 characters. Leave out their customers' names and prices. Never say a feature exists, is coming or is planned.
3. Show the note, then say: nothing has been sent yet. They send it on the Feedback page in CabDesign: press Send Feedback at the top, paste the note, pick how they want to hear back, and press Send. It then shows on that page under What You Sent.
4. When they cannot sign in or would rather email, give `mailto:support@cabdesign.app?subject=CabDesign%20feedback` and ask them to paste the note into the email.
5. When they want changes, revise and show it again. Then stop.

## Job: where each one stands

No tool here reads their reports yet. Never say or guess a status.

1. Say you cannot see their reports from here, and send them to the Feedback page in CabDesign (the account menu, Feedback): under What You Sent, each bug report and feedback they sent shows its status and the steps so far, newest first.
2. When they ask what a status means, use these words:

| Status | What it means |
| --- | --- |
| Received | CabDesign has it; nobody has read it yet. |
| Acknowledged | The team read it. |
| Queued | It is lined up for work. |
| Being Worked On | Someone is on it now. |
| Fixed | It is done and live. |
| Not Planned | The team decided not to do it, or it repeats another report. |

3. Stop.

## Not done from here

No tool does these. Say so in one sentence and name the place:

- **Change or take back a report already sent**: a sent report stays as it was sent. Offer to write a new bug report or feedback that says what changed; the team reads both.
- **How they hear back about a report already sent**: on the Feedback page, under that report, How should we update you?: Email Me Updates, or Updates On cabdesign.app Only.
- **Acknowledge a report, make a task from it or mark it fixed**: the CabDesign team does that, and each step shows on the Feedback page as it happens.

## Done

One sentence: what you wrote and where the person sends it, or where they see it. This reaches the team that builds CabDesign; it does not change anything in CabDesign or fix the problem, so say so if the person expects that. Then stop.
