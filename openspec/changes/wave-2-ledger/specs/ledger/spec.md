# Ledger Specification — delta for wave 2

Wave 2 adds the storage seam to the ledger capability. Folds into `openspec/specs/ledger/spec.md` on archive (SPEC 02 §3, §4, §6).

## ADDED Requirements

### Requirement: Every storage layer sits behind one protocol
All storage SHALL sit behind `LedgerStore` — `append!` conjoins and returns the new ledger, `read-all` returns the event vector in order or [] for a ledger never written, `branches` names the reachable version heads or honestly says none — and a refused or unpersistable event SHALL surface to the caller, never swallowed.

#### Scenario: Protocol dispatch
- **WHEN** the workbench or the server persists a ledger
- **THEN** it does so through the protocol, and no failure is swallowed

### Requirement: The workbench is local-first via IndexedDB
An op SHALL append in one atomic readwrite transaction (get+put, so a burst never clobbers an update), and a reload SHALL restore the ledger identically — no server required to make or edit.

#### Scenario: Reload restores
- **WHEN** the workbench reloads
- **THEN** the ledger is restored identically from IndexedDB

### Requirement: Undo and reset persist truthfully
Undo and reset on the flat vector ledger SHALL rewrite the whole stored vector honestly through the store's extension — the append-only protocol cannot express a drop — and SHALL never run while an append is in flight.

#### Scenario: Honest rewrite
- **WHEN** the ledger is undone or reset
- **THEN** the stored vector is rewritten to the new state, serialized by construction

### Requirement: Push and clone are the server contract
The server store SHALL port the Go contract over the same protocol — push = append a tail, clone = read-all — and SHALL be loopback-bound until a public URL exists.

#### Scenario: Push/clone round-trip
- **WHEN** a client pushes then clones
- **THEN** the round-trip restores the events, loopback-bound

### Requirement: A remix is a fork
A remix SHALL be a new ledger with a parent pointer to the source head — a URL parameter (canon 18).

#### Scenario: Remix provenance
- **WHEN** a creation is remixed
- **THEN** the new ledger carries the parent pointer to the source head
