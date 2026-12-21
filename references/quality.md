# Quality — checklist, evidence, stop lines

## 1. Gate checklist

- [ ] G0: goal, scope, non-goals, mode, risks.
- [ ] G1: references, evidence, 3 directions, recommendation.
- [ ] G2: roles/jobs, principles, journey, behavior contract, edge states.
- [ ] G3: happy/error/cancel/retry/permission/offline; finite state model.
- [ ] G4: tokens, components, motion, responsive, do/don't.
- [ ] G5: screen × state; a11y target; keyboard/focus/labels/live/dialog/reduced motion.
- [ ] G6: Given/When/Then; measurable success; out of scope.
- [ ] G7: one flow works end-to-end; states reachable; mobile/desktop.
- [ ] G8: tests + axe + keyboard + reduced motion + known gaps.
- [ ] G9: failures return to the owning gate; docs updated.

## 2. Interaction

- [ ] Every async action has success, failure/retry, cancel, leave/background.
- [ ] Failure is specific; recovery preserves work.
- [ ] Irreversible actions are confirmed.
- [ ] Empty/loading/partial/offline/permission states are reachable.
- [ ] No dead ends; back/cancel/retry work.
- [ ] Demo controls are isolated from product UI.
- [ ] State is not conveyed by color alone.
- [ ] Costs/limits/permissions appear before the action.

## 3. Accessibility

- [ ] Target stated: WCAG 2.2 AA; no conformance claim without manual testing.
- [ ] Landmarks, skip link, headings, lists.
- [ ] Visible labels; error summary; field errors; `aria-describedby`/`aria-invalid`.
- [ ] Keyboard order; focus visible; Escape; focus return; no trap.
- [ ] Dialog: native `<dialog>` or equivalent; title; focus management.
- [ ] Progress/live: `role=progressbar`, `aria-valuetext`, polite announcements only on meaningful changes.
- [ ] Captions/transcripts for media.
- [ ] Reduced motion; no auto-play.
- [ ] 44px touch targets; supports zoom (manual check).
- [ ] Axe 0 violations or listed; incomplete/manual items named.

## 4. Acceptance

- [ ] Critical paths have scenarios.
- [ ] Success criteria measurable.
- [ ] Requirements mapped to tests.
- [ ] Prototype vs production acceptance separated.
- [ ] New variant/industry scenarios added; old ones still pass.
- [ ] Evidence recorded in `PLAN-VERIFICATION.md`.

## 5. Evidence

- Commands, results, screenshots, test output.
- "Not verified" section is mandatory.
- Do not claim "done" from code inspection alone.
- Do not treat axe 0 as WCAG compliance.
- Do not treat a static prototype as a working production system.

## 6. Stop lines

- No experience/flow/acceptance in `full` mode → stop.
- Deleting core state/recovery → reject.
- No accessibility check but claiming compliance → stop.
- Industry without legal/domain input → stop.
- Requires real user data/credentials/payment/irreversible action without authorization → stop.
- Acceptance fails → not done.

## 7. Data, security, and IP

- No real PII/PHI, credentials, customer data, or secrets in artifacts.
- No unlicensed brand/asset copying; use fictional or licensed content.
- Review third-party skill licenses and install scripts; pin versions.
- Model/agent output is untrusted: allowlists, server-side checks, no arbitrary HTML, no model-triggered irreversible actions.
- Prototype data stays synthetic.
