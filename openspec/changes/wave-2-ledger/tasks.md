# Wave 2 — tasks

## Tasks

### Task 1: valoric.ledger — ops, fold, undo/redo
#### Status
DONE
#### Requirements
- [x] Coalesce seam ported (Ops.hx:69 parity): event envelope i/t/w/k/p, closed Writer vocab {:human :golem :import} + EventKind, op-from-group, mark → root boolean
- [x] Op-hash tamper evidence (name/fwd/inv/from/to each move the 64-hex digest; id excluded by design)
- [x] Version vhash (carried v excluded from its own hash; tampered ops/parents no longer recompute; root commits byte-identical; transitivity)
- [x] Fold/undo/redo: fold-of-invert == genesis, redo = re-conjoin
#### Gate
verify.sh — JVM 120/0 (643 assertions) + Node 20/0 (303 assertions), 2026-08-05

### Task 2: Version DAG — branch/merge
#### Status
DONE
#### Requirements
- [x] 100 seeded replay-determinism cases (hand-rolled LCG, <2^53, node-exact)
- [x] 3-branch merge == hand-fold of parents[0] chain + declared resolution op; all branches independently reachable
#### Gate
3-branch merge scenario == hand-fold; `clojure -M:test` green

### Task 3: IndexedDB LedgerStore adapter
#### Status
IN PROGRESS
#### Requirements
- [ ] `valoric.store/LedgerStore` protocol (append!/read-all/branches) — WIP on disk
- [ ] `valoric.store.idb` adapter: one object store, atomic get+put append, `replace!` for undo/reset
- [ ] Workbench wired through the protocol only (read-all restore, append! land, replace! undo/reset); str ids end-to-end
- [ ] Browser-verified: boot → restore, op lands and survives reload, undo/reset rewrite, refusal leaves the ledger untouched
#### Gate
reload a session in headless Chromium, state identical; JVM regression green (currently 120/0)
#### Notes
WIP uncommitted: src/valoric/store.cljc, src/valoric/store/idb.cljs, workbench wiring, ds changes. Storyboard + 3 bugs fixed 2026-08-05 (UUID idb clone, bare-string act target, load-token race). User to review the workbench face in the browser (visual gate not self-certified). 2 shadow-cljs warnings to investigate.

### Task 4: Server store — port of the Go contract
#### Status
OPEN
#### Requirements
- [ ] Clojure store (ring/reitit, port of `valoric/sync/`) over the same protocol; push = append a tail, clone = read-all
- [ ] Loopback-bound until a public URL exists
#### Gate
push/clone round-trip; loopback binding holds

### Task 5: Canonical EDN round-trip
#### Status
DONE
#### Requirements
- [x] pr-str → read-string byte-identical on ledgers and documents
#### Gate
round-trip test over the corpus; verify.sh green

### Task 6: Provenance labels
#### Status
DONE
#### Requirements
- [x] 100-event scripted session (93 human / 5 golem / 2 import) → 13 coalesced ops; writer recovered per op span (D46)
- [x] golem-undo through op stream == coalesce of golem-free event stream
#### Gate
provenance recovery gate in ledger_test; verify.sh green
