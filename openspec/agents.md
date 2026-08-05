# Agent instructions — how sessions run here

## Two kinds of session, never mixed

- **Teacher sessions write specs.** They provision, amend and archive OpenSpec
  artifacts: `openspec/changes/<id>/{proposal,design,tasks}.md`, spec deltas,
  cumulative specs. They do NOT touch `src/`. A teacher session ends with
  `openspec validate` green and the records written.
- **Student sessions do.** They read the current change's `tasks.md`, take
  the next OPEN task, implement it exactly, run its Gate (a script that exits
  non-zero on failure), and record the result in `tasks/state.json` +
  `tasks/session.log`. They do NOT rewrite specs — ambiguity in a spec is a
  bug in the spec; fix it there, never patch around it in code.

A session that both speculates and implements has already burned its budget
twice. The distinction is the token-saving mechanism: specs are written once,
read by any number of doing sessions, at any provider.

## Session start (both kinds)

1. `tasks/state.json` — wave, change, task, gates, blockers.
2. The active change's `tasks.md` (`openspec/changes/<id>/`) — statuses.
3. Tail `tasks/session.log` — what the last session actually did.
4. `openspec/project.md` — the vision; `WAVES.md` — the roadmap; the SPECS
   sections the task cites. Conversation history is assumed lost.

## The loop (student)

1. `tasks.md` → next OPEN task → implement → run its gate → record →
   append `session.log`. One task per turn, landed or refused.
2. A task is done only when its gate exits 0 and the state records the
   number that proved it. Gates print what they did not prove.
3. A tick is a claim (D124): grep the identifier the gate names before
   believing a checkbox — 0 hits means the box is fiction.
4. No visual gate is self-certified — the face is the user's, reviewed in
   the browser. An agent builds and serves, never asserts it looks right.
5. Land at a checkbox, never mid-edit. ~100 LOC is one atomic batch; bigger
   means decompose into smaller verified steps.

## The loop (teacher)

1. A change the roadmap already implies is approved on sight (standing
   direction 2026-07-29): propose it, spec it, gate it, record it.
2. A change's `tasks.md` carries one task per deliverable, each with
   Requirements (checkboxes) and a Gate line — so any student session can
   dispatch without re-deriving anything.
3. Done changes archive: `openspec archive <change>` folds deltas into the
   cumulative `openspec/specs/` — the archive step is a gate, not a tidy-up.
4. `openspec validate` must be green before a spec session ends.

## Budget (the 150–200k ceiling)

Size the unit to the budget, not the budget to the unit. At ~70% of the
ceiling, stop opening new files: finish the proof, write the records, name
the next task in `tasks.md` + `state.json`. The largest increment that can be
implemented, gated and recorded well inside the ceiling is the only correct
unit.

**Auto-provision at the ceiling (standing rule, user 2026-08-05):** a session
that is about to stop at the budget boundary does NOT just stop — it first
emits its OpenSpec plan to disk: what it learned becomes proposal/spec delta
drafts, what it would do next becomes OPEN tasks in the active change's
`tasks.md`, and the budget state lands in `state.json`. The plan goes to disk
in the last ~20% of the budget; the session ends only when a fresh session
could continue from `tasks.md` alone. Nothing load-bearing lives in chat —
a session stopped by budget is a session that provisioned.

## Git

The user commits; an agent never stages or commits in an attended session.
`reference/` is read-only.
