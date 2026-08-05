# Kernel Specification

The brain that proves. Ported from `valoric/kernel/` (Haxe) to Clojure, re-expressed in EDN and pure data functions. Contract source: `SPECS/01-kernel.md`; deep reference: `reference/` (read-only).

## Purpose

The kernel turns an EDN document plus a ledger of events into state, headlessly, with two gates that refuse anything unbillable, and parity across every host the web product runs on.

## Requirements

### Requirement: The IR is EDN data
The document SHALL be plain EDN — tagged keywords replace enum constructors, maps replace classes — and SHALL round-trip byte-identically through `read-string`/`pr-str`.

#### Scenario: Round-trip stability
- **WHEN** a document is written and read
- **THEN** `pr-str` → `read-string` restores it byte-identically

### Requirement: The vocabulary is closed
A keyword outside the closed sets (node kinds, action data, types, prop names, scale members) SHALL be unrepresentable — no open union, no escape hatch, no `:other`.

#### Scenario: Off-vocabulary keyword
- **WHEN** a keyword outside the closed sets appears
- **THEN** it is refused as unrepresentable, not handled

### Requirement: Scale sets are derived from tokens
The scale sets SHALL equal the keys of `ds/tokens.edn`, proven by test — a tone the design system lacks does not exist.

#### Scenario: Token membership
- **WHEN** the scale sets are built
- **THEN** their members equal the keys of `tokens.edn` by test, never hand-copied

### Requirement: Gate 1 refuses shape violations path-qualified
Gate 1 SHALL refuse any document violating the wire schema — missing/unknown keys, closed-seat violations, dangling id references, off-scale positions, document order — at the exact wire spot, with a path-qualified reason printing `at <path>: <msg>`.

#### Scenario: Off-scale gap
- **WHEN** a node's gap is off the 8u scale
- **THEN** the refusal names the exact path and value, and the document is refused

### Requirement: Gate 2 refuses meaning violations path-qualified
Gate 2 SHALL refuse documents whose graph is wrong — seat types vs action data, derived typing + acyclicity, one writer per slot, routers, dead apps — at the exact wire spot, and a document passing both gates SHALL be evaluable (the D73 lesson).

#### Scenario: Dead app refused
- **WHEN** a document passes gate 1 but its graph is invalid
- **THEN** gate 2 refuses it with a path-qualified reason, as the corpus's dead-app fixtures prove

### Requirement: The evaluator is a pure fold
`eval-doc` SHALL fold ledger events to state headlessly — zero DOM, deterministic, `:now` a typed input, derived cells recomputed from the fold and never written to the ledger.

#### Scenario: Deterministic replay
- **WHEN** the same ledger is folded with the same budget and `:now`
- **THEN** the same state results

### Requirement: Step budgets refuse hangs
Every evaluation SHALL carry a budget; exhaustion SHALL return a path-qualified refusal, never a hang.

#### Scenario: Budget exhaustion
- **WHEN** an evaluation exhausts its step budget
- **THEN** it returns a path-qualified refusal instead of hanging

### Requirement: Parity across hosts
The corpus SHALL fold to identical state hashes under the REPL, Node and the browser, and the served page SHALL run the same evaluator file as the workbench — no copy, no fork.

#### Scenario: Three-host parity
- **WHEN** the full corpus runs under all three hosts
- **THEN** state hashes are identical

### Requirement: Morph is a gated proposal
`morph` SHALL face the same two gates as human edits: accepted morphs SHALL append to the ledger, refused morphs SHALL return the path-qualified refusal as data, and repair SHALL never be silent.

#### Scenario: Refused morph
- **WHEN** a morph proposal fails a gate
- **THEN** it returns the path-qualified refusal as data and the ledger is untouched

### Requirement: Emit matches exhaustively
The emit registry SHALL walk every closed kind exhaustively — `:html` first, `:react`/`:svelte`/`:vue` registry rows — and a kind with no emit branch SHALL fail a test, not default at runtime.

#### Scenario: Unhandled kind
- **WHEN** a node kind lacks an emit branch
- **THEN** the exhaustive-walk test fails

### Requirement: The corpus is the parity fixture set
Parity and regression gates SHALL run `kernel/corpus/*.edn` (the Haxe corpus ported verbatim) plus the dead-app negative fixtures — tip-dead D73, cycle D76, router-dead, val-dead — which gate 1 passes but gate 2 MUST refuse.

#### Scenario: Negative fixtures
- **WHEN** the corpus gates run
- **THEN** the dead-app fixtures are refused by gate 2 with path-qualified reasons
