#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

python3 "$ROOT/scripts/scaffold.py" --product "Test Product" --out "$TMP/full" --mode full --force >/dev/null
python3 "$ROOT/scripts/check.py" --dir "$TMP/full" --mode full >/dev/null

if python3 "$ROOT/scripts/check.py" --dir "$TMP/full" --mode full --strict >/dev/null 2>&1; then
  echo "expected strict check to fail for scaffold placeholders"
  exit 1
fi

python3 "$ROOT/scripts/scaffold.py" --product "Test Product" --out "$TMP/lean" --mode lean --force >/dev/null
python3 "$ROOT/scripts/check.py" --dir "$TMP/lean" --mode lean >/dev/null

python3 "$ROOT/scripts/scaffold.py" --product "Test Product" --out "$TMP/variant" --mode variant --force >/dev/null
python3 "$ROOT/scripts/check.py" --dir "$TMP/variant" --mode variant >/dev/null

echo "test_scripts: OK"
