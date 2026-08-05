(ns valoric.ds
  "The design system (SPEC 01 §2, SPEC 04). ds/tokens.edn is the single
  source of truth (canon 2); every scale set here is derived from it by
  test, never hand-copied. A tone the design system lacks does not exist."
  (:require [clojure.edn :as edn])
  #?(:cljs (:require-macros [valoric.ds :refer [load-tokens-macro load-corpus-macro]])))

(def tokens-file "ds/tokens.edn")

#?(:clj
   (defmacro load-tokens-macro []
     (clojure.edn/read-string (slurp "ds/tokens.edn"))))

#?(:clj
   (defmacro load-corpus-macro []
     (let [dir (clojure.java.io/file "kernel/corpus")
           files (filter #(and (.isFile %)
                               (.endsWith (.getName %) ".edn")
                               (not (clojure.string/includes? (clojure.string/replace (.getPath %) "\\" "/") "/lang/")))
                         (file-seq dir))]
       (into {} (map (fn [f]
                       (let [name (clojure.string/replace (.getName f) #"\.edn$" "")]
                         [name (clojure.edn/read-string (slurp f))]))
                     files)))))

(defn tokens []
  #?(:clj (clojure.edn/read-string (slurp "ds/tokens.edn"))
     :cljs (load-tokens-macro)))

(defn corpus []
  (load-corpus-macro))

(def ramp-names
  "The tone abbreviations — a closed lexicon (D53), decided once, not
  derived: ink->ik, blue->bl, amber->am, green->gr, red->rd, paper->pa."
  {:ink :ik :blue :bl :amber :am :green :gr :red :rd :paper :pa})

(defn tone-set
  "The keyword set for one tone ramp, derived from the token keys:
  :pa0 :pa10 … from the paper ramp's steps. Members == token keys, by test."
  [ramp]
  (let [ab (name (ramp-names ramp))
        steps (keys (get (tokens) (name ramp)))]
    (into #{} (map (fn [step] (keyword (str ab step)))) steps)))

(def ink-tones (tone-set :ink))
(def paper-tones (tone-set :paper))
(def blue-tones (tone-set :blue))
(def amber-tones (tone-set :amber))
(def green-tones (tone-set :green))
(def red-tones (tone-set :red))

(def color-roles
  "Chrome paints only roles. Every semantic key is a role; tokens decide."
  (into #{} (map keyword) (keys (get (tokens) "semantic"))))

(def type-step-names
  "Token scale keys to type-step keywords: 0->:ts0, _1->:ts-m1,
  mono0->:ts-mono0, mono_1->:ts-mono-m1, mono_2->:ts-mono-m2."
  {"0" :ts0 "1" :ts1 "2" :ts2 "3" :ts3 "4" :ts4 "5" :ts5 "6" :ts6 "7" :ts7
   "_1" :ts-m1 "_2" :ts-m2
   "mono0" :ts-mono0 "mono_1" :ts-mono-m1 "mono_2" :ts-mono-m2})

(def type-steps
  (into #{} (map type-step-names)
        (keys (get-in (tokens) ["type" "scale"]))))

(def radius (into #{} (map #(keyword (str "r-" %))) (keys (get (tokens) "radius"))))
(def motion (into #{} (map #(keyword (str "mo-" %))) (keys (get (tokens) "motion"))))
(def stroke (into #{} (map #(keyword (str "sk-" %))) (keys (get (tokens) "stroke"))))

(def space-steps
  "The closed spacing values (px), for gate 1: gaps must be on scale."
  (into #{} (vals (get (tokens) "space"))))
