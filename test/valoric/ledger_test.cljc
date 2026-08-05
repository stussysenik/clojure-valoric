(ns valoric.ledger-test
  (:require [clojure.test :refer [deftest is]]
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
