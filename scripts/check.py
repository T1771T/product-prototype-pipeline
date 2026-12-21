#!/usr/bin/env python3
"""Check required artifacts and template placeholders for a prototype project."""
from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys

HEADINGS = {
    "README.md": ["## Quick start"],
    "UI-RESEARCH.md": ["## References", "## Three directions"],
    "EXPERIENCE.md": ["## Roles and jobs", "## Behavior contract"],
    "FLOW.md": ["## Main flow", "## Entity states"],
    "STATES.md": ["## Matrix"],
    "DESIGN.md": ["## Semantic tokens"],
    "A11Y.md": ["## Structure"],
    "ACCEPTANCE.md": ["## Given / When / Then"],
    "OPENUI-HANDOFF.md": ["## Components", "## Allowed actions"],
    "PLAN-VERIFICATION.md": ["## Plan"],
}
FULL = list(HEADINGS)
LEAN = ["README.md", "EXPERIENCE.md", "FLOW.md", "STATES.md", "A11Y.md", "ACCEPTANCE.md"]
PLACEHOLDER = re.compile(r"\{\{[A-Z0-9_]+\}\}")
PLACEHOLDER_ALT = re.compile(r"\breplace-me\b")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dir", required=True, help="project directory")
    parser.add_argument("--mode", choices=["full", "lean", "audit", "variant"], default="full")
    parser.add_argument("--strict", action="store_true", help="fail if template placeholders remain")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    root = pathlib.Path(args.dir).expanduser().resolve()
    if not root.is_dir():
        print(f"FAIL  not a directory: {root}")
        return 1

    if args.mode == "full":
        required = FULL
    elif args.mode == "lean":
        required = LEAN
    elif args.mode == "audit":
        required = ["README.md", "PLAN-VERIFICATION.md"]
        if not any((root / f).exists() for f in ("EXPERIENCE.md", "FLOW.md", "STATES.md", "ACCEPTANCE.md")):
            print("FAIL  audit needs at least one of EXPERIENCE/FLOW/STATES/ACCEPTANCE")
            return 1
    else:
        required = ["README.md", "DESIGN.md"]

    failures: list[str] = []
    warnings: list[str] = []
    placeholder_total = 0

    for name in required:
        path = root / name
        if not path.exists():
            failures.append(f"missing {name}")
            continue
        text = path.read_text()
        count = len(PLACEHOLDER.findall(text)) + len(PLACEHOLDER_ALT.findall(text))
        placeholder_total += count
        if count:
            warnings.append(f"{name}: {count} placeholder(s) remain")
        for heading in HEADINGS.get(name, []):
            if heading not in text:
                failures.append(f"{name}: missing heading {heading}")

    if args.mode == "variant":
        manifests = sorted((root / "variants").glob("*/variant.json")) if (root / "variants").is_dir() else []
        if not manifests:
            failures.append("variant mode needs at least one variants/*/variant.json")
        for manifest in manifests:
            try:
                json.loads(manifest.read_text())
            except Exception as exc:
                failures.append(f"{manifest}: invalid JSON: {exc}")

    for msg in warnings:
        print(f"WARN  {msg}")
    if args.strict and placeholder_total:
        failures.append(f"strict mode: {placeholder_total} placeholder(s) remain")

    if failures:
        for msg in failures:
            print(f"FAIL  {msg}")
        print(f"\n{len(failures)} failure(s); {placeholder_total} placeholder(s).")
        return 1

    print(f"OK    {args.mode} project: {root}")
    print(f"      {len(required)} required artifact(s) checked; {placeholder_total} placeholder(s) remain.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
