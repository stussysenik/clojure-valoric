(ns valoric.store.idb
  "The IndexedDB LedgerStore adapter (SPEC 02 del 3). One object store
  (`ledgers`), keyed by ledger id (the workbench doc name); each value is the
  flat event vector. Local-first: no server is required to make or edit.
  This is the workbench's only persistence organ — the raw helpers it exposes
  are the adapter's own, never a second storage layer.

  Note: `append!` is a get+put inside ONE readwrite transaction — atomic
  against any other transaction, so a burst of appends (a filled field is N
  keystrokes) never loses an update. Two transactions would read-then-write
  and clobber each other; this is the canonical IndexedDB pattern for a
  read-modify-write. `replace!` is an adapter extension beyond the protocol:
  a flat vector ledger has no op tail to drop, so undo/reset honestly rewrite
  the vector — the protocol's append-only shape cannot express a drop, and a
  lie about that would be a defect (SPEC 02 §2: undo = drop last op).
  `replace!` must not be called while an append is in flight; the workbench
  serializes that by construction (edits and undo are separate user ticks)."
  (:require [valoric.store :as store]))

(defn db-open [db-name store-name]
  (js/Promise.
   (fn [resolve reject]
     (if (not js/window.indexedDB)
       (reject (js/Error. "IndexedDB not supported"))
       (let [req (.open js/window.indexedDB db-name 1)]
         (set! (.-onupgradeneeded req)
               (fn [e]
                 (let [db (.. e -target -result)]
                   (when-not (.contains (.-objectStoreNames db) store-name)
                     (.createObjectStore db store-name)))))
         (set! (.-onsuccess req)
               (fn [e] (resolve (.. e -target -result))))
         (set! (.-onerror req)
               (fn [e] (reject (.. e -target -error)))))))))

(defn db-get [db store-name key]
  (js/Promise.
   (fn [resolve reject]
     (try
       (let [tx (.transaction db store-name "readonly")
             store (.objectStore tx store-name)
             req (.get store key)]
         (set! (.-onsuccess req)
               (fn [e]
                 (let [res (.. e -target -result)]
                   (resolve (cljs.core/js->clj res :keywordize-keys true)))))
         (set! (.-onerror req)
               (fn [e] (reject (.. e -target -error)))))
       (catch :default ex
         (reject ex))))))

(defn db-put [db store-name key val]
  (js/Promise.
   (fn [resolve reject]
     (try
       (let [tx (.transaction db store-name "readwrite")
             store (.objectStore tx store-name)
             req (.put store (cljs.core/clj->js val) key)]
         (set! (.-onsuccess req)
               (fn [e] (resolve (.. e -target -result))))
         (set! (.-onerror req)
               (fn [e] (reject (.. e -target -error)))))
       (catch :default ex
         (reject ex))))))

(defn db-append
  "Get-then-put inside ONE readwrite transaction: the canonical IndexedDB
  read-modify-write. A transaction blocks concurrent transactions, so a burst
  of appends never reads stale state — two separate transactions would read
  the same base and the later write would lose the earlier one."
  [db store-name key evt]
  (js/Promise.
   (fn [resolve reject]
     (try
       (let [tx (.transaction db store-name "readwrite")
             store (.objectStore tx store-name)
             req (.get store key)]
         (set! (.-onsuccess req)
               (fn [e]
                 (let [next (conj (or (cljs.core/js->clj (.. e -target -result)
                                                          :keywordize-keys true)
                                      [])
                                  evt)
                       put-req (.put store (cljs.core/clj->js next) key)]
                   (set! (.-onsuccess put-req)
                         (fn [_] (resolve next)))
                   (set! (.-onerror put-req)
                         (fn [e2] (reject (.. e2 -target -error)))))))
         (set! (.-onerror req)
               (fn [e] (reject (.. e -target -error)))))
       (catch :default ex
         (reject ex))))))

(defrecord IdbStore [db store-name]
  store/LedgerStore
  (append! [_ ledger evt]
    (db-append db store-name ledger evt))
  (read-all [_ ledger-id]
    (-> (db-get db store-name ledger-id)
        (.then (fn [evs] (or evs [])))))
  (branches [_ ledger-id]
    (js/Promise.resolve [])))

(defn make-idb-store [idb store-name]
  (->IdbStore idb store-name))

(defn replace!
  "Adapter extension: overwrite the ledger's whole vector. The truthful
  persistence of undo (drop the last op) and reset (empty the ledger) on a
  flat vector store — see the ns docstring."
  [store ledger-id events]
  (-> (db-put (:db store) (:store-name store) ledger-id events)
      (.then (fn [_] events))))
