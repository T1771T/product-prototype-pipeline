# Security

## Scope

This repository is a **static prototype** with fictional data. It does not include a real backend, authentication, payments, storage, video rendering, or publishing. It is not intended to run with real user data.

## Reporting

- Please report security issues privately via **GitHub Security Advisories** for this repository.
- Do not open a public issue with exploit details, credentials, or personal data.
- Do not paste API keys, passwords, tokens, or real customer data into issues/PRs.

## Notes for users

- The prototype itself needs no server-side setup; serve it as static files.
- The optional test script uses Playwright and Google Chrome; review `tests/verify.py` before running it.
- This repository references external skills/tools (OpenUI, BMAD, superpowers, emilkowalski/skills, spec-kit, OpenSpec, ui-ux-pro-max, web-design-guidelines). They are **not bundled**. Review their licenses and installation scripts before use.
- Do not run arbitrary install scripts from untrusted sources; pin versions and review what they execute.
- For production, add real authentication/authorization, billing, audit logs, content moderation, rate limiting, secret management, and a security review.
