(ns valoric.kernel-test
  "Wave 0 gates for the closed vocabularies (SPEC 01 §1).
  NOT PROVEN here: gate-1, gate-2, the fold, parity (all Wave 1)."
  (:require [clojure.test :refer [deftest is]]
            [valoric.kernel :as k]))

(deftest vocabularies-are-closed
  (is (every? keyword? k/node-kinds))
  (is (every? keyword? k/action-data))
  (is (every? keyword? k/types))
  (is (every? keyword? k/prop-names)))

(deftest no-open-unions
  (is (empty? (filter #{:other :any :custom :extend} k/prop-names))))

(deftest ir-version-is-closed
  (is (integer? k/ir-version))
  (is (= 1 k/ir-version)))

(deftest spec-literal-sets
  (is (= #{:col :row :txt :btn :input :each :img :grid :screens} k/node-kinds))
  (is (= #{:set :show :hide :goto :press :nav} k/action-data))
  (is (= #{:str :int :bool :float} k/types)))
