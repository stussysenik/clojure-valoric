# Patterns — the recurring shapes of clojure-valoric

The seven patterns that recur across every spec. If a new feature cannot be
expressed as one of these, the feature — not the pattern — is under suspicion
(closed-world law: extensions live in registries, never in new mechanisms).

## 1. The fold

```
state = fold(ledger)     ;; pure, deterministic, replayable
```

Everything that computes derives from this one line: the evaluator
(SPEC 01 §4), undo/redo/branch (SPEC 02), the workbench views (SPEC 03 §1),
SRS "due items" and animation timelines (SPEC 02 §5, `:now` as typed input).
There is exactly one state channel in the product; a second one is a bug.

**Signature**: `(fold [events]) → state`. Never reads the clock, never reads
the DOM, never reads the atom twice (same input ⇒ same output; the gate is a
double-fold comparison).

## 2. The gate

```
propose → gate/shape → gate/graph → accept | refuse(path-qualified, quiet)
```

A gate is a pure function `data → {:ok true} | {:ok false :errors [{:path … :msg …}]}`.
Two properties make them the product's spine:

- **Errors are path-qualified** — `at [:cells 3 :style :gap]: 11 is off the 8u scale`.
  The refusal is a teaching moment, not a wall.
- **A gate prints what it did not prove** — the Haxe gate-suite lesson. The
  graph gate passing proves shape+meaning, not taste; the face gate proves
  structure, not beauty. Every gate names its blind spot in its output.

**Law**: human code and golem code pass the same gates (canon 20). No bypass,
no dev-mode flag, no admin route.

## 3. The event table

```
input-event → named command → typed op → gate → append → fold → project
```

(D90 as data.) Every interaction in the product resolves through one table of
keyword commands; the table is the only place where DOM events, REPL calls,
golem proposals and import bytes converge. Consequences, all free:

- the workbench is drivable from the REPL (SPEC 03 §5) because the table is
  just functions;
- undo/redo is a table read (`ledger/undo` is a command like any other);
- provenance is a table column (`:who`), not a feature.

**Law**: no listener bodies outside the table. `grep dispatch!` returns the
entire input surface of the product.

## 4. The projection

```
doc + state ──► projection ──► view-data ──► backend
```

Canvas, text, run, graph, props, history, a11y — each is a pure function of
the same fold, each rendering through a backend. Projections never mutate;
edits go back through the event table. The render tree and the accessibility
tree are two projections of one document, not two documents.

**Law**: a projection that writes is a bug (clj-kondo rule: no `set!` outside
`valoric.dom` primitives).

## 5. The registry

```
capability = {closed-set-of-kinds} × {registry-entries}
```

Backends (`#{:canvas2d}` → `:webgpu` later), emit targets (`:html` →
`:react`/`:svelte`/`:vue`), providers (Cerebras → Anthropic → OpenAI),
archetypes, connectors — every growth organ is a registry entry over a closed
kind set. New capability = one row, never an engine flag, never a branch.
The kernel stays small enough for one mind; infinity lives in registries
(the decade law, unchanged).

## 6. The refusal

```
refused(op, :path, :msg) — visible, quiet, with the reason
```

The courteous no is a first-class value: it sets `:refusal` in the workbench
atom, records a `:golem-refuse` (or `:op-refused`) ledger event when one was
proposed, and never mutates the document. The refusal is the product's
teaching moment (the Super Mario goomba) and its honesty instrument ("you
cannot be billed for a failure" — the failure is a refusal, on record).

## 7. The parity gate

```
repl == node == browser      ;; one evaluator, three hosts, identical hashes
workbench == served page     ;; one evaluator file, no fork
```

The Haxe branch's `cpp == js` becomes the web product's honest equivalent.
The served runtime is *the same file* the workbench runs — if a served page
grows a second evaluator, the seat has failed. Parity is a test, not a
principle: corpus state hashes compared across hosts on every gate run.

---

### The meta-pattern

These seven are themselves one pattern seen seven times: **everything is a
typed read or a typed append; nothing is a write in place.** Fold reads.
Gates read. Tables dispatch. Projections read. Registries read. Refusals
record. Parity compares. When a feature cannot be described in those verbs,
it does not belong in this product — yet.
