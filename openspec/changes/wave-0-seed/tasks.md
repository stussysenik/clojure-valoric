# Wave 0 — tasks

## Tasks

### Task 1: Factory records + toolchain
#### Status
DONE
#### Requirements
- [x] CLAUDE.md, WAVES.md, DECISIONS.md, SPECS/, tasks/state.json, dispatcher/status/verify scripts, git init
- [x] deps.edn + shadow-cljs skeleton; `valoric.kernel` + `valoric.ds` namespaces
#### Gate
`clojure -M:test` green (78/0, 2026-08-03)

### Task 2: tokens.edn port
#### Status
DONE
#### Requirements
- [x] `ds/tokens.edn` verbatim from `valoric/ds/tokens.json`
#### Gate
`ds-test/tokens-edn-is-a-faithful-port`

### Task 3: Scale sets derived from tokens
#### Status
DONE
#### Requirements
- [x] Scale sets == token keys, by test, never hand-copied
#### Gate
`ds-test/scale-sets-equal-token-keys` + `spec-sets-match-derived`

### Task 4: Corpus fixtures ported to EDN
#### Status
DONE
#### Requirements
- [x] `valoric/kernel/corpus/` ported (24 fixtures, byte-stable round-trip)
#### Gate
`corpus-test/corpus-fidelity` + `corpus-loads-and-prints-identically`
