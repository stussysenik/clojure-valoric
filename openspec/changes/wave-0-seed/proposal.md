# Wave 0 — the seed

## Why

A branch needs its skeleton before any algebra: factory records (the interlock of README/DECISIONS/WAVES/SPECS/tasks), a Clojure toolchain, and the two data fixtures everything else is gated against — `ds/tokens.edn` and the corpus.

## What Changes

Bootstraps the factory (CLAUDE.md, tasks machinery, verify.sh, git init), deps.edn + shadow-cljs skeleton, the tokens port, scale-set derivation, and the 24 corpus fixtures ported to EDN.

## Impact

No product surface — it is the soil. Wave 1 plants in it. Recorded 2026-08-03, green 78/0.
