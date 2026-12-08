# Navigation improvement proposal

Prepared 6 December 2026. Status: implemented locally after the user's request to apply all recommendations. The recommendations below explain the rationale; see HANDOFF.md and CHANGELOG.md for the implementation and verification. Physical-device and hosted Rise review remain outstanding. Do not package for Rise without the user's request.

## Recommended direction

Keep the guided patient, final check, clinical matrix, and retry rules. Simplify the controls around them. The biggest changes should be explicit progression and submission, easier access to patient information while answering, and a consistent primary action.

## Findings before this implementation

- `afterPick()` advances automatically after an answer. Users have little time to inspect their selection before the screen changes.
- `selectConf()` submits when confidence is selected. Although the interface warns about this, a learner may still expect confidence to be an editable selection.
- Patient history, monitor, guidance, questions, review, and next-patient controls can create a long phone page.
- Desktop decisions now span the full row. Preserve that improvement instead of returning to a narrow question column.
- Home, in-question Back, browser Back, section jumps, observation-set tabs, and patient review dots have different meanings. Labels should distinguish leaving a patient, changing an answer, and switching clinical views.
- Every patient has a mandatory incoming-call overlay; the walkthrough also adds several introductory screens. These can add navigation overhead during repeat practice.

These were usability hypotheses grounded in the preceding code and screenshots, not findings from a learner usability study. The automatic-advance and confidence-submit behaviors described here have now been removed.

## Prioritised changes

| Priority | Proposal | Intended benefit / implementation boundary |
| --- | --- | --- |
| 1 | Select an answer, then use Continue; retain a visible selected state | Predictable pace and easier correction. Remove automatic `afterPick()` navigation. Back preserves answers. |
| 1 | Confidence becomes a selection; Submit decision is a separate explicit action | Avoid accidental submission. Existing review summary keeps Change controls. Missing answers receive a clear inline message. Preserve scoring. |
| 1 | Add mobile Patient / Vitals / Decision views | Reduce repeated scrolling. Switching views preserves answers, confidence, observation set, and scroll position. These are free-navigation views, not mandatory sequential steps. All assessment/treatment information remains available; no scroll-to-unlock gate. |
| 1 | Keep one prominent action labelled for the task | Continue, Review decision, Submit decision, Next patient, or View results. Keep Back visually secondary. Avoid duplicate primary controls. A sticky action area must live inside the activity's scrolling container, reserve space, and fall back to inline on very short screens; do not restore a fixed outer-iframe drawer. |
| 2 | Keep patient progress separate from question progress | Show Patient 3 of 10 and a compact current-question label. The number of manual questions changes for RED/YELLOW, so do not impose a misleading fixed-length step indicator. Automatically assigned transport remains clearly visible and explained in review. |
| 2 | Keep patient context available while deciding | Compact age/chief-complaint context and a clearly labelled link to the selected observation set. Avoid duplicating a full monitor or revealing expected acuity before submission. |
| 2 | Simplify routine entry and help | Keep the guided introductory patient. Make the how-to walkthrough available as optional help; consider showing subsequent call details inline rather than requiring Arrive on scene every time. Preserve the scenario context. |
| 2 | Short feedback first, details on demand | In guided/targeted practice, show verdict, deciding finding, next step, then one Next patient action. Keep expanded rationale/clinical detail available. In the final check, preserve delayed feedback until the end. |
| 3 | Put secondary tools in a labelled Display/help menu | Reduce toolbar crowding without hiding essential patient information. Preserve keyboard access, text size, contrast and pause. Avoid labelling a menu with an unexplained icon alone. |

## Suggested case flow

Patient information and observations → choose acuity/finding/next step → check answers and select confidence → Submit decision → feedback or Decision recorded → Next patient.

Learners may return to Patient or Vitals before submission without resetting their selections. In the final check, the last transition is to results; detailed feedback remains at the end as currently designed.

## Online examples and rationale

1. [GOV.UK question pages](https://design-system.service.gov.uk/patterns/question-pages/) demonstrate a focused question, a distinct Continue button and a Back link. Borrow predictable controls and short instructions, not the visual branding. This supports a deliberate selection/continue pattern.
2. [GOV.UK check answers](https://design-system.service.gov.uk/patterns/check-answers/) demonstrates editable summaries with Change links and an explicit final submit action. Extend the activity's existing review summary with this clear submission boundary.
3. [USWDS step indicator](https://designsystem.digital.gov/components/step-indicator/) separates progress indication from Back/Next navigation. Its guidance cautions against step indicators where conditional logic changes the number of steps; use compact truthful question status here instead of copying a fixed wizard wholesale.
4. [W3C On Input guidance](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html) explains why predictable input behavior matters and describes explicit submission as an option. This supports deliberate submission; it is not an assertion that every automatic update is a WCAG failure or that the current activity has undergone an accessibility audit.
5. [Articulate scenario blocks](https://www.articulatesupport.com/article/Rise-360-How-to-Use-Scenario-Blocks) provide a learning-specific example of responses, feedback, and subsequent scene navigation. Borrow the clear choice/feedback/continue structure while retaining this activity's custom clinical information and monitor. Migration to a different block type is not proposed.

The mobile clinical-view tabs and reduced call-overlay frequency are project-specific design proposals. These sources are supporting patterns, not evidence that this exact redesign has been tested with ambulance clinicians.

## Implementation order and validation

Implementation completed: deliberate Continue and Submit controls; three state-preserving clinical views on phones/tablets; one initial arrival introduction with later calls inline; optional walkthrough; labelled Display and help menu; patient context and selected-set link; distinct patient/question progress; brief feedback with expandable rationale; updated keyboard handling. Wide desktop decisions remain full width. Action bars are sticky within the document on taller screens and inline on short screens. The root uses `overflow-x: clip` during encounters so the mobile view switcher can stick to the actual scrolling viewport.

First implement explicit Continue/Submit controls and update keyboard behavior/tests. Next prototype the three mobile views while preserving the wide desktop panel. Then simplify entry/help and feedback/tool placement.

Check selections survive Back, view switching, quick-reference opening and observation-set changes; submission cannot occur on confidence selection alone; primary buttons remain reachable at 402×404, larger text, and landscape; keyboard focus is predictable; conditional transport assignment and final delayed feedback remain correct. Extend the existing pass/fail/targeted-practice tests rather than changing clinical criteria.

Then ask a few representative learners to find a treatment detail, compare arrival/post-treatment BP, change an answer before submission, open the reference when allowed, and continue after feedback. Observe wrong taps, backtracking, and help requests. Physical Safari and the actual Rise host still need separate checks before release.
