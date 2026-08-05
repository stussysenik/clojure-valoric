# Styles Specification — delta for wave 3

The face: the emission pipeline, the closed class helper, and the namespace separation rules.

## ADDED Requirements

### Requirement: The emission pipeline is golden-verified
`valoric.ds/emit` SHALL generate `styles.css` from `ds/tokens.edn` with a class↔token 1:1 mapping, checked in only as golden evidence.

#### Scenario: Golden CSS
- **WHEN** the emitter runs
- **THEN** every generated class maps to exactly one token and the CSS matches the golden artifact

### Requirement: The closed class helper gates view styling
View code SHALL use the `cls` helper, and an unknown class or off-scale literal SHALL fail lint.

#### Scenario: Unknown class refused
- **WHEN** view code passes an unknown class
- **THEN** lint fails

### Requirement: Namespace separation is a lint rule
Chrome namespaces SHALL not use display steps (`d1`–`d3`, `tm3`) or creation tones, and creations SHALL not use chrome roles.

#### Scenario: Cross-vocabulary refused
- **WHEN** a chrome namespace references a display step or a creation references a role
- **THEN** lint fails

### Requirement: The shell renders in emitted classes
The workbench shell SHALL render rails, panels and tabs as an IR document styled only by generated classes.

#### Scenario: Shell face gate
- **WHEN** the workbench shell renders
- **THEN** the D24 scan test (alignment, spacing, hierarchy) passes, user-reviewed in the browser
