# Prompt recipes

Use these after installing the skill. The skill name triggers automatically; these prompts show the intended modes.

## New project — full

> Use product-prototype-pipeline to design a clickable prototype for **[product]**.
> Users: **[roles]**. Core job: **[job]**.
> Scope: **[flow(s)]**; out of scope: **[non-goals]**.
> Platform: **[web/mobile]**, baseline **[1440×900 / 390×844]**.
> Mode: full. Industry/compliance: **[industry]**. Language: **[Chinese]**.
> Start with G0/G1; stop and ask only for missing decisions.

## New project — lean

> Use product-prototype-pipeline in lean mode to validate **[one flow]**.
> Produce EXPERIENCE, FLOW, STATES, ACCEPTANCE and a clickable static prototype.
> Do not add production integration.

## Audit

> Use product-prototype-pipeline to audit this prototype for missing states, failure/recovery, accessibility and acceptance gaps. Rank findings by gate; don't rewrite unless asked.

## Variant

> Use product-prototype-pipeline variant mode to produce a **[color/style/industry]** variant of **[project]**.
> Keep the core flow/states; add industry states if needed; update tokens, docs, acceptance and screenshots.
> Run the same verification plus variant scenarios.

## Composition check

> Use product-prototype-pipeline to show which of the eight optional skills you used, which you skipped, and which fallbacks you applied. Record versions in PLAN-VERIFICATION.md.

## Review a skill composition

> Use product-prototype-pipeline to review a proposed stack of Agent Skills. For each skill, state its gate, source of truth, fallback, and conflict risk. Do not let two skills own the same artifact.

## Anti-patterns to reject

> Don't produce only a pretty screen. Don't delete error/cancel/recovery states. Don't use color alone. Don't claim WCAG compliance from axe. Don't add real PII or production integrations to a prototype.

## Handoff

> Use product-prototype-pipeline to prepare an OpenUI handoff: component contracts, allowed actions, state machine, error/fallback, security constraints, and items that must not be delegated to the model.
