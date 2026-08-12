(ns valoric.emit-html-test
  (:require [clojure.test :refer [deftest is testing]]
            [valoric.emit.html :as html]))

(def doc {"v" 1 "root" {"id" "root" "k" "stack"}})
(def css ".c-primary{color:#111;}\n")
(def runtime "valoric.kernel.eval_doc=function(){};")

(defn- raises? [f]
  (try (f) false (catch clojure.lang.ExceptionInfo _ true)))

(deftest emits-deterministic-self-contained-page
  (let [input {:title "Served creation" :css css :runtime runtime :document doc}
        a (html/page input)]
    (is (= a (html/page input)))
    (is (html/self-contained? a))
    (is (html/evaluator-present? a))
    (is (clojure.string/includes? a "application/edn"))
    (is (clojure.string/includes? a "\"root\""))))

(deftest rejects-missing-page-assets
  (testing "the emitter cannot silently create a partial page"
    (is (raises? #(html/page {:css css :runtime runtime})))
    (is (raises? #(html/page {:css css :document doc})))))

(deftest escapes-embedded-closing-tags
  (let [out (html/page {:css "x</style>" :runtime "x</script>"
                        :document {"text" "x</script>"}})]
    (is (clojure.string/includes? out "x<\\u002fscript>"))
    (is (clojure.string/includes? out "x<\\/style>"))
    (is (not (clojure.string/includes? out "x</script>")))
    (is (not (clojure.string/includes? out "x</style>")))))

(deftest embedded-edn-remains-readable-after-html-escaping
  (let [document {"text" "x</script>"}
        out (html/page {:css css :runtime runtime :document document})
        body (second (re-find #"(?s)id=\"valoric-document\">(.*?)</script>" out))]
    (is (= document (clojure.edn/read-string body)))))

(deftest real-workbench-assets-emit-one-url
  (let [out (html/page {:title "Valoric served"
                        :css (slurp "public/styles.css")
                        :runtime (slurp "public/js/main.js")
                        :document doc})]
     (is (html/self-contained? out))
     (is (html/evaluator-present? out))
     (is (clojure.string/includes? out "valoric.workbench"))
     (is (not (re-find #"<(?:link|script)[^>]+(?:src|href)=\"" out)))
     (is (< 0 (count out)))))
