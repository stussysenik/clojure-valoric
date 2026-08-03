(ns valoric.ds-test
  "Wave 0 gates for the design system (SPEC 01 §2, SPEC 04).
  NOT PROVEN here: emitted CSS (Wave 3), the cls helper, class sets."
  (:require [clojure.test :refer [deftest is]]
            [clojure.data.json :as json]
            [clojure.edn :as edn]
            [valoric.ds :as ds]))

(deftest tokens-edn-is-a-faithful-port
  (is (= (json/read-str (slurp "reference/ds/tokens.json"))
         (edn/read-string (slurp "ds/tokens.edn")))))

(deftest scale-sets-equal-token-keys
  (let [t (ds/tokens)]
    (doseq [[ramp expected] {:ink ds/ink-tones :blue ds/blue-tones
                             :amber ds/amber-tones :green ds/green-tones
                             :red ds/red-tones :paper ds/paper-tones}]
      (is (= (set (map (fn [step] (keyword (str (name (ds/ramp-names ramp)) step)))
                       (keys (get t (name ramp)))))
             expected)))))

(deftest spec-sets-match-derived
  (is (= #{:ik30 :ik50 :ik70 :ik100} ds/ink-tones))
  (is (= #{:pa0 :pa10 :pa20 :pa30 :pa40 :pa50} ds/paper-tones))
  (is (= #{:bl10 :bl20 :bl40 :bl60 :bl70 :bl80} ds/blue-tones))
  (is (= #{:am10 :am20 :am40 :am60 :am70} ds/amber-tones))
  (is (= #{:gr10 :gr20 :gr60 :gr70} ds/green-tones))
  (is (= #{:rd10 :rd40 :rd60 :rd70} ds/red-tones))
  (is (= #{:ts-m2 :ts-m1 :ts0 :ts1 :ts2 :ts3 :ts4 :ts5 :ts6 :ts7
           :ts-mono-m2 :ts-mono-m1 :ts-mono0}
         ds/type-steps))
  (is (= #{:r-s :r-m :r-l :r-full} ds/radius))
  (is (= #{:mo-fast :mo-base :mo-slow :mo-ease} ds/motion))
  (is (= #{:sk-hair :sk-thin :sk-thick} ds/stroke)))

(deftest color-roles-come-from-tokens
  (is (= (into #{} (map keyword) (keys (get (ds/tokens) "semantic")))
         ds/color-roles))
  (is (= 16 (count ds/color-roles))))

(deftest space-steps-on-scale
  (is (= #{2 4 8 12 16 32 64} ds/space-steps)))
