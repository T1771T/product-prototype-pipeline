# Artifacts — contracts, tree, and required sections

Each artifact has one owner gate and one source of truth. Do not duplicate the same content in multiple files; link instead.

## 1. Tree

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
    _template/
    <variant-id>/
```

`lean` may omit `UI-RESEARCH`, `DESIGN`, `A11Y`, `OPENUI-HANDOFF`, `PLAN-VERIFICATION`; `full` must include all. `audit` may only update findings + affected artifacts. `variant` adds `variant.json` and `tokens.css` under `variants/<id>/`.

## 2. Required sections

### README.md

- What it is / is not.
- Quick start (zero-install path first).
- How to install optional test/agent tooling.
- Demo path.
- File index.
- Verification summary.
- Bounds/known gaps.

### UI-RESEARCH.md

- References and evidence level.
- Patterns adopted/skipped.
- 3 directions and trade-offs.
- Recommendation.
- Motion/accessibility observations.
- Open questions.

### EXPERIENCE.md

- Roles, jobs, frequency, risk.
- Principles.
- Journey map.
- Behavior contracts per step (success/failure/cancel/empty/partial/offline/permission).
- Edge states/recovery.
- Accessibility and acceptance handoff.
- Assumptions/open questions.

### FLOW.md

- Happy path.
- Branches/alternatives.
- Error, cancellation, timeout, retry, background/resume.
- Permissions/tiers/quota.
- State model; transitions.
- Interruption/return behavior.

### STATES.md

- Screen × state matrix.
- Actual copy for each state.
- Entry/exit/recovery actions.
- Ownership/limits.

### DESIGN.md

- Direction/3 references.
- Semantic tokens; surfaces/text/accents/status.
- Typography; spacing; radii; elevation.
- Component inventory.
- Motion and reduced motion.
- Responsive and touch targets.
- Do/don't; known gaps.

### A11Y.md

- Target (WCAG 2.2 AA).
- Structure/landmarks/headings.
- Keyboard/focus order/focus return/escape.
- Forms/errors.
- Dynamic content/live regions/progress.
- Dialogs.
- Media/captions/transcripts.
- Reduced motion/contrast/touch.
- Test evidence; gaps.

### ACCEPTANCE.md

- User stories.
- Given/When/Then scenarios.
- Requirements mapped to tests.
- Success criteria.
- Out of scope.
- Prototype vs production acceptance.

### OPENUI-HANDOFF.md

- Component contracts.
- Allowed actions and state machine.
- Data/params; error/fallback.
- Whitelist and security constraints.
- Integration steps.
- Items that must not be delegated to the model.

### PLAN-VERIFICATION.md

- Plan and gates.
- Commands and results.
- Evidence links/screenshots.
- What is not verified.
- Skill versions/fallbacks used.

## 3. Minimum per mode

| Artifact | lean | full | audit | variant |
|---|---|---|---|---|
| README | ✅ | ✅ | optional | update |
| UI-RESEARCH | — | ✅ | consult | consult |
| EXPERIENCE | ✅ | ✅ | consult | consult |
| FLOW | ✅ | ✅ | review | add states |
| STATES | ✅ | ✅ | review | update |
| DESIGN | compact | ✅ | review | style/color |
| A11Y | checklist | ✅ | review | re-check |
| ACCEPTANCE | ✅ | ✅ | review | add scenarios |
| OPENUI-HANDOFF | — | if OpenUI | review | update |
| PLAN-VERIFICATION | — | ✅ | ✅ | ✅ |

## 4. Scaffold and check

```bash
python3 scripts/scaffold.py --product "My Product" --out ./my-prototype --mode full
python3 scripts/check.py --dir ./my-prototype --mode full
```

- `scaffold.py` copies the templates and replaces `{{PRODUCT}}`, `{{DATE}}`, `{{MODE}}`.
- `check.py` checks required files and placeholders; it does not replace design judgment.
- Both are optional; copy the templates manually if you prefer.

## 5. Linking, not duplicating

- `DESIGN.md` can link to `STATES.md` for behavior instead of copying state tables.
- `ACCEPTANCE.md` can reference `FLOW.md` IDs.
- `PLAN-VERIFICATION.md` can reference screenshots/tests.
- Do not let two skills each generate `DESIGN.md`; choose one source of truth.
- If an artifact changes, check for broken links and stale claims in the other artifacts.
