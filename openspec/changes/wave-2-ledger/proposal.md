# Wave 2 — the ledger

## Why

The book that remembers. A web Valoric is local-first (the user owns the ledger; no server required to make or edit) and provable (who proposed what is a read, not a feature). The Haxe branch's ops, fold, DAG and provenance port to Clojure where the persistent vector and `read-string`/`pr-str` already are the storage and the serialization — the spec's job is the laws, not the bytes.

## What Changes

`valoric.ledger`: closed op set, coalesce seam (Ops.hx parity), op-hash tamper evidence, version vhash, fold/undo/redo, version DAG with declared-resolution merge, EDN byte-stability, provenance recovery. Then the storage layers behind one protocol — the IndexedDB workbench adapter (local-first) and the Clojure server store (the Go contract ported, loopback-bound).

## Impact

After wave 2 the workbench survives reloads and can be audited; the ledger is the instrument (SPEC 02 §6). Del 1/2/5/6 landed green (verify.sh JVM 120/0 + Node 20/0, 2026-08-05); del 3 (IndexedDB) is in progress with uncommitted WIP; del 4 (server store) is open.
