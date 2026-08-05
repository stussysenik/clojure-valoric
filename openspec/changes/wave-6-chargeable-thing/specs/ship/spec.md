# Ship Specification — delta for wave 6

The chargeable thing: a hosted client site at a public URL.

## ADDED Requirements

### Requirement: The site is served at a public URL
A creation SHALL be deployed to a public URL behind TLS, served by a process that survives reboot.

#### Scenario: Steel thread
- **WHEN** a creation is created, edited, synced and deployed
- **THEN** a live URL serves it and the process survives reboot

### Requirement: The interview front door is minimal
One session SHALL take "I need a website" to a running page — the golem in the face, nothing more.

#### Scenario: One session
- **WHEN** a client says "I need a website"
- **THEN** one session produces a running page

### Requirement: Scan and renovate is content, not code
Scan & renovate SHALL move content in and IR out, refusing dead plugins by name (Strange Ways Comics fixture).

#### Scenario: Content renovation
- **WHEN** the fixture is renovated
- **THEN** content comes in, IR goes out, and dead plugins are refused by name
