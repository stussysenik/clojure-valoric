# Workbench Specification — delta for launch sprint

The launch sprint adds history provisioning and the feedback canon to the workbench (SPEC 03 §7–§8, D-C11, D-C12). Folds into `openspec/specs/workbench/spec.md` on archive.

## ADDED Requirements

### Requirement: History is provisioned in every pane
Every pane — ledger inspector, golem panel, refusal log — SHALL carry a timeline projection of the event stream; scrubbing SHALL re-fold the workbench to that state (undo = invert + drop); replaying a pane SHALL lose no state.

#### Scenario: Scrub re-folds
- **WHEN** a timeline is scrubbed to an earlier op
- **THEN** the workbench folds to that state and the document renders identically to how it did then

### Requirement: Notifiers fire only from typed triggers
Every system notifier (refusal banner, credit meter, gate trace, save confirmation) SHALL fire only from a typed trigger in the event table; each carries one rule, a plain-language reason, a ≤100ms response, and a reversible action. A notifier without a typed trigger is a lint failure.

#### Scenario: Refusal banner is a feedback surface
- **WHEN** an op is refused
- **THEN** the banner shows the path-qualified reason and Dismiss restores the prior state, ledger untouched

### Requirement: Motion is the Origami vocabulary
Every microinteraction SHALL be expressible as trigger / driver / transition / state typed tokens interpreted by the backend — never a CSS transition string in the IR; a motion token exists only when a gate test proves the class.

#### Scenario: Token, not string
- **WHEN** a creation or chrome animates
- **THEN** the IR carries a typed motion token and no CSS transition string
