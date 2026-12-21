# Variants — color, style, industry

A variant is a controlled change to an existing source of truth. It is never a license to delete behavior.

## 1. Invariants

- Core flow and state model.
- Async exits: success, failure/retry, cancel, leave/background.
- Failure recovery and preserved work.
- Pre-action checks and irreversible-action confirmations.
- Accessibility target (WCAG 2.2 AA).
- Copy baseline: specific errors; no hidden limits; no fake success.
- Prototype boundaries; demo controls not product features.
- One source of truth per layer.

## 2. Three levels

| Type | Change | Must not change | Must update |
|---|---|---|---|
| **Color** | semantic/brand/surface/status tokens | flow, state, copy, layout, motion | DESIGN, tokens, A11Y evidence, screenshots |
| **Style** | ≥4 of seven axes below | core flow/state/acceptance | DESIGN, UI-RESEARCH, A11Y (if motion/type), screenshots |
| **Industry** | profile, content, IA, trust/compliance, added states | core states/recovery; may not remove | EXPERIENCE, FLOW, STATES, ACCEPTANCE, DESIGN/A11Y if changed |

A style variant must change at least **4** of: density, geometry, typography, color temperature, imagery, motion, tone. Otherwise treat it as color only.

## 3. Color rules

- Text contrast: normal ≥4.5:1; large ≥3:1; UI/focus/icons ≥3:1.
- Status colors (success/error/warning/info) are independent of brand.
- Do not encode state with color alone; check grayscale.
- Max 1 primary brand + 1 accent per view; 3–4 surface levels.
- Gradients only for media/cover/decoration, never semantic backgrounds; 2–3 stops; preserve text contrast.
- Light/dark checked independently; focus/selected/disabled must remain distinguishable.
- If brand color cannot satisfy contrast, use it as fill with a safe text color, or as outline/icon; never lower contrast.
- Check covers/video/shadows/overlays/logo assets, not just `--bg`/`--panel`.

## 4. Style axes

| Axis | Values | Constraints |
|---|---|---|
| Density | compact / standard / airy | 0.75–1.25× spacing; 44px targets; meta ≥10px |
| Geometry | sharp / soft / pill | one radius family; ≤2 radius languages |
| Typography | grotesk / editorial / mono | ≤2 main families + mono; body 14–16px; h1 24–46px; line-height ≥1.45; CJK fallback |
| Color temperature | neutral / warm / cool | semantic colors independent; contrast unchanged |
| Imagery | photo / illustration / 3D / abstract | alt text; no brand mimicry; performance budget |
| Motion | minimal / functional / expressive | 100–300ms; no auto-play/flashing/infinite decoration; no hover transforms; reduced motion |
| Tone | formal / neutral / playful | errors still specific; no hype/blame/hidden limits |

Layout defaults: max width 1024–1440px; sidebar 200–280px; breakpoints 980/760/520; touch targets ≥44px.

## 5. Industry profile

Fill before implementation:

- Audience/role, task frequency, risk/trust.
- Data density, content type, platform.
- Compliance/legal/platform rules.
- Brand/tone, imagery, motion.
- Success metrics.
- **Added states** (required): e.g. approval, audit, permission-denied, session-expiry, MFA, consent, sensitive-data, clinician-review, age-gate, parental-consent, stock, price-change, return.

Rules:

- Industry variants may add states/flows; they may not delete core states.
- Add scenarios to `ACCEPTANCE.md`; keep the old ones passing.
- Get legal/domain expert review; don't substitute design for legal advice.
- No real PII/PHI/customer data; use synthetic data.
- No stereotype (e.g. "healthcare = blue") and no brand/competitor layout copying.
- OpenUI/agent whitelists and server-side checks still apply.

## 6. Variant manifest

Use `templates/variant.json`. Required fields:

`id`, `type`, `basedOn`, `industry`, `status`, `date`, `owner`, `intent`, `styleAxes`, `color`, `invariants`, `addedStates`, `removedStates` (must be empty), `compliance`, `acceptance`, `checks`, `screenshots`, `notes`.

## 7. Process

1. Classify; copy `templates/variant.json` to `variants/<id>/`.
2. Industry profile (if any); add states/compliance/acceptance.
3. Style: pick ≥4 axes; update DESIGN/UI-RESEARCH.
4. Color: override semantic tokens; handle media/shadow/logo; check contrast.
5. Implement only in `tokens.css`/`data-theme`/`data-style`; do not fork behavior.
6. Verify: original acceptance + new scenarios; axe/contrast/keyboard/reduced motion; screenshots.
7. Update the base docs and `variant.json` checks; `status` can move to `ready`.

## 8. Stop lines

- Contrast/axe failure → not done.
- Industry missing profile/compliance/added states → not ready.
- Deleted core state → reject.
- No manual screen-reader/zoom test → no WCAG compliance claim.
- No real model/billing/permission/persistence verification → no production claim.
