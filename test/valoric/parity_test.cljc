(ns valoric.parity-test
  (:require [clojure.test :refer [deftest is]]
            [valoric.kernel :as k]
            [valoric.ds :as ds]))

(deftest corpus-parity-hashes
  (let [corp (ds/corpus)]
    (is (= 21 (count corp)) "Corpus must contain exactly 21 documents")
    (doseq [[n doc] corp]
      (let [rt (k/init doc)
            h (k/get-state-hash rt)
            exp (get k/expected-hashes n)]
        (is (= exp h) (str "State hash for corpus document '" n "' must equal " exp ", got " h))))))
