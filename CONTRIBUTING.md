# Contributing

Thanks for taking a look at FrameTalk. This repository is a **fictional product prototype** and a documentation example, not a production application.

## Good first contributions

- Fix a typo in the docs or a copy issue in the prototype.
- Improve a state, error message, or recovery path.
- Add a screenshot or a test for an existing behavior.
- Propose a color/style/industry variant using `variants/_template/` and `VARIANTS.md`.

## Before you start

1. Read [README.md](README.md) for scope and demo paths.
2. Read [PLUGIN-ORDER.md](PLUGIN-ORDER.md) for the layered workflow and constraints.
3. If you are changing a variant, read [VARIANTS.md](VARIANTS.md) and fill `variant.json`.
4. Keep the product boundary clear: no real accounts, payments, rendering, uploads, publishing, or persistence.

## Local checks

```bash
node --check app.js
# Chrome is required by default:
python3 tests/verify.py
# Optional accessibility scan:
npm install axe-core@4.10.3
AXE_PATH=node_modules/axe-core/axe.min.js python3 tests/verify.py
```

- The prototype itself has **no build step** and no runtime dependencies.
- `tests/verify.py` needs Python + Playwright + Chrome (or `BROWSER_CHANNEL=chromium` after installing Chromium).
- If you change a state or a flow, update the relevant doc: `DESIGN.md`, `EXPERIENCE.md`, `FLOW.md`, `STATES.md`, `A11Y.md`, `ACCEPTANCE.md`, `PLAN-VERIFICATION.md`.

## Rules

- **Do not** add real customer data, PII/PHI, credentials, API keys, or private company data.
- **Do not** use real brand logos, fonts, or images without permission; all example data is fictional.
- **Do not** claim WCAG compliance from axe results alone; manual screen-reader testing is still required for production.
- **Do not** let a visual style override accessibility or acceptance criteria.
- **Do not** delete core states/recovery paths; add them instead.
- **Do not** have multiple skills generate the same source of truth; see `PLUGIN-ORDER.md`.
- Prefer native HTML controls, keyboard access, visible focus, reduced-motion support, and 44px touch targets.
- Keep the prototype dependency-free: no external fonts, images, CDNs, or build tooling in the runtime.

## Pull requests

- Keep changes focused; include a short what/why.
- Add or update screenshots if the visual changes.
- Include verification output and note anything you could not verify.
- For a new variant: include `variant.json`, any `tokens.css`, and the updated docs.

## License

By contributing, you agree that your contributions are licensed under the MIT License (see [LICENSE](LICENSE)).
