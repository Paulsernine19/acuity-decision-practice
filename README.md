# Acuity Decision Practice

## Current local review

Open `index.html` to review the current activity. Use `index.html?embed=1&lms=0` when serving locally to preview iframe layout. **Do not use the historical Rise ZIPs as the latest version.** Packaging is paused at the user's request until local review is complete.

Start with [the handoff](docs/HANDOFF.md), [instructor feedback tracker](docs/FEEDBACK-TRACKER.md), and [change log](docs/CHANGELOG.md). [AGENTS.md](AGENTS.md) records constraints for the next AI. Run `node scripts/verify-activity.cjs` for the local Chrome workflow checks; review screenshots and results in `output/local-review/`.

New case details and synthetic diastolic BP are draft training content pending clinical educator review. The current local work has not been deployed.

The local navigation revision is implemented: Patient / Vitals / Decision views on phones and tablets; explicit Continue and Submit decision; editable confidence; optional walkthrough; inline subsequent calls; Display and help; expandable feedback. The desktop retains its wide decision workspace. See [the navigation plan and rationale](docs/NAVIGATION-PLAN.md). These changes have not been repackaged for Rise.

The [clinical casebook visual direction](docs/VISUAL-DIRECTION.md) is also applied locally: neutral surfaces, restrained typography/controls, a compact patient silhouette, flatter assessment records and an integrated LP15 presentation. The generated previews in `output/local-review/` reflect the current visual review.

Practice activity for the **HMCAS Adult Acuity Decision Process (V3.1, draft)**, Hamad Ambulance Service.

After the poster and explanatory video, learners review patient history, assessment findings, treatment and two sets of vital signs, assign acuity (RED / YELLOW / GREEN), and pick the deciding finding and next step. The journey is one guided practice patient, then a randomised 10-patient final check (pass: 9 of 10, with no under-triage and no unsafe Treat & Refer). A failed final leads to targeted practice on the missed skills, then a new final check with different patients.

- **Open online:** https://acuity-decision-practice.netlify.app/ (or open `index.html` locally) (works on phone, tablet and desktop).
- **LMS:** the same files are a SCORM 1.2 package (`imsmanifest.xml`). Zip `index.html`, `imsmanifest.xml` and `assets/` and upload. The LMS records score, pass/fail and the decisions.
- **Instructor feedback:** open the link with `?instructor=1` to show a Feedback button that sends comments to a Google Sheet. See [README-feedback.md](README-feedback.md).

Clinical content is a draft and must be signed off by a clinical educator before use.

## Embed in a code block

### Articulate Rise 360

Packaging is currently paused. When the user requests a new package, put `index.html` at the ZIP root alongside the complete `assets/` folder, then use **Code → Upload project**. In the block's **Format** settings, select the widest content width, remove top/bottom padding, and increase max height to suit the lesson (start with 900px). The activity fills the available block width; Rise controls its outer height. Preview both desktop and phone after replacing the project. No extra iframe or external hosting is needed for this upload method.

The source includes compact phone/tablet/short-frame opening screens, scrolling mobile decisions, height-constrained reference dialogs, and native Rise browser Back behavior. Passing the final check sends Rise's documented `{ type: 'complete' }` message. Enable **Set completion requirements** in Rise if you want a Continue block to wait for a pass. This message signals completion; it does not send a numeric quiz score to Rise. The standalone SCORM package retains its existing score reporting. Existing ZIPs in `output/` are historical and stale.

### Hosted iframe

Upload the updated `index.html` and `assets/` together to your host, then use its URL in an iframe:

```html
<iframe
  src="https://YOUR-HOST/index.html?embed=1"
  title="Acuity Decision Practice"
  style="display:block;width:100%;height:100vh;height:100dvh;min-height:480px;border:0"
  allow="fullscreen"
></iframe>
```

Set the platform's block width to full width and remove block padding where supported. The activity fills its iframe; the surrounding platform controls the iframe's outer size. On phones and tablets, embedded decisions stay in the scrolling page so answer and navigation buttons remain reachable. Embed mode is automatic inside an iframe; `?embed=1` also enables it for direct previews. Keep iframe scrolling enabled.
