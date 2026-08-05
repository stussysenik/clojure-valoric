(ns valoric.ledger-test
  (:require [clojure.test :refer [deftest is]]
            [clojure.edn :as edn]
            [clojure.string :as str]
            [valoric.ledger :as l]))

(defn- genesis-state []
  {"text" ""
   "count" 0
   "data" {"list" []}})

(defn- make-op [id path old-val new-val]
  (let [op {:id id
            :name (str "test_" id)
            :fwd [{:path path :verb :set :old-v old-val :new-v new-val}]
            :inv [{:path path :verb :set :old-v new-val :new-v old-val}]
            :from 0
            :to 0}]
    (assoc op :id (l/op-hash op))))

(deftest test-fold-empty
  (let [genesis (genesis-state)
        snapshot (l/fold genesis [])]
    (is (= 0 (:rev snapshot)))
    (is (= genesis (:state snapshot)))))

(deftest test-fold-determinism
  (let [op1 (make-op "a" "text" "" "hello")
        op2 (make-op "b" "count" 0 99)
        ops [op1 op2]
        s1 (l/fold (genesis-state) ops)
        s2 (l/fold (genesis-state) ops)]
    (is (= 2 (:rev s1)))
    (is (= (:rev s1) (:rev s2)))
    (is (= (:state s1) (:state s2)))))

(deftest test-fold-many-ops
  (let [ops (mapv (fn [i] (make-op (str "op" i) "count" i (inc i))) (range 100))
        snapshot (l/fold (genesis-state) ops)]
    (is (= 100 (:rev snapshot)))
    (is (= 100 (get-in (:state snapshot) ["count"])))))

(deftest test-fold-correct-state
  (let [ops [(make-op "s1" "text" "" "hello")
             (make-op "s2" "text" "hello" "world")
             (make-op "s3" "count" 0 7)]
        snap (l/fold (genesis-state) ops)
        state (:state snap)]
    (is (= "world" (get state "text")))
    (is (= 7 (get state "count")))
    (is (= 3 (:rev snap)))))

(deftest test-dag-linear-chain
  (let [g {}
        ops [(make-op "set_a" "a" nil 1)
             (make-op "set_b" "b" nil 2)]
        snap (l/fold g ops)]
    (is (= 2 (:rev snap)))
    (is (= 1 (get-in (:state snap) ["a"])))
    (is (= 2 (get-in (:state snap) ["b"])))))

(deftest test-dag-branching
  (let [g {}
        op1 (make-op "set_a" "a" nil 1)
        op2 (make-op "set_b" "b" nil 2)
        op3 (make-op "set_c" "c" nil 3)
        all-ops [op1 op2 op3]
        vA {"v" "A" "parents" [] "ops" [(:id op1)]}
        vB {"v" "B" "parents" ["A"] "ops" [(:id op2)]}
        vC {"v" "C" "parents" ["B"] "ops" [(:id op3)]}
        versions [vA vB vC]
        
        ;; Commit from B
        op4 (make-op "set_x" "x" nil 42)
        commit-result (l/commit "B" [op4])
        d (:version commit-result)
        head (:head commit-result)]
    (is (= head (get d "v")))
    (is (= ["B"] (get d "parents")))
    
    ;; Hash name is computed correctly
    (is (= (get d "v") (l/vhash (get d "parents") (get d "ops"))))
    
    ;; Tampering checks
    (is (not= (l/vhash (get d "parents") [(:id op1)]) (get d "v")))
    
    ;; Transitive hashes
    (let [g1 (l/commit nil [op1])
          g2 (l/commit nil [op1])
          chain1 (l/commit (:head g1) [op2])
          chain2 (l/commit (:head g2) [op2])]
      (is (= (get-in g1 [:version "v"]) (get-in g2 [:version "v"])))
      (is (= (:head chain1) (:head chain2)))
      (is (not= (:head (l/commit (:head g1) [op3])) (:head chain1))))
      
    ;; state(v) folds correctly
    (let [stateB (l/fold g [op1 op2])]
      (is (= 2 (:rev stateB)))
      (is (= 1 (get-in (:state stateB) ["a"])))
      (is (= 2 (get-in (:state stateB) ["b"]))))
      
    ;; replay from head C
    (let [stateC (l/state g versions all-ops "C")]
      (is (= 3 (:rev stateC)))
      (is (= 3 (get-in (:state stateC) ["c"]))))
      
    ;; state from head A
    (let [stateA (l/state g versions all-ops "A")]
      (is (= 1 (:rev stateA)))
      (is (= 1 (get-in (:state stateA) ["a"]))))))

;; ── Crypto gates — the ledger's content-addressing must be tamper-evident ──

(deftest test-op-hash-crypto
  (let [base {:id "anything"
              :name "test_x"
              :fwd [{:path "text" :verb :set :old-v nil :new-v "hi"}]
              :inv [{:path "text" :verb :set :old-v "hi" :new-v nil}]
              :from 0 :to 0}]
    (is (not (empty? (l/op-hash base))))
    (is (= (l/op-hash base) (l/op-hash base)))
    ;; the carried id is deliberately excluded from the name (Haxe: id="" in
    ;; the hash map) — the name covers name/fwd/inv/from/to only
    (is (= (l/op-hash base) (l/op-hash (assoc base :id "other-id"))))
    ;; tamper-evidence: every load-bearing field moves the name
    (is (not= (l/op-hash base) (l/op-hash (assoc base :name "test_y"))))
    (is (not= (l/op-hash base) (l/op-hash (assoc-in base [:fwd 0 :new-v] "bye"))))
    (is (not= (l/op-hash base) (l/op-hash (assoc-in base [:inv 0 :new-v] "X"))))
    (is (not= (l/op-hash base) (l/op-hash (assoc base :from 1))))
    (is (not= (l/op-hash base) (l/op-hash (assoc base :to 9))))))

(deftest test-version-crypto
  (let [op1 (make-op "set_a" "a" nil 1)
        op2 (make-op "set_b" "b" nil 2)
        op3 (make-op "set_c" "c" nil 3)
        d (:version (l/commit "B" [op1 op2]))]
    (is (= 64 (count (get d "v"))))
    (is (= (get d "v") (l/vhash (get d "parents") (get d "ops"))))
    ;; a tampered ops list no longer recomputes to the carried name
    (is (not= (get d "v") (l/vhash (get d "parents") [(:id op3)])))
    ;; a tampered parents list no longer recomputes to the carried name
    (is (not= (get d "v") (l/vhash ["A"] (get d "ops"))))
    ;; genesis is a root: two commits of the same history are byte-identical
    (let [g1 (l/commit nil [op1])
          g2 (l/commit nil [op1])]
      (is (= (:version g1) (:version g2)))
      (is (empty? (get-in g1 [:version "parents"]))))
    ;; the name is transitive through parents
    (let [chain1 (l/commit (:head (l/commit nil [op1])) [op2])
          chain2 (l/commit (:head (l/commit nil [op1])) [op2])]
      (is (= (:head chain1) (:head chain2))))
    (is (not= (:head (l/commit (:head (l/commit nil [op1])) [op3]))
              (:head (l/commit (:head (l/commit nil [op1])) [op2]))))))

;; ── Replay determinism — 100 seeded cases (port of TestFold.hx) ────────────
;; Seeded LCG, hand-rolled so the test compiles on both hosts (no srand in
;; cljs); values stay < 2^53 so node arithmetic is exact.

(defn- lcg [seed]
  (let [state (atom seed)]
    (fn [n]
      (let [s (mod (+ (* 1664525 @state) 1013904223) 2147483647)]
        (reset! state s)
        (mod s n)))))

(deftest test-fold-seeded-determinism
  (let [next-int (lcg 42)]
    (doseq [case-idx (range 100)]
      (let [ops (mapv (fn [j] (make-op (str "r" case-idx "_" j) "count" j (inc j)))
                      (range (inc (next-int 20))))
            a (l/fold (genesis-state) ops)
            b (l/fold (genesis-state) ops)]
        (is (= (:rev a) (:rev b)) (str "rev case " case-idx))
        (is (= (pr-str (:state a)) (pr-str (:state b)))
            (str "byte-identical state case " case-idx))))))

;; ── Undo / redo — reads over an append-only ledger ─────────────────────────

(deftest test-invert-undo-redo
  (let [op (make-op "u1" "text" "" "hi")
        s1 (l/fold (genesis-state) [op])
        s2 (l/fold (genesis-state) [(l/invert op)])
        s3 (l/fold (genesis-state) [op (l/invert op)])]
    (is (= "hi" (get-in s1 [:state "text"])))
    (is (= "" (get-in s2 [:state "text"])))
    (is (= (genesis-state) (:state s3)))
    (is (str/starts-with? (:name (l/invert op)) "undo:"))
    ;; redo = re-conjoin the dropped tail
    (let [ops [op]
          undone (pop ops)
          redone (conj undone op)]
      (is (= (l/fold (genesis-state) ops) (l/fold (genesis-state) redone))))))

;; ── Coalesce — the event→op seam (port of TestCoalesce.hx) ─────────────────

(defn- key-event [i t w path f tval]
  {:i i :t t :w w :k :key :p {:p path :f f :t tval}})

(defn- struct-event [i t w path f tval]
  {:i i :t t :w w :k :struct :p {:p path :f f :t tval}})

(defn- mark-event [i t w]
  {:i i :t t :w w :k :mark :p {:p ""}})

(defn- throws? [f]
  #?(:clj (try (f) false (catch Exception _ true))
     :cljs (try (f) false (catch :default _ true))))

(deftest test-coalesce-14-keys-single-op
  (let [chars "hello world!!"
        events (mapv (fn [i]
                       (key-event i (+ 100 i) :human "text"
                                  (subs chars 0 (min (count chars) i))
                                  (subs chars 0 (min (count chars) (inc i)))))
                     (range 14))
        ops (l/coalesce events)]
    (is (= 1 (count ops)))
    (let [op (first ops)]
      (is (= 0 (:from op)))
      (is (= 13 (:to op)))
      (is (= 1 (count (:fwd op))))
      (is (= "text" (get-in op [:fwd 0 :path])))
      (is (= "hello world!!" (get-in op [:fwd 0 :new-v])))
      (is (= "" (get-in op [:inv 0 :new-v]))))))

(deftest test-coalesce-mark-closes
  (let [events [(key-event 0 100 :human "text" "" "a")
                (key-event 1 101 :human "text" "a" "ab")
                (mark-event 2 102 :human)
                (key-event 3 103 :human "text" "ab" "abc")]
        ops (l/coalesce events)]
    (is (>= (count ops) 2))
    (is (some #(= "mark" (:name %)) ops))
    (is (= 1 (:to (first ops))))))

(deftest test-coalesce-writer-change-closes
  (is (= 2 (count (l/coalesce [(key-event 0 100 :human "text" "" "a")
                               (key-event 1 101 :golem "text" "a" "b")])))))

(deftest test-coalesce-path-change-closes
  (is (= 2 (count (l/coalesce [(key-event 0 100 :human "text" "" "a")
                               (key-event 1 101 :human "count" "0" "1")])))))

(deftest test-coalesce-time-gap-closes
  (is (= 2 (count (l/coalesce [(key-event 0 100 :human "text" "" "a")
                               (key-event 1 115 :human "text" "a" "b")])))))

(deftest test-coalesce-closed-vocab
  ;; a writer or kind outside the closed set is not expressible (SPEC 01 §1)
  (is (throws? #(l/coalesce [(key-event 0 0 :martian "text" "" "a")])))
  (is (throws? #(l/coalesce [{:i 0 :t 0 :w :human :k :swipe :p {}}]))))

;; ── Merge — 3-branch scenario, state = expected hand-fold ──────────────────

(deftest test-merge-three-branches
  (let [g {}
        op-a (make-op "a" "text" "" "root")
        op-b1 (make-op "b1" "count" 0 1)
        op-b2 (make-op "b2" "count" 0 2)
        op-b3 (make-op "b3" "count" 0 3)
        op-m (make-op "m" "count" 2 10)
        root (l/commit nil [op-a])
        h1 (l/commit (:head root) [op-b1])
        h2 (l/commit (:head root) [op-b2])
        h3 (l/commit (:head root) [op-b3])
        ;; merge node: both heads named as parents, one declared resolution op
        mv {"v" "" "parents" [(:head h2) (:head h3)] "ops" [(:id op-m)]}
        mv (assoc mv "v" (l/vhash (get mv "parents") (get mv "ops")))
        versions [(get-in root [:version])
                  (get-in h1 [:version])
                  (get-in h2 [:version])
                  (get-in h3 [:version])
                  mv]
        all-ops [op-a op-b1 op-b2 op-b3 op-m]
        merged (l/state g versions all-ops (get mv "v"))
        ;; hand-fold: the declared chain is parents[0] + the merge resolution
        hand (l/fold g [op-a op-b2 op-m])]
    (is (= (:rev hand) (:rev merged)))
    (is (= (:state hand) (:state merged)))
    (is (= 10 (get-in merged [:state "count"])))
    ;; every branch is still independently reachable from its own head
    (is (= 1 (get-in (l/state g versions all-ops (:head h1)) [:state "count"])))
    (is (= 2 (get-in (l/state g versions all-ops (:head h2)) [:state "count"])))
    (is (= 3 (get-in (l/state g versions all-ops (:head h3)) [:state "count"])))
    (is (= "root" (get-in (l/state g versions all-ops (:head h2)) [:state "text"])))))

;; ── Provenance (D46) — a 100-event scripted session, who proposed what ─────

(deftest test-provenance-100-op-session
  (let [text-str (apply str (repeat 100 "ab"))
        events (mapv (fn [i]
                       (cond
                         (= (mod i 50) 0) (key-event i i :import "log" "" (str "import-" (quot i 50)))
                         (= (mod i 17) 0) (struct-event i i :golem "count" 0 (inc i))
                         :else (key-event i i :human "text"
                                          (subs text-str 0 i)
                                          (subs text-str 0 (inc i)))))
                     (range 100))
        ops (l/coalesce events)
        prov (l/provenance events)]
    (is (= 100 (count events)))
    (is (= 13 (count ops)))            ;; 6 human runs + 5 golem structs + 2 imports
    (is (= (count ops) (count prov)))
    ;; every op's writer is recovered from its span over the event stream
    (is (every? (fn [{:keys [who from]}] (= who (:w (nth events from)))) prov))
    (is (every? #(contains? l/writers (:who %)) prov))
    (let [s (l/fold {} ops)
          human-last (last (filter #(= :human (:w %)) events))
          golem-ops (filter #(= :golem (:who %)) prov)
          golem-idxs (into #{} (mapcat #(range (:from %) (inc (:to %)))) golem-ops)]
      (is (= (:t (:p human-last)) (get-in s [:state "text"])))
      (is (= "import-1" (get-in s [:state "log"])))
      (is (= 86 (get-in s [:state "count"])))
      ;; golem-undo: folding minus the golem ops == coalescing minus the
      ;; golem events — undo through the op stream and the event stream agree
      (is (= (:state (l/fold {} (remove (fn [op] (contains? golem-idxs (:from op))) ops)))
             (:state (l/fold {} (l/coalesce (remove #(= :golem (:w %)) events)))))))))

;; ── Canonical EDN round-trip (SPEC 02 §4 — no second serialization) ────────

(deftest test-edn-round-trip
  (let [op (make-op "e1" "text" "" "hello")
        version {"v" "V1" "parents" [] "ops" [(:id op)]}]
    (is (= op (edn/read-string (pr-str op))))
    (is (= version (edn/read-string (pr-str version))))))
