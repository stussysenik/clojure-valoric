# Wave 1 — tasks

## Tasks

### Task 1: Gate-1 shape spec + path-qualified errors
#### Status
DONE
#### Requirements
- [x] Schema over the wire shape: required keys, closed sets, id refs, on-scale positions
- [x] ~30 refusal classes pinned at exact wire paths with teaching moments
#### Gate
corpus 100% round-trip byte-identical; `clojure -M:test` 154/0 (2026-08-03)

### Task 2: Gate-2 graph type-check
#### Status
DONE
#### Requirements
- [x] Seat types match action data; derived-cell typing + acyclicity; one writer per slot; routers; schema version
- [x] 4 dead-app fixtures pass gate 1, refused by gate 2, reasons path-qualified
#### Gate
`clojure -M:test` 275/0 (2026-08-03)

### Task 3: eval-doc fold + step budget + :now
#### Status
DONE
#### Requirements
- [x] Pure fold over ledger events, headless, deterministic, budget refusals never hang
#### Gate
corpus behavioral parity vs Haxe `kernel/tests/` tables

### Task 4: Parity repl == node == browser
#### Status
DONE
#### Requirements
- [x] Same evaluator file everywhere; corpus state hashes identical on all three hosts
#### Gate
verify.sh (JVM 101/0 + Node 1/0, 2026-08-03); browser workbench displays parity status
