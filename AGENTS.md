# Project instructions for future agents

Read `docs/HANDOFF.md`, `docs/FEEDBACK-TRACKER.md`, and `docs/CHANGELOG.md` before changing this activity. Update those records when making substantive changes; distinguish implemented work, verified behavior, and clinical review still required.

## User decisions

- The sequence is poster, explanatory video, then this practice activity.
- **Superseded 8 December 2026:** the learner now starts directly with practice. There is no separate guided-practice stage. The guided pathway still appears inside practice when a learner gets two patients wrong in a row, and the clinical prompt is offered on the first three practice patients. Keep the independent 10-patient final check, feedback, targeted practice, and retries.
- The final check opens only when all seven skills are mastered. A previous attempt does not unlock it; after a failed attempt the missed skills are reset and must be re-earned.
- Ignore the instructor's helicopter/skids comment. It is outside this activity's scope.
- Work and review locally. **Do not create another Rise ZIP until the user explicitly requests it.** Existing ZIPs in `output/` predate this instruction and are stale.
- Do not edit the instructor's Google Sheet, change its statuses, or send messages to instructors unless explicitly asked.

## Clinical and technical boundaries

- This is a draft training activity, not a medical device. New clinical scenario details and synthetic diastolic BP need educator sign-off.
- Preserve the draft V3.1 physiology thresholds, discriminator logic, score/pass rule, and exemption handling unless an approved change is provided.
- Keep six scoring fields in `v` and `v1`: `rr`, `spo2`, `hr`, `sbp`, `temp`, `rbs`. Do not add diastolic BP to these objects: several functions iterate their keys to determine acuity.
- `trainingMAP(sys,dia)` derives the monitor’s bracketed mean arterial pressure from the systolic and the synthetic diastolic. It is display-only, outside `v`/`v1`, and carries the same caveat and sign-off requirement as `trainingDBP()`.
- `trainingDBP()` supplies synthetic display-only values. Educators may override them with `c.bp={1:arrivalDBP,2:postTreatmentDBP}`. These are simulated values, not a clinical formula for estimating patient DBP.
- Images, waveforms, and decorative LP15-style controls must not imply recorded ECG/capnography or functional defibrillator controls. Actual functional controls are observation-set tabs and animation pause.
- Do not overwrite other collaborators' edits or reset the working tree. This workspace may contain uncommitted changes.

## Verification

Run `node scripts/verify-activity.cjs` using installed Chrome (or set `CHROME_PATH`). It uses a separate headless test profile, exercises workflows, and writes screenshots/results under `output/local-review/`. A sandbox may require approval to launch Chrome. Never claim that desktop Chrome resizing proves physical iPhone Safari or hosted Rise compatibility.

Do not commit generated browser profiles, npm caches, screenshots, or ZIPs. Read the handoff for remaining manual checks.
