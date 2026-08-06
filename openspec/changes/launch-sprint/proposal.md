# Launch Sprint — proposal

## Why

Launch is the state of files and folders that is the fully functional demo, dated
2026-08-13 (D-C13, hard premise: "launch by next week otherwise we're too late").
The current roadmap (waves 3–6) is ~10 days of work; the launch week compresses it
onto one vertical slice — the Strange Ways steel thread — with fork-acceleration
carrying the UI weight (D-C13/D-C14): Penpot CLJS vendored, Onlook interaction
model ported, motion.dev via js-interop, GSAP + Origami vocabularies as token
sources. Inference goes to stitching, never UI invention.

The launch also locks the horizon (D-C11–C17): the microinteractions canon, the
image-based law (time travel is the default), the agent seat (chat + generation +
AST history + credits), accountless local-first multi-user, the business model
(open IR, licenses, SaaS), and the backend stack (Python-first providers, Convex
post-launch only).

## What Changes

- **Workbench** (SPEC 03): history panes provisioned everywhere (timeline beside
  ledger/golem/refusal panes, scrub re-folds); notifier canon (every notifier has
  a typed trigger, ≤100ms, reversible); credits in chrome.
- **Golem** (SPEC 05): the agent seat — chat sidepanel as a projection of the
  golem event stream, human-in-the-loop accept/reject/refuse, credit meter (a
  failed gate never bills), proposal timeline (prompt → diff → gate trace →
  accept/reject, scrubbable). Providers are language-agnostic registry entries
  over a wire contract, Python first.
- **Waves re-cut**: the week (08-06 teacher → 08-13 launch) with a gate per day.
- **Records**: DECISIONS D-C11–C17; WAVES.md launch sprint + horizon (waves 7–9:
  multi-user lift, TS box, IR 1.0); CLAUDE.md horizon section.

## Impact

After the launch sprint: the product is a fully functional demo — load project,
direct-manipulate, chat-morph with infinite history, credits, serve one URL,
accountless share. Stopping there is a whole product (D44); the post-launch
horizon (multi-user lift, TS box, IR 1.0) is recorded in WAVES.md, not built.
Demo scope out by name: signup/SSO/RBAC, concurrent push, enterprise UI, SaaS
add-ons, framework emitters, TS box, Haxe ideal.
