# Composition — the eight optional skills

This skill is a **composition layer**. It does not bundle the eight sources below. Use them when available; use the fallbacks in this skill when they are not. Never block the whole process because one optional source is missing.

## 1. The sources

| Gate | Source | Type | Role | Fallback here |
|---|---|---|---|---|
| G0/G8 | [superpowers](https://github.com/obra/superpowers) | SKILL.md framework | `writing-plans`, `verification-before-completion` | `references/pipeline.md` + plan checklist |
| G1/G4/G8 | [emilkowalski/skills](https://github.com/emilkowalski/skills) | SKILL.md collection | `ui-research`, `prototype`, `review-animations` | `references/pipeline.md` + `templates/UI-RESEARCH.md` |
| G2 | [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | method + skills | UX Designer / experience contract | `references/artifacts.md` + `templates/EXPERIENCE.md` |
| G4 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | DESIGN.md data (no official SKILL.md) | visual reference/data | `templates/DESIGN.md` |
| G3/G5 | [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | SKILL.md | UX rules, states, accessibility | `references/quality.md` |
| G3/G6 | [spec-kit](https://github.com/github/spec-kit) / [OpenSpec](https://github.com/Fission-AI/OpenSpec) | CLI + (OpenSpec) skills | user stories, flow, Given/When/Then | `templates/FLOW.md` / `templates/ACCEPTANCE.md` |
| G7 | [OpenUI](https://github.com/thesysdev/openui) (+ [official skill](https://github.com/thesysdev/skills)) | framework + SKILL.md | generative UI, component contracts | static prototype + `templates/OPENUI-HANDOFF.md` |
| G8 | [web-design-guidelines](https://github.com/vercel-labs/agent-skills) | SKILL.md | UI/accessibility review | `references/quality.md` + manual checks |

Counting note (as of 2026-12-21): 8 categories; 10 public repositories if `spec-kit`/`OpenSpec` and `OpenUI`/official skill are counted separately; 7 sources provide a `SKILL.md` (superpowers, emil, BMAD, ui-ux-pro-max, OpenSpec, OpenUI official skill, web-design-guidelines). `awesome-design-md` is data, `spec-kit` is a CLI, `OpenUI` itself is a framework, and `axe-core`/`Playwright` are test tools — not Agent Skills.

## 2. What to install

You do **not** need all eight. Install only what you will actually use.

| Goal | Minimal set |
|---|---|
| Lean prototype, no agent tools | 0; use this skill's templates and a browser |
| Full design/spec pass with agents | awesome-design-md data + ui-ux-pro-max + web-design-guidelines; optionally superpowers/emil |
| Experience-heavy product | BMAD + spec-kit/OpenSpec + ui-ux-pro-max |
| OpenUI implementation | OpenUI framework + official OpenUI skill + ui-ux-pro-max |
| Industry variant | BMAD + spec-kit/OpenSpec + ui-ux-pro-max + web-design-guidelines plus legal/domain review |
| Just viewing the result | 0; static prototype needs only a browser |

Install examples (they are examples; use the target platform's skill manager and each repo's README):

```bash
# github.com/obra/superpowers
npx skills add https://github.com/obra/superpowers --skill writing-plans
# emilkowalski/skills
npx skills add emilkowalski/skills
# BMAD-METHOD (method module)
npx skills add bmad-code-org/BMAD-METHOD/skills/method --skill '*'
# ui-ux-pro-max
npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max
# web-design-guidelines
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
# OpenUI official skill
npx skills add thesysdev/skills --skill openui
# OpenSpec (CLI + skill option)
npm install -g @fission-ai/openspec@latest
npx skills add https://github.com/fission-ai/openspec --skill openspec
# spec-kit CLI
uv tool install specify-cli
# awesome-design-md: no install; copy/read DESIGN.md
```

`BMAD` is a method with many skills; install only the UX/other skills you need if your manager supports selective installation. Pin versions and review install scripts; these sources have their own licenses. They are **production tools**, not runtime dependencies of the prototype.

## 3. Load order

If the underlying skills are available, load them at the gate where they are useful:

1. `superpowers` writing-plans — G0; verification-before-completion — G8.
2. `emil` ui-research/prototype — G1/G4; review-animations — G8.
3. `BMAD` UX — G2.
4. `awesome-design-md` — G4.
5. `ui-ux-pro-max` — G3/G5.
6. `spec-kit` / `OpenSpec` — G3/G6.
7. `OpenUI` (+ official skill) — G7.
8. `web-design-guidelines` — G8.

Do not chain all of them blindly. Each gate has an artifact and an exit criterion; if a skill produces something that conflicts with the artifact's source of truth, resolve it by the precedence below.

## 4. Conflict precedence

1. Product/legal/compliance/user constraints.
2. `EXPERIENCE.md`, `FLOW.md`, `ACCEPTANCE.md` (what must be true).
3. `STATES.md`, `A11Y.md`, `DESIGN.md` (behavior/visual specifications).
4. Implementation (`index.html`/`app.js`, OpenUI output).
5. Audit findings (`web-design-guidelines`, axe, Playwright).
6. Personal/style preference.

Specific collisions:

- BMAD may produce a `DESIGN.md`; choose **one** visual source of truth. In this skill, `awesome-design-md` or the project's existing design system owns visual; BMAD owns `EXPERIENCE.md`.
- `ui-ux-pro-max` may generate design-system suggestions; visual tokens still come from `DESIGN.md`; use `ui-ux-pro-max` for rules/states/a11y.
- `emil` research/taste is evidence, not a rule database; use it to make decisions, not to overwrite accessibility/acceptance.
- `web-design-guidelines` findings are evidence; they do not override experience/acceptance; they feed back.
- `OpenUI` implements; it does not define the flow/state/acceptance.
- `superpowers` enforces evidence; it does not judge design quality.

## 5. Composition invariants

- Every gate has one artifact and one exit criterion.
- One source of truth per layer; link, don't duplicate.
- Skills are optional; the artifacts are mandatory in `full` mode.
- A skill cannot relax accessibility, acceptance, or security requirements.
- If a target environment has no Agent Skills support, use the artifacts and templates manually; do not invent a tool dependency.
- Record which skills were used, their versions, and any fallbacks in `PLAN-VERIFICATION.md`.
