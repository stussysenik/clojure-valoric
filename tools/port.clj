(ns port
  "The port tool: reference JSON -> EDN, mechanically. Reads the pinned
  JSON under reference/ and writes data-equivalent EDN to ds/ and kernel/.
  The fidelity tests (valoric.ds-test, valoric.corpus-test) assert the
  generated EDN equals the JSON parse — this tool is how the corpus is
  copied here as EDN fixtures (README). Run: clojure -M:port"
  (:require [clojure.data.json :as json]
            [clojure.java.io :as io]
            [clojure.string :as str]))

(defn json->edn [path]
  (pr-str (json/read-str (slurp path))))

(defn port-file [src dst]
  (io/make-parents dst)
  (spit dst (str (json->edn src) "\n"))
  (println (str src " -> " dst)))

(defn -main [& _]
  (port-file "reference/ds/tokens.json" "ds/tokens.edn")
  (doseq [f (sort (file-seq (io/file "reference/kernel/corpus")))]
    (when (and (.isFile f) (str/ends-with? (.getName f) ".json"))
      (let [rel (subs (.getPath f) (count "reference/"))
            dst (str/replace rel #"\.json$" ".edn")]
        (port-file (.getPath f) dst)))))
