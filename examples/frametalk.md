# Test case — FrameTalk AIGC video platform

> This is **one test case** for the product-prototype-pipeline skill, not the skill's required domain. The reusable deliverable is the pipeline, templates, and rules.

## Why this case

FrameTalk is a fictional AIGC video studio. It stresses the pipeline because it has:

- a multi-step creation flow (brief → style → storyboard → generation → review → export);
- asynchronous jobs, background continuation, cancel, failure, retry, and partial success;
- credits, 4K permission, offline, empty, and demo controls;
- a media-first visual system with dark UI and motion;
- accessibility and state-reference needs.

It is still a static prototype with synthetic data; it is not a production system.

## How the eight sources mapped

| Gate | Source | What it contributed | Artifact |
|---|---|---|---|
| G0/G8 | superpowers | plan, verification discipline | PLAN-VERIFICATION |
| G1/G4/G8 | emilkowalski/skills | UI research, prototype directions, motion review | UI-RESEARCH + prototype |
| G2 | BMAD-METHOD | experience contract | EXPERIENCE |
| G4 | awesome-design-md | visual reference / DESIGN.md | DESIGN |
| G3/G5 | ui-ux-pro-max | UX rules, states, accessibility | STATES / A11Y |
| G3/G6 | spec-kit / OpenSpec | flow, user stories, Given/When/Then | FLOW / ACCEPTANCE |
| G7 | OpenUI | component/handoff contract (static prototype first) | OPENUI-HANDOFF |
| G8 | web-design-guidelines + axe | review and automated a11y | PLAN-VERIFICATION |

The visual source of truth was `awesome-design-md` / `DESIGN.md`; BMAD owned `EXPERIENCE.md`. `ui-ux-pro-max` supplied rules/states/a11y; `spec-kit`/`OpenSpec` owned acceptance. No two sources owned the same artifact.

## Gate result

- G0: plan/scope/non-goals.
- G1: references and directions.
- G2: roles/jobs/journey/edge states.
- G3: project and scene state models; failures/cancel/background.
- G4: Studio Dark system; tokens/components/motion.
- G5: screen × state matrix; keyboard/focus/label checks.
- G6: acceptance scenarios and measurable success criteria.
- G7: clickable prototype; OpenUI handoff; no real backend.
- G8: 32 checks, 0 console/page errors, axe 20 states 0 violations.

## Evidence

- In this repo: [`examples/frametalk/`](frametalk/) (legacy history merged; former standalone repo deleted)
- `tests/verify.py`: 32 passed / 0 failed.
- axe-core: 20 page/state scans, 0 violations (script covers 10).
- Not verified: real screen reader, 200%/400% zoom, real video/audio, persistence, user testing.

## What it proves

- The pipeline can produce a coherent prototype with design, interaction, state, accessibility, and acceptance artifacts.
- State/failure/cancel/background behaviors can be specified and checked in a static prototype.
- UI research, experience, visual, rules, specs, implementation, and audit can be composed without letting one source own everything.

## What it does not prove

- It does not prove production readiness, real model quality, real permissions/billing, content moderation, or legal compliance.
- It does not prove the pipeline is domain-agnostic beyond this case; validate with another product before generalizing.
- It is not a substitute for user research, manual accessibility testing, or domain expertise.

## Scope reminder

The AIGC example is intentionally **not** the skill's product. Use this case to understand the gates, artifacts, and evidence; apply the same process to your own product.
