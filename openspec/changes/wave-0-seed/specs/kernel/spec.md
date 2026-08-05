# Kernel Specification — delta for wave 0

The seed's kernel-relevant requirement: the corpus fixture set.

## ADDED Requirements

### Requirement: The corpus is the ported fixture set
The corpus SHALL be `valoric/kernel/corpus/` ported verbatim to EDN — 24 fixtures, byte-stable round-trip.

#### Scenario: Fidelity
- **WHEN** the corpus is loaded and printed
- **THEN** it is byte-identical to the source and every fixture round-trips
