# Kernel Specification — delta for wave 1

Wave 1 proves the corpus through both gates and across hosts.

## ADDED Requirements

### Requirement: Shape gate proves the corpus
Gate 1 SHALL pass all 21 corpus documents unchanged and refuse violations at exact wire paths.

#### Scenario: Corpus round-trip
- **WHEN** the corpus runs gate 1
- **THEN** all 21 documents pass and refusals are path-qualified

### Requirement: Graph gate refuses the dead apps
Gate 2 SHALL refuse the dead-app fixtures (tip-dead D73, cycle D76, router-dead, val-dead) with path-qualified reasons.

#### Scenario: Negative evidence
- **WHEN** the dead-app fixtures run gate 2
- **THEN** all 4 are refused with path-qualified reasons

### Requirement: Parity proves three hosts
The corpus SHALL fold to identical state hashes on the REPL, Node and the browser.

#### Scenario: Hash parity
- **WHEN** the corpus runs on all three hosts
- **THEN** state hashes are identical
