# Harbour — Project Overview

## What it is

Harbour is a password-authenticated, client-facing dashboard that makes a
real estate transaction feel processed instead of hectic. Clients log in
and see their transaction's current stage, what happens next in plain
language, home tour history with agent notes, and — for move-up buyers
carrying two transactions — how their sale and purchase timelines relate
to each other and where the coordination risk sits.

Built multi-tenant from day one (a single `agents` tenant today, Britton),
with the eventual play being B2B2C SaaS: other agents as paying customers,
their clients as end users. Waypoint (lead generation) is a separate
product — no shared branding, data, or logic with Harbour.

## Current phase

**Closed, 2026-12-29.** Paused 2026-10-01 after a business review found
Harbour could not move the number the business needed (see
`RETROSPECTIVE.md`), then shut down. The app serves a static closure notice,
the nightly tour-reminder job is removed, and the repository is archived.
Everything below describes the project as it stood while running and is kept
as a record, not a plan.

V1 shipped to production during discovery and has kept moving: client
dashboard, auth, health check, and an agent surface that grew past the
spec's original two screens into a client-centric management view. Works
on a phone as of day 2. See `change_log.md`.

As of 2026-09-08 the agent can run a client's whole lifecycle from the
app — invite them, create and edit their transactions, keep tours,
debriefs, inspections and pre-approvals current, and remove them —
with nothing left in Supabase Studio.

**The first real client used the dashboard on 2026-09-11.** Getting them
there took three days and three unrelated failures (a redirect pointing
at localhost, SMTP credentials Gmail rejected, and an email template
whose token their employer's mail scanner stripped — see `change_log.md`
days 4–6). Their first session then produced the first real product
finding: they opened all six sections in 37 seconds looking for what was
in them, which is what prompted rebuilding the overview into a
dashboard.

Two things that gating made load-bearing are now partly settled: client
email runs through Resend on Britton's own domain, while Supabase's auth
email still goes through a personal Gmail account. The stage-explainer
copy still has **not** had broker or Fair Housing review, and a real
client is reading it today.

**A second bet is designed but not started.** As of 2026-09-14 the design
has no open questions; the remaining precondition is broker and real estate
attorney review of the call narrative's framing rules. Scoped from 2026-09-11,
it is a full design for an inspection agent — ingesting inspection reports and
producing a client-facing brief — in `strategy.md`. It is explicitly *not*
part of Discovery: the pilot tests the dashboard hypothesis, and starting
a second workstream before those thresholds are read out would muddy both.
It is written down now because the design was argued through properly and
would be expensive to re-derive. Unlike the dashboard, it is aimed at many
realtors from the start rather than at Britton alone.

## Key stakeholders

- **Britton Taylor** — agent, product owner, sole tenant, and the person
  the pilot cohort's experience runs through day to day.
- **Pilot cohort clients** — 2–3 active clients, prioritizing at least one
  move-up buyer (the primary persona the product is designed around).
  **First real client onboarded 2026-09-10, first actually signed in
  2026-09-11**. The gap is not a typo: their invite link
  verified their account and then dead-ended, and it took three fixes
  before they could set a password. Still short of a move-up buyer, which
  is the case the hypothesis actually turns on — with one client, no
  threshold in `strategy.md` can be read yet.
- **Managing broker** — **engaged; answers received 2026-09-22.** All six
  packet items answered plus a call. Two shipped features come out (the HOA
  calculator and the coordination view's financing lines) on one principle:
  numbers belong to the lender, and a realtor does not model loan math. The
  wire warning takes her wording plus a client acknowledgement, and the
  disclosure block gains the brokerage's name and DRE. Her most valuable
  contribution wasn't a correction: the client's stages should track
  **contingencies** — what still protects them, what they have released —
  rather than activities. Wording for the new stages comes back to her.
  Nothing from the review is built yet; see `change_log.md` day 10.
- **Broker and real estate attorney** — review of the inspection agent's
  call-narrative framing rules is a precondition before that feature is
  built (added 2026-09-12). **Still open as of 2026-09-22:** the meeting ran
  out of time on the dashboard, and the attorney gave a direction by phone —
  no NAR guidance exists, and the risk he would litigate is the appearance
  that the realtor outsourced the job to the AI — without answering the
  written questions. **The broker half is on the agenda for the
  managing broker meeting on 2026-09-15**, using the design review page
  under Links: twelve questions, eight for the broker and four expected to
  need an attorney. **The attorney half is an email to Britton's real
  estate attorney with ten questions, drafted to send 2026-09-15** — the
  four attorney questions from the review page plus six more; see the
  precondition status in `strategy.md`.

## Links

- Live app: https://harbour-dashboard-ten.vercel.app
- Repo: this repository (`RE-Transaction-Dash`)
- Broker review packet (2026-09-13, sign-off fixed 2026-09-14): https://claude.ai/artifact/6onJiwsEC9gBCc1HcV7Sq1
  Six items needing a broker's sign-off, each with the exact copy as the
  client sees it and a verdict field. Private until shared from the
  page's share menu.
- Inspection agent design review (2026-09-14, for the managing broker
  meeting on 2026-09-15): https://claude.ai/artifact/MV1GEWZerTiYn5ieGRKoxh
  What the agent would do, where the realtor stays in control, and twelve
  questions (eight for the broker, four likely for an attorney) with
  answers saved on the page. Private until shared from the page's share
  menu.
- Broker meeting run sheet (2026-09-15): https://claude.ai/artifact/Sw4dV4ngrWRfbVozfg2Qxy
  Setup, a timed order across both review pages, a 20-minute version, and
  how answers are captured. For Britton's own use during the call.
