(ns valoric.golem
  "The proposer seam (SPEC 05). The LLM demoted to proposer:
   prompt + doc-context → provider → IR → gate-1 → gate-2 → repair(≤2)
   → accept / reject / refuse. Pure and headless (.cljc); the workbench
   is a projection of the golem event stream — no second state channel.
   The caller owns credits + billing; propose never touches the meter."
  (:require [valoric.kernel.gate1 :as g1]
            [valoric.kernel.gate2 :as g2]))

;; ── constants ────────────────────────────────────────────────────────────────

(def max-repairs 2)
(def initial-credits 25)

;; ── provider registry (D55: a provider is data through a registry) ──────────
;; A row is data; the :chat seam is filled per provider (the stub in the
;; test, real rows speak the JSON-over-HTTP wire contract — D-C17, Python first).

(def providers
  {:stub     {:id :stub :name "Stub (headless)"}
   :cerebras {:id :cerebras :model "gpt-oss-120b" :key :env/CEREBRAS}
   :anthropic {:id :anthropic :model "claude-sonnet-4-20250514" :key :env/ANTHROPIC}
   :openai   {:id :openai :model "gpt-5" :key :env/OPENAI}})

;; ── the loop (pure) ─────────────────────────────────────────────────────────

(defn- run-gates
  "gate-1 then gate-2 over one doc. First refusal short-circuits."
  [doc]
  (let [g1 (g1/shape doc)]
    (if (:ok g1) (g2/check doc) g1)))

(defn propose
  "prompt + doc-context → provider → gates → repair(≤2) → result.
   Returns {:ok true :doc :calls :trace} on accept,
   {:ok false :reason :repairs-exhausted :calls :trace} on refuse.
   The exact gate error is re-fed to the provider on each repair (SPEC 05 §4);
   the trace is the visible kintsugi (canon 16)."
  [provider prompt ctx]
  (let [max-calls (inc max-repairs)] ; original + ≤2 repairs
    (loop [calls 1, trace [], last-error nil]
      (let [ctx' (cond-> ctx last-error (assoc :gate-error last-error))
            doc  (provider prompt ctx')
            g    (run-gates doc)]
        (if (:ok g)
          {:ok true :doc doc :calls calls :trace trace}
          (if (>= calls max-calls)
            {:ok false :reason :repairs-exhausted :calls calls
             :trace (conj trace {:calls calls :error (first (:errors g))})}
            (recur (inc calls)
                   (conj trace {:calls calls :error (first (:errors g))})
                   (first (:errors g)))))))))

;; ── credits (a fold over golem events) ──────────────────────────────────────
;; Accept spends one credit (delta -1); refuse spends nothing (delta 0).
;; credits = initial + Σ(:delta e). The meter is a read of the event fold,
;; never a second state channel.

(defn credits
  "Fold credits from golem events. Accept events carry :delta -1,
   refuse events :delta 0."
  ([events] (credits events initial-credits))
  ([events initial]
   (reduce (fn [c e] (+ c (or (:delta e) 0))) initial events)))

(defn submit
  "The golem submit, human-in-the-loop. Guards credits BEFORE the provider
   is called — so a refused proposal is never billable (SPEC 05 §7).
   Returns {:credits :event :result}."
  [provider prompt ctx events initial]
  (let [c (credits events initial)]
    (if (zero? c)
      {:credits c
       :event  {:op :golem-refuse :delta 0 :prompt prompt :reason :zero-credits}
       :result {:ok false :reason :zero-credits}}
      (let [result (propose provider prompt ctx)]
        (if (:ok result)
          {:credits (dec c)
           :event  {:op :golem-accept :delta -1 :prompt prompt
                    :doc (:doc result) :trace (:trace result)}
           :result result}
          {:credits c
           :event  {:op :golem-refuse :delta 0 :prompt prompt
                    :reason :repairs-exhausted
                    :trace (:trace result)}
           :result result})))))
