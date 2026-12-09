# Instructor feedback tracker

Source: [Cpg update feedback, Feedback tab](https://docs.google.com/spreadsheets/d/1Q-m44JcqTTCnEDclBtzRfvaPjF48bY2mNDzLRmDQcdA/edit). Row references are the source rows read on 6 December 2026. No source-sheet statuses have been edited.

| ID / source row | Feedback | Action and reason | Current status |
| --- | --- | --- | --- |
| F01 / 4 | iPhone stuck on second page; reported 402×404 | Compact short-screen onboarding, preserve scrolling and reachable Continue buttons; embedded decisions use document flow. Exercise all four walkthrough steps and guided submission in resized Chrome. | Locally checked; physical iPhone/Safari and Rise retest pending. Source sheet itself already says Fixed. |
| F02 / 5 | More screen space, larger wording, LP15 monitor, realistic BP, less congested horizontal decision area | Wider desktop canvas; larger case copy; full-row desktop decisions; LP15-inspired responsive display; consistent systolic/diastolic presentation without changing scoring. | Implemented; visual review and educator review of synthetic DBP pending. |
| F03 / 6 | Clarify objective; teaching versus assessment; question retries | User confirmed poster → video → practice. Keep guided practice and retries; explain application objectives and feedback cycle in opening/walkthrough. Do not convert into a one-attempt assessment. | Resolved by user decision; copy implemented. |
| F04 / 7 | GREEN boundary readings can still be concerning; make clinical judgment clear | Preserve draft matrix bands. Add a separate practice reminder and more explicit GREEN disposition explanation. Do not call GREEN equivalent to clinically normal or safe for non-conveyance. | Implemented; educator wording review pending. |
| F05 / 8 | Remove helicopter skids | User explicitly said this comment is irrelevant. | Excluded by user; do not implement. |
| F06 / 9 | “Read the patient INFORMATION” | Walkthrough heading now “Read the patient information.” | Implemented; walkthrough locally exercised. |
| F07 / 10 | Explicitly say she hit her head on cupboard door | `g-head` describes standing up into the lower edge of the open cupboard door while putting shopping away. | Implemented; draft scenario approval pending. |
| F08 / 11 | Replace “Encounter record” | Active case and past-case review use “History and assessment findings”; relevant hints use patient-information wording. | Implemented. Old terms in code comments are technical history, not learner-facing headings. |
| F09 / 12 | More injury detail | Draft forehead swelling, intact skin/no bleeding, local tenderness, recall/no fall, GCS and neurological findings added. | Implemented; clinical educator sign-off pending. |
| F10 / 13 | Separate treatment section | Optional `management` field and reusable renderer; `g-head` has a visible Treatment and management section on current/past/compact views. | Implemented for this case. Other case records are unchanged. |
| F11 / 14 | Include crew decision that IV not required | Scenario-specific IV decision included alongside cold pack and reassessment. This does not assert a universal rule about head injuries. | Implemented as draft; educator sign-off pending. |
| F12 / 15 | Add diastolic BP | Monitor, compact strip, and past-case table use matching full BP. Synthetic DBP stays outside six-key scoring vitals; explicit per-set overrides supported. | Implemented; clinical approval of values pending. |

## Release gate

The monitor was rebuilt on 8 December 2026 against five user-supplied LIFEPAK 15 reference photographs; the CO2 channel they show was not reproduced, because the activity holds no EtCO2 data and `AGENTS.md` forbids implying capnography. See the change log. The subsequent clinical casebook visual revision is also implemented locally. It refines F02 through neutral surfaces, larger readable case copy, flat assessment rows, consistent controls, a compact patient identity and an integrated LP15 display. Local screenshots were reviewed; user/instructor acceptance and actual-device/host checks remain pending. The visual verification snapshot is `verification-visual-2026-12-06.json`.

The subsequent navigation revision implements the recommendations in NAVIGATION-PLAN.md: explicit Continue/Submit, state-preserving clinical views, optional walkthrough, inline subsequent calls, grouped display/help and brief feedback. These support F01–F03 but do not replace the physical phone/host and clinical reviews listed above. The latest navigation verification is recorded separately in verification-navigation-2026-12-06.json.

Review source locally with the user, obtain clinical approval for the additions, and test the reported physical phone/host combination. Do not create another Rise ZIP until explicitly asked.

## 8 December 2026 - Updated vitals criteria and practice before the final

The user supplied an updated/proposed vitals table and asked for the activity to match it; this supersedes the earlier instruction to preserve the draft V3.1 bands. See the change log for the full table, the boundary cases that moved with it, and three items raised for clinical review: the acute-infection discriminator is now redundant with the RR band, the oxygen discriminator still reads 94% against a GREEN floor of 95%, and five cases have more than one defensible answer to "which finding decides it?".

New instructor feedback asked that practice come before the final test, with the learner moving on when ready. Implemented as a mastery gate over the existing seven skills with an open-ended practice run. 140 of 140 local Chrome checks pass. Clinical, device and host reviews listed above remain outstanding.

## 8 December 2026 - Review fixes

Corrected three defects found when reviewing the 6-8 December work: a duplicated decision header that had replaced the step counter, centred home-screen links in an otherwise left-aligned layout, and an arrival-call flag that was never reset so the introduction appeared once per device rather than once per journey. These are presentation and state defects, not changes to instructor feedback dispositions. 125 of 125 local Chrome checks pass; clinical, device and host reviews listed above remain outstanding.

## 8 December 2026 - User intro reference

Implemented the requested photographic hero opening locally, using the existing ambulance image and the supplied screenshot for layout direction. Guided practice and optional instructions remain available. Opening-specific local Chrome checks and desktop/short-phone screenshot review passed (`verification-intro-2026-12-08.json`); this does not change instructor feedback dispositions or pending clinical/device/host review.

## 8 December 2026 - Dashboard photo treatment

Implemented the user-requested full-screen ambulance photograph on the returning-learner home. Existing button positions/order are retained, with white text, a dark progress surface and rounded primary/outlined secondary controls consistent with the intro. Local Chrome verification passed with no uncaught page errors and a matching source checksum (`docs/verification-dashboard-2026-12-08.json`). Desktop and short-phone screenshots were visually reviewed; the progress title and Display & help control were corrected after the first capture. Preview: `output/local-review/desktop-dashboard.png`. Clinical behavior is unchanged; existing clinical approval, physical iPhone Safari and hosted Rise checks remain pending. No ZIP created.

## 8 December 2026 - Dashboard visual polish

Implemented the requested professional visual refinement: generous header/content spacing, larger headline, restrained dark card, clear white primary action, quieter secondary text links and consistent outlined utility controls. Full-screen photo and control arrangement are retained. Locally verified: all 123 Chrome checks passed with no uncaught page errors and a matching source checksum. Desktop and short-phone screenshots were visually inspected; short screens scroll naturally. Report: `docs/verification-dashboard-polish-2026-12-08.json`. Clinical behavior is unchanged; educator sign-off and physical iPhone Safari/host checks remain pending. No ZIP created.

## 8 December 2026 - Test pass: items raised, not yet decided

The user asked for the activity to be tested. Two defects were found and fixed (see the change log: the pinned vitals column painting over the decision panel on wide desktop, and a truncated LMS record discarding a good local backup). The items below were measured and are reported here because they need a decision rather than a patch.

**Needs a technical decision**

1. `cmi.suspend_data` peaks at about 3,130 characters against the 4,096 that SCORM 1.2 guarantees - 76% of the budget, measured over six practice-and-final cycles by a learner who answers everything correctly. A failing learner peaked at 2,427. There is no guard: if a host ever truncates the string, the learner now falls back to the local copy on the same device, but loses progress when they move device. Options: trim `seen` and `hist` before saving, or accept the risk and record the measurement.
2. `state.weak` is written on every submission and persisted in that same budget, but nothing reads it. `state.focus`, which drives targeted practice, is a separate and correct mechanism. Removing `weak` would free roughly 200 characters and remove a misleading field. It changes the shape of saved state, so it is flagged rather than done.

**Needs an educator decision** (these repeat items already raised on 8 December, now with measurements)

3. `y-oxygen` and `y-oxygen2` read "needs oxygen to keep SpO2 at 94% or above" while the GREEN floor is 95%. Confirmed as the only two cases using that wording. A learner reading carefully will see a target below the GREEN threshold.
4. The "acute infection with final RR > 22/min" YELLOW discriminator can never change an outcome: any final RR of 23 or more is already YELLOW on the physiology bands. `g-inf22` correctly tests the boundary at exactly 22, which is GREEN. The rule is not wrong, but it never decides a case, so learners cannot see it work.

**Minor, for whenever the file is next opened**

5. The folding section headers on phones are `<button>` elements rather than a button inside a heading, so a screen-reader user navigating by heading does not find "Patient information". The decision section already uses a heading.
6. Folded sections reopen on the next patient. Defensible either way; worth asking learners.

## 8 December 2026 - Practice first and a strict skills gate

The user asked for the learner to start directly with practice, with no guided-practice stage, and for the final check to open only once every skill is acquired. Both are implemented. This reverses the earlier user decision "Keep guided practice..." recorded in `AGENTS.md`, which is now marked superseded there.

The two technical items raised in the test pass are closed: `state.weak` is removed, and `suspend_data` now sheds history and the seen-patient list before it can cross the 4096-character SCORM 1.2 limit, never shedding answers.

**Raised by this change, for trials:** a learner who answers correctly from the start now never sees the pathway walked, because the guided steps only appear after two wrong answers in a row. The clinical prompt on the first three practice patients and the "How it works" walkthrough are the only other scaffolding. If first-timers struggle, the cheapest fix is to make the first practice patient guided, which is a one-line condition in `draw()`.

Clinical items 3 and 4 from the test pass (the 94% oxygen wording and the redundant RR>22 discriminator) are unchanged and still need an educator decision.

## 9 December 2026 - The post-treatment rule moved out of the walkthrough

The user judged that the walkthrough slide *Use the second set of vitals* gave away the answer. It did: the guided pathway's first question asks which set decides acuity, it can only be answered once per learner, and the six trend-trap cases exist so that a learner notices the difference between the arrival set and the post-treatment set for themselves. The slide is removed.

The rule now appears as a second **Practice reminder** in the quick reference: "Acuity is decided on the post-treatment set of vital signs. The set taken on arrival shows how the patient was found." It was kept out of the Golden rules deliberately, because that list represents the draft V3.1 poster and this sentence is activity guidance, not poster text.

**For educator review:** this is new learner-facing wording that states a V3.1 rule. It restates what the case explanations, the trend notes and `whyNot()` already say, and no scoring, threshold or discriminator changed, but it should be read alongside the other draft copy at sign-off.

**For trials:** a learner who never opens the quick reference and answers the guided question correctly first time will now have reasoned it out rather than been told. A learner who gets it wrong is corrected in the guided step as before. Watch whether first-timers find the distinction at all; if too many miss it, the reminder is the place to make it more prominent, not the walkthrough.

## 9 December 2026 - The standing GREEN caveat is off the patient screen

The user asked for the GREEN matrix-category notice to be removed. It was shown under the treatment section on every patient, before any decision had been made, and on RED and YELLOW patients as well as GREEN ones.

This touches **F04** ("GREEN boundary readings can still be concerning; make clinical judgment clear"). The response to F04 is **not** withdrawn, it is relocated to where it applies:

- `dispExplain()` still tells the learner, in the feedback after a GREEN answer, that "GREEN is the matrix classification, not confirmation that the patient is safe for non-conveyance. Consider Treat & Refer only after the applicable eligibility checks, full assessment and clinical judgment."
- The exemption wording and the per-case explanations are unchanged.
- The quick reference still carries it as a practice reminder.

Two checks guard it: the patient screen must carry no `.matrix-note`, and the feedback wording must survive.

**For educator review:** F04 was instructor feedback, and this changes when the caveat is seen, not whether. If an educator wants it visible before the decision rather than after it, that is a one-line restore; say so at sign-off.
