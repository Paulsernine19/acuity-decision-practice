# Acuity practice activity handoff

Last updated: 8 December 2026, Asia/Qatar.

This repository contains the HMCAS Adult Acuity Decision Process V3.1 draft practice activity. `index.html` is the editable source: its CSS, case bank, monitor, scoring, navigation, and feedback are in one file. Images are in `assets/`.

## Agreed learning purpose

Learners see a poster and explanatory video before this activity. Here they apply the matrix, select acuity and the deciding finding, choose the next step, and receive feedback. Keep the guided introductory patient, independent 10-patient final check, targeted practice, and retries. The existing final pass rule remains 9/10 fully correct, no under-triage, and no unsafe Treat & Refer.

The user excluded the helicopter comment. They also asked to stop packaging for Rise until local changes are reviewed. Do not regenerate ZIPs without their request. ZIPs already in `output/` are historical and do not include all current source changes.

## Instructor feedback source

[Cpg update feedback](https://docs.google.com/spreadsheets/d/1Q-m44JcqTTCnEDclBtzRfvaPjF48bY2mNDzLRmDQcdA/edit), `Feedback!A1:K15`, read on 6 December 2026. Twelve feedback entries were present, dated 5–6 December. The other tab, `Sheet1`, was empty in the inspected range. Feedback was read-only; no sheet statuses were changed. See `FEEDBACK-TRACKER.md` for individual dispositions.

## Current changes and rationale

- **A first-time learner is walked through before meeting a patient.** The first-time cover carries a single button, which opens the five-slide walkthrough; finishing it starts practice. There is deliberately no way past it from the cover, but every slide keeps a Skip link. The slides cover the call, reading the whole patient record, the pathway (RED, then YELLOW, then vital signs, higher acuity winning), the three decision questions, and how practice leads to the final check. Edit them at `const SLIDES=[`.
- **The walkthrough deliberately does not say which set of vital signs decides acuity.** A slide that did was removed on 9 December: the guided pathway asks that as its first question and it can only be answered once, so stating it beforehand pre-answered the item and turned the six trend-trap cases into recall. The rule is instead a **Practice reminder** in the quick reference, so a learner can look it up without being handed it. It is kept out of the Golden rules on purpose, because that list is draft V3.1 poster content. Two suite checks hold this in place: no slide may mention the second set or Set 2, and the reminder must stay findable in `refHTML()`.
- **The phone encounter is one scrolling page with two folding sections.** Patient information and Vital signs fold; Your decision does not, because it is the action rather than reference material. The fold headers are deliberately **not sticky**: when they were, they sat over the first 54px of their own section and a tap on the top edge of the monitor's SET 1 / SET 2 tabs collapsed the vitals section instead of switching set. The sticky chip bar above, with its scrollspy, is what tells the learner where they are. A suite check holds this: no fold header may be the topmost element over a set tab at any scroll position.
- **A folded section shows a summary line.** Patient: age, sex and complaint. Vitals: "Two sets - on arrival and post-treatment", with no reading quoted, because naming a value would hand over the set question. Built in `initCaseViews()` and passed to `makeFold(id,label,foldable,sub)`.
- **The decision panel is a viewport tall on purpose** so the Decision chip can bring it to the top of the screen, and it must stay borderless and background-free in that state or the scroll room is drawn as a large empty box.
- **There is no standing GREEN caveat on the patient screen.** It was removed on 9 December at the user's request. The caveat reaches the learner through `dispExplain()` in the feedback after a GREEN answer, and through the quick reference. Two checks guard this: the patient screen must carry no `.matrix-note`, and the feedback wording must survive.
- **The journey is practice, then the final check.** There is no separate guided-practice stage: the cover, the walkthrough and the home card all start practice. The guided pathway still opens inside practice after two wrong answers in a row, and the clinical prompt is offered on the first three practice patients. The final check opens only when all seven skills are mastered; a previous attempt does not unlock it. This reverses an earlier recorded decision and is marked as superseded in `AGENTS.md`.
- `suspend_data` is kept under the 4096 characters SCORM 1.2 guarantees. Over 3900 the record sheds older history, then the seen-patient list, then the rest of the history; results, queue, mastery and best scores are never dropped and localStorage keeps the full copy.

- The cover eyebrow reads "Adult Acuity Decision Process Course" and the footer reads "E-learning Section 2026". The user asked on 8 December for the "V3.1 draft" marker and the amber "Simulated patients - not for clinical use" chip to be removed from the cover. **The content is still the draft V3.1**: only the cover label changed. The simulation warning now appears on the monitor ("SIM", "Illustrative traces - not a recorded ECG", "Simulated observations", "Training display only") and in the quick reference's draft note, not on the opening slide.
- The opening slide and the home screen follow two layouts the user supplied on 8 December. The cover has a header row with the logo, a hairline divider and "Training Department"; a bordered version chip; a one-sentence subheading; a three-item feature row with line icons; and an amber "Simulated patients &middot; not for clinical use" chip. The home card has a green status pill above the title, a slim progress bar in place of the ring, and icons on the two links. **The green is `#15803d` rather than the brighter green in the references**, because white on that green is about 2.3:1 and fails WCAG AA even for large text, while `#15803d` is about 5.0:1. Below 520px the "Training Department" label is hidden so it cannot collide with the display controls.
- Learners still meet the poster and the video before this activity, but the opening and walkthrough no longer say so: the user asked for the sequence to be dropped from the learner-facing copy because the order is clear from the surrounding course. The intro eyebrow names the standard and version instead, and the slide carries a footer with the draft/simulated/not-for-clinical-use warning. Practice and retries are intentional.
- Patient-facing headings use “Read the patient information” and “History and assessment findings.” Hints also refer to patient information and treatment.
- `g-head` now describes the cupboard-door impact, a small intact-skin forehead swelling, tenderness, negative symptoms, GCS/neuro assessment, and anticoagulant status. It has an explicit treatment/management section for a cold pack, reassessment, and a scenario-specific decision not to insert an IV. These additions are draft fictional details requiring instructor approval, not general treatment advice.
- `managementHTML(c)` renders an optional `c.management` array on the active patient screen, past-case review, and compact record. Only `g-head` currently uses this new field. Other cases retain their existing combined record content; they have not all been clinically rewritten.
- GREEN is explained as a matrix category, not proof that a patient is clinically well or suitable for non-conveyance. The reminder appears with patient information, in the quick reference as a separate practice note, and in relevant disposition feedback. Matrix thresholds were not changed.
- On wide desktop screens (1200px viewport and above), the case and monitor sit side by side and the decision panel spans the full row beneath them. Guided steps and questions can sit side by side; review answers use three columns. Phones remain stacked. Case copy is larger.
- The monitor is a CSS rendering of a LIFEPAK 15 **screen** built against five user-supplied reference photographs: warm grey bezel with brass screw heads, black screen, status strip, numeric channels down the left and traces to the right, with NIBP under the numeric column as on the real device. The user asked for the hardware keys to be removed because none of them do anything and they distract from the readings, so the therapy column, soft keys, printer drawer and speed dial were deleted along with their CSS. The only controls are the observation-set tabs and the animation pause. **The reference shows CO2 with a numeric EtCO2 value and a capnography trace, and that was deliberately not copied**: there is no EtCO2 field in `v`/`v1`, and inventing one across 115 cases is an educator decision, not a drawing decision. The third channel stays RESP, carrying the real respiratory rate. The reference energy readout "200J" was replaced with "THERAPY OFF" so nothing implies a working defibrillator.
- The monitor also shows the mean arterial pressure in brackets under the fraction. `trainingMAP(sys,dia)` is `dia + (sys - dia) / 3`, rounded. It is computed from the synthetic diastolic, so it is a simulated display value with the same standing as `trainingDBP()` and the same need for educator sign-off. It is outside `v`/`v1` and has no effect on scoring.
- Full BP is shown as systolic/diastolic on the monitor, compact strip, and past-patient table. `trainingDBP(sys, explicit)` returns an approved explicit value when provided, otherwise a deterministic synthetic display value. It is not an estimate to use clinically. `c.bp={1:arrivalDBP,2:postTreatmentDBP}` permits educator-approved overrides. Systolic remains the only BP input to acuity scoring.
- The numeric count-up effect skips the composite BP value so it cannot erase the diastolic element.
- **Phones and tablets below 1024px show the whole encounter on one page.** "Patient information" and "Vital signs" fold behind sticky headers; the decision does not fold, because it is the action rather than reference. The three chips at the top scroll to a section and unfold it, and a scroll listener marks the current one. This replaced the Patient / Vitals / Decision tabs on 8 December at the user's suggestion. **Not yet tried on a physical phone**: sticky headers and `100dvh` behave differently in iOS Safari.
- Short phone onboarding screens allow natural scrolling and keep Continue from shrinking. Following the navigation revision, both embedded and standalone phone/tablet encounters use Patient / Vitals / Decision views in document flow instead of the original fixed bottom drawer.
- Earlier embed work removed width caps inside iframes, added compact opening screens/height-constrained dialogs, avoided taking over browser Back inside an iframe, and added Rise's completion message after a passing final check. This source support remains; it does not imply current Rise hosting has been verified or that numeric scores are sent through the completion message.

## Code map

Search these anchors in `index.html` rather than relying on line numbers:

| Anchor | Responsibility |
| --- | --- |
| `Instructor review: readable case copy` | Latest desktop layout/readability rules |
| `LIFEPAK 15-style training screen` | Bezel, screen and channel layout |
| `makeFold`, `toggleFold`, `syncSection` | Folding sections and chip tracking on phones |
| `Cover and home, rebuilt to the user's reference layouts` | Final CSS layer for the opening slide and home card |
| `function resetAll`, `resetDisarm` | Reset in Display &amp; help, with its arm-then-confirm step |
| `const RANGE`, `function phys` | Existing draft V3.1 physiology bands |
| `D('g-head'` | Reviewed head-injury case |
| `function make` | Randomised encounter values and expected answers |
| `trainingDBP`, `bpText` | Display-only diastolic handling |
| `managementHTML` | Optional separate treatment section |
| `monitor`, `mBox`, `monTab`, `svVals` | Full monitor and compact observations |
| `SLIDES`, `onboard`, `obFinish` | Walkthrough and entry to guided practice |
| `draw`, `guideHTML`, `qGo`, `submit`, `summary` | Encounter, decisions, feedback, final result |
| `SCORM` | Existing standalone SCORM 1.2 integration and local persistence |
| `notifyRiseComplete` | Parent completion signal on a passing final check |

## Verification and limits

Run `node scripts/verify-activity.cjs`. The script uses Chrome DevTools through a local pipe; it requires no downloaded npm packages. Set `CHROME_PATH` for a different Chrome/Edge installation. It writes `output/local-review/verification.json` plus screenshots. A separate disposable Chrome profile prevents changes to the user's browser profile.

The checks cover the 402×404 embedded layout, all onboarding steps and reachable Continue buttons, opening a guided patient, draft head-injury treatment presentation, BP elements, submission and review, desktop decision layout, case-bank acuity stability over repeated generation, and unchanged boundary classifications. Expanded workflow checks also exercise pass/fail final results and entry to targeted practice; consult the latest JSON for the actual successful run.

The completed run is preserved in [verification-2026-12-06.json](verification-2026-12-06.json), including the source SHA-256. It also checks that all four short-screen illustrations avoid their headings and that standalone phone onboarding step 2 can scroll its Continue button into view. Review screenshots in `output/local-review/`: `desktop-patient.png`, `desktop-decisions.png`, `phone-monitor.png`, `phone-onboarding-step-2.png`, and `phone-standalone-step-2.png`. They were visually inspected; the first review exposed an illustration overlap, which was corrected and retested.

The reported physical iPhone freeze has not been reproduced on an actual iPhone. Passing desktop Chrome checks is evidence of local behavior, not a Safari or hosted Rise sign-off. Do not label the issue universally fixed. Playwright installation was unavailable because npm network access was refused; the installed Chrome fallback was used.

## Navigation revision implemented after feedback

The user requested all recommendations in NAVIGATION-PLAN.md. The source now uses explicit Continue for each answer and a separate Submit decision action. Confidence is an editable choice and never submits by itself. Missing answers show inline guidance; Back and review Change retain selections. Keyboard number keys select confidence only; Enter deliberately continues/submits when no button owns the key event.

On phone/tablet widths up to 1023px, Patient, Vitals and Decision are labelled workspace buttons. They switch existing DOM panels rather than rebuilding the encounter, preserving answer state, confidence, selected observation set and per-view scroll positions. The view switcher remains sticky within the document; `overflow-x: clip` on the encounter body avoids an accidental scroll container that previously prevented sticky positioning. Action controls are inline below 500px height to avoid covering short screens. On desktop, all panels remain available and the decision panel spans both columns on wide screens.

The opening primary action starts guided practice directly; the four-screen walkthrough is optional. An incoming-call overlay is shown once per saved activity journey; subsequent calls are presented inline with location and complaint. The guided introductory patient itself is retained. Help during a case opens a dismissible dialog instead of leaving the current case. Display/help groups text size, contrast, animation pause and instructions. Quick reference remains directly accessible when allowed; it remains unavailable during an unfinished final check.

The decision area shows age/complaint context and a link indicating which observation set is selected. Current question labels are separate from patient-count progress. RED/YELLOW transport assignment remains automatic and explained on review. After submission, brief feedback is shown with expandable rationale; final-check feedback remains delayed until results. One primary action continues to the next patient or results. Old drawer/duplicate Next controls are hidden for the revised workspace.

The source changes do not alter clinical thresholds, case selection, mastery logic, pass criteria or draft clinical review requirements. Navigation verification is preserved separately as `docs/verification-navigation-2026-12-06.json`; the original `verification-2026-12-06.json` is a historical pre-navigation report.

The completed navigation run passed with no uncaught page errors and a matching source SHA-256. It covers deliberate mouse/programmatic selection and actual keyboard events, state/scroll preservation, reference/help dialogs, single primary feedback action, full passing/failing finals, targeted-practice entry, all 114 cases over 20 generations, and submit reachability at 320×568, 736×414 and 402×404 with larger text. This uses desktop Chrome viewports, not physical-device emulation or a hosted Rise course. One earlier final capture timed out; the runner now brings its tab to the front and allows 30 seconds for screenshot capture, and the complete suite succeeded after that adjustment.

Current preview files under `output/local-review/`: `phone-opening.png`, `phone-patient.png`, `phone-monitor.png`, `phone-decision.png`, `phone-review.png`, `phone-feedback.png`, `desktop-patient.png`, `desktop-decisions.png`, and `desktop-review.png`. These reflect the revised navigation and supersede the earlier screenshot set. They are generated review aids and are not committed; rerun the script to regenerate them.

## Required next reviews

The [visual direction](VISUAL-DIRECTION.md) has now been implemented locally at the user's request. The background is neutral, major surfaces use subtle borders and smaller radii, assessment entries are flat separated rows, the patient header uses a compact neutral silhouette, and decisions use crisp selection states and solid-blue primary actions. The bundled Plus Jakarta Sans remains the common offline UI font; the monitor retains its specialist display styling. The opening keeps real ambulance photography with straightforward title treatment. Feedback, reference/help, dashboard and results surfaces use the same visual language, and confetti is no longer invoked. Navigation, case data and clinical scoring remain intact.

Visual verification is recorded separately in `docs/verification-visual-2026-12-06.json`; navigation-only and pre-navigation JSON reports are historical snapshots. Main palette contrast calculations are listed in VISUAL-DIRECTION.md and do not constitute a comprehensive accessibility audit. The generated `output/local-review/` screenshot set now reflects the visual revision; additional files include `desktop-opening.png`, `phone-results-pass.png` and `phone-results-practice.png`.

The [navigation plan](NAVIGATION-PLAN.md) is now implemented locally at the user's request. It retains the source examples and rationale. User/learner review and physical iPhone/Rise tests are still required before release.

1. User review of local desktop and phone presentation, especially the full-width decision panel.
2. Clinical educator approval of added `g-head` findings, IV wording, and synthetic/override diastolic values. Do not treat the synthetic DBP algorithm as clinical physiology.
3. Physical iPhone Safari check at the previously reported short viewport: opening, onboarding step 2, all Continue controls, arrival overlay, decision entry, submission, and Next.
4. Test larger-text preference, landscape, quick-reference scrolling, keyboard focus, and slow loading in the intended host before release.
5. Confirm whether other case records should be split into separate assessment/treatment sections. This pass adds the structure and applies it to the specifically reviewed head-injury case.
6. Only when requested, build a fresh Rise package from the reviewed source; test the uploaded block, padding/height, persistence, and completion behavior. A standalone SCORM package is a separate delivery route.

## Change tracking rules

Append substantive work to `CHANGELOG.md`. Update feedback status in `FEEDBACK-TRACKER.md` using “implemented,” “locally verified,” “pending instructor review,” or “pending host/device test,” rather than claiming completion from a code edit alone. Preserve source thresholds and the user's no-ZIP instruction.

## 8 December 2026 - Practice before the final check

The journey is now guided patient, then open practice, then the final check. `finalUnlocked()` requires all seven skills to be ready as well as the existing no-outstanding-targeted-practice condition; a learner who has already taken a final is exempt so nobody mid-journey is locked out. Open practice is served by the existing adaptive `nextPick()` and runs until the learner presses End practice, bounded by the case bank. Targeted practice after a failed final is unchanged, including its automatic stop.

The practice phase now has two presentations driven by whether `state.focus` is populated: "Practice / Practise until every skill is ready" before the first final, and "Targeted practice" afterwards. `phName()` and `phSub()` pick the labels; they replaced direct `PH[...]` and `STL[...]` lookups throughout.

Verified locally: 140 of 140 Chrome checks pass with no uncaught page errors and a matching source checksum (`verification-practice-gate-2026-12-08.json`). Educator sign-off, physical iPhone Safari and hosted Rise checks remain pending. No ZIP created.

## 8 December 2026 - Updated vitals criteria

The user supplied an updated vitals table and asked for the activity to match it, which supersedes the earlier instruction to preserve the draft V3.1 bands. `RANGE` and `phys()` now carry: RR 12-22 / 9-11 or 23-34 / <=8 or >=35; SpO2 >=95 / 86-94 / <=85; HR 55-110 / 36-54 or 111-159 / <=35 or >=160; systolic 105-170 / 81-104 or >170 / <=80; temperature 36.0-38.5 / 32.1-35.9 or >38.5 / <=32.0; RBS 4.0-14.9 / <4.0 or >=15.0, with no RBS-only RED. Discriminator logic, the six scoring vitals, the score/pass rule and exemption handling are unchanged.

The boundary cases in `PSTORY` were re-pointed onto the new edges, and companion observations that the new bands had pushed out of GREEN were brought back in, so each boundary case still turns on a single value. RR gained a low YELLOW band, so the bank is now 115 cases. Three discriminator cases (`y-sepsis`, `y-mag`, `t-fever`) had their observations corrected for the same reason.

See the change log for the three items raised for clinical review: the acute-infection discriminator is now redundant with the RR band, the oxygen discriminator still says 94%, and five cases have more than one finding at the deciding level. The verification guard now asserts both sides of every band edge, so an accidental drift fails the suite. 126 of 126 checks pass; report `verification-vitals-2026-12-08.json`.

## 8 December 2026 - Review fixes

Three defects found while reviewing the 6-8 December work were corrected. The decision header shows `1 of 3` again instead of repeating the question heading, so progress through the decision is visible with `.qdots` hidden. The home screen links are left-aligned with the rest of that screen, and the three overlapping `.dash-lite .dash-links` declarations were merged into one. `state.callIntroduced` is reset when a new journey starts at the guided patient, so the arrival call returns after "Start again from the first patient" or a later retake; previously the flag persisted in local storage and `suspend_data` and the overlay appeared once per device, ever. It still does not repeat when a new phase begins inside one journey, which the existing checks assert.

Verified locally: 125 of 125 Chrome checks pass with no uncaught page errors and a matching source checksum (`verification-review-fixes-2026-12-08.json`). Two checks were added for the arrival introduction. Desktop home and phone decision screenshots were inspected. No clinical behaviour changed; educator sign-off, physical iPhone Safari and hosted Rise checks remain pending. No ZIP created.

All work up to this point is now committed on the branch `instructor-feedback-and-visual-revision`. Before this it existed only in the working tree. The published Netlify site still serves the 5 December build until this branch is merged and pushed.

## 8 December 2026 - Intro slide reference implementation

The intro now follows the user-supplied photographic hero reference: full-slide existing ambulance photograph, dark overlay, top logo/display controls, white lower-left title, rounded start button and a bottom hairline. Learning-purpose copy and optional walkthrough remain. Narrow/short screens permit document scrolling. No clinical logic or ZIP changed. Final local Chrome verification passed, including full practice/pass/fail/targeted-practice workflows and unchanged scoring checks, with no uncaught page errors. Desktop and short-phone opening screenshots were visually inspected. Source-matched report: `docs/verification-intro-2026-12-08.json`; preview: `output/local-review/desktop-opening.png`. Physical iPhone Safari, hosted Rise and existing clinical sign-off remain outstanding.

## 8 December 2026 - Dashboard photo treatment

Implemented the user-requested full-screen ambulance photograph on the returning-learner home. Existing button positions/order are retained, with white text, a dark progress surface and rounded primary/outlined secondary controls consistent with the intro. Local Chrome verification passed with no uncaught page errors and a matching source checksum (`docs/verification-dashboard-2026-12-08.json`). Desktop and short-phone screenshots were visually reviewed; the progress title and Display & help control were corrected after the first capture. Preview: `output/local-review/desktop-dashboard.png`. Clinical behavior is unchanged; existing clinical approval, physical iPhone Safari and hosted Rise checks remain pending. No ZIP created.

## 8 December 2026 - Dashboard visual polish

Implemented the requested professional visual refinement: generous header/content spacing, larger headline, restrained dark card, clear white primary action, quieter secondary text links and consistent outlined utility controls. Full-screen photo and control arrangement are retained. Locally verified: all 123 Chrome checks passed with no uncaught page errors and a matching source checksum. Desktop and short-phone screenshots were visually inspected; short screens scroll naturally. Report: `docs/verification-dashboard-polish-2026-12-08.json`. Clinical behavior is unchanged; educator sign-off and physical iPhone Safari/host checks remain pending. No ZIP created.

## 8 December 2026 - LIFEPAK 15 monitor and intro slide revision

Rebuilt the monitor chassis in CSS against the user’s five reference photographs, removed the poster/video sequence from the learner-facing copy, and applied the remaining recommendations from the visual critique: a sticky vitals column at 1200px and above, width caps on the decision controls, a vertically centred returning-learner home with a different crop of the shared photograph, distinguishable pass/fail result chips, and a tinted patient-identity badge. The neutral silhouette and its guard check are unchanged.

**Open question for the educators:** the reference monitors display an EtCO2 number and a capnography waveform. This activity has no EtCO2 data and none was invented. If a CO2 channel is wanted, a value per case has to come from the educators.

Verified locally: 140 of 140 Chrome checks pass with no uncaught page errors and a matching source checksum (`verification-monitor-and-visuals-2026-12-08.json`). Desktop and phone screenshots were inspected. Clinical behaviour is unchanged; educator sign-off, physical iPhone Safari and hosted Rise checks remain pending. No ZIP created.

## 8 December 2026 - Monitor screen only, with MAP

At the user’s request the decorative LP15 hardware was removed; the screen, bezel and labels remain. NIBP moved into the numeric column under HR, SpO2 and RR to match the device, with TEMP and RBS beside it. The mean arterial pressure is shown in brackets under the fraction.

**For clinical review:** MAP is derived from the synthetic diastolic and carries the same caveat as `trainingDBP()`. It is display only and outside the six scoring vitals.

Verified locally: 140 of 140 Chrome checks pass with no uncaught page errors and a matching source checksum (`verification-monitor-screen-2026-12-08.json`), plus layout measurements from 1440px down to 320px with no overflow. Educator sign-off, physical iPhone Safari and hosted Rise checks remain pending. No ZIP created.

## 8 December 2026 - Author reset

Open the activity with `?reset=1` in the address and Display &amp; help gains a "Reset and start over" item. It clears saved progress and the seen-cover flag locally, blanks `cmi.suspend_data` and returns `cmi.core.lesson_status` to `incomplete` in the LMS, then reloads so the next screen is the cover. Display preferences and feedback notes are kept.

**It is not a learner feature.** Without the flag `DEVRESET` is false and the item is not rendered at all, so learners in Rise or on Netlify never see it. If it is ever wanted for learners, it needs a confirmation step first: one stray tap would destroy a completed final check.

Verified locally: 148 of 148 Chrome checks pass with no uncaught page errors and a matching source checksum (`verification-author-reset-2026-12-08.json`). Eight of those checks cover the reset. No clinical behaviour changed. No ZIP created.

## 8 December 2026 - Reset opened up to everyone

The `?reset=1` gate was removed at the user’s request: "Reset and start over" now sits in Display &amp; help on every screen for every learner. Because it is destructive and always one tap away, it arms rather than fires: the first select turns it red and relabels it "Erase your progress? Select again", and only a second select within six seconds erases anything. Closing the menu cancels it.

**If it should go back to being author-only**, restore the `DEVRESET` constant reading `/[?&]reset=1(&|$)/` from `location.search` and wrap the menu item in it. The confirm step can stay either way.

**Note for anyone writing tests or docs:** the last item in the Display &amp; help menu is now Reset, not How it works. One existing check had targeted that menu by position and had to be made explicit.

Verified locally: 150 of 150 Chrome checks pass with no uncaught page errors and a matching source checksum (`verification-reset-for-all-2026-12-08.json`). No clinical behaviour changed. No ZIP created.
