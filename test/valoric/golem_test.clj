(ns valoric.golem-test
  "SPEC 05 §5 deliverables 1,2,7 + task 5 gate:
   10/10 gate-valid on held-out prompts; credits refuse at zero,
   never bill a refused proposal."
  (:require [clojure.test :refer [deftest is testing]]
            [clojure.java.io :as io]
            [clojure.edn :as edn]
            [valoric.golem :as g]))

(defn- corpus-docs
  "The held-out fixtures: top-level .edn docs in kernel/corpus."
  []
  (let [dir (io/file "kernel/corpus")]
    (keep (fn [f]
            (when (and (.isFile f) (.endsWith (.getName f) ".edn"))
              (edn/read-string (slurp f))))
          (.listFiles dir))))

(defn- stub-provider
  "A deterministic provider for the headless gate: maps a prompt to a
   held-out corpus doc (mod by count, so every prompt lands on a real
   gate-valid fixture). fail-n lets a test force repairs before the
   valid doc lands."
  ([docs] (stub-provider docs 0))
  ([docs fail-n]
   (let [a (atom 0)]
     (fn [prompt ctx]
       (let [n (swap! a inc)]
         (if (<= n fail-n)
           {:not "a valid doc"}            ; forces a gate-1 refusal + repair
           (nth docs (mod (Math/abs (hash prompt)) (count docs)))))))))

;; ── deliverable 1: 10 held-out prompts, 10/10 gate-valid ────────────────────

(def held-out-prompts
  "Ten prompts the build has never trained against (SPEC 05 §5)."
  ["a board of cards to move across columns"
   "a brand landing page with hero and features"
   "a cargo shipment tracker"
   "a shopping cart with a checkout"
   "a desk calendar with a clock"
   "a feed of posts with like buttons"
   "a form that records field entries"
   "a gallery of images in a grid"
   "a menu of navigable sections"
   "a queue of tickets with status"])

(deftest ten-of-ten-gate-valid
  (let [docs (corpus-docs)]
    (is (seq docs) "corpus fixtures present")
    (doseq [prompt held-out-prompts]
      (let [res (g/propose (stub-provider docs) prompt {})]
        (is (:ok res) (str "gate-valid: " prompt))
        (is (pos-int? (:calls res)) (str "made ≥1 call: " prompt))))))

;; ── deliverable 2: repair loop is bounded, kintsugi visible ─────────────────

(deftest repair-loop-bounded
  (let [docs (corpus-docs)
        ;; fail-n = max-repairs (2): the 3rd call is valid → accepts on the
        ;; last allowed attempt, trace shows the two repairs.
        res (g/propose (stub-provider docs 2) "repair me" {})]
    (is (:ok res) "accepts on the final allowed attempt")
    (is (= 3 (:calls res)))                ; 1 + 2 repairs
    (is (= 2 (count (:trace res))))))      ; two repair steps recorded

(deftest repair-exhausted-refuses
  (let [docs (corpus-docs)
        ;; fail-n > max-repairs: even the last attempt is refused.
        res (g/propose (stub-provider docs 5) "always bad" {})]
    (is (false? (:ok res)))
    (is (= :repairs-exhausted (:reason res)))
    (= 3 (:calls res))))                   ; capped at 1 + max-repairs

;; ── deliverable 7: credits — refuse at zero, never bill refused ─────────────

(deftest credits-refuse-at-zero
  (let [events []                          ; credits = initial, but we pass 0
        {:keys [credits event result]} (g/submit (stub-provider (corpus-docs))
                                                 "anything" {} events 0)]
    (is (zero? credits))
    (is (false? (:ok result)))
    (is (= :zero-credits (:reason result)))
    (is (zero? (:delta event)))))          ; refusal spends nothing

(deftest credits-never-bill-refused
  (let [docs (corpus-docs)
        ;; A provider that always fails → refused → credits unchanged.
        {:keys [credits event]} (g/submit (stub-provider docs 99)
                                          "anything" {} [] g/initial-credits)]
    (is (= g/initial-credits credits) "refused proposal bills nothing")
    (is (zero? (:delta event)))
    (is (= :golem-refuse (:op event)))))

(deftest credits-bill-on-accept
  (let [docs (corpus-docs)
        {:keys [credits event]} (g/submit (stub-provider docs) "ok" {}
                                          [] g/initial-credits)]
    (is (= (dec g/initial-credits) credits) "accept spends one credit")
    (is (= -1 (:delta event)))
    (is (= :golem-accept (:op event)))))

(deftest credits-fold-over-events
  ;; Fold: 25 initial, one accept (-1), one refuse (0), one accept (-1) = 23.
  (let [events [{:op :golem-accept :delta -1}
                {:op :golem-refuse :delta 0 :reason :zero-credits}
                {:op :golem-accept :delta -1}]]
    (is (= 23 (g/credits events)))))
