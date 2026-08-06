# Ledger Specification — delta for launch sprint

The launch sprint adds the storage law to the ledger capability (SPEC 02 §3, D-C18). Folds into `openspec/specs/ledger/spec.md` on archive.

## ADDED Requirements

### Requirement: All storage is document / key-value
Every store in the product SHALL be a document or key-value store — the ledger a flat EDN vector in one object store, a creation's data a document — with no relational layer anywhere; a query SHALL be a projection over a fold, never a table; a JOIN SHALL be a read, never a layer. A store SHALL hold one kind of thing; a store that needs a second kind SHALL be two stores.

#### Scenario: One kind per store
- **WHEN** a new store is added
- **THEN** it is document/key-value, holds one kind of thing, and every read is a projection over a fold

### Requirement: One concept per refusal
Every refusal SHALL teach exactly one concept (the flashcard rule): one rule, plain language, path-qualified — a refusal that teaches two things is two refusals.

#### Scenario: Flashcard refusal
- **WHEN** an op is refused
- **THEN** the message names one concept, the path, and the fix — never a list of grievances
