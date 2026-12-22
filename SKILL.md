---
name: product-prototype-pipeline
description: Compose research, experience-contract, UX rule, flow/acceptance, visual-system, OpenUI, and audit skills into a gated workflow that turns a product idea into a clickable prototype plus handoff specs. Use for product prototype design, interaction specification, design systems, flow/state/accessibility/acceptance work, or when asked to combine multiple Agent Skills. Not for production-only implementation or company-level business decisions. Optional integrations: superpowers, emilkowalski/skills, BMAD-METHOD, awesome-design-md, ui-ux-pro-max, spec-kit, OpenSpec, OpenUI, web-design-guidelines.
license: MIT
metadata:
  version: "0.3.1"
  author: T1771T
---

# Product Prototype Pipeline

A **meta-skill**: it combines several public Agent Skills into one gated process for product prototype design. It does **not** vendor the underlying skills; it orchestrates their methods and supplies fallbacks so it still works when some of them are not installed.

The AIGC video platform prototype in `examples/` is only a **test case**. The reusable deliverable is this workflow: research → experience contract → flow/states → visual system → accessibility/acceptance → implementation → evidence.

## When to use

- Design a new product, feature, or workflow prototype.
- Produce a design system, interaction spec, state model, accessibility notes, or acceptance criteria.
- Review or repair an existing prototype for behavior/state/accessibility gaps.
- Combine several Agent Skills (research, UX rules, specs, OpenUI, audits) into one coherent process.
- Create a color, style, or industry variant of an existing prototype.

## When not to use

- Production-only implementation where no design/spec work is needed.
- Company-level business decisions, investment decisions, or hiring decisions.
- Replacing legal/compliance review, user research, or manual accessibility testing.
- Building a full design system repository from scratch when an existing one already exists; use this skill to integrate it.

## First response: gather the minimum brief

Before creating files, ask only what is missing. Do not proceed on assumptions that change the product:

1. **Product**: name, one sentence of value, primary users.
2. **Scope**: what is in/out for this pass (one flow? all flows?).
3. **Platform**: web/mobile/desktop; viewport baseline.
4. **Depth**: `lean` / `full` / `audit` / `variant`.
5. **Constraints**: industry/compliance, brand, language, forbidden patterns.
6. **Existing artifacts**: docs, design system, code, screenshots, prior decisions.
7. **Output target**: local folder, repository, OpenUI/React/Vue, or a static prototype.

If the user says "just make it", use `lean`; never silently expand to a production scope.

## Modes

| Mode | Best for | Required output |
|---|---|---|
| **lean** | Quick validation of one flow | `EXPERIENCE.md`, `FLOW.md`, `STATES.md`, `A11Y.md` (checklist), `ACCEPTANCE.md`, clickable prototype |
| **full** | Handoff-ready prototype and specs | All artifacts in `references/artifacts.md`, prototype, tests, evidence |
| **audit** | Review an existing prototype | Findings + fix plan + updated artifacts; no rewrite unless asked |
| **variant** | Color/style/industry derivative | `variant.json`, token/style overrides, updated docs and screenshots |

## Workflow

Read `references/pipeline.md` for the detailed gates. Use `references/artifacts.md` for artifact contracts and `references/quality.md` for exit criteria.

```text
G0 Frame/plan
  → G1 Research
  → G2 Experience contract
  → G3 Flow + state model
  → G4 Visual system
  → G5 Accessibility + state coverage
  → G6 Acceptance
  → G7 Implementation (OpenUI or static prototype)
  → G8 Verification + evidence
  → G9 Iterate (failed checks go back to the responsible gate)
```

- G2/G3/G6 are **non-skippable** in `full` mode.
- G3 and G4 may be explored in parallel after G2, but visual freeze waits for the flow/state freeze.
- G7 waits for frozen G4/G5/G6 contracts.
- G8 is evidence, not a title. If it fails, go back to the gate that owns the defect.

## Composing the eight optional skills

Use what is installed; otherwise use the fallback references in this skill. Never block the whole process because one optional skill is missing.

| Gate | Optional skill | Role | Fallback |
|---|---|---|---|
| G0/G8 | `superpowers` (writing-plans, verification-before-completion) | plan and evidence discipline | this skill's plan/checklist |
| G1 | `emilkowalski/skills` (ui-research, prototype, review-animations) | references, directions, motion review | `references/pipeline.md` |
| G2 | `BMAD-METHOD` (UX Designer) | experience contract | experience template |
| G4 | `awesome-design-md` | DESIGN.md reference/data | design-system template |
| G3/G5 | `ui-ux-pro-max` | UX rules, states, accessibility | quality checklist |
| G3/G6 | `spec-kit` or `OpenSpec` | user stories, flow, Given/When/Then | flow/acceptance templates |
| G7 | `OpenUI` (+ official skill) | generative-UI implementation and handoff | static prototype + handoff template |
| G8 | `web-design-guidelines` + axe | review and automated a11y check | manual checklist |

Detailed roles, fallbacks, conflict precedence, and install examples: `references/composition.md`.

## Output tree

Use `scripts/scaffold.py` to create a project. A `full` project should look like:

```text
<project>/
  README.md
  UI-RESEARCH.md
  EXPERIENCE.md
  FLOW.md
  STATES.md
  DESIGN.md
  A11Y.md
  ACCEPTANCE.md
  OPENUI-HANDOFF.md
  PLAN-VERIFICATION.md
  index.html
  styles.css
  app.js
  tests/
  screenshots/
  variants/
```

A `lean` project may omit `UI-RESEARCH.md`, `DESIGN.md`, `OPENUI-HANDOFF.md`, and `PLAN-VERIFICATION.md`; it still needs an `A11Y.md` checklist and enough state/acceptance content to be testable.

## Hard rules

1. **One source of truth per layer**: visual=`DESIGN.md`; experience=`EXPERIENCE.md`; flow=`FLOW.md`; state=`STATES.md`; acceptance=`ACCEPTANCE.md`.
2. **Add, don't delete**: variants/industries may add states; they may not delete core states or recovery paths.
3. **Behavior before visual**: do not freeze visuals before the experience/flow contract.
4. **Accessibility is a gate**: target WCAG 2.2 AA; keyboard, focus, labels, live regions, native dialogs, reduced motion, 44px targets. Axe 0 is not a compliance claim.
5. **No fake claims**: do not report "implemented", "tested", "production-ready", or "WCAG compliant" without evidence.
6. **Prototype boundary**: no real accounts/payments/rendering/uploads/publishing/persistence unless explicitly in scope. Demo controls stay demo-only.
7. **No real data**: no PII/PHI, credentials, customer data, or unlicensed brand assets.
8. **No source-of-truth collisions**: do not let multiple skills each generate `DESIGN.md`; pick one and link to the rest.
9. **OpenUI/agent safety**: use component/action allowlists; irreversible actions require user click plus server-side checks; never render arbitrary HTML or expose secrets.
10. **No industry stereotypes**: industry is a profile, not a color. Validate with domain experts/users.

## Stop lines

Stop and report blockers instead of guessing when:

- There is no experience/flow/acceptance contract in `full` mode.
- A required state/recovery path would be deleted.
- Accessibility cannot be checked (no axe/browser/manual path) but the user wants a compliance claim.
- An industry variant lacks legal/regulatory input.
- The work would require real user data, credentials, payments, or an irreversible action without authorization.
- The prototype cannot pass its acceptance checks; do not call it finished.

## Finish

1. Run the project's checks; record commands and results.
2. Update `PLAN-VERIFICATION.md` with evidence and known gaps.
3. Report: files created, gates passed, checks run, what was not verified.
4. Link the prototype and the evidence; do not paste a wall of raw logs.

## Test case

See `examples/frametalk/` (full prototype and artifacts) and `examples/frametalk.md` (case study): the AIGC video platform prototype is a **test case** that exercised this pipeline with a static HTML prototype. It is not the skill's required domain.

## References

- `references/pipeline.md` — gates, inputs/outputs, exit criteria.
- `references/composition.md` — the eight skills, fallbacks, precedence.
- `references/artifacts.md` — required files and folder tree.
- `references/variants.md` — color/style/industry rules.
- `references/quality.md` — checklists, stop lines, acceptance.
- `references/prompts.md` — prompt recipes for each mode.
- `STANDARDS.md` — 组合规范与标准（中文）。
- `USAGE.md` — 安装与使用方式（中文）。
- `CAUTIONS.md` — 注意事项与停止线（中文）。
- `README.zh-CN.md` — 中文总览与介绍。
- `templates/` — artifact templates.
- `scripts/scaffold.py` — create a project skeleton.
- `scripts/check.py` — validate required artifacts and placeholders.
