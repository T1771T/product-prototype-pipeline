# Pipeline — gates, artifacts, and exit criteria

The pipeline is a **gate sequence**. You may explore in parallel, but freeze in order. Every gate has an artifact and an exit criterion; a failed gate goes back to its owner, not to the implementation.

## 0. Mode map

| Gate | lean | full | audit | variant |
|---|---|---|---|---|
| G0 Plan | ✅ | ✅ | ✅ | ✅ |
| G1 Research | light | ✅ | consult | consult |
| G2 Experience | ✅ | ✅ | consult | consult |
| G3 Flow/state | ✅ | ✅ | review | add states only |
| G4 Visual | light | ✅ | review | style/color |
| G5 State/a11y | ✅ | ✅ | review | re-check |
| G6 Acceptance | ✅ | ✅ | review | add scenarios |
| G7 Implementation | ✅ | ✅ | review/fix | override |
| G8 Verification | basic | full | full | full |
| G9 Iterate | ✅ | ✅ | ✅ | ✅ |

## 1. G0 — Plan and frame

**Input**: request, users, constraints, existing artifacts.
**Output**: `PLAN-VERIFICATION.md` (or a short plan in `README.md` for lean).
**Exit criteria**:

- Goal stated in one sentence.
- Scope and non-goals listed.
- Mode selected (`lean`/`full`/`audit`/`variant`).
- Primary flow and target platform listed.
- Risks/stop lines named.
- No implementation before the experience/flow contract in `full` mode.

## 2. G1 — Research

**Input**: target users, jobs, competitors, existing product.
**Output**: `UI-RESEARCH.md`.
**Exit criteria**:

- 4–6 references; evidence level marked (observed / documented / inferred).
- 3 genuinely different directions (not 3 shades of one).
- Adopted/skipped patterns with rationale.
- One recommendation and its trade-offs.
- Motion/accessibility observations.
- No copied brand assets or layouts.

## 3. G2 — Experience contract

**Input**: G0/G1, business constraints, user roles.
**Output**: `EXPERIENCE.md`.
**Exit criteria**:

- Roles/jobs/frequency/risk.
- Principles and non-negotiable behaviors.
- Journey map with entrances/exits.
- Behavior contract per step (success/failure/cancel/empty/partial/offline/permissions).
- Edge states and recovery.
- Accessibility behaviors and acceptance handoff.
- Open questions with owners; no unresolved hard conflict.

## 4. G3 — Flow and state model

**Input**: G2, platform, permissions, costs/limits.
**Output**: `FLOW.md` plus the state model.
**Exit criteria**:

- Happy path and alternatives.
- Error, cancellation, timeout, retry, resume/background.
- Permission/tier/quota/offline behavior.
- Project/entity state machine (e.g. `draft → generating → completed/failed → retry`).
- State names are finite and testable.
- No state is implied only by color or animation.

## 5. G4 — Visual system

**Input**: G2/G3, brand, content.
**Output**: `DESIGN.md` (tokens/components/motion/responsive).
**Exit criteria**:

- Direction and 3 reference points with rationale.
- Semantic color tokens, typography, spacing, radii, elevation.
- Component inventory (buttons, fields, cards, dialogs, empty/loading/error).
- Motion rules; reduced motion.
- Responsive rules and touch targets.
- Do/don't list; known gaps.
- No visual decision contradicts G2/G3.

## 6. G5 — State coverage and accessibility

**Input**: G3/G4.
**Output**: `STATES.md`, `A11Y.md`.
**Exit criteria**:

- Every screen has default/loading/empty/error/partial/offline/permission where relevant.
- Every destructive/irreversible action has confirmation.
- Keyboard, focus order, focus return, escape, skip link.
- Forms: labels, error summary, field errors, `aria-describedby`.
- Dynamic content: `progressbar`, `aria-live`, no noisy announcements.
- Native dialogs, reduced motion, 44px targets, contrast.
- Axe scan on representative states; manual checks noted.

## 7. G6 — Acceptance

**Input**: G2–G5.
**Output**: `ACCEPTANCE.md`.
**Exit criteria**:

- User stories and Given/When/Then scenarios for every critical path.
- Requirements mapped to tests.
- Success criteria measurable.
- Out-of-scope list.
- Prototype acceptance separated from production acceptance.
- No "looks good" as acceptance.

## 8. G7 — Implementation

**Input**: frozen G4/G5/G6.
**Output**: clickable prototype + `OPENUI-HANDOFF.md` if using OpenUI.
**Exit criteria**:

- One flow works end-to-end.
- States from G5 are reachable.
- Mobile + desktop verified.
- No dead ends; back/cancel/retry work.
- OpenUI/agent constraints: component/action allowlists; no arbitrary HTML; irreversible actions user+server controlled.
- Demo controls isolated from product UI.

## 9. G8 — Verification and evidence

**Input**: G7 outputs.
**Output**: `PLAN-VERIFICATION.md` filled with commands/results; screenshots.
**Exit criteria**:

- Main flow passes.
- Key failure/cancel/offline/empty/partial states pass.
- Automated a11y scan (axe) run; violations 0 or explicitly listed.
- 0 unexpected console/page errors.
- Keyboard/focus checked.
- Reduced motion checked.
- Known gaps and manual-only items listed.
- No "done" claim without evidence.

## 10. G9 — Iterate

- Any failed check returns to G2–G6, depending on the layer.
- Re-run G8 after changes.
- Update artifacts and versions; record decisions.
- A variant/industry change re-runs the gates it touches.

## 11. Parallelism

- G0/G1 can start together.
- G3/G4 can explore in parallel after G2; visual freeze waits for flow/state freeze.
- G5/G6 can draft in parallel; acceptance freeze waits for the state matrix.
- G7 waits for G4/G5/G6 frozen.
- G8 waits for G7.

## 12. Lean mode

For a one-flow validation, keep:

- `EXPERIENCE.md` (roles, job, journey, edge states)
- `FLOW.md` (happy/error/cancel/retry)
- `STATES.md` (screen × state)
- `A11Y.md` (checklist)
- `ACCEPTANCE.md` (3–8 Given/When/Then scenarios)
- Prototype

Skip `UI-RESEARCH`, `DESIGN` (use an existing system or a compact style section), `OPENUI-HANDOFF` (unless implementing), `PLAN-VERIFICATION` (unless claiming evidence).

If the user later asks for handoff/production, upgrade to `full` before making production claims.

## 13. Audit mode

1. Read the existing artifacts and prototype.
2. Map findings to gates (missing flow? missing state? visual-only? a11y? acceptance?).
3. Do not rewrite unless asked; produce a ranked fix plan with evidence.
4. Update only the artifacts that own the defect.

## 14. Variant mode

- Use `references/variants.md`.
- Start from the existing source of truth; do not fork the behavior.
- Add states/compliance/acceptance for industry; do not delete core states.
- Re-run G5/G6/G8.
