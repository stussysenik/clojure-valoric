# Kernel Specification — delta for wave 5

The served page: one self-contained URL running the workbench's evaluator, with morph.

## ADDED Requirements

### Requirement: The served page is one self-contained URL
`emit/html` SHALL produce a single self-contained HTML document, byte-verified.

#### Scenario: Self-contained document
- **WHEN** a creation is emitted
- **THEN** the result is one byte-verified self-contained document

### Requirement: The page runs the workbench's evaluator
The served page SHALL run the same evaluator file as the workbench — no copy, no fork.

#### Scenario: Same evaluator
- **WHEN** the served page executes
- **THEN** it uses the workbench's evaluator and parity holds

### Requirement: Morph survives live state
A second prompt SHALL morph the live document without discarding work — edit → state survives → replay.

#### Scenario: M9 spine
- **WHEN** a morph lands on a live document
- **THEN** the state survives and replays from the ledger
