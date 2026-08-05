#!/bin/bash
# verify.sh — the cumulative gate suite. Every gate exits non-zero or
# verify.sh fails. Gates print what they did not prove.
set -e
cd "$(dirname "$0")" || exit 1

echo "========================================"
echo " clojure-valoric verify.sh — cumulative"
echo "========================================"
echo

echo "=== JVM Clojure Tests ==="
clojure -M:test
echo

echo "=== Node.js ClojureScript Tests (Parity) ==="
npx shadow-cljs compile test
echo

echo "=== Gates print what they did NOT prove ==="
echo "  - shadow-cljs toolchain compile (lands Wave 3, workbench)"
echo "  - visual: the face is the user's, never self-certified"
