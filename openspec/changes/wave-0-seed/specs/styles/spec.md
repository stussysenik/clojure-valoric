# Styles Specification — delta for wave 0

The seed's styles-relevant requirement: the token port.

## ADDED Requirements

### Requirement: The token file is a verbatim port
`ds/tokens.edn` SHALL be the verbatim content of `valoric/ds/tokens.json` — no hand-editing, no normalization.

#### Scenario: Faithful port
- **WHEN** the token file is compared to the source
- **THEN** it is a faithful port, proven by test
