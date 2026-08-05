(ns valoric.store
  "SPEC 02 §3 — the LedgerStore protocol. Every storage layer of the web
  product sits behind one protocol: the workbench (IndexedDB, local-first —
  the user owns the ledger, canon 22) and the server (disk, ship). `ledger`
  is the ledger id: for the workbench the doc name, for the server the
  creation id. `append!` returns the new ledger it stored; `read-all` returns
  the event vector in order; `branches` returns the reachable version heads
  (empty for a flat ledger — a branchless vector has no heads to name).")

(defprotocol LedgerStore
  (append! [store ledger evt]
    "Persist evt onto the ledger; returns the new ledger (SPEC 02 §1: every
     change is a conjoin). A refused or unpersistable evt is the caller's
     problem to surface — the store never swallows a failure.")
  (read-all [store ledger-id]
    "The ledger's event vector, in order, or [] for a ledger never written.")
  (branches [store ledger-id]
    "The reachable version heads of the ledger. A flat workbench ledger has
     none and says so — an honest [] is not a missing feature (SPEC 02 §2:
     branch = fork the vector with a parent pointer; until forks exist there
     is nothing to list)."))
