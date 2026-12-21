# Contributing

This repo is a **skill composition**, not a product. It packages a workflow and templates.

## Good contributions

- Tighten a gate/exit criterion or remove a contradiction.
- Improve a template section or a prompt recipe.
- Add a test case or a fallback for a missing optional skill.
- Add a script check that catches a real failure.

## Rules

- Do not vendor the eight external skills; link to them and respect their licenses.
- Keep one source of truth per artifact; avoid duplicate/contradictory instructions.
- Do not lower accessibility/acceptance/security requirements for convenience.
- Do not add real PII/PHI, credentials, or unlicensed assets.
- Keep the skill self-contained: it must work with fewer optional skills installed.
- Update `SKILL.md`, `references/`, and templates together when changing the method.

## Checks

```bash
bash tests/test_scripts.sh
```

The scripts use only the Python standard library.

## License

By contributing you agree your contributions are MIT-licensed (see `LICENSE`). The external skills are not part of this repo and retain their own licenses.
