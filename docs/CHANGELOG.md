# Activity change log

## 9 December 2026 - Phone fold fixes, and the GREEN banner comes off the patient screen

The user asked for the GREEN matrix-category notice to go, and reported that the folding sections look wrong on a phone. Both checked on a 390x844 phone viewport.

**The GREEN notice is off the patient screen.** It read "Use the whole assessment. GREEN is a matrix category, not a declaration that the patient is clinically well or suitable for non-conveyance." It sat under the treatment section on **every** patient, including RED ones, before the learner had decided anything. The caveat itself is not lost: `dispExplain()` still says it in the feedback after a GREEN answer, which is where it bears on the decision, and the quick reference still carries it as a practice reminder. A new check asserts the feedback wording survives, so it cannot be dropped by accident.

**Three real defects on the phone, all measured.**

1. **The fold header was stealing taps from the monitor.** It was `position:sticky; top:90px`, so once the page scrolled it sat on top of the section it heads. `elementFromPoint` over the top of the SET 1 / SET 2 tabs returned the fold header, not the tab: **a tap on the upper edge of a set tab collapsed the whole vitals section instead of switching set**, on the one control the whole exercise turns on. It also hid the first two rows of the history table. The header is no longer sticky. Nothing is lost by that: the chip bar above is still sticky and its scrollspy still names the section being read.
2. **The decision panel drew a 1px border around 294px of nothing.** The panel is given a viewport of `min-height` so the Decision chip can scroll its section to the top; `background` and `box-shadow` were cleared for that state but the border was not, so the scroll room appeared as a large empty box under the card. Border removed; the spare height is now plain page background.
3. **The two section-jump buttons were invisible.** `Review vital signs` and `Make decision` were `.ghost`: white fill, **0px border**, on a near-white page. They now carry a 1.5px edge and the link blue.

**Folded sections now say what is inside them.** A folded section showed only its name, so folding discarded every clue about the patient. The header carries a second line while shut: the patient section shows age, sex and complaint; the vitals section shows "Two sets - on arrival and post-treatment". The vitals summary deliberately quotes **no reading**: which set decides acuity is the learner's call, not the summary's.

Checks are now 194. Four are new: no fold header may park over the monitor set tabs at any scroll position, a folded section must still identify the patient and the two sets, the decision scroll room must not be drawn as a bordered box, and the jump buttons must have a visible edge. **Both defect checks were proven against the old code**: the tap-theft check fails with the sticky header restored, and the empty-box check fails with the border restored.

Verified: 194 of 194 local Chrome checks pass, no uncaught page errors, matching source checksum, 115 of 115 cases scoring as expected. Report: `verification-phone-folds-2026-12-09.json`. Measured on a 390x844 phone viewport in desktop Chrome, which is not a physical iPhone and not the Rise host. Physiology, discriminators, scoring and the 9-of-10 pass rule are unchanged. No ZIP created.

## 9 December 2026 - The walkthrough no longer gives away which set of vitals decides acuity

The user asked for the *Use the second set of vitals* slide to be removed because it hands over the answer. It does, and the removal is right.

**What it was pre-answering.** The guided pathway's first question is *"Which set of vital signs decides acuity?"*, and it is a one-shot item: answer it once and `state.setsOk` stays true for the rest of the activity. A slide in the walkthrough that states the answer is not a hint, it is the answer, given before the question is asked. It also flattens the six trend-trap cases (`t-asthma`, `t-fever`, `t-faint`, `t-back`, `t-dizzy`, `t-pale`), which are built so that the arrival set and the post-treatment set point at different acuities. Those cases are meant to be the moment a learner notices the distinction. Being told first turns them from reasoning into recall.

**The walkthrough is five slides again**: Take the call, Read all the patient information, Work down the pathway, Make your call, Practise then the final check. The counters are derived from `SLIDES.length`, so nothing else had to change.

**The rule is still available, just not volunteered.** Removing the slide would otherwise leave the rule reachable only as a correction after a wrong answer: it is in each case's explanation, in the trend note, in `whyNot()` ("Acuity uses the post-treatment set"), and in the guided step - all of them after the fact. It is **not** in the quick reference's Golden rules, and it is not being added there: that list is draft V3.1 poster content and adding a rule to it would misrepresent the poster. It has instead been added as a second **Practice reminder** in the quick reference, beside the existing GREEN reminder, which is explicitly activity guidance rather than poster text. A learner who wants the rule can look it up; nobody is handed it. The quick reference is already locked during an unfinished final check, so this cannot weaken the assessment.

Checks are now 188: the slide-coverage check no longer requires a second-set slide, and two new ones assert that no slide mentions the second set or Set 2, and that the post-treatment rule is findable in the quick reference. The count fell from 190 because the per-slide loop lost one slide's four checks while three checks replaced one.

Verified: 188 of 188 local Chrome checks pass, no uncaught page errors, matching source checksum, all 115 cases still scoring as expected. Report: `verification-no-set-giveaway-2026-12-09.json`. Physiology, discriminators, scoring and the 9-of-10 pass rule are unchanged. The new Practice reminder is activity wording, not clinical content, but it states a V3.1 rule and should be read by an educator with the rest of the draft copy. No ZIP created.

## 9 December 2026 - The walkthrough is the first run, and it now teaches the pathway

With the guided patient gone, a first-time learner was being dropped straight onto a patient with nothing but an optional "How it works" link. The user asked for the walkthrough to be shown at the start and made clear to a newcomer. Both done.

**It is now the first thing a new learner does, and the only thing.** The cover carries one button, "Start &middot; show me how it works", which opens the walkthrough; finishing it goes straight into practice. At the user's request there is no second route past it on the cover. Skipping is still possible once inside: every slide keeps its Skip link, so nobody is trapped. Returning learners are unaffected: once the walkthrough has been seen the cover offers "Meet your first patient" as before.

**The slides carry what the guided patient used to teach.** Four became six, and one of the four was simply wrong: "Work through one guided patient, then practise until every skill is ready" described a stage that no longer exists, and its artwork still showed a stage of 1.

- *Take the call* - clearer about the Arrive on scene card appearing only on the first call.
- *Read all the patient information* - now names the treatment section and says sections fold away on a phone. (First written as "Read the whole patient", which read oddly and did not match the patient-facing heading "Read the patient information"; corrected on 9 December at the user's request.)
- *Use the second set of vitals* (new) - acuity is decided on Set 2, after treatment. This was the first thing the guided patient asked and nothing else taught it. **Removed later the same day: it gave away the guided pathway's first answer. See the entry above.**
- *Work down the pathway* (new) - RED, then YELLOW, then the vital signs; one finding at a level is enough and higher acuity wins. This is the pathway the guided steps walked.
- *Make your call* - now names all three questions. The old text mentioned only two, although the artwork showed three.
- *Practise, then the final check* - corrected to seven skills and an open practice run, and it says where help comes from: feedback on every answer, and the pathway opening step by step after two patients go wrong.

**The cover's feature row said "Guided practice".** It now reads "Seven skills to master".

Checks are now 190. New ones cover the first-time button opening the walkthrough, the skip route, the slides covering the second set and the pathway with no mention of a guided patient, a Skip link on every slide, the cover not advertising a guided stage, and the reset landing on the walkthrough cover. The walkthrough loop in the suite no longer hard-codes four slides.

Verified: 190 of 190 local Chrome checks pass, no uncaught page errors, matching source checksum. All six slides were reviewed at 402px with no overflow. Report: `verification-walkthrough-first-2026-12-09.json`. Physiology, discriminators, scoring and the 9-of-10 pass rule are unchanged. No ZIP created.

## 8 December 2026 - Practice first, a strict skills gate, and two storage cleanups

Four changes the user asked for after the test pass.

**The learner starts with practice. There is no separate guided-practice stage.** The cover's first button, the end of the walkthrough and the home card all begin a practice run. `STG` now lists two stages, Practice and Final check, and the dashboard's "START HERE" branch is gone. **This reverses the earlier decision recorded in `AGENTS.md` to keep guided practice as a stage**; that line is now marked superseded.

**What a first-time learner still gets.** The guided pathway was not deleted: it still opens inside practice when a learner gets two patients wrong in a row, and the clinical prompt is offered on the first three practice patients. What has gone is the one guided patient everybody used to walk through before anything else. **A learner who answers correctly from the start now never sees the pathway walked.** That is the direct consequence of the change, and worth watching in trials.

**The final check opens only when every skill is ready.** `finalUnlocked()` was `!need && (allMastered || a previous final attempt)`. It is now `allMastered`, full stop. A previous attempt no longer unlocks it, so after a failed final the missed skills are reset and have to be earned again before a retry.

**`state.weak` is gone.** It was written on every submission and persisted, and nothing read it. Targeted practice runs on `state.focus`, which is separate and unaffected.

**`suspend_data` now has a budget.** SCORM 1.2 only promises 4096 characters. `save()` packs the record and, if it exceeds 3900, sheds in order: older shift history, then the list of patients already seen (which only stops repeats), then the rest of the history. Results, queue, mastery and best scores are never dropped, and localStorage always keeps the full record. Measured: a realistic heavy record is about 1,566 characters and sheds nothing; a deliberately absurd one with 90 results sheds history and seen and lands at 3,927, still inside the limit, with all 90 answers intact.

**The arrival call follows the journey.** It used to be reintroduced when the guided stage started. That reset now happens when practice starts on a fresh journey, so the dispatch card is not lost and does not repeat.

Checks are now 175. New ones cover: the cover starting practice, practice opening straight after the walkthrough, a fresh practice patient not being guided, one wrong answer not reopening the pathway, two wrong in a row bringing it back and handing over to the questions, the final staying locked one skill short, a previous attempt not unlocking it, every skill unlocking it, the weak field being absent from saved progress, and both suspend-data budget cases. One earlier check was wrong rather than the app: `#g0` only exists until a learner has answered "which set" once, so the guide is now detected by its container.

Verified: 175 of 175 local Chrome checks pass, no uncaught page errors, matching source checksum. Report: `verification-practice-first-2026-12-08.json`. Physiology, discriminators, scoring and the 9-of-10 pass rule are unchanged. No ZIP created.

## 8 December 2026 - Test pass: two defects fixed, several reported

The user asked for the activity to be tested and for feedback. Everything below was measured, not judged by eye. Two defects were found and fixed; the rest are reported in `FEEDBACK-TRACKER.md` because they are either clinical decisions or changes to saved-state shape.

**Fixed: the pinned vitals column covered the decision panel on wide desktop.** At 1200px and above the vitals column is sticky while the decision spans the row beneath it. The sticky column is a positioned element and the decision panel is `position:static`, so the monitor painted over the decision by 648x162px at 1440 and 534x144px at 1200 - hiding the "Next step" column and the BP caption sat on top of "Deciding finding". The decision panel is now `position:relative;z-index:2` and scrolls over the monitor. A paint test using `elementFromPoint` in the overlapping region guards it, and that test fails on the old code.

**Fixed: a truncated LMS record discarded a good local backup.** `SCORM.load()` read `cmi.suspend_data`, and if the string would not parse the whole function returned `null` - a fresh start - even though `localStorage` held a valid copy. SCORM 1.2 only guarantees 4096 characters of `suspend_data`, and an LMS that truncates hands back a non-empty string, so this is the expected failure, not a hypothetical one. Each source is now parsed separately and the local copy is used when the LMS copy is unusable. Two checks cover it, one of which fails on the old code.

**What was tested and found sound**

- All 115 cases answered correctly: every one scored correct, no page errors. The option generator never offers two answers at the deciding level, never fewer than four options, never a duplicate, and always includes the correct one (4,600 generated option sets).
- The pass rule behaves: 10/10 and 9/10 with an over-triage pass; one under-triage fails with 9/10; two wrong findings fail at 8/10; forced unsafe Treat & Refer is recorded as unsafe and not correct.
- Resume works. Four patients into a final check, a reload lands on the dashboard showing "Final check - Patient 5 of 10 - Continue", and continuing restores the same queue and all four results.
- The quick reference is correctly unavailable during an unfinished final check.
- No horizontal overflow and no touch target under 40px at 320, 360, 402 and 768px.
- No WCAG AA contrast failure on any resolvable text in the encounter, home or results screens.
- One `h1` per screen, no skipped heading levels, no duplicate ids, no unlabelled buttons, no dangling `aria-labelledby`/`aria-controls`, `lang="en"`, and reduced motion is honoured.

**Measured, reported, not changed**

- `suspend_data` peaks at about 3,130 characters of the 4,096 SCORM 1.2 guarantees - 76% of the budget, with no guard. The worst case for a failing learner was 2,427.
- `state.weak` is written on every submission and persisted, but nothing reads it. Removing it would free roughly 200 characters of that budget.

Verified: 162 of 162 local Chrome checks pass, no uncaught page errors, matching source checksum. Report: `verification-test-pass-2026-12-08.json`. No clinical behaviour, scoring or case content changed. No ZIP created.

## 8 December 2026 - One folding page on phones instead of three tabs

The user proposed showing the whole patient on one screen with sections the learner can open and close, in place of the Patient / Vitals / Decision tabs. Agreed and built. Desktop and tablets at 1024px and above are unchanged: they keep the side-by-side layout.

**Why this is better than the tabs for this task.** Naming the deciding finding means holding the vital signs and the history in mind at the same time. With tabs, the vitals are always behind a tab change at the moment the learner needs them, which is why the decision panel had to carry a duplicate vitals summary. On one page the learner can scroll between them, and nothing is hidden: a learner cannot reach the questions without passing the observations.

- "Patient information" and "Vital signs" fold. Each has a sticky header with a chevron and `aria-expanded`, so a learner can close a section once they have read it and shorten the page as they work.
- **The decision does not fold.** It is the action rather than reference material, and a learner who collapsed it would go looking for the questions. It gets a plain sticky heading instead of a button.
- The three chips at the top stay, in the same place, but they now scroll to a section rather than hiding the other two, and they unfold a section the learner had closed. A scroll listener keeps the current chip marked.
- Folding corrects the scroll by the amount the header moves, so collapsing a section does not throw the reader down the page.
- The decision section carries a minimum height of about one screen. Without it the page ended before the decision could reach the top, and the Decision chip appeared to under-scroll by around 360px. The spare height is page background below the card, not empty card.
- The panel's own "Vital signs" heading is now visually hidden on phones, because the fold header says the same thing. It stays in the page because the monitor is labelled by it.
- The forward buttons at the end of each section are secondary rather than primary now, so they do not compete with Submit on a page where everything is visible at once.

**Three defects found and fixed while building this**, all by measuring rather than by eye:

1. `document.body` also carries `data-case-view`, so `querySelector('[data-case-view="patient"]')` matched the body, not the chip. Chip selectors are now scoped to `.case-views`. The old suite only passed because the body never happened to hold the value being clicked.
2. A slice-based edit removed `showHelp()` along with the functions it was meant to replace. The verification suite caught it on the next run. It is restored, with its one sentence about revisiting Patient or Vitals rewritten for the new behaviour.
3. The first version chose the current chip by how much of each section was visible, which favoured whichever section was taller: standing in the decision lit the Vitals chip. It now picks the last section whose top has passed the reading line.

Checks are now 159. The two tab-specific ones were replaced: nine cover one page with every section present, the fold controls, the decision refusing to fold, folding and unfolding, jumping to a folded section, the scroll landing, the chip highlight following the reader, and folding not moving the header.

Verified: 159 of 159 local Chrome checks pass, no uncaught page errors, matching source checksum. Report: `verification-folding-sections-2026-12-08.json`. No clinical behaviour, scoring or case content changed. No ZIP created.

**Not verified**: this was measured in headless Chrome at 402px wide. It has not been tried on a physical phone, and sticky headers and `100dvh` are exactly the things that behave differently in iOS Safari. That check is still outstanding.

## 8 December 2026 - Cover copy: course name, no draft marker, new footer

Three changes the user asked for on the opening slide, all copy, none of them structural.

- The eyebrow chip now reads "Adult Acuity Decision Process Course". The version marker "V3.1 draft" is gone from the learner-facing cover. **The draft physiology, thresholds and logic are unchanged and are still the draft V3.1**; only the label on the cover has gone. The quick reference still says the poster content is from the draft V3.1 and should be checked against the approved version, and the source comments still name V3.1.
- The amber "Simulated patients &middot; not for clinical use" chip was removed, along with its icon constant and CSS. The feature row's trailing margin went with it so the slide does not end on empty space. **What still carries the simulation warning**: the monitor's status strip ("SIM", "Illustrative traces &middot; not a recorded ECG"), the labels above and below the screen ("Simulated observations", "Training display only"), and the quick reference's draft note. There is no longer a general not-for-clinical-use statement on the cover itself.
- The footer now reads "E-learning Section 2026" in place of "Hamad Medical Corporation Ambulance Service".

The chip was written as ""Adult Acuity Decision Process Course"" rather than the user's literal "adult decision process course", keeping "Acuity" because that is the name of the standard and of the activity's own heading. Easy to change if the shorter form was meant.

Verified: 150 of 150 local Chrome checks pass, no uncaught page errors, matching source checksum. Report: `verification-cover-copy-2026-12-08.json`. No clinical behaviour, scoring or case content changed. No ZIP created.

## 8 December 2026 - Cover and home rebuilt to the user's layouts

The user supplied two reference screens and asked for the opening slide and the home screen to match them.

**Cover.** The logo now sits in a header row with a hairline divider and "Training Department" beside it. The version eyebrow became a bordered chip over a darker plate so it holds up against the brighter parts of the photograph. The subheading was cut to one sentence. Below the buttons there is a new three-item row - guided practice, 10-patient final check, feedback on every answer - each with a line icon, and below that an amber chip reading "Simulated patients &middot; not for clinical use". The two display controls at top right are now one joined pill rather than two separate circles. The footer carries the organisation name alone.

**Home.** The card's eyebrow was lifted out of the text block and is now a green pill above the title. The progress ring was replaced with a slim bar, which reads at a glance and survives the narrow column better. The primary button sits on the right of the card on desktop and spans the full width on phones. "View progress" and "How it works" gained icons.

**The green is `#15803d`, not the brighter green of the references.** White on the reference's green is about 2.3:1, which fails WCAG AA even for large text; `#15803d` is about 5.0:1 and passes at every size. Everything else follows the references.

Two defects found and fixed during the work: an earlier rule left `.dash-lite .dash-hero` with a two-column grid template, so the new eyebrow overlapped the title until the template was reset; and on phones the "Training Department" label collided with the display pill group, so below 520px the label is hidden - the logo names the service and the footer repeats it in full.

The suite's `.dash-hero>button` selector no longer matched, because the button moved inside `.dh-main`; four occurrences now use `.dash-hero button.primary`.

Verified: 150 of 150 local Chrome checks pass, no uncaught page errors, matching source checksum. Report: `verification-cover-home-redesign-2026-12-08.json`. No clinical behaviour, scoring or case content changed. No ZIP created.

## 8 December 2026 - Reset opened up to everyone

The user asked for the reset to be available to all, for now. The `?reset=1` gate is gone and `DEVRESET` with it: "Reset and start over" is in Display &amp; help on every screen for every learner.

**It now asks before erasing, which the author-only version did not need.** A learner who has just passed the final check is one tap from losing it, so the first select only arms the control: it turns red, relabels to "Erase your progress? Select again", and nothing is deleted. A second select within six seconds performs the reset. The arming lapses on its own after six seconds and is cancelled if the menu is closed, so a stray tap costs nothing. The button carries `aria-live="polite"` so the change of label is announced rather than silently swapped.

What the reset does is unchanged: clears `patientSideV32` and `patientSideSeenIntro`, blanks `cmi.suspend_data`, returns `cmi.core.lesson_status` to `incomplete`, commits, reloads to the cover. Display preferences and feedback notes are kept.

**One regression the suite caught.** "Help opens without losing answers" clicked `.aa-pop button:last-child`, which was How it works and is now Reset, so the test armed the reset instead of opening help. The selector now targets the help button explicitly. Worth noting for people too: the bottom item of that menu has changed, so muscle memory will land on Reset. It is separated by a rule and coloured as a warning, and the confirm step is what makes that safe.

Checks are now 150. The reset ones were rewritten for the new behaviour: offered on a plain URL, starts at rest, first select arms without erasing, closing the menu cancels it, then the second select clears progress, forgets the cover, keeps preferences and lands on the cover with the first-time start button.

Verified: 150 of 150 local Chrome checks pass, no uncaught page errors, matching source checksum. Report: `verification-reset-for-all-2026-12-08.json`. No clinical behaviour changed. No ZIP created.

## 8 December 2026 - Author reset

The user asked for a reset they can use while reviewing, which returns to the cover slide. It is deliberately **not** visible to learners: the page has to be opened with `?reset=1` in the address for it to exist at all.

- `DEVRESET` reads the flag once at load. When it is set, `aaMenu()` adds "Reset and start over" to the Display &amp; help dropdown, below a rule, in a warning colour. That dropdown is in the top bar on every screen, so the reset is always one click away.
- `resetAll()` removes `patientSideV32` and `patientSideSeenIntro` from local storage, blanks `cmi.suspend_data`, sets `cmi.core.lesson_status` back to `incomplete`, commits to the LMS, then reloads. The reload re-initialises from empty storage, which also clears the in-memory `state` and the `saved` snapshot taken at load.
- **Display preferences and collected feedback notes are kept.** Larger text, high contrast and pause survive a reset, as does anything logged through the feedback button; wiping those would lose work unrelated to progress.
- Clearing `patientSideSeenIntro` is what makes the next screen the cover rather than the dashboard: `home()` sends a returning learner to the dashboard unless the seen flag is absent and there is no progress.
- The query string survives the reload, so the Reset item is still there for the next run.

Eight checks were added to the verification suite, now 148: hidden without the flag, present with it, progress stored beforehand, progress cleared, seen flag cleared, preferences kept, lands on the cover and not the dashboard, and the cover offers the first-time start button.

Verified: 148 of 148 local Chrome checks pass, no uncaught page errors, matching source checksum. Report: `verification-author-reset-2026-12-08.json`. No clinical behaviour changed. No ZIP created.

## 8 December 2026 - Monitor screen only, with MAP

The user kept the rebuilt screen but asked for the hardware to go - "the extra button will only serve as a distraction" - and for the mean arterial pressure to be shown, with the screen matching the LIFEPAK 15 layout. Agreed on all three: nothing in the therapy column did anything, so it was competing with the readings for attention.

- Removed the right-hand therapy column, the lower soft-key panel, the printer drawer, the paper slot and the speed dial, with their CSS. What remains is the bezel, the screen and the two labels above and below it. The controls are still only the observation-set tabs and the animation pause.
- NIBP moved out of the three-across bottom strip and into the numeric column, directly under HR, SpO2 and RR, as on an LP15. TEMP and RBS sit beside it in the trace column. The numeric column rule now runs the full height of the screen.
- Added the mean arterial pressure, shown in brackets under the fraction: `130/85` then `(100)`. `trainingMAP(sys,dia)` is `dia + (sys - dia) / 3`, rounded.
- **MAP is display only and derived from the synthetic diastolic, so it inherits `trainingDBP()`’s status: a simulated reading for training, not a clinical estimate, and it needs the same educator sign-off.** It is not in `v` or `v1` and has no effect on scoring: systolic remains the only BP input to acuity. The note under the monitor and the screen-reader text both name it.
- Widened the waveform viewBox from 300 to 430 units. With the hardware gone the trace column is wider, and at the old width three stretched complexes filled it.

Verified: 140 of 140 local Chrome checks pass, no uncaught page errors, matching source checksum. Report: `verification-monitor-screen-2026-12-08.json`. Measured at 1440, 1280, 1024, 820, 390, 360 and 320px: no overflow in any channel, no horizontal scroll, and the MAP arithmetic spot-checked against the displayed values. Clinical content, thresholds, the six scoring vitals, the pass rule and exemption handling are unchanged. No ZIP created.

## 8 December 2026 - LIFEPAK 15 monitor and intro slide revision

The user supplied five reference photographs of a LIFEPAK 15 / iSimulate training unit and asked for the monitor to be replicated as closely as possible. They also asked for the "POSTER - VIDEO - PRACTICE" sequence to be removed from the intro, because the order is clear from the surrounding course, and for the remaining visual recommendations from the 8 December critique to be applied.

**Monitor.** `monitor()` and the `.lp-*` block were rebuilt. The chassis is now drawn entirely in CSS: warm grey casing, a recessed bezel with brass screw heads, a black screen with a dark status strip, a paper-exit slot, a lower soft-key panel with the printer drawer, a right-hand therapy column (ON, CPR, ENERGY SELECT, ANALYZE, CHARGE, shock, LEAD, SIZE, a PACER group, NIBP, ALARMS, OPTIONS, EVENT, SYNC, HOME) and a speed dial. The status strip carries the selected set’s timestamp, which updates with the tabs.

**What was deliberately not copied.** The reference screens show CO2 with a numeric EtCO2 value and a capnography waveform. This activity has no EtCO2 field: `v` and `v1` hold the six scoring vitals only, so a CO2 number would have to be invented for all 115 cases. `AGENTS.md` also states that images, waveforms and decorative controls must not imply recorded ECG or capnography. The third channel therefore stays RESP, carrying the real respiratory rate with a respiratory trace, and the reference’s "200J" energy readout was replaced with "THERAPY OFF". The status strip now says "Illustrative traces - not a recorded ECG" and the base says "Hardware markings are decorative". **If the educators want a real EtCO2 channel, they need to supply values per case; it is not something to synthesise.**

**Intro slide.** The sequence pill is gone. In its place the eyebrow names the standard and version, "Adult Acuity Decision Process - V3.1 draft", and the subhead no longer refers to the poster or video. The dead `<em>` inside the title became a styled second line, the bare bottom hairline became a real footer carrying the service name and the draft/simulated/not-for-clinical-use warning, the display-option buttons picked up the hero’s own glass treatment instead of the light-page one, and the photograph’s focal point moved clear of the type. Walkthrough slide 4 no longer opens with "After the poster and video".

**Other visual fixes from the critique.**

- At 1200px and above the vitals column is sticky, so the monitor stays beside the case notes instead of leaving a dead band once the case scrolls past it.
- Acuity, confidence, finding and guided-pathway controls are capped at 720px on wide screens; they were stretching to the full decision row.
- The returning-learner home centres its block vertically rather than leaving the lower half of the screen empty, and crops the shared photograph differently from the cover so the two screens do not read as the same frame. There is only one photograph in `assets/img/`; a second image would be a better fix.
- `PASSED`, `NOT YET` and `... COMPLETE` were all flattened to the same pale blue chip by the final style layer, so a pass and a fail looked identical. They are now a solid green, a solid amber-brown and the pale chip respectively, each at or above 4.8:1 against white.
- The neutral patient silhouette stays - it is the guard against using a real face, and a check asserts it - but it is tinted and ringed so it reads as a deliberate badge rather than a failed image load.

Not done: the type scale and the overlapping CSS layers still need consolidating. That is a refactor, not a visual fix, and it would need its own verification pass.

Verified: 140 of 140 local Chrome checks pass, no uncaught page errors, matching source checksum. Report: `verification-monitor-and-visuals-2026-12-08.json`. Desktop opening, patient, decision, both home states and the phone monitor and pass screens were inspected. Clinical content, thresholds, the six scoring vitals, the pass rule and exemption handling are unchanged. No ZIP created.

## 8 December 2026 - Practice before the final check

Instructor feedback asked that practice come first and that the learner move to the final challenge once ready. The journey is now: guided patient, then open practice, then the final check. The user chose a mastery gate and an open-ended practice run.

- `finalUnlocked()` now also requires every skill to be ready. The existing post-failure gate still applies, and anyone who has already taken a final is not locked out, so learners mid-journey are unaffected.
- Readiness reuses the existing mastery tracking over the seven skills. A skill is ready after a correct answer that was not a guess; a wrong answer clears the streak and raises the bar to two, or three if the learner was certain.
- Open practice runs until the learner stops it. `planNext()` keeps queueing patients, bounded by the size of the case bank, and `nextPick()` returns null instead of throwing when the bank is exhausted. Targeted practice after a failed final keeps its existing automatic stop.
- Added an End practice control beside Next patient, which reads "End practice - you are ready" once every skill is ready.
- The home screen shows Practice as the step after the guided patient, with "N of 7 skills ready" and a progress ring, then switches to READY / Final challenge with a Keep practising instead link.
- The practice screen is titled Practice rather than Targeted practice when there is no focus list, and the skills counter in the header now refreshes after each answer instead of going stale.
- Choosing the final from the progress page explains the real reason it is closed and how many skills are ready.
- Updated the walkthrough to describe the new order.
- Verified: 140 of 140 local Chrome checks pass, no uncaught page errors, matching source checksum. Twelve new checks cover the lock, the home copy in both states, the open-ended run, the End practice control, the counter and the unlock. Report: `verification-practice-gate-2026-12-08.json`. Screenshots: `desktop-home-practice.png`, `desktop-home-ready.png`, `desktop-practice-feedback.png`.
- Clinical content, thresholds, the six scoring vitals, the pass rule and exemption handling are unchanged. No ZIP created.

## 8 December 2026 - Updated vitals criteria

The user supplied an updated/proposed vitals table and asked for the activity to match it. This replaces the previous draft V3.1 physiology bands. Discriminator logic, the score/pass rule and exemption handling are unchanged.

| Parameter | GREEN | YELLOW | RED |
| --- | --- | --- | --- |
| Respiratory rate (/min) | 12-22 | 9-11 or 23-34 | <=8 or >=35 |
| SpO2 (%) | >=95 | 86-94 | <=85 |
| Heart rate (/min) | 55-110 | 36-54 or 111-159 | <=35 or >=160 |
| Systolic BP (mmHg) | 105-170 | 81-104 or >170 | <=80 |
| Temperature (C) | 36.0-38.5 | 32.1-35.9 or >38.5 | <=32.0 |
| RBS (mmol/L) | 4.0-14.9 | <4.0 or >=15.0 | Clinical RED criteria apply |

- Updated `RANGE` (the quick-reference table) and `phys()` (the scoring function). RBS still never reaches RED on its own, which matches the table's footnote; a check now asserts that.
- Re-pointed the boundary teaching cases in `PSTORY` onto the new edges. They are generated in pairs that straddle each threshold, so they previously taught the old numbers: SpO2 93/94 became 94/95, HR 49/50 became 54/55 and 120/121 became 110/111, systolic 99/100 became 104/105 and 180/181 became 170/171, temperature 35.4/35.5 became 35.9/36.0 and 39.0/39.1 became 38.5/38.6, RBS 19.9/20.0 became 14.9/15.0, and RR 24/25 became 22/23.
- Added one case. RR now has a low YELLOW band (9-11) that did not exist before, so the old single `p-rr-9` case became `p-rr-11` (YELLOW) and `p-rr-12` (GREEN). The bank is 115 cases.
- Brought companion observations back inside GREEN where the new bands had pulled them out, so each boundary case still turns on one value: SpO2 94 to 96 in the RR RED case, HR 54 to 58 and 112 to 108 in two RR cases, and HR 52 to 58 with systolic 104 to 112 in the temperature RED case.
- Corrected three discriminator cases whose observations had drifted out of GREEN and would have contradicted their own teaching point: suspected sepsis (38.8/112/94 to 38.2/108/96), magnesium sulphate (HR 112 to 108) and the two-sets fever case (post-treatment 38.9 to 38.2, so set 2 is GREEN again).
- Corrected the explanation on the acute-infection case, which said RR 23 was in the GREEN range. It no longer is.
- Replaced the verification guard that pinned the old boundaries with a table check covering both sides of all 26 edges, plus the RBS rule.
- Verified: 126 of 126 local Chrome checks pass, no uncaught page errors, matching source checksum. All 115 cases preserve acuity over 20 generations. Report: `verification-vitals-2026-12-08.json`.

### Raised for clinical review

- The YELLOW discriminator "acute infection with final RR > 22/min" is now redundant with the RR band, because 23 and above is YELLOW physiology. The case meets Step 2 and Step 3 at once.
- Two cases carry the oxygen discriminator "needs oxygen to keep SpO2 at 94% or above". The GREEN floor is now 95%, so that wording no longer matches the table. It is a CPG discriminator, not a band, so it was left unchanged.
- Five cases now have more than one finding at the deciding level, so "which finding decides it?" has one keyed answer but more than one defensible one: `y-burns25`, `p-abdo`, `m-rr-temp` and `m-rbs-hr` were already like this; `y-infection` is new, for the reason above. Accepting any finding at the deciding level would resolve all five, but that changes scoring and was not done.

## 8 December 2026 - Review fixes to the decision header, home links and arrival call

- Restored the within-decision step counter. `qcount` showed the current question title, which duplicated the heading immediately below it; with `.qdots` hidden under the revised navigation, learners had no indication of how many questions remained. It now reads `1 of 3` again, and `Review` on the final step.
- Left-aligned the returning-learner home links. `.dash-lite .dash-links` was declared six times and a stray `justify-content:center` from the dashboard pass survived the polish pass, centring "View progress" and "How it works" under an otherwise left-aligned screen. Three overlapping rules were merged into one, which also reduces the override layering on that selector.
- Fixed the arrival introduction never returning. `state.callIntroduced` is persisted in local storage and `suspend_data` but was never reset, so the dispatch overlay appeared once per device and never again, including after "Start again from the first patient" or a later retake. `start()` now clears it when a new journey begins at the guided patient. It still does not repeat when the final check or targeted practice begins inside the same journey.
- Added two local checks covering both directions of that behaviour. The existing twenty "No repeated arrival overlay" checks still pass.
- No clinical content, thresholds, discriminator logic, scoring vitals, pass rule or exemption handling changed. No ZIP created.
- Verified: 125 of 125 local Chrome checks pass, no uncaught page errors, source checksum matches. Desktop home and phone decision screenshots were visually inspected and confirm both visual fixes. Report: `verification-review-fixes-2026-12-08.json`.

## 8 December 2026 - Dashboard visual polish

- Refined the photographic dashboard with a wider aligned header, more space before the greeting, a larger regular-weight headline and a restrained dark progress card.
- Established clearer hierarchy: white primary action with an arrow, quieter underlined secondary links, fine outlined utility controls, and softer supporting text.
- Kept the full-screen photograph, existing control arrangement, phone stacking, offline font and all activity behavior. Short screens retain natural scrolling.
- All 123 local Chrome checks passed with no uncaught page errors and a matching source checksum. Final desktop and short-phone screenshots were visually inspected; report: `verification-dashboard-polish-2026-12-08.json`. No ZIP created; clinical and physical-device/host review requirements remain unchanged.


## 8 December 2026 - Full-screen returning-learner dashboard

- Expanded the dashboard ambulance photograph to cover the full screen, matching the intro overlay and white typography.
- Preserved the top tools, greeting, progress card, primary action and secondary-link ordering/placement; kept the existing stacked phone behavior.
- Matched primary actions to white pill buttons and secondary controls to outlined dark pills. The progress surface uses a quiet dark fill and rounded border; the display menu retains its readable existing interior.
- Added local checks and screenshots for full-screen coverage, matching primary shape, phone overflow and action reachability. Final Chrome suite passed, including readable progress title, rounded display control, workflow/scoring regressions, and a matching source checksum. Desktop/short-phone screenshots were inspected; report: `verification-dashboard-2026-12-08.json`.
- No training sequence, clinical content, scoring or ZIP changed. Existing educator and physical-device/host reviews remain pending.


## 8 December 2026 - Photo-led intro slide

- Replaced the split opening with a full-slide ambulance photograph, dark overlay, top branding/display tools, large white lower-left title, rounded start action and a thin bottom rule, following the user-supplied screenshot as a visual reference.
- Retained the existing ambulance asset, learning-purpose copy, guided-practice action and optional walkthrough. Compact screens scroll naturally; high contrast strengthens the overlay.
- Updated opening verification for the rounded action and full-slide image/visible overlay. No clinical data, scoring, thresholds or training sequence changed. No Rise ZIP created.
- Verification: final local Chrome run and screenshot review recorded in the handoff. Physical iPhone Safari/Rise checks and existing educator sign-off remain pending.


## 6 December 2026 — Clinical casebook visual implementation

- Applied the agreed visual direction across the opening, case information, decision controls, help/reference surfaces, feedback, dashboard and results.
- Removed background colour fields/orbs and reduced floating surfaces, gradients, large radii and decorative shadows.
- Retained bundled Plus Jakarta Sans for offline consistency; introduced no external font dependency.
- Replaced cartoon patient artwork with one compact neutral silhouette and removed its unused legacy renderer/palette tables. Age/sex remain explicit in case text.
- Added document-like case identification and flattened assessment entries into aligned, separated rows with a narrow time column. Treatment remains a distinct section.
- Refined answer/selection states and primary buttons; kept the LP15 equipment identity and meaningful acuity/channel colours.
- Gave mobile workspace navigation and toolbar controls the same border/radius/spacing system.
- Reduced results decoration: no confetti invocation, quieter achievement items, and consistent feedback/debrief surfaces.
- Extended visual/browser checks for neutral background, removed decoration, button radius, neutral artwork and flat record rows. Existing workflow/scoring checks remain in place.
- Calculated intended text/filled-control palette contrast; full accessibility, physical iPhone and Rise verification remain pending.
- Updated the handoff and visual-direction record. No Rise ZIP or deployment was created.

Validation completed and saved as `docs/verification-visual-2026-12-06.json` with the final source checksum. The full practice/pass/fail/targeted-practice journeys, keyboard/state preservation, narrow/larger-text/landscape controls and all 114 case acuity checks pass. Added checks confirm the neutral background, hidden decorative field, flat record rows, neutral patient artwork and opaque sticky workspace navigation. Supplementary chart renderers were checked after the portrait cleanup. Desktop, opening, phone decision and result screenshots were inspected. No uncaught page errors were recorded. Main palette contrast checks are documented separately; this is not a full accessibility audit.

## 6 December 2026 — Visual design research

- Reviewed Dribbble/Behance clinical-interface references and Nielsen Norman Group visual-design guidance against the current desktop/phone screenshots. Pinterest access was unavailable through the browsing tool.
- Added `VISUAL-DIRECTION.md` with a proposed clinical casebook style, specific component changes, prototype tokens, reference links and validation scope.
- Identified inconsistent decorative surfaces, pill shapes, cartoon portraits and gradients as the main visual-coherence issues around the realistic monitor.
- No activity code, clinical behavior, verification baseline or ZIP was changed in this research pass. The visual direction is proposed, not implemented.

## 6 December 2026 — Navigation plan implementation

- Implemented all navigation recommendations after the user requested the complete plan.
- Replaced answer auto-advance with explicit Continue / Review decision controls; confidence selection no longer submits. Submit decision is a separate action.
- Added mobile/tablet Patient, Vitals and Decision workspace views without rebuilding the encounter. Selections, confidence, observation set and scroll positions persist between views.
- Added inline missing-answer guidance, retained editable review/Back behavior and explained automatic transport assignment.
- Preserved the full-width desktop decision panel; added compact patient context and selected-observation-set link.
- Made the opening walkthrough optional while retaining guided practice. Showed the incoming-call introduction once per journey and later calls inline.
- Grouped secondary controls under Display and help; in-case instructions open without leaving the encounter. Kept permitted quick-reference access directly available.
- Simplified feedback to a short verdict with expandable explanation/pathway. Kept final-check feedback delayed and a single primary Next patient / View results control.
- Removed duplicate in-question Back controls and overrode the old drawer's rule that hid the post-submission primary button.
- Fixed mobile header label sizing and body overflow so the sticky clinical-view navigation stays visible while scrolling. Short screens use inline action bars.
- Updated keyboard shortcuts: answer/confidence keys select only; Enter deliberately progresses/submits. Clinical scoring and thresholds were not changed.
- Extended local Chrome checks for view/scroll state, deliberate submission, conditional transport, optional help, repeated-call behavior, narrower/larger-text/landscape layouts, and full pass/fail/targeted-practice journeys.
- Updated handoff and feedback records. No Rise ZIP, deployment, or instructor-sheet edit was made.

Validation completed: source-matched report saved as `docs/verification-navigation-2026-12-06.json`; full passing/failing final checks and targeted-practice entry pass, selections/confidence/observation set/scroll survive clinical-view switching, keyboard selection does not submit, Enter continues deliberately, quick reference and help preserve state, feedback has one primary action, narrow/landscape/larger-text layouts retain reachable Submit controls, and 114 cases preserve acuity across 20 generations. Final screenshots were inspected. No uncaught page errors were recorded. Physical iPhone Safari and actual Rise-host testing remain pending.

## 6 December 2026 — Navigation research and proposal

- Reviewed question/review patterns from GOV.UK, progress guidance from USWDS, predictable input guidance from W3C, and Articulate's scenario interaction example.
- Added `NAVIGATION-PLAN.md` with ranked recommendations, source links, implementation boundaries and validation tasks.
- Main proposals are explicit Continue/Submit buttons, separate confidence selection, and state-preserving Patient/Vitals/Decision views on mobile.
- No activity code, clinical logic, or ZIP was changed in this research pass. These proposals have not been implemented or user-tested.

## 6 December 2026 — Instructor feedback implementation, local review

### Changed

- Expanded the head-injury case with explicit mechanism, injury/assessment details, and separate treatment/management including the scenario's IV decision.
- Added a reusable optional management renderer to active, compact, and past-case views.
- Added deterministic synthetic diastolic BP and per-set educator overrides. Displayed full BP consistently without adding fields to acuity-scoring objects.
- Preserved systolic-only BP scoring and all draft matrix thresholds. Prevented numeric animation from overwriting the composite BP display.
- Increased case-text readability and moved wide-desktop decisions to a full-width row with horizontal review cards.
- Clarified GREEN versus non-conveyance eligibility in case guidance, disposition feedback, and a separate quick-reference practice reminder.
- Adapted short phone walkthroughs for natural scrolling. Kept embedded decisions in page flow.
- Changed the illustrative RESP trace to a smooth respiratory shape rather than a capnography-shaped trace; no CO2 value was added.
- Added `scripts/verify-activity.cjs` for repeatable local browser checks and screenshots.
- Added `AGENTS.md` and these handoff/feedback records so later agents retain user decisions and review limits.

### Why

Instructor feedback asked for clearer patient information, fuller clinical scenarios, realistic monitor presentation, less congested decisions, and safer interpretation of GREEN classification. The user confirmed this is practice after a poster and video, requested local review before Rise packaging, and excluded the helicopter comment.

### Validation and outstanding review

Local headless Chrome checks and screenshots are recorded under `output/local-review/`; consult `verification.json` for the latest successful run. Scenario additions and DBP remain drafts for educator review. Physical iPhone Safari and hosted Rise testing remain outstanding. No new ZIP was created during this implementation pass.

The completed report is also retained as `docs/verification-2026-12-06.json`, with a source checksum. The run passed onboarding reachability and artwork separation at 402×404, guided submission/review, a full passing final, a full failing final, targeted-practice entry, standalone short-phone Continue reachability, wide-desktop layout, and 20 generations of each of 114 cases with preserved acuity. No uncaught page errors were recorded. Visual review found an initial compact-art overlap; the artwork was contained/scaled and the checks rerun successfully.

## 6 December 2026 — Earlier work in this conversation

- Added automatic iframe embed mode plus an explicit `?embed=1` preview option.
- Removed embedded width caps and opening-screen outer spacing; added compact phone/tablet openings, dialog height limits, and scrolling embedded decisions.
- Added Rise parent completion notification after a passing final check, and disabled standalone browser-history interception in embedded mode.
- Clarified the opening practice purpose and walkthrough wording; explicitly described the cupboard-door mechanism.
- Restyled the monitor with LP15-inspired casing, colour-coded readings and illustrative waveforms, decorative hardware rail, and existing observation tabs/pause controls.
- Produced several historical Rise ZIPs before the user asked to stop packaging. They are stale relative to the current source. Do not use them as the latest deliverable.

Earlier changes had script/markup checks, with limited visual verification until the installed-Chrome test runner was added. No deployment or instructor-sheet edits were performed.
