# SPEC 05 — the golem (the proposer seam)

The LLM demoted from author to proposer. Ported from `valoric/golem/Golem.hx`
+ `kernel/ir/Repair.hx`. In Clojure the seam is identical and shorter: the
provider is a registry entry, the prompt is data, the two gates are the same
pure functions as SPEC 01.

## 1. The seam

```clojure
(def golem-registry {:cerebras  {:provider … :model "gpt-oss-120b" :key :env/CEREBRAS}
                     :anthropic {:provider … :model "claude-…"     :key :env/ANTHROPIC}
                     :openai    {:provider … :model "gpt-…"        :key :env/OPENAI}})
```

- A provider is **data through a registry** (D55) — a second row is a task,
  never a branch (the Haxe lesson: "a second provider row beside Cerebras is
  task 9"; neither model nor stack is a single point of failure).
- BYOK stays the pricing shape: the user's key, the substrate's bill is the
  ledger tier (canon 21's honest meter — generation is the only organ with
  real marginal cost).

## 2. Propose → gate → repair → accept (the loop is the product)

```
prompt + doc-context ──► model ──► JSON bytes (proposal, never code)
      │
      ▼
gate-1/shape  ── fail ──► refusal :path + :msg, ≤2 repair attempts, else refuse
      │
      ▼
gate-2/graph  ── fail ──► refusal :path + :msg, ≤2 repair attempts, else refuse
      │
      ▼
   accepted ──► appended to the ledger as :golem-proposal → :golem-accept
```

- **The model emits IR only** — JSON matching the gate-1 schema (the Haxe
  golem proved this: 10/10 valid, 0 copied, avg 21,973ms on `gpt-oss-120b`
  over ten held-out prompts). Never code strings, never CSS, never text.
- **The two gates are the Haxe gates** — same pure functions, same
  path-qualified errors, so a failure cannot exist and cannot be billed
  (canon 15). The repair loop is bounded (≤2 attempts) and its kintsugi is
  visible in the version DAG (canon 16's visible seam).
- Every accept/reject is a labeled ledger event — `:golem-propose`,
  `:golem-accept`, `:golem-refuse` — so AI-vs-human provenance is a read
  (D46), and the refusal logs show where the grammar pinches: the corpus and
  the roadmap signal compound from the same data.

## 3. The Lisp bonus — the text surface

Because the canonical format is EDN, the proposal has a second, human surface
for free: the user can *type* the s-expression a golem would have proposed.
`(cell n :int (init 1))` is both the document and the prompt language — the
interview (D81) and the console (`console` change) share one grammar, and a
student session can hand-author what the golem must learn to propose. The
Haxe branch's `Lisp.hx` was a projection of the canonical JSON; here the
text surface is canonical, which is the whole difference in ergonomics.

## 4. Grammar-constrained generation (outlines-class, as data)

Clojure's dynamic nature earns one trick: the gate-1 schema **is** the
grammar hint — the prompt embeds the closed lexicons (node kinds, prop names,
scale steps) as the only legal vocabulary, and the repair loop re-sends the
exact gate error, never a paraphrase (the Haxe lesson: "failures return the
pathed error and retry"). Determinism holds: same prompt, same ledger state,
same budget ⇒ the repair trace is itself a ledger read.

## 5. Deliverables & gates

| # | Deliverable | Gate |
|---|---|---|
| 1 | provider registry + prompt builder | scorecard: 10 held-out prompts, 10/10 gate-valid, 0 copied, ≤2 repairs |
| 2 | repair loop (≤2 attempts) | refused proposals carry path-qualified reasons; no silent repair |
| 3 | golem events into the ledger | provenance recovery: who proposed, accepted, refused (D46) |
| 4 | refusal surface in the workbench | golem panel shows proposal → gate → repair trace live |
| 5 | hand-typed EDN surface | a human-typed document passes the same gates as a golem's (canon 20: same gates, both authors) |
| 6 | chat sidepanel as event-stream projection | conversation renders from golem ledger events only; no second state channel |
| 7 | credits meter | pass-gates bills, refused never bills; refuses at zero; credit ledger is a fold |
| 8 | proposal timeline | every proposal scrubbable: prompt, diff, gate trace, accept/reject |

## 6. The agent seat — chat, credits, history (D-C16)

The golem grows from proposer to agent: the demo's centerpiece. The chat
sidepanel is **a projection of the golem event stream**, not a separate
system — the same ledger read (D46) renders as conversation.

**The loop, human-in-the-loop:**

```
prompt + doc-context ──► proposal (IR only, §2) ──► gates ──► REPAIR (≤2)
      │                                                        │
      ▼                                                        ▼
  acceptance ├─ :golem-accept ──► op lands, history pane gains a node
  rejection  └─ :golem-reject ──► proposal dismissed, nothing lands
  (a refused proposal is :golem-refuse — never billable, never lands)
```

- **Credits are the honest meter** (canon 15): one proposal costs one credit
  *when it passes both gates*; a refused proposal never bills. The meter
  lives in workbench chrome (`:credits`), refuses proposals at zero, and the
  credit ledger is itself a fold (additions and spends are ledger events).
- **The history pane is the time machine** (D-C12): every proposal renders
  as a timeline node — prompt, diff, gate trace, accept/reject — scrubbable;
  rejecting rewinds nothing, accepting is undoable like any op.
- **The sidepanel is the Delphi message pane's heir**: proposal diffs,
  gate reasons, repair traces, credit balance — all reads of the same fold,
  all in the panel, all live.

## 7. Providers are language-agnostic (D-C17)

A provider is a registry entry speaking a wire contract (JSON over HTTP, the
gate-1 schema as the only legal output vocabulary). The first provider is
**Python** (where the models live); Clojure's is the second seat. Convex and
any hosted state service are emit/replication surfaces post-launch — never
the canonical store (D-C2).
