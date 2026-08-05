# Wave 2 — design notes

## LedgerStore protocol (SPEC 02 §3)

One protocol, every storage layer:

```clojure
(defprotocol LedgerStore
  (append! [store ledger evt])      ;; persist one conjoin; returns the new ledger
  (read-all [store ledger-id])      ;; the event vector in order; [] never written
  (branches [store ledger-id]))     ;; reachable version heads; [] honest for flat
```

- `ledger` (the id) = the doc name in the workbench, the creation id on the server.
- A refused/unpersistable evt is the caller's problem to surface — the store never swallows a failure.

## IndexedDB adapter (del 3)

- One object store (`ledgers`), keyed by ledger id; value = flat event vector. Local-first, canon 22.
- `append!` = get+put inside ONE readwrite transaction — atomic against other transactions; two transactions would read-then-write and clobber. The canonical IDB read-modify-write.
- `replace!` is an adapter extension beyond the protocol: a flat vector ledger has no op tail to drop, so undo/reset honestly rewrite the vector. Protocol's append-only shape cannot express a drop; a lie about that would be a defect. Never called while an append is in flight (the workbench serializes by construction).
- Events carry `str` ids — UUID objects do not survive IDB structured clone (bug found 2026-08-05).

## Server store (del 4)

Port of the Go server's contract (`valoric/sync/` is the spec): push = append a tail, clone = read-all, same protocol. Loopback-bound until a public URL exists (the launch law: a URL that never reached its machine is N7's defect).

## Remix is a fork

A remix is a new ledger with a parent pointer to the source head — a URL parameter, canon 18.
