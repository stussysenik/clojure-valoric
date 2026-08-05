# Golem Specification — delta for wave 5

The golem seam ships: provider registry, repair loop, scorecard, live panel.

## ADDED Requirements

### Requirement: The golem seam ships with a scorecard
The provider registry and repair loop SHALL be wired end-to-end, and ten held-out prompts SHALL be 10/10 gate-valid, 0 copied, ≤2 repairs.

#### Scenario: Seam scorecard
- **WHEN** ten held-out prompts run through the seam
- **THEN** 10/10 are gate-valid, 0 copied, ≤2 repairs

### Requirement: The golem panel shows the trace live
The workbench SHALL show proposal → gate → repair trace in a live golem panel.

#### Scenario: Live panel
- **WHEN** the golem proposes in the workbench
- **THEN** the panel shows the proposal, gate results and repair trace live
