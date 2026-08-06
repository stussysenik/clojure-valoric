# Golem Specification — delta for launch sprint

The launch sprint grows the golem from proposer to agent seat (SPEC 05 §6–§7, D-C16). Folds into `openspec/specs/golem/spec.md` on archive.

## ADDED Requirements

### Requirement: The chat sidepanel is a projection of the golem event stream
The conversation SHALL render from golem ledger events only (`:golem-propose`/`:golem-accept`/`:golem-reject`/`:golem-refuse`) — no second state channel, no chat state that is not a fold read.

#### Scenario: Conversation is a fold read
- **WHEN** the agent sidepanel is open
- **THEN** every message traces to a labeled ledger event and the panel re-folds on undo

### Requirement: Credits are the honest meter
One proposal SHALL cost one credit only when it passes both gates; a refused proposal SHALL never bill; the meter SHALL refuse proposals at zero; additions and spends SHALL be ledger events (the credit ledger is itself a fold).

#### Scenario: Failed gate never bills
- **WHEN** a proposal is refused by gate-1 or gate-2 after its repair attempts
- **THEN** the balance is unchanged and the refusal reason is path-qualified

#### Scenario: Refusal at zero
- **WHEN** the balance is zero
- **THEN** proposing is refused with a plain-language reason and the ledger is untouched

### Requirement: Proposal timeline is the time machine
Every proposal SHALL be a scrubbable timeline node — prompt, diff, gate trace, accept/reject — and accepting SHALL be undoable like any op.

#### Scenario: Scrub a proposal
- **WHEN** the timeline is scrubbed to a proposal node
- **THEN** the pane shows prompt, diff, gate trace and verdict, and replay loses no state

### Requirement: Providers are language-agnostic registry entries
A provider SHALL speak a wire contract (JSON over HTTP; the gate-1 schema the only legal output vocabulary); the first provider row SHALL be Python; the Clojure provider is the second seat. Hosted services (Convex) SHALL be emit/replication surfaces only, never the canonical store.

#### Scenario: A second provider row is a task
- **WHEN** a provider speaks the contract
- **THEN** it joins by adding a registry row — no branch, no new system
