(ns valoric.corpus-test
  "Wave 0 gates for the corpus port (README, SPEC 01 §6).
  Every reference JSON and its EDN fixture must be data-identical, and each
  EDN fixture must load and print identically (byte-stable round trip).
  An empty corpus is green by construction — fixtures are optional."
  (:require [clojure.test :refer [deftest is]]
            [clojure.data.json :as json]
            [clojure.edn :as edn]
            [clojure.java.io :as io]
            [clojure.string :as str]))

(defn json-files []
  (sort (filter #(str/ends-with? (.getName %) ".json")
                (file-seq (io/file "reference/kernel/corpus")))))

(defn edn->edn-path
  "reference/kernel/corpus/x.json -> kernel/corpus/x.edn"
  [json-file]
  (-> (.getPath json-file)
      (str/replace-first #"^reference/" "")
      (str/replace #"\.json$" ".edn")))

(deftest corpus-fidelity
  (doseq [jf (json-files)]
    (let [edn-path (edn->edn-path jf)]
      (is (= (json/read-str (slurp jf))
             (edn/read-string (slurp edn-path)))
          (str edn-path " must equal the JSON parse of " (.getName jf))))))

(deftest corpus-loads-and-prints-identically
  (doseq [jf (json-files)]
    (let [edn-path (edn->edn-path jf)
          text (slurp edn-path)]
      (is (= (str (pr-str (edn/read-string text)) "\n") text)
          (str edn-path " must round-trip read-string -> pr-str byte-identically")))))
