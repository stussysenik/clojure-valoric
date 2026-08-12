(ns valoric.emit.html
  "Deterministic, self-contained HTML emission for the served-page seat."
  (:require [clojure.string :as str]))

(def evaluator-marker "valoric.kernel.eval_doc")

(defn- canonical [value]
  (cond
    (map? value) (into (sorted-map-by #(compare (pr-str %1) (pr-str %2)))
                       (map (fn [[k v]] [k (canonical v)]) value))
    (vector? value) (mapv canonical value)
    (set? value) (into (sorted-set-by #(compare (pr-str %1) (pr-str %2)))
                    (map canonical value))
    (seq? value) (doall (map canonical value))
    :else value))

(defn- safe-script [s]
  (str/replace (or s "") #"</script" (fn [_] "<\\u002fscript")))

(defn- safe-style [s]
  (str/replace (or s "") #"</style" (fn [_] "<\\/style")))

(defn page
  "Emit one deterministic document. Assets are passed in, so the emitter has
  no filesystem or bundler behavior hidden behind the public interface."
  [{:keys [title css runtime document]}]
  (when-not (and (string? css) (string? runtime) document)
    (throw (ex-info "served page needs css, runtime, and document"
                    {:css? (string? css) :runtime? (string? runtime)
                     :document? (boolean document)})))
  (str "<!doctype html>\n"
       "<html lang=\"en\">\n<head>\n"
       "<meta charset=\"utf-8\">\n"
       "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n"
       "<title>" (or title "Valoric") "</title>\n"
       "<style>" (safe-style css) "</style>\n"
       "</head>\n<body>\n"
       "<div id=\"app\"></div>\n"
       "<script type=\"application/edn\" id=\"valoric-document\">"
       (safe-script (pr-str (canonical document))) "</script>\n"
       "<script>" (safe-script runtime) "</script>\n"
       "</body>\n</html>\n"))

(defn emit-file!
  "Read already-built assets and write a self-contained served page."
  [output css-path runtime-path document]
  (spit output (page {:title "Valoric"
                      :css (slurp css-path)
                      :runtime (slurp runtime-path)
                      :document document}))
  output)

(defn self-contained? [html]
  (and (not (re-find #"<(?:link|script)[^>]+(?:src|href)=\"" html))
       (str/includes? html "id=\"valoric-document\"")))

(defn evaluator-present? [html]
  (str/includes? html evaluator-marker))
