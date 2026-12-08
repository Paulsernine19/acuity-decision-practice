# Visual direction for the acuity practice activity

Prepared 6 December 2026. Status: implemented locally at the user's request. The clinical casebook visual system now sits on top of the completed navigation revision. Physical-device and hosted Rise review remain pending. Do not create a Rise ZIP until requested.

## Recommended character

Develop a calm clinical casebook with an authentic ambulance-service identity. The LP15-inspired monitor is the principal specialist visual element. The surrounding interface should use consistent typography, restrained surfaces, and an orderly patient record. Use a stronger photographic opening and subtle case-document details for personality.

The goal is an intentional, coherent visual system. No visual treatment can establish whether a product was made with AI; the critique here concerns the current mixture of decorative styles.

## Visual findings before implementation

The current desktop-patient and phone-review screenshots were inspected. Navigation is now clearer, but soft floating panels, numerous pill controls, pastel background colour fields, large radii, and cartoon portraits coexist with a realistic dark monitor. Many record entries have their own raised capsule, giving minor details similar visual weight to the main patient and decision areas. The monitor and surrounding cards consequently feel like different visual systems.

These are design judgments, not results from a learner study or a formal accessibility audit.

## Changes recommended

| Area | Direction and reason |
| --- | --- |
| Background | A solid, very light neutral. Remove decorative blurred colour fields and floating orbs so the data and monitor establish hierarchy. |
| Surfaces | White sections, subtle 1px rules, and minimal shadows. Use approximately 12px card radii and 8px control radii consistently; reserve fully rounded shapes for small status chips. |
| Typography | One readable sans-serif family with three clear roles: page/case heading, body, supporting label. Use roughly 28–32px headings and 16–18px body text responsively. Avoid oversized italic/gradient headings, excessive uppercase labels, or multiple competing weights. A good system font is adequate; a new font is optional. |
| Colour | Navy/charcoal text, service blue for primary actions and current navigation, light neutral separators. Reserve red/yellow/green for actual acuity choices, outcomes and relevant feedback; avoid applying them as arbitrary decorative status backgrounds. Monitor channel colours remain as established. |
| Patient identity | Replace the large cartoon portrait with a compact neutral patient silhouette or a typographic identity block with case number and age/sex. Retain real ambulance-service photography for the opening rather than introducing synthetic patient imagery. |
| Patient record | One coherent assessment section with simple row separators. A narrow time column and a restrained vertical rule can link findings; treatment gets its own clear section. Reduce repeated raised capsules and oversized gaps. |
| Monitor | Keep the requested LP15-inspired casing and coloured readings. Give it a consistent aligned frame and whitespace; simplify surrounding decoration. Keep simulated-trace wording and decorative-hardware semantics accurate. |
| Decisions | Make selectable answers feel like clear form controls, with crisp borders and one consistent selected state. Use one solid-blue primary button with a modest radius and no large glow. Preserve the new explicit Continue/Submit behavior. |
| Navigation | Refine the three mobile views into an intentional segmented control or restrained tab treatment. Use a coherent active state, consistent spacing and the same blue as the primary action. Keep sticky reachability and state preservation. |
| Feedback | Use a concise decision-review layout with a slim outcome accent, readable rationale and clear next action. Reduce celebratory decoration, prominent trophy imagery and excessive motion for the professional training context. Keep clinically meaningful feedback and the existing pass criteria. |
| Motion | Brief selection/focus transitions and useful panel changes. Keep illustrative monitor motion optional. Avoid floating ornaments or repeated attention-seeking animations. |

## Creative details worth adding

- A consistent case identifier, such as CASE 03 / 10, as a small document-like anchor.
- A restrained visual thread connecting history, assessment and treatment rather than a separate decorated card around each sentence.
- A carefully cropped existing ambulance photo on the opening, with an editorial title and one clear start action.
- Consistent arrival/post-treatment labels and a tidy comparison treatment, using the existing observations and scoring.
- A structured debrief that resembles a training case review and uses the same typography and spacing as the patient record.

These details should be authored from the real content and workflow. Do not add meaningless charts, invented clinical data, brand claims or decorative emergency symbols merely to fill space.

## Suggested palette for a prototype

These are proposed design tokens, not a verified HMCAS brand specification or a contrast audit:

| Role | Proposed value |
| --- | --- |
| Page background | #F4F6F8 |
| Section surface | #FFFFFF |
| Main text | #172B3A |
| Secondary text | #526271 |
| Structural line | #DCE3E9 |
| Primary service blue | Existing #0077B8 |

Retain the established acuity colours until their text/background combinations are checked in all states. Use text labels and selection markers alongside colour. Monitor-channel colours serve a separate data-display purpose.

## Reference examples

- [Healthcare Insights Dashboard, Ibrahim Emran, Dribbble](https://dribbble.com/shots/27028724-Healthcare-Insights-Dashboard): the author describes a restrained palette and calm spacing for clear presentation. Borrow that restraint and purposeful grouping, not unrelated administrative metrics.
- [Healthcare Dashboard UI Design, Md Mahadi Hasan, Dribbble](https://dribbble.com/shots/27187943-Healthcare-Dashboard-UI-Design): a flat, light clinical-dashboard direction with patient/vital overview. Treat it as conceptual inspiration, not evidence of clinical usability.
- [Qspot Doctor and Patient Management Dashboard, Sona Fabiankova Dzuroskova, Behance](https://www.behance.net/gallery/160899515/Doctor-or-Hospital-Patients-Management-Dashboard): useful emphasis on relevance, hierarchy and scannability in clinical information.
- [Good Visual Design, Explained, Nielsen Norman Group](https://www.nngroup.com/articles/good-visual-design/): supports grid alignment, a consistent typographic system, intentional colour and useful imagery. These are the underlying principles, independent of any particular dashboard style.

Pinterest was searched and its public search page was attempted, but the browsing tool could not access it reliably. No Pinterest-specific design was treated as an inspected reference. Do not copy reference layouts or reuse their assets without appropriate rights.

## Implementation and review scope

Implemented locally: neutral background, flatter bordered surfaces, a compact neutral patient silhouette, case identifiers, aligned record rows with subtle rules, restrained selection/primary controls, coherent navigation styling, an editorial photographic opening, and calmer feedback/results. The existing bundled Plus Jakarta Sans is retained for consistent offline rendering; no new font service or assets were introduced. The LP15-inspired monitor retains its own equipment typography and channel colours. The superseded cartoon portrait renderer and its unused colour tables were removed. Celebratory confetti is no longer invoked; achievements remain available as compact result items.

The main proposed text/filled-control colour pairs were calculated: body text 14.55:1, secondary text 6.28:1, primary blue/white 4.85:1, RED/white 5.82:1, YELLOW/dark text 7.02:1 and GREEN/white 5.37:1. These calculations are not a comprehensive WCAG audit of every state or component.

The local implementation covers the patient case and phone decision view together with the opening, reference/help, feedback, dashboard and results. Review this visual system with the user before further styling or packaging. Navigation and clinical behavior remain intact.

After any implementation, rerun the source-matched local browser checks, inspect both desktop and phone screenshots, and check contrast, focus and selected/disabled states. Physical Safari/Rise testing remains a separate release check.
