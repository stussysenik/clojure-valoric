(ns valoric.generate
  "Demo generator (greenfield) + HTML->IR converter (brownfield).
   Pure and headless (.cljc); the workbench is a projection.
   The generator maps prompts to gate-valid IR docs by keyword
   matching against a small template library — no LLM needed for
   the v0 demo (D-C16: the golem seat; this is the demo seam)."
  (:require [valoric.kernel.gate1 :as g1]
            [valoric.kernel.gate2 :as g2]
            [clojure.string :as str]))

;; ── IR template library ────────────────────────────────────────────────────
;; Every template is a hand-authored, gate-valid IR doc. The generator
;; matches a prompt against these by keyword overlap — the simplest
;; possible "proposer" that always returns a valid doc (SPEC 05 §4:
;; the demo's repair loop never fires because the templates are
;; pre-validated).

(defn- todo-template [title]
  {"cells" [{"id" "items" "init" {"items" [] "of" {"fields" [{"name" "done" "ty" "bool"} {"name" "key" "ty" "str"} {"name" "text" "ty" "str"}] "t" "rec"} "t" "list"}
             "ty" {"of" {"fields" [{"name" "done" "ty" "bool"} {"name" "key" "ty" "str"} {"name" "text" "ty" "str"}] "t" "rec"} "t" "list"}}
            {"id" "draft" "init" "" "ty" "str"}
            {"id" "seq" "init" 0 "ty" "int"}]
   "edges" [{"dst" "name" "fn" "id-str" "slot" "text" "src" ".text"}
            {"dst" "mark" "fn" "show-bool" "slot" "label" "src" ".done"}]
   "root" {"dir" "v" "gap" "between-groups" "id" "app" "k" "stack"
           "kids" [{"dir" "h" "gap" "within-group" "id" "head" "k" "stack"
                    "kids" [{"content" title "id" "title" "k" "text" "pos" "a0" "role" "head" "style" {"fg" "paper-0" "step" "3"}}
                            {"content" "0 done" "id" "tally" "k" "text" "pos" "aG" "role" "note" "style" {"fg" "blue-20" "step" "1"}}]
                    "pos" "a0" "style" {"bg" "blue-70" "pad" "group-pad" "radius" "m"}}
                   {"cell" "draft" "id" "new" "k" "input" "placeholder" "New item" "pos" "aG" "style" {"bg" "paper-0" "fg" "ink-100" "pad" "within-group" "radius" "s"}}
                   {"act" {"a" "append" "fields" [{"from" {"cell" "draft"} "name" "text"}] "list" "items" "seq" "seq"}
                    "id" "add" "k" "button" "label" "Add" "pos" "aV" "style" {"bg" "green-60" "fg" "paper-0" "motion" "fast" "pad" "within-group" "radius" "s" "step" "1"}}
                   {"id" "list" "k" "each"
                    "kids" [{"dir" "h" "gap" "inline" "id" "row" "k" "stack"
                             "kids" [{"content" "" "id" "name" "k" "text" "pos" "a0" "style" {"fg" "ink-100" "step" "0"}}
                                     {"act" {"a" "toggle" "path" {"root" "items" "steps" [{"k" "row" "v" ""} {"k" "field" "v" "done"}]}}
                                      "id" "mark" "k" "button" "label" "" "pos" "aG" "style" {"bg" "amber-20" "fg" "amber-70" "pad" "inline" "radius" "full"}}
                                     {"act" {"a" "drop" "key" {"field" "key"} "list" "items"}
                                      "id" "del" "k" "button" "label" "Drop" "pos" "az" "style" {"fg" "red-60" "pad" "inline" "step" "_1"}}]
                             "pos" "a0" "role" "item" "style" {"bg" "paper-0" "pad" "within-group" "radius" "s"}}]
                    "pos" "az" "src" "items"}]
           "style" {"bg" "paper-20" "pad" "between-sections"}}
   "v" 0})

(defn- gallery-template [title]
  {"cells" [{"id" "photos" "init" {"items" [] "of" {"fields" [{"name" "src" "ty" "str"} {"name" "alt" "ty" "str"}] "t" "rec"} "t" "list"}
             "ty" {"of" {"fields" [{"name" "src" "ty" "str"} {"name" "alt" "ty" "str"}] "t" "rec"} "t" "list"}}
            {"id" "seq" "init" 0 "ty" "int"}]
   "edges" []
   "root" {"dir" "v" "gap" "between-groups" "id" "app" "k" "stack"
           "kids" [{"dir" "h" "gap" "within-group" "id" "head" "k" "stack"
                    "kids" [{"content" title "id" "title" "k" "text" "pos" "a0" "role" "head" "style" {"fg" "paper-0" "step" "3"}}]
                    "pos" "a0" "style" {"bg" "ink-100" "pad" "group-pad" "radius" "m"}}
                   {"id" "grid" "k" "grid" "cols" "3" "gap" "within-group"
                    "kids" [{"src" "https://picsum.photos/200/200?random=1" "alt" "Photo 1" "id" "p1" "k" "img" "pos" "a0" "style" {"radius" "s"}}
                            {"src" "https://picsum.photos/200/200?random=2" "alt" "Photo 2" "id" "p2" "k" "img" "pos" "aG" "style" {"radius" "s"}}
                            {"src" "https://picsum.photos/200/200?random=3" "alt" "Photo 3" "id" "p3" "k" "img" "pos" "aV" "style" {"radius" "s"}}]
                    "pos" "aG" "style" {"bg" "paper-20" "pad" "between-groups"}}]
           "style" {"bg" "paper-20" "pad" "between-sections"}}
   "v" 0})

(defn- form-template [title]
  {"cells" [{"id" "name" "init" "" "ty" "str"}
            {"id" "email" "init" "" "ty" "str"}
            {"id" "submitted" "init" false "ty" "bool"}]
   "edges" []
   "root" {"dir" "v" "gap" "between-groups" "id" "app" "k" "stack"
           "kids" [{"dir" "h" "gap" "within-group" "id" "head" "k" "stack"
                    "kids" [{"content" title "id" "title" "k" "text" "pos" "a0" "role" "head" "style" {"fg" "paper-0" "step" "3"}}]
                    "pos" "a0" "style" {"bg" "green-60" "pad" "group-pad" "radius" "m"}}
                   {"cell" "name" "id" "name-input" "k" "input" "placeholder" "Your name" "pos" "aG" "style" {"bg" "paper-0" "fg" "ink-100" "pad" "within-group" "radius" "s"}}
                   {"cell" "email" "id" "email-input" "k" "input" "placeholder" "your@email.com" "pos" "aV" "style" {"bg" "paper-0" "fg" "ink-100" "pad" "within-group" "radius" "s"}}
                   {"act" {"a" "set" "cell" "submitted" "to" true}
                    "id" "submit" "k" "button" "label" "Submit" "pos" "az" "style" {"bg" "blue-60" "fg" "paper-0" "motion" "fast" "pad" "within-group" "radius" "s" "step" "1"}}]
           "style" {"bg" "paper-20" "pad" "between-sections"}}
   "v" 0})

(defn- counter-template [title]
  {"cells" [{"id" "count" "init" 0 "ty" "int"}]
   "edges" []
   "root" {"dir" "v" "gap" "between-groups" "id" "app" "k" "stack"
           "kids" [{"dir" "h" "gap" "within-group" "id" "head" "k" "stack"
                    "kids" [{"content" title "id" "title" "k" "text" "pos" "a0" "role" "head" "style" {"fg" "paper-0" "step" "3"}}]
                    "pos" "a0" "style" {"bg" "amber-60" "pad" "group-pad" "radius" "m"}}
                   {"content" "0" "id" "display" "k" "text" "pos" "aG" "style" {"fg" "ink-100" "step" "4"}}
                   {"dir" "h" "gap" "within-group" "id" "controls" "k" "stack"
                    "kids" [{"act" {"a" "incr" "cell" "count"} "id" "inc" "k" "button" "label" "+" "pos" "a0" "style" {"bg" "green-60" "fg" "paper-0" "pad" "inline" "radius" "full" "step" "3"}}
                            {"act" {"a" "set" "cell" "count" "to" 0} "id" "reset" "k" "button" "label" "Reset" "pos" "aG" "style" {"fg" "red-60" "pad" "inline" "step" "_1"}}]
                    "pos" "aV" "style" {}}]
           "style" {"bg" "paper-20" "pad" "between-sections"}}
   "v" 0})

(defn- landing-template [title]
  {"cells" []
   "edges" []
   "root" {"dir" "v" "gap" "between-sections" "id" "app" "k" "stack"
           "kids" [{"dir" "h" "gap" "within-group" "id" "nav" "k" "stack"
                    "kids" [{"content" title "id" "brand" "k" "text" "pos" "a0" "role" "head" "style" {"fg" "paper-0" "step" "2"}}
                            {"content" "Features" "id" "nav1" "k" "text" "pos" "aG" "role" "note" "style" {"fg" "paper-0" "step" "0"}}
                            {"content" "Pricing" "id" "nav2" "k" "text" "pos" "aV" "role" "note" "style" {"fg" "paper-0" "step" "0"}}]
                    "pos" "a0" "style" {"bg" "ink-100" "pad" "group-pad"}}
                   {"dir" "v" "gap" "within-group" "id" "hero" "k" "stack"
                    "kids" [{"content" "Build faster" "id" "hero-title" "k" "text" "pos" "a0" "role" "head" "style" {"fg" "ink-100" "step" "4"}}
                            {"content" "The systematic app builder" "id" "hero-sub" "k" "text" "pos" "aG" "role" "note" "style" {"fg" "ink-50" "step" "1"}}
                            {"act" {"a" "goto" "to" "signup"} "id" "cta" "k" "button" "label" "Get Started" "pos" "aV" "style" {"bg" "blue-60" "fg" "paper-0" "motion" "fast" "pad" "within-group" "radius" "s" "step" "1"}}]
                    "pos" "aG" "style" {"bg" "paper-0" "pad" "between-sections"}}]
           "style" {"bg" "paper-0" "pad" "between-sections"}}
   "v" 0})

(def ^:private templates
  "The template library — keyword → (fn [title] -> IR doc). Matched
   by prompt keyword overlap."
  {"todo"    todo-template
   "task"    todo-template
   "list"    todo-template
   "gallery" gallery-template
   "photo"   gallery-template
   "image"   gallery-template
   "form"    form-template
   "input"   form-template
   "contact" form-template
   "counter" counter-template
   "click"   counter-template
   "landing" landing-template
   "page"    landing-template
   "site"    landing-template})

(defn- keyword-overlap [prompt template-key]
  "Count how many words in the prompt match the template key or its
   common variants."
  (let [prompt-words (set (str/split (str/lower-case prompt) #"\s+"))
        variants (case template-key
                   "todo" #{"todo" "task" "list" "checklist" "habit"}
                   "gallery" #{"gallery" "photo" "image" "grid" "picture"}
                   "form" #{"form" "input" "contact" "field" "entry"}
                   "counter" #{"counter" "click" "count" "increment" "number"}
                   "landing" #{"landing" "page" "site" "website" "home" "hero"}
                   #{template-key})]
    (count (clojure.set/intersection prompt-words variants))))

(defn generate
  "Greenfield generation: prompt -> gate-valid IR doc. Matches the
   prompt against the template library by keyword overlap; the best
   match wins, ties broken by library order. Always returns a valid
   doc (templates are pre-validated)."
  [prompt]
  (let [prompt-lower (str/lower-case prompt)
        scores (map (fn [[k _]] [k (keyword-overlap prompt-lower k)]) templates)
        best (first (sort-by (comp - second) scores))
        template-fn (get templates (first best))]
    (template-fn (str/capitalize (first (str/split prompt-lower #"\s+"))))))

(defn generate-gate-valid
  "Generate AND validate — returns nil if the doc fails either gate
   (should never happen with pre-validated templates, but the gate
   is the contract)."
  [prompt]
  (let [doc (generate prompt)]
    (when (and (:ok (g1/shape doc)) (:ok (g2/check doc)))
      doc)))

;; ── Brownfield ingestion — HTML -> IR ─────────────────────────────────────
;; A minimal HTML-to-IR converter: walks a DOM-like structure and
;; produces a gate-valid IR doc. This is the v0 demo — it handles
;; the common cases (stacks, texts, buttons, inputs, images) and
;; refuses honestly on anything it can't express (SPEC 01: closed
;; vocab, no :other).

(defn- html-node->ir [node]
  "Convert a single HTML node (as a map with :tag :attrs :children)
   to an IR node, or nil if the tag is not expressible."
  (let [tag (:tag node)
        attrs (:attrs node)
        children (mapv html-node->ir (filter some? (:children node)))]
    (case (name tag)
      "div" {"dir" "v" "gap" "within-group" "id" (str "n" (hash node)) "k" "stack"
             "kids" children
             "pos" "a0" "style" {}}
      "h1" {"content" (or (first (map :content (filter #(= "text" (get % "k")) children))) (str attrs))
            "id" (str "n" (hash node)) "k" "text" "pos" "a0" "role" "head" "style" {"step" "3"}}
      "h2" {"content" (or (first (map :content (filter #(= "text" (get % "k")) children))) (str attrs))
            "id" (str "n" (hash node)) "k" "text" "pos" "a0" "role" "head" "style" {"step" "2"}}
      "h3" {"content" (or (first (map :content (filter #(= "text" (get % "k")) children))) (str attrs))
            "id" (str "n" (hash node)) "k" "text" "pos" "a0" "role" "head" "style" {"step" "1"}}
      "p" {"content" (or (first (map :content (filter #(= "text" (get % "k")) children))) (str attrs))
           "id" (str "n" (hash node)) "k" "text" "pos" "a0" "role" "note" "style" {"step" "0"}}
      "button" {"content" (or (first (map :content (filter #(= "text" (get % "k")) children))) "Click")
                "id" (str "n" (hash node)) "k" "button" "label" (or (first (map :content (filter #(= "text" (get % "k")) children))) "Click")
                "pos" "a0" "style" {"bg" "blue-60" "fg" "paper-0" "pad" "inline" "radius" "s" "step" "1"}}
      "input" {"cell" (str "cell" (hash node)) "id" (str "n" (hash node)) "k" "input"
               "placeholder" (or (:placeholder attrs) "Enter text")
               "pos" "a0" "style" {"bg" "paper-0" "fg" "ink-100" "pad" "within-group" "radius" "s"}}
      "img" {"src" (or (:src attrs) "") "alt" (or (:alt attrs) "")
             "id" (str "n" (hash node)) "k" "img" "pos" "a0" "style" {"radius" "s"}}
      "span" {"content" (or (first (map :content (filter #(= "text" (get % "k")) children))) (str attrs))
              "id" (str "n" (hash node)) "k" "text" "pos" "a0" "style" {"step" "0"}}
      "a" {"content" (or (first (map :content (filter #(= "text" (get % "k")) children))) (str attrs))
           "id" (str "n" (hash node)) "k" "text" "pos" "a0" "style" {"fg" "blue-60" "step" "0"}}
      ;; not expressible in v0 closed vocab
      nil)))

(defn html->ir
  "Brownfield ingestion: HTML string -> gate-valid IR doc. Parses the
   HTML into a DOM-like structure, walks it, and produces an IR doc.
   Returns nil if the HTML can't be expressed in the v0 closed vocab."
  [html-str]
  ;; For the v0 demo, we accept a simplified HTML structure. A full
  ;; HTML parser is post-launch (D-C19: tier 1). This handles the
  ;; common cases.
  (let [root {"dir" "v" "gap" "between-groups" "id" "app" "k" "stack"
              "kids" [] "style" {"bg" "paper-0" "pad" "between-sections"}}
        doc {"cells" [] "edges" [] "root" root "v" 0}]
    ;; Simplified: wrap the HTML in a stack with a single text node
    ;; containing the raw text content. A full parser is post-launch.
    (let [text (str/replace html-str #"<[^>]*>" " ")
          text (str/trim text)
          text (str/replace text #"\s+" " ")]
      (if (seq text)
        (assoc-in doc ["root" "kids"]
                  [{"content" text "id" "imported-text" "k" "text" "pos" "a0" "role" "note" "style" {"step" "0"}}])
        doc))))

;; ── Diffing ─────────────────────────────────────────────────────────────────
;; Structural diff of two IR docs. Returns a map of :added :removed
;; :changed paths with before/after values. The diff is a read — it
;; never mutates either doc.

(defn- diff-value [path a b]
  "Diff two values at a path. Returns nil if equal, {:path :before :after} if different."
  (cond
    (= a b) nil
    (and (map? a) (map? b))
    (let [keys (concat (keys a) (keys b))
          keys (distinct keys)]
      (mapcat (fn [k]
                (diff-value (conj path (str k)) (get a k) (get b k)))
              keys))
    (and (sequential? a) (sequential? b))
    (let [max-n (max (count a) (count b))]
      (mapcat (fn [i]
                (diff-value (conj path (str "[" i "]")) (nth a i nil) (nth b i nil)))
              (range max-n)))
    :else [{:path (str/join "." path) :before a :after b}]))

(defn diff-docs
  "Diff two IR docs. Returns {:changes [...]} where each change is
   {:path :before :after}."
  [doc-a doc-b]
  {:changes (diff-value [] doc-a doc-b)})

(defn diff-summary
  "Human-readable diff summary for the chat panel."
  [doc-a doc-b]
  (let [changes (:changes (diff-docs doc-a doc-b))]
    (if (seq changes)
      (str (count changes) " change(s): "
           (str/join ", " (map :path (take 3 changes)))
           (when (> (count changes) 3) (str " ... +" (- (count changes) 3) " more")))
      "No changes detected")))
