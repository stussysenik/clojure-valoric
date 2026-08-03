#!/bin/bash
# verify.sh — the cumulative gate suite. Every gate exits non-zero or
# verify.sh fails. Gates print what they did not prove.
set -e
cd "$(dirname "$0")" || exit 1

echo "========================================"
echo " clojure-valoric verify.sh — cumulative"
echo "========================================"
echo

echo "=== Wave 0 — the seed ==="
clojure -M:test
echo

echo "=== Gates print what they did NOT prove ==="
echo "  - shadow-cljs toolchain compile (lands Wave 3, workbench)"
echo "  - repl == node == browser parity (lands Wave 1)"
echo "  - all Wave 1 kernel behavior: fold, gate-1, gate-2"
echo "  - visual: the face is the user's, never self-certified"
