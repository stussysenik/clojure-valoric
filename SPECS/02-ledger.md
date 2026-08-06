# SPEC 02 — the ledger

The book that remembers. Ported from `valoric/kernel/ledger/` (Haxe). In the
Haxe branch the ledger's storage, serialization and DAG were organs; in
Clojure the first two are the language itself — the spec's job is the laws and
the ops, not the bytes.

## 1. The object

A ledger is an **append-only, content-addressed vector of typed events**. In
Clojure terms it is a persistent vector of event maps, held in one atom,
folded by the kernel. Nothing is ever mutated; every change is a conjoin.

```clojure
(defn new-ledger [] {:head nil :events []})   ;; :head = the version DAG node

;; one event — keystroke-granular, from human, LLM, or import alike
{:id #uuid "…"
 :kind :op                    ;; :op | :morph | :golem-proposal | :golem-accept | :golem-refuse
 :ts 1722600000000
 :who :human                  ;; provenance is free because ops are labeled (D46)
 :op {:name :set-node-prop
      :node :r1
      :prop :gap
      :to 1}}                ;; :to always on the closed scale — gate 1
```

**Law**: the op set is closed (the Haxe `ops/` lexicon — same names, same
seats). `lego`'s reversible `Op` ledger lesson: human edit, LLM proposal and
import are the same op, so undo, replay and audit are the same read.

## 2. State = fold(ledger)

```clojure
(defn fold [ledger]
  (reduce apply-op {} (:events ledger)))
```

- `state` is a pure function of the ledger; `undo` = drop last op; `redo` =
  re-conjoin; **branch** = fork the vector with a parent pointer; **diff** =
  fold A minus fold B. Infinite history, replay, versioning are reads — canon
  7, unchanged.
- The version DAG (Haxe `version DAG`): branches are vectors whose first
  element records the parent head. Cheap by construction — persistent vectors
  give structural sharing, which is the entire "branching history is free"
  claim.
- Derived cells are never written: they are absent from the ledger by law,
  recomputed by the fold (D76).

## 3. Persistence — IndexedDB in the browser, disk on the server

The web product's storage layers, all behind one protocol:

```clojure
(defprotocol LedgerStore
  (append! [store ledger evt])
  (read-all [store ledger-id])
  (branches [store ledger-id]))
```

- **Workbench**: IndexedDB via a thin CLJS adapter. Local-first (canon 22) —
  the user owns the ledger; no server required to make or edit.
- **Server** (`ship`): a Clojure store over the same protocol; push = append
  a tail, clone = read-all. The Go server's contract in `valoric/sync/` is
  the spec, ported — loopback-bound until a public URL exists (the launch
  law: a URL that never reached its machine is N7's defect).
- **Remix is a fork**: a remix is a new ledger with a parent pointer to the
  source head — a URL parameter (canon 18).

**Storage law (D-C18)**: all storage in the product is document / key-value
stores — the ledger is a flat EDN vector in one object store; a creation's
data is a document; nothing relational anywhere. A query is a projection
over a fold, never a table; a JOIN is a read, never a layer. Every store has
one job and holds one kind of thing (UNIX law: tiny things that compose) —
a store that needs a second kind is two stores.

## 4. The canonical format is EDN

One document, two surfaces — the Haxe `Lisp.hx` law, restated:

- the bytes on disk are EDN, byte-stable under `pr-str` for identical maps;
- the human surface is the same EDN as text — the s-expression a person types
  *is* the canonical form, not a projection of it. `read-string` and `pr-str`
  replace `Lisp.hx`'s hand-rolled reader/printer; the gate that used to
  assert "reads the way it runs" is now a round-trip test over the corpus.

**Law**: no second serialization. If a projection (JSON export, React emit)
needs another format, it is an emit — downstream of the EDN, never alongside
it (the `Ser`/`Parse` two-source-of-truth hazard, refused by construction).

## 5. Time is a value

The clock change (`clock`, `kernel/eval`): the fold takes `:now` as a typed
input. SRS-style "due items" and animation timelines are the same read —
`(due-items ledger now)` is `(step state now)` at another seat. Wall-clock
leaks are lint-failures, not code-smells.

## 6. The ledger is the instrument

D77 inverted: what works is shown. The workbench's history panel, undo tree
and state inspector are *reads of the ledger*, rendered by the same fold —
there is no second state channel to build or sync. The inspector's dump is
what the gate asserts on (the Haxe `ui/tests/golden/frame.txt` shape, now
EDN).

## 7. Deliverables & gates

| # | Deliverable | Gate |
|---|---|---|
| 1 | `valoric.ledger` — ops, fold, undo/redo | replay determinism: same ledger, two folds, identical state |
| 2 | version DAG + branch/merge | 3-branch merge scenario, state = expected hand-fold |
| 3 | IndexedDB adapter | reload a session in headless Chromium, state identical |
| 4 | server store (port of Go contract) | push/clone round-trip; loopback binding holds |
| 5 | canonical EDN round-trip | corpus byte-identical `read-string → pr-str` |
| 6 | provenance labels | a 100-op scripted session recovers who proposed what (D46) |
