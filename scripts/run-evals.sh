#!/bin/sh
# claude plugin eval needs the eval dir inside the plugin root (it refuses ".."),
# and the directory check limits the plugin folder to 512 files. So the evals live
# at evals/cabdesign/ and this script runs them against a temporary copy of the plugin.
# Usage: scripts/run-evals.sh [claude plugin eval options, e.g. --case 'add-*' --runs 1]
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp -R "$ROOT/plugins/cabdesign" "$TMP/cabdesign"
cp -R "$ROOT/evals/cabdesign" "$TMP/cabdesign/evals"
cd "$TMP/cabdesign"
claude plugin eval . --trust-plugin --output-dir "${EVAL_OUT:-$ROOT/evals/results}" "$@"
