#!/usr/bin/env python3
"""Create a product-prototype project skeleton from the skill templates."""
from __future__ import annotations

import argparse
import datetime as dt
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TEMPLATES = ROOT / "templates"

FULL_DOCS = [
    "README.md", "UI-RESEARCH.md", "EXPERIENCE.md", "FLOW.md", "STATES.md",
    "DESIGN.md", "A11Y.md", "ACCEPTANCE.md", "OPENUI-HANDOFF.md",
    "PLAN-VERIFICATION.md",
]
LEAN_DOCS = ["README.md", "EXPERIENCE.md", "FLOW.md", "STATES.md", "A11Y.md", "ACCEPTANCE.md"]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--product", default="New Product", help="product name")
    parser.add_argument("--out", required=True, help="output project directory")
    parser.add_argument("--mode", choices=["full", "lean", "variant"], default="full")
    parser.add_argument("--date", default=dt.date.today().isoformat())
    parser.add_argument("--force", action="store_true", help="overwrite existing files")
    return parser.parse_args()


def copy_text(src: pathlib.Path, dest: pathlib.Path, replacements: dict[str, str], force: bool) -> None:
    if dest.exists() and not force:
        print(f"SKIP  {dest} (exists; use --force)")
        return
    text = src.read_text()
    for key, value in replacements.items():
        text = text.replace("{{" + key + "}}", value)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(text)
    print(f"WRITE {dest}")


def main() -> int:
    args = parse_args()
    out = pathlib.Path(args.out).expanduser().resolve()
    replacements = {"PRODUCT": args.product, "DATE": args.date, "MODE": args.mode}

    if args.mode == "full":
        docs = FULL_DOCS
    elif args.mode == "lean":
        docs = LEAN_DOCS
    else:
        docs = ["README.md", "DESIGN.md"]
    for name in docs:
        copy_text(TEMPLATES / name, out / name, replacements, args.force)

    (out / "screenshots").mkdir(exist_ok=True)
    (out / "tests").mkdir(exist_ok=True)

    if args.mode in ("full", "variant"):
        vdir = out / "variants" / "_template"
        vdir.mkdir(parents=True, exist_ok=True)
        copy_text(TEMPLATES / "variant.json", vdir / "variant.json", replacements, args.force)
        copy_text(TEMPLATES / "tokens.css", vdir / "tokens.css", replacements, args.force)

    print(f"\nCreated {args.mode} project at {out}")
    if args.mode != "variant":
        print("Next: fill the templates, then run scripts/check.py --dir " + str(out))
    else:
        print("Next: copy variants/_template to variants/<id>, fill it, then update the base docs.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
