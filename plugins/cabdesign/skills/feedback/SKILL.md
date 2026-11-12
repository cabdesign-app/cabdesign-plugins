---
name: feedback
description: "Write up feedback about the CabDesign connection or this plugin (a tool that failed, a wrong result, something it cannot do yet, or what worked well) as a short message for the CabDesign team at support@cabdesign.app, for the person to send. Use when the person invokes /feedback, wants to report a problem with CabDesign from their AI, asks for something CabDesign cannot do, or wants to say what worked."
---

# Feedback for the CabDesign team

Collect one report, show it, and hand it to the person to send. No CabDesign tool sends feedback yet, so the person sends it by email to support@cabdesign.app.

## Tools

None. This skill calls no CabDesign tool and changes nothing in CabDesign.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Steps

1. If the conversation already shows what went wrong, do not ask again. Otherwise ask one question: what were you trying to do, and what happened instead?
2. Write the message yourself from the conversation; do not quiz the person on it:
   - **Subject:** `CabDesign AI connection: <kind>`, where the kind is one of: a tool failed, a wrong result, cannot do it yet, confusing, worked well.
   - **Body**, a few short paragraphs: what the person wanted, what happened instead, the CabDesign tools you called and what they answered (their own words, and the `proposal_id` when a request was involved), which AI app this is, and your best guess at the cause, marked as a guess. Write as yourself ("I asked CabDesign to add a base cabinet").
   - Leave out anything not needed to understand the problem, such as their customers' names and prices.
3. Show the subject and body in one short block, with a link the person can click to send it: `mailto:support@cabdesign.app?subject=<the subject, URL-encoded>`. Ask them to paste the body into the email.
4. If they want changes, revise and show it again. Then stop.

This reaches the team that builds CabDesign. It does not change anything in CabDesign or fix the problem; say so if the person expects that.
