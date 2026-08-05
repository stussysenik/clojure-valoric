# Golem Specification

The LLM demoted from author to proposer. Ported from `valoric/golem/Golem.hx` + `kernel/ir/Repair.hx`. Contract source: `SPECS/05-golem.md`.

## Purpose

The second prompt proposes ledger events facing the same two gates as a human's edits. The provider is a registry entry, the prompt is data, the gates are the same pure functions — so a failure cannot exist and cannot be billed, and AI-vs-human provenance is a read.

## Requirements

### Requirement: Providers are data through a registry
Every model SHALL be a registry row (provider, model, key); a second row SHALL be a task, never a branch; the user's key SHALL pay, and generation SHALL be the only metered organ.

#### Scenario: New provider
- **WHEN** a new provider is wanted
- **THEN** it is a registry row — neither model nor stack is a single point of failure

### Requirement: The model emits IR only
Golem output SHALL be proposal bytes matching the gate-1 schema — never code strings, never CSS, never prose.

#### Scenario: Proposal shape
- **WHEN** the golem answers a prompt
- **THEN** the output parses under gate 1 or is refused path-qualified

### Requirement: Propose → gate → repair → accept
A proposal SHALL face gate-1/shape, then gate-2/graph; a failure SHALL return the exact path-qualified refusal and the repair loop SHALL re-send it (≤2 attempts, never a paraphrase); beyond that it SHALL refuse, and every accept/reject SHALL be a labeled ledger event (`:golem-propose`, `:golem-accept`, `:golem-refuse`).

#### Scenario: Bounded repair
- **WHEN** a proposal fails a gate
- **THEN** the exact refusal is re-sent up to 2 times, then the proposal is refused

#### Scenario: Labeled events
- **WHEN** a proposal is accepted or refused
- **THEN** labeled golem events land in the ledger

### Requirement: The scorecard holds
Ten held-out prompts SHALL be 10/10 gate-valid, 0 copied, ≤2 repairs, and same prompt + same ledger state + same budget SHALL yield the same repair trace — itself a ledger read.

#### Scenario: Held-out prompts
- **WHEN** ten held-out prompts run
- **THEN** 10/10 are gate-valid, 0 copied, ≤2 repairs

### Requirement: The text surface is canonical
A human-typed s-expression SHALL be the canonical document and SHALL pass the same gates as a golem's; the interview and the console SHALL share one grammar.

#### Scenario: Hand-typed proposal
- **WHEN** a human types a proposal
- **THEN** it passes the same gates as a golem's proposal

### Requirement: The workbench shows the trace
A golem panel SHALL show proposal → gate → repair trace live, and refusal logs SHALL feed the corpus data the roadmap compounds from.

#### Scenario: Live trace
- **WHEN** the golem proposes in the workbench
- **THEN** the panel shows the trace live
