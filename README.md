# Valoric (Clojure / ClojureScript)

The browser-only branch of Valoric, rewritten in Clojure because EDN and persistent vectors fit the canon.

**Reviewed 2026-11-27** · 2026-08-03 → 2026-08-20 · 10 commits

- **What it is** — A Clojure kernel and server with a ClojureScript workbench that runs creations in the browser.
- **Focus** — Get a functioning web Valoric fast without dragging along a native target.
- **Learning outcome** — Read and edit the whole product in one language, from evaluator to HTTP server.
- **Innovation** — Canonical serialization is `clojure.edn` instead of a hand-rolled reader and printer, so byte-stable state costs no custom code.
- **Build** — 17 days, 10 commits

## Screenshots / evidence

![Valoric workbench, light face](tasks/face-light.png)
Workbench capture kept in the task record.

## Run

```bash
npm install
npm run dev
npm run build
```

## Details

- `state = fold(ledger)` over a persistent vector; undo and replay are reads, not mutations.
- Native targets, hxcpp byte parity, and a wasm seat are explicitly out of scope here.
