# Product Prototype Pipeline

**English** | [简体中文](README.zh-CN.md)

> 中文简介：`product-prototype-pipeline` 是一个把 8 个公开 Agent Skills 组合成带门禁工作流的复合技能，用于产品原型、交互规范、设计系统、流程/状态、无障碍和验收。FrameTalk 只是测试案例。完整中文说明见 [README.zh-CN.md](README.zh-CN.md)。

> A **meta-skill** that combines eight public Agent Skills into one gated workflow for product prototype design: research → experience contract → flow/states → visual system → accessibility/acceptance → implementation → verification.

**The AIGC video platform prototype (FrameTalk) is a test case, not this skill's final content.** The reusable deliverable is the composition and its artifacts. The full test case lives inside this repo at [`examples/frametalk/`](examples/frametalk/); its legacy commit history is merged into this repository and the former standalone repo was deleted.

![Skill](https://img.shields.io/badge/skill-product--prototype--pipeline-blue)
![Agent Skills](https://img.shields.io/badge/Agent%20Skills-compatible-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Version](https://img.shields.io/badge/version-0.3.1-lightgrey)

## 中文文档

- [中文总览](README.zh-CN.md)
- [组合规范与标准](STANDARDS.md)
- [使用方式](USAGE.md)
- [注意事项与停止线](CAUTIONS.md)

## Why this skill

The individual skills are strong but fragmented. Used alone they can collide:

- `awesome-design-md` and BMAD can both produce a `DESIGN.md`.
- `ui-ux-pro-max` suggests design tokens while the visual source lives elsewhere.
- `emil` research is taste/evidence, not a rule database.
- `spec-kit`/`OpenSpec` define acceptance; OpenUI implements; `web-design-guidelines` audits.

This skill is the **orchestration layer**: one gate per artifact, one source of truth per layer, explicit fallbacks, and stop lines. It does not vendor the eight skills; it composes their methods. It works even if some of them are not installed.

## The eight sources

**Three backups** (selected by stars on 2026-12-21):

| Source | Role | Gate |
|---|---|---|
| [superpowers](https://github.com/obra/superpowers) | plan + verification discipline | G0/G8 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | research, prototype directions, motion review | G1/G4/G8 |
| [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | experience contract | G2 |

**Five main**:

- [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) — visual system / DESIGN.md (data repo; no official SKILL.md)
- [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) — UX rules, states, accessibility
- [spec-kit](https://github.com/github/spec-kit) / [OpenSpec](https://github.com/Fission-AI/OpenSpec) — flow, acceptance
- [OpenUI](https://github.com/thesysdev/openui) (+ [official skill](https://github.com/thesysdev/skills)) — generative UI implementation/handoff
- [web-design-guidelines](https://github.com/vercel-labs/agent-skills) — UI/accessibility review

Counting: 8 categories; 10 public repos if spec-kit/OpenSpec and OpenUI/framework+skill are split; 7 sources ship a `SKILL.md`. Details and fallbacks: [`references/composition.md`](references/composition.md).

## What's inside

| Path | Purpose |
|---|---|
| [`README.zh-CN.md`](README.zh-CN.md) | 中文总览与介绍 |
| [`SKILL.md`](SKILL.md) | The Agent Skill: when to use, modes, gates, rules, stop lines |
| [`STANDARDS.md`](STANDARDS.md) | 组合规范与标准（中文） |
| [`USAGE.md`](USAGE.md) | 安装、触发、模式、脚本、验证（中文） |
| [`CAUTIONS.md`](CAUTIONS.md) | 注意事项、反模式、停止线（中文） |
| [`references/pipeline.md`](references/pipeline.md) | G0–G9 gates, inputs/outputs, exit criteria |
| [`references/composition.md`](references/composition.md) | Eight skills, fallbacks, precedence, install examples |
| [`references/artifacts.md`](references/artifacts.md) | Artifact contracts, sections, tree |
| [`references/variants.md`](references/variants.md) | Color/style/industry variant rules |
| [`references/quality.md`](references/quality.md) | Checklists, evidence, stop lines |
| [`references/prompts.md`](references/prompts.md) | Prompt recipes |
| [`templates/`](templates/) | Artifact templates (EXPERIENCE, FLOW, STATES, DESIGN, A11Y, ACCEPTANCE, etc.) |
| [`scripts/scaffold.py`](scripts/scaffold.py) | Create a project skeleton |
| [`scripts/check.py`](scripts/check.py) | Validate required artifacts/placeholders |
| [`examples/frametalk/`](examples/frametalk/) | Full AIGC test case: prototype, docs, screenshots, variants, tests |
| [`examples/frametalk.md`](examples/frametalk.md) | The AIGC test case case study |
| [`tests/test_scripts.sh`](tests/test_scripts.sh) | Script smoke tests (scaffold/check/strict/lean/variant) |

## Install

**The repo is public — install:**

```bash
npx skills add https://github.com/T1771T/product-prototype-pipeline --skill product-prototype-pipeline
```

Or copy this folder into your agent's skills directory (the folder name and the `name` field should match: `product-prototype-pipeline`).

The eight underlying sources are **optional**. Install only the layers you need; examples and fallbacks are in `references/composition.md`. The skill works without them using its templates and references.

## Use

Trigger it naturally, or be explicit:

```text
Use product-prototype-pipeline to design a clickable prototype for [product].
Users: [roles]. Core job: [job]. Scope: [flow(s)].
Platform: web, 1440×900 / 390×844. Mode: full.
Industry/compliance: [industry]. Language: Chinese.
```

More prompts: [`references/prompts.md`](references/prompts.md).

### Modes

| Mode | Best for | Required output |
|---|---|---|
| `lean` | Quick validation of one flow | EXPERIENCE, FLOW, STATES, A11Y, ACCEPTANCE, prototype |
| `full` | Handoff-ready spec + prototype | All artifacts, implementation/handoff, tests, evidence |
| `audit` | Review an existing prototype | Findings, fix plan, updated artifacts |
| `variant` | Color/style/industry derivative | `variant.json`, tokens/styles, updated docs/screenshots |

### Start a project

```bash
python3 scripts/scaffold.py --product "My Product" --out ./my-prototype --mode full
python3 scripts/check.py --dir ./my-prototype --mode full
```

## Gates

```text
G0 Frame/plan → G1 Research → G2 Experience → G3 Flow/state
→ G4 Visual → G5 A11y/state → G6 Acceptance → G7 Implementation
→ G8 Verification → G9 Iterate
```

- G2/G3/G6 are non-skippable in `full` mode.
- Explore in parallel, freeze in order; visual freeze waits for flow/state; implementation waits for frozen visual/state/acceptance contracts.
- No evidence, no done. Failed checks return to the owning gate.

See [`references/pipeline.md`](references/pipeline.md).

## Hard rules

- One source of truth per layer.
- Add states, never delete core states/recovery paths.
- Behavior before visual.
- Accessibility is a gate; axe 0 is not a compliance claim.
- No real PII/PHI, credentials, customer data, or unlicensed brand assets.
- No fake "done/production-ready/WCAG compliant" claims.
- OpenUI/agent: component/action allowlists, server-side checks, no arbitrary HTML, no model-triggered irreversible actions.
- Demo controls stay demo-only; prototypes do not pretend to be production.

## Test case

[`examples/frametalk.md`](examples/frametalk.md) describes how this pipeline produced the AIGC video platform prototype. The prototype exercised G0–G8 with a static HTML build and 32 checks; it is **one test case**, not the required domain. The full example lives in [`examples/frametalk/`](examples/frametalk/); its legacy history is merged into this repository and the former standalone repo was deleted.

## Tests

```bash
bash tests/test_scripts.sh
```

Expected: `test_scripts: OK`. The scripts use only the Python standard library; no prototype runtime dependencies are installed.

## Status and limits

- Version 0.3.1; the composite method, standards, usage, and cautions are documented; helper scripts are tested.
- The eight underlying skills are not bundled; their licenses/versions are separate.
- This skill does not replace user research, legal/compliance review, or manual accessibility testing.
- It is not a production implementation pipeline; it produces prototypes and handoff specifications.
- The AIGC example is included under `examples/frametalk/`; this repository is public. Use your own product to validate.

## License

MIT — see [`LICENSE`](LICENSE). The eight external sources retain their own licenses and are not redistributed here.

## Credits

Thanks to the authors/communities of superpowers, emilkowalski/skills, BMAD-METHOD, awesome-design-md, ui-ux-pro-max, spec-kit, OpenSpec, OpenUI, thesysdev/skills, and web-design-guidelines.
