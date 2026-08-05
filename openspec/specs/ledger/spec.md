# Ledger Specification

The book that remembers. Ported from `valoric/kernel/ledger/` (Haxe). Contract source: `SPECS/02-ledger.md`.

## Purpose

Every change is a conjoin onto an append-only, content-addressed vector of typed events; state is the fold of that vector; undo, redo, branch, merge, diff and audit are reads, not features; the canonical format is EDN — no second serialization.

## Requirements

### Requirement: The ledger is an append-only vector of typed events
Every change SHALL conjoin an event map (`:id :kind :ts :who :op`) onto a persistent vector; nothing SHALL ever be mutated, and the op set SHALL be closed.

#### Scenario: Conjoin only
- **WHEN** a human, the golem or an import makes a change
- **THEN** it conjoins onto the vector and the previous vector is untouched

### Requirement: State is a fold, so history is a read
State SHALL be the pure reduction of the event vector; undo SHALL drop the last op, redo SHALL re-conjoin, diff SHALL be fold A minus fold B, and the same ledger folded twice SHALL yield identical state.

#### Scenario: Replay determinism
- **WHEN** the same ledger is folded twice
- **THEN** identical state results

### Requirement: Undo is inversion
The fold of an undone (inverted + dropped) stream SHALL equal genesis, and redo SHALL re-conjoin the same op.

#### Scenario: Undo to genesis
- **WHEN** every op is undone
- **THEN** the fold of the inverted+dropped stream equals genesis

### Requirement: Branch is a fork with a parent pointer
Branches SHALL be vectors whose first element records the parent head, and a merge SHALL be a declared resolution op, never an algorithm.

#### Scenario: Three-branch merge
- **WHEN** three branches merge
- **THEN** state equals the hand-fold of the parents chain plus the declared resolution, and every branch remains reachable

### Requirement: EDN round-trips byte-identically
Ledgers and documents SHALL round-trip byte-identically through `pr-str` → `read-string` — one canonical format, no second serialization.

#### Scenario: Byte-stable round-trip
- **WHEN** a ledger is written and read
- **THEN** it is restored byte-identically

### Requirement: Time is a typed value
The fold SHALL take `:now` as an explicit typed input, and wall-clock SHALL never leak into the fold.

#### Scenario: Typed now
- **WHEN** the fold needs the clock
- **THEN** it reads the typed `:now` input, never the wall clock

### Requirement: Provenance is a read
The writer of every op SHALL be recoverable from its span — who proposed, accepted or refused SHALL be data.

#### Scenario: Scripted provenance
- **WHEN** a 100-event scripted session (human/golem/import) is folded
- **THEN** every op's writer is recovered from its span, and golem-undo through the op stream equals the coalesce of the golem-free event stream

### Requirement: Ops coalesce per the Haxe seam
A keystroke burst SHALL coalesce to one op; mark, writer, path and time-gap SHALL close a group, and the closed Writer/EventKind vocabulary SHALL refuse anything else.

#### Scenario: Burst coalesce
- **WHEN** 14 key events land in a burst
- **THEN** they fold to 1 op and the coalesced stream folds to the same state

### Requirement: The ledger is the instrument
The workbench's history panel, undo tree and state inspector SHALL be reads of the ledger through the same fold — no second state channel to build or sync.

#### Scenario: Inspector reads the fold
- **WHEN** the workbench shows history or state
- **THEN** it renders reads of the ledger through the same fold
