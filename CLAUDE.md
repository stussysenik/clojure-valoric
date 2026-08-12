# clojure-valoric — Working Agreement

The Haxe factory's law, adapted to this branch. `~/Desktop/valoric/CLAUDE.md`
is the origin; where this file is silent, that one governs; where they
conflict, this file wins — this branch is the web product, Clojure, EDN.

## Session start (mandatory)

1. Read `README.md` (the denotation), `WAVES.md` (the roadmap),
   `DECISIONS.md` (the ledger), and every file in `SPECS/` (the contract).
2. Read `tasks/state.json` — wave, change, task, gates, blockers.
3. Tail `tasks/session.log` — what the last session actually did.

Never make the user re-say direction: it is all on disk. A "continue"
instruction means: read state, check gates, dispatch the next eligible task,
record the result.

## The factory — the team is the document

Six records carry the whole story. They interlock; the interlock is the
provenance system. A line of code answers "why do you exist?" by walking
backwards: line → the SPECS/ section that required it → the WAVES.md wave it
serves → the DECISIONS.md entry it cites → the source (`reference/`). A claim
with no reachable source is a defect.

| Record | Answers | Written by |
|---|---|---|
| `README.md` | What this branch is | teacher |
| `DECISIONS.md` | Who decided what, at what confidence | any role; **only the user** promotes to `agreed` |
| `WAVES.md` | What gets built, in what order | teacher |
| `SPECS/01–05` | The exact contract | teacher |
| `tasks/state.json` | Where the build stands right now | every pass |
| `tasks/session.log` | What happened, in order | every pass |

Plus git: one commit per completed unit; the diff is the proof.

## Roles

Scholar (reads, writes evidence), teacher (writes ONE spec), student
(implements exactly one approved spec) — never mixed in one session. The
specs are written; sessions are student sessions until `WAVES.md` says
otherwise. **Ambiguity in a spec is a bug in the spec** — fix it there, never
patch around it in code. No opinions without a source; a confident gap is a
lie, an honest gap is a record.

## The loop

1. `tasks/state.json` → take the next task → implement → gate → record →
   append `tasks/session.log`. One task per turn, landed or refused.
2. **A wave ends gate-green or it is not done.** `[x]` = verified-and-wired,
   never merely written.
3. **Gates are exit codes, not sentences.** A gate is a script that exits
   non-zero; `verify.sh` runs the cumulative suite; results recorded in
   `state.json` with the number that proved them.
4. **Gates print what they did not prove.** A green gate with an unproven
   claim beside it is worth more than one that implies more than it tested.
5. **A tick is a claim (D124).** Before believing any `- [x]` / `[x]` you did
   not watch print green, grep the identifier the gate names — `0` means the
   box is fiction; un-tick it with the evidence inline.
6. **No visual gate is self-certified.** The face is the user's: served in
   the browser (`npx shadow-cljs watch`), reviewed by them. An agent may
   build and serve, never assert it looks right.
7. **Nothing load-bearing lives in chat.** Verdicts, uncertainties, open
   questions → their register on disk, dated, the same session. Disk is the
   only memory; conversation history is assumed lost.

## Laws that bind every line

- **state = fold(ledger)** — one state channel; a second one is a bug.
- **EDN is canonical** — `read-string`/`pr-str` are the reader/printer; no
  second serialization (a projection that needs another format is an emit,
  downstream, never alongside).
- **`ds/tokens.edn` is the single source of styles** — scale sets are derived
  by test, never hand-copied; a tone the design system lacks does not exist.
- **Chrome wears roles, creations wear tones** — a chrome paint that is not a
  role is a lint failure; off-scale literals are unrepresentable.
- **Closed vocabularies** (SPEC 01 §1) — a keyword outside the set is not
  expressible; no open union, no `:other`.
- **Motion is a typed token**, interpreted by the backend, never a CSS
  transition string in the IR.
- **The kernel is headless** — zero DOM; the REPL is the instrument.
- **Direct manipulation ≤100ms** — measured, not assumed.
- **~100 LOC is one atomic batch** — bigger means decompose into smaller
  verified steps, never compress.

## Waves

`WAVES.md` is the roadmap, burst-sized; every wave boundary yields a whole
product, just a smaller one (D44: stopping at the wall is clean). The
**"explicitly not in this branch, by name"** list is binding: no `mac/`, no
wasm/MoonBit seat, no framework emitters until Q2 answers. Standing approval
(user direction 2026-07-29): a change the roadmap already implies is approved
on sight — open it, spec it, implement it, gate it; the user vetoes after,
reading a working thing.

## The horizon (product vision, D-C11–C17)

The product is the end-to-end layer of frontend generation — the Vercel play:
every generation, every edit, every serve passes through **our IR**, and the
end-to-end (workbench → gated generation → infinite history → the box) is
ours while the IR itself stays free and open (the standard-adoption engine,
D-C15). Launch = **the fully functional demo state of files and folders,
2026-08-13** (D-C13, hard premise) — the Strange Ways steel thread on one
vertical slice. Three markets, one contract (D-C14): this branch hosts the
launch; `valoric-typescript` is the mainstream box later (a port, never a
re-derivation); `valoric/` (Haxe) is the ideal terminal after Haxe-Lisp.
Load-bearing framing, all recorded:

- **Image-based law (D-C12)** — the product is a Smalltalk image: state =
  fold(ledger), time travel is the default interaction, history is
  provisioned in every pane, not a feature.
- **Microinteractions canon (D-C11)** — the O'Reilly canon + Origami
  vocabulary (trigger/driver/transition/state) are the design law; motion is
  typed tokens, notifiers are typed feedback surfaces, dogfooded in the
  workbench before creations.
- **The agent seat (D-C16)** — the golem is chat + generation + AST history,
  human-in-the-loop; credits are the honest meter (a failed gate never
  bills); multi-user in the demo is accountless sharing — SSO/enterprise
  lift the D96 refusals only post-launch, on evidence.
- **Build method (D-C13)** — fork-acceleration: Penpot CLJS vendored, Onlook
  interaction model ported, motion.dev via js-interop, GSAP/Origami as token
  vocabularies. Inference goes to stitching, never UI invention.
- **Backend (D-C17)** — golem providers language-agnostic over a wire
  contract, Python first; Convex post-launch as an emit surface only, EDN
  stays the one canonical channel.
- **NoSQL + UNIX law (D-C18)** — all storage is document/key-value (a query
  is a projection over a fold, never a table); one concept per name, per
  store, per refusal (flashcard rule); tiny things that compose. The Apple
  play: the idea is copyable, the minimal surface is the moat — the box
  (one URL, one click, one store) is its face.
- **Brownfield covered (D-C19)** — the demo's ideal: bring in any codebase —
  the browser is the ingest machine (load → snapshot → fold to IR); git
  history becomes provenance (commit = version). Tier 0 static-in-git is
  launch-real; SPA-state, data-dense, canvas/WebGL and server monoliths are
  the post-launch ladder, refused honestly with teaching moments.

## Context budget — 150k ceiling, enforced as a hard protocol

Size the unit to the budget, not the budget to the unit: the largest
increment that can be implemented, gated and recorded well inside the
ceiling. Land at a checkbox, never mid-edit. At ~70% of the ceiling, stop
opening new files: finish the proof, write the records, name the next task in
`state.json`. Productivity is the metric — a specific state of files and
folders, nothing else.

**The budget is a session contract, not a guideline (user 2026-08-07).** A
session is a fixed-size unit of work, spent deliberately:

1. **Checkpoints**: at ~25% and ~50% spent, name the next stopping point out
   loud (one sentence, on disk via `tasks/session.log` if mid-task).
2. **The hard stop**: at ~75–80% spent, no new files, no new probes — only
   finish the current proof, write the records, provision the continuation.
3. **Provisioning is the landing**: a session that stops at the boundary
   FIRST writes what it knows to disk — the learned bugs/fixes as notes,
   the next step as the `next` entry in `state.json` (and an OPEN task in
   `tasks.md` where it fits), the budget state recorded. Nothing load-bearing
   lives in chat; a session stopped by budget is a session that provisioned.
4. **A blown budget is a defect, not a badge.** Exceeding ~200k means the
   unit was sized wrong — split the task into smaller gates next time. It is
   never an excuse to keep going: the session stops at the cap regardless of
   how close the task looks.
5. **Debug loops eat budget fastest.** Two failed root-cause probes on one
   bug = record the hypothesis on disk and stop that thread; the fresh
   session pays less per probe than the bloated one.
6. **The next session starts from `state.json`, not from memory.** If a
   fresh session cannot continue from `tasks.md` + `state.json` alone, the
   previous session failed its provision.

**OpenSpec is the provisioning layer (user direction 2026-08-05).** The full
vision lives in `openspec/project.md`; the contract, as gate-able scenarios,
in `openspec/specs/` (derived from `SPECS/` — that stays the canonical
contract); the work, as proposals/designs/tasks, in `openspec/changes/`. Two
session kinds, never mixed: **teacher** sessions write/provision/archive
OpenSpec artifacts (their gate is `openspec validate`); **student** sessions
dispatch from the active change's `tasks.md` and land tasks (their gate is
the task's gate script). Specs are written once, read by any number of doing
sessions — that is the token-saving mechanism.

**Auto-provision at the ceiling (user direction 2026-08-05):** a session
about to stop at the budget boundary first emits its OpenSpec plan to disk —
learnings become delta drafts, next steps become OPEN tasks in the active
change's `tasks.md`, budget state lands in `state.json` — in the last ~20%
of the budget. Nothing load-bearing lives in chat; a session stopped by
budget is a session that provisioned.

## Communication format

- **Answer first, in one sentence.** The rest must survive being cut.
- One intention per reply. Numbers, paths and names beat adjectives.
- **ELI19**: explain the mechanism, never the jargon. Cite laws by what they
  do, not by number alone.
- **Push back on speculative complexity**: a new file when a seam exists, a
  new abstraction before a second caller, a subsystem before the thing it
  would serve is real.
- **Speak from the user's seat**: control, response, latency — a unit missing
  any of the three is plumbing, not a product.
- **End every reply with the user's next move** — one fork, recommendation
  named first.

## Git

- **The user commits.** Claude never stages or commits in an attended
  session; the commit boundary is a user decision.
- Commit boundaries: gate passed, wave complete, bug fixed. One-line
  messages, label only; the diff tells the story.
- `reference/` is read-only — never modify its contents.
- No unattended night loop until the kernel exists (Wave 1 green is the
  door). A branch is a day, not a project — when night runs open they cut
  `night/$(date +%F)` and land by fast-forward next session.

## DeepSeek contract

- **Think in commands, not prose.** The thinking trace is for branching, not
  narration.
- **Compile is the unit of feedback.** `clojure -M:test` is seconds — run
  early, run often.
- **One-liners beat paragraphs.** `clojure -M:test -n valoric.ds-test` is the
  answer; if the question is "does it compile", read the exit code.
- **The gates are the loss function.** A unit ends when its gate exits 0 and
  the records are written; everything else is intermediate state.
- **No self-narration.** Act, then state the result in one line.
