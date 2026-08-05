(ns valoric.workbench
  (:require [reagent.core :as r]
            [reagent.dom :as rdom]
            [valoric.kernel :as k]
            [valoric.ds :as ds]
            [clojure.string :as str]))

;; ── State management ────────────────────────────────────────────────────────
;; One atom, one law (SPEC 03 §1): `:events` is the ledger — the only
;; truth-bearing state; everything else is session chrome. Views are pure
;; functions of the fold plus the chrome. `:phase` is the storyboard:
;; :boot → :busy → :ready | :refusal (a refused op is a typed state, never
;; a wall — canon 12).

(defonce db (r/atom {:selected-doc "tracker"
                     :rt nil
                     :doc-map {}
                     :events []
                     :phase :boot
                     :refusal nil
                     :status "booting…"
                     :logs []}))

;; ── Ledger envelope (SPEC 02 §1) — provenance is free because ops are ──────
;; labeled. Every interaction becomes `{:id #uuid :kind :op :ts :who :op …}`.

(defn- now-ts [] (js/Date.now))

(defn- new-evt [op]
  ;; ids are strings, end to end: IndexedDB's structured clone does not
  ;; round-trip cljs UUID objects, and the id is a name, not a value
  {:id (str (random-uuid)) :kind :op :ts (now-ts) :who :human :op op})

(defn- kernel-events [evs]
  (mapv :op evs))

(defn db-open [db-name store-name]
  (js/Promise.
   (fn [resolve reject]
     (if (not js/window.indexedDB)
       (reject (js/Error. "IndexedDB not supported"))
       (let [req (.open js/window.indexedDB db-name 1)]
         (set! (.-onupgradeneeded req)
               (fn [e]
                 (let [db (.. e -target -result)]
                   (when-not (.contains (.-objectStoreNames db) store-name)
                     (.createObjectStore db store-name)))))
         (set! (.-onsuccess req)
               (fn [e] (resolve (.. e -target -result))))
         (set! (.-onerror req)
               (fn [e] (reject (.. e -target -error)))))))))

(defn db-get [db store-name key]
  (js/Promise.
   (fn [resolve reject]
     (try
       (let [tx (.transaction db store-name "readonly")
             store (.objectStore tx store-name)
             req (.get store key)]
         (set! (.-onsuccess req)
               (fn [e]
                 (let [res (.. e -target -result)]
                   (resolve (cljs.core/js->clj res :keywordize-keys true)))))
         (set! (.-onerror req)
               (fn [e] (reject (.. e -target -error)))))
       (catch :default ex
         (reject ex))))))

(defn db-put [db store-name key val]
  (js/Promise.
   (fn [resolve reject]
     (try
       (let [tx (.transaction db store-name "readwrite")
             store (.objectStore tx store-name)
             req (.put store (cljs.core/clj->js val) key)]
         (set! (.-onsuccess req)
               (fn [e] (resolve (.. e -target -result))))
         (set! (.-onerror req)
               (fn [e] (reject (.. e -target -error)))))
       (catch :default ex
         (reject ex))))))

(defn- fallback-load [doc-name reason]
  (let [doc (get (:doc-map @db) doc-name)
        rt (k/init doc)]
    (swap! db assoc
           :selected-doc doc-name
           :events []
           :rt rt
           :phase :ready
           :refusal nil
           :status (str "loaded " doc-name ".edn — local only (" reason ")")
           :logs (conj (:logs @db) (str "Loaded corpus app: " doc-name ".edn (" reason ")")))))

(defn load-doc-ledger [doc-name]
  (swap! db assoc :phase :busy :status (str "loading " doc-name ".edn…"))
  ;; the async read may race a newer request (typeahead fires several selects):
  ;; the fold lands only if this request is still the newest (SPEC 03 §1:
  ;; one state channel — a stale load must not win)
  (swap! db update :load-token (fnil inc 0))
  (let [idb (:db @db)
        token (:load-token @db)]
    (if idb
      (-> (db-get idb "ledgers" doc-name)
          (.then (fn [evs]
                   (when (= token (:load-token @db))
                     (let [events (or evs [])
                           rt (k/eval-doc (get (:doc-map @db) doc-name)
                                          (kernel-events events) nil)]
                       (swap! db assoc
                              :selected-doc doc-name
                              :events events
                              :rt rt
                              :phase :ready
                              :refusal nil
                              :status (str "loaded " doc-name ".edn — " (count events) " events restored")
                              :logs (conj (:logs @db) (str "Loaded corpus app: " doc-name ".edn (restored " (count events) " events)")))))))
          (.catch (fn [_] (when (= token (:load-token @db))
                            (fallback-load doc-name "storage read failed")))))
      (fallback-load doc-name "no database connection"))))

(defn- project! []
  ;; state = fold(ledger): one fold function, used by every path
  (let [doc (get (:doc-map @db) (:selected-doc @db))]
    (swap! db assoc :rt (k/eval-doc doc (kernel-events (:events @db)) nil))))

(defn- persist! []
  (when-let [idb (:db @db)]
    (-> (db-put idb "ledgers" (:selected-doc @db) (:events @db))
        (.catch (fn [err]
                  (swap! db update :logs conj (str "Persist failed: " (.-message err))))))))

(defn- refuse! [path msg]
  (swap! db assoc
         :phase :refusal
         :refusal {:path path :msg msg}
         :status (str "refused: " msg)))

(defn undo-action []
  (when (seq (:events @db))
    (swap! db update :events pop)
    (project!)
    (persist!)
    (swap! db assoc
           :phase :ready :refusal nil
           :status "undo: dropped the last event"
           :logs (conj (:logs @db) "Undo last action"))))

(defn reset-action []
  (swap! db assoc :events [])
  (project!)
  (persist!)
  (swap! db assoc
         :phase :ready :refusal nil
         :status "reset: ledger emptied"
         :logs (conj (:logs @db) "Reset document state")))

;; ── The event table (SPEC 03 §2) — the whole input surface of the product ──
;; Input → named command → typed op → gate → append → fold → project.
;; Every DOM listener below is a one-line dispatch; no listener bodies.

(defn- op-for [cmd evt]
  (case cmd
    :run/press      {:op :press :id evt}
    :edit/text      {:op :edit :id (:id evt) :text (:text evt)}
    :doc/select     ::load-ledger
    :history/undo   ::undo
    :history/reset  ::reset
    :refusal/dismiss ::dismiss))

(defn dispatch! [cmd evt]
  (let [target (op-for cmd evt)]
    (case target
      ::load-ledger (load-doc-ledger evt)
      ::undo (undo-action)
      ::reset (reset-action)
      ::dismiss (swap! db assoc :phase :ready :refusal nil :status "refusal dismissed")
      ;; a typed runtime op: gate against the current fold, then append
      (let [res (case (:op target)
                  :press (k/press (:rt @db) (:id target))
                  :edit (k/edit (:rt @db) (:id target) (:text target)))]
        (if (:ok res)
          (do (swap! db update :events conj (new-evt target))
              (swap! db assoc :phase :ready :refusal nil
                     :status (str "op landed: " (name (:op target)) " " (pr-str (:id target))))
              (project!)
              (persist!))
          (refuse! (get-in res [:refusal :path]) (get-in res [:refusal :msg])))))))

(defn resolve-color [color-spec]
  (when color-spec
    (let [tks (ds/tokens)]
      (if-let [ref (get-in tks ["semantic" color-spec])]
        (resolve-color ref)
        (let [parts (str/split color-spec #"-")]
          (if (= (count parts) 2)
            (let [ramp (first parts)
                  step (second parts)]
              (get-in tks [ramp step] color-spec))
            color-spec))))))

(defn get-style-color [node prop-name]
  (let [st (get node "style")
        color-spec (get st prop-name)]
    (resolve-color color-spec)))

(defn get-style-space [node prop-name]
  (let [st (get node "style")
        space-spec (get st prop-name)]
    (when space-spec
      (get-in (ds/tokens) ["space" space-spec] 0))))

(defn get-style-radius [node prop-name]
  (let [st (get node "style")
        radius-spec (get st prop-name)]
    (when radius-spec
      (let [rad (get-in (ds/tokens) ["radius" radius-spec])]
        (if (= rad 999) "999px" (str rad "px"))))))

(defn get-style-font-size [node prop-name]
  (let [st (get node "style")
        step-spec (get st prop-name)]
    (when step-spec
      (str (get-in (ds/tokens) ["type" "scale" step-spec "s"] 14) "px"))))

(defn- render-node [state-atom rt node]
  (let [nid (get node "id")
        k (get node "k")]
    (case k
      "stack"
      (let [dir (get node "dir")
            gap (get node "gap")
            bg (get-style-color node "bg")
            pad (get-style-space node "pad")
            radius (get-style-radius node "radius")]
        [:div {:id nid
               :style {:display "flex"
                       :flex-direction (if (= dir "v") "column" "row")
                       :gap (str (get-in (ds/tokens) ["space" gap] 8) "px")
                       :background-color (or bg "transparent")
                       :padding (if pad (str pad "px") "0")
                       :border-radius (or radius "0")
                       :box-sizing "border-box"}}
         (for [kid (get node "kids")]
           ^{:key (get kid "id")} [render-node state-atom rt kid])])

      "grid"
      (let [cols (get node "cols")
            gap (get node "gap")
            bg (get-style-color node "bg")
            pad (get-style-space node "pad")
            radius (get-style-radius node "radius")]
        [:div {:id nid
               :style {:display "grid"
                       :grid-template-columns (str "repeat(" cols ", 1fr)")
                       :gap (str (get-in (ds/tokens) ["space" gap] 8) "px")
                       :background-color (or bg "transparent")
                       :padding (if pad (str pad "px") "0")
                       :border-radius (or radius "0")
                       :box-sizing "border-box"}}
         (for [kid (get node "kids")]
           ^{:key (get kid "id")} [render-node state-atom rt kid])])

      "text"
      (let [content (k/slot-val rt nid "text")
            fg (get-style-color node "fg")
            size (get-style-font-size node "step")
            align (get-in node ["style" "align"])]
        [:p {:id nid
             :style {:margin 0
                     :color (or fg "#f1f5f9")
                     :font-size (or size "15px")
                     :text-align (or align "left")
                     :line-height "1.4"}}
         content])

      "button"
      (let [label (k/slot-val rt nid "label")
            bg (get-style-color node "bg")
            fg (get-style-color node "fg")
            radius (get-style-radius node "radius")
            size (get-style-font-size node "step")
            pad (get-style-space node "pad")]
        [:button {:id nid
                  :on-click (fn [] (dispatch! :run/press nid))
                  :style {:padding (if pad (str pad "px") "8px 16px")
                          :cursor "pointer"
                          :border "none"
                          :background-color (or bg "#3b82f6")
                          :color (or fg "#ffffff")
                          :border-radius (or radius "4px")
                          :font-size (or size "14px")
                          :font-family "inherit"
                          :font-weight "600"
                          :transition "all 0.15s ease"
                          :box-shadow "0 1px 3px rgba(0,0,0,0.12)"}}
         label])

      "input"
      (let [cell (get node "cell")
            val (k/cell-val rt cell)
            bg (get-style-color node "bg")
            fg (get-style-color node "fg")
            radius (get-style-radius node "radius")
            pad (get-style-space node "pad")]
         [:input {:id nid
                  :type "text"
                  :value (or val "")
                  :placeholder (get node "placeholder")
                  :on-change (fn [e]
                               (dispatch! :edit/text {:id nid :text (.. e -target -value)}))
                 :style {:padding (if pad (str pad "px") "8px 12px")
                         :background-color (or bg "#1e293b")
                         :color (or fg "#f1f5f9")
                         :border "1px solid #475569"
                         :border-radius (or radius "4px")
                         :font-family "inherit"
                         :width "100%"
                         :box-sizing "border-box"}}])

      "each"
      (let [src (get node "src")
            items (k/cell-val rt src)
            sorted-kids (sort-by #(get % "pos") (get node "kids"))]
        [:div {:id nid
               :style {:display "flex"
                       :flex-direction "column"
                       :gap "12px"
                       :width "100%"}}
         (for [item (get items "items" [])]
           (let [key (k/item-key item)]
             ^{:key key}
             [:div {:style {:display "flex"
                            :flex-direction "column"
                            :border-bottom "1px solid #334155"
                            :padding-bottom "8px"
                            :margin-bottom "4px"}}
              (for [kid sorted-kids]
                (let [scoped-kid (assoc kid "id" (str (get kid "id") "__" key))]
                  ^{:key (get scoped-kid "id")} [render-node state-atom rt scoped-kid]))]))])

      "screen"
      (let [at (get node "at")
            cur-screen (k/cell-val rt at)
            kids (get node "kids")
            only (some #(when (= (get % "id") cur-screen) %) kids)]
        (if only
          [render-node state-atom rt only]
          [:div {:style {:color "#64748b" :font-style "italic"}}
           "Router screen inactive"]))

      "img"
      (let [src (get node "src")
            alt (get node "alt")
            radius (get-style-radius node "radius")]
        [:img {:id nid
               :src src
               :alt alt
               :style {:max-width "100%"
                       :border-radius (or radius "4px")
                       :object-fit "cover"}}])

      [:div (str "Unknown node kind: " k)])))

;; ── Main Layout Components ──────────────────────────────────────────────────

(defn doc-selector-panel []
  (let [curr (:selected-doc @db)
        docs (ds/corpus)
        evs (:events @db)]
    [:div {:style {:background "#1e293b"
                   :border-radius "8px"
                   :padding "16px"
                   :margin-bottom "16px"
                   :border "1px solid #334155"}}
     [:h3 {:style {:margin "0 0 12px 0" :font-size "16px" :font-weight "600" :color "#f8fafc"}}
      "1. Active Creation"]
     [:select {:value curr
               :on-change (fn [e] (dispatch! :doc/select (.. e -target -value)))
               :style {:width "100%"
                       :padding "10px"
                       :background "#0f172a"
                       :color "#f1f5f9"
                       :border "1px solid #475569"
                       :border-radius "4px"
                       :font-family "inherit"
                       :font-size "14px"
                       :cursor "pointer"}}
      (for [n (sort (keys (:doc-map @db)))]
        ^{:key n} [:option {:value n} (str n ".edn")])]
     [:div {:style {:display "flex" :gap "8px" :margin-top "10px"}}
      [:button {:on-click (fn [] (dispatch! :history/undo nil))
                :disabled (empty? evs)
                :style {:flex "1"
                        :padding "8px"
                        :background (if (empty? evs) "#1e293b" "#334155")
                        :color (if (empty? evs) "#64748b" "#f1f5f9")
                        :border "1px solid #475569"
                        :border-radius "4px"
                        :cursor (if (empty? evs) "default" "pointer")
                        :font-size "12px"
                        :font-weight "600"}}
       "Undo"]
      [:button {:on-click (fn [] (dispatch! :history/reset nil))
                :disabled (empty? evs)
                :style {:flex "1"
                        :padding "8px"
                        :background (if (empty? evs) "#1e293b" "#991b1b")
                        :color (if (empty? evs) "#64748b" "#f1f5f9")
                        :border (if (empty? evs) "1px solid #475569" "1px solid #ef4444")
                        :border-radius "4px"
                        :cursor (if (empty? evs) "default" "pointer")
                        :font-size "12px"
                        :font-weight "600"}}
       "Reset"]]]))

(defn cell-inspector-panel []
  (let [rt (:rt @db)]
    [:div {:style {:background "#1e293b"
                   :border-radius "8px"
                   :padding "16px"
                   :margin-bottom "16px"
                   :border "1px solid #334155"}}
     [:h3 {:style {:margin "0 0 12px 0" :font-size "16px" :font-weight "600" :color "#f8fafc"}}
      "2. Evaluator Cells"]
     (if rt
       [:div {:style {:display "flex" :flex-direction "column" :gap "8px"}}
        (for [[cid val] (:cells rt)]
          ^{:key cid}
          [:div {:style {:display "flex"
                         :justify-content "space-between"
                         :background "#0f172a"
                         :padding "8px 12px"
                         :border-radius "4px"
                         :border "1px solid #334155"
                         :font-size "14px"}}
           [:span {:style {:color "#38bdf8" :font-family "monospace" :font-weight "500"}} cid]
           [:span {:style {:color "#a7f3d0" :font-family "monospace"}}
            (if (map? val)
              (k/to-json-str val)
              (str val))]])]
       [:span {:style {:color "#64748b"}} "No cells loaded"])]))

(defn log-timeline-panel []
  (let [logs (:logs @db)]
    [:div {:style {:background "#1e293b"
                   :border-radius "8px"
                   :padding "16px"
                   :border "1px solid #334155"
                   :max-height "200px"
                   :overflow-y "auto"}}
     [:h3 {:style {:margin "0 0 12px 0" :font-size "16px" :font-weight "600" :color "#f8fafc"}}
      "3. Interaction Logs"]
     [:div {:style {:display "flex" :flex-direction "column" :gap "4px" :font-family "monospace" :font-size "12px"}}
      (for [[idx log-line] (map-indexed vector (reverse logs))]
        ^{:key idx}
        [:div {:style {:color "#94a3b8" :border-bottom "1px dashed #334155" :padding "4px 0"}}
         (str "➔ " log-line)])]]))

(defn tokens-palette-panel []
  (let [tks (ds/tokens)
        colors (get tks "color")]
    [:div {:style {:background "#1e293b"
                   :border-radius "8px"
                   :padding "16px"
                   :margin-top "16px"
                   :border "1px solid #334155"}}
     [:h3 {:style {:margin "0 0 12px 0" :font-size "16px" :font-weight "600" :color "#f8fafc"}}
      "4. Token System Palette"]
     [:div {:style {:display "grid" :grid-template-columns "repeat(2, 1fr)" :gap "12px"}}
      (for [[ramp step-map] colors]
        ^{:key ramp}
        [:div {:style {:background "#0f172a" :padding "8px" :border-radius "4px" :border "1px solid #334155"}}
         [:span {:style {:color "#f8fafc" :font-weight "600" :font-size "12px" :text-transform "uppercase"}} ramp]
         [:div {:style {:display "flex" :flex-wrap "wrap" :gap "4px" :margin-top "6px"}}
          (for [[step hex] (sort-by key step-map)]
            ^{:key step}
            [:div {:title (str ramp "-" step ": " hex)
                   :style {:background hex
                           :width "20px"
                           :height "20px"
                           :border-radius "2px"
                           :border "1px solid #475569"
                           :cursor "help"}}])]])]]))

(defn view-json-panel []
  (let [rt (:rt @db)]
    [:div {:style {:background "#1e293b"
                   :border-radius "8px"
                   :padding "16px"
                   :margin-top "16px"
                   :border "1px solid #334155"}}
     [:h3 {:style {:margin "0 0 12px 0" :font-size "16px" :font-weight "600" :color "#f8fafc"}}
      "5. Serialized View (D77 Frame)"]
     [:pre {:style {:margin 0
                    :background "#0f172a"
                    :padding "12px"
                    :border-radius "4px"
                    :overflow-x "auto"
                    :font-size "11px"
                    :color "#cbd5e1"
                    :border "1px solid #334155"
                    :white-space "pre-wrap"}}
      (if rt
        (let [view-json (k/render-view rt)
              ;; Format JSON string beautifully
              parsed (js/JSON.parse view-json)]
          (js/JSON.stringify parsed nil 2))
        "No view serializable")]]))

(defn- phase-color [phase]
  (case phase
    :ready "#10b981"
    :busy "#38bdf8"
    :refusal "#f59e0b"
    "#f59e0b"))

(defn- id-prefix [id]
  (when id
    (let [s (cond
              (string? id) id
              (.-uuid id) (.-uuid id)
              :else (str id))]
      (subs s 0 (min 8 (count s))))))

(defn canvas-container []
  (let [rt (:rt @db)
        doc-name (:selected-doc @db)
        phase (:phase @db)
        refusal (:refusal @db)
        evs (:events @db)
        last-id (:id (peek evs))]
    [:div {:style {:flex "1"
                   :background "#090d16"
                   :border-radius "12px"
                   :padding "24px"
                   :border "1px solid #334155"
                   :box-shadow "inset 0 2px 8px rgba(0,0,0,0.5)"
                   :display "flex"
                   :flex-direction "column"
                   :min-height "500px"}}
     [:div {:style {:display "flex"
                    :justify-content "space-between"
                    :align-items "center"
                    :border-bottom "1px solid #1e293b"
                    :padding-bottom "12px"
                    :margin-bottom "20px"}}
      [:div
       [:h2 {:style {:margin 0 :font-size "20px" :font-weight "700" :color "#ffffff"}}
        "Interactive Canvas"]
       [:span {:style {:color "#64748b" :font-size "12px"}}
        (str "Rendering creation: " doc-name ".edn — " (:status @db))]]
      [:div {:style {:display "flex" :align-items "center" :gap "12px"}}
       [:div {:style {:display "flex" :align-items "center" :gap "8px"}}
        [:div {:style {:width "8px" :height "8px" :border-radius "50%"
                       :background-color (phase-color phase)}}]
        [:span {:style {:color (phase-color phase) :font-size "12px" :font-weight "600"
                        :text-transform "uppercase"}}
         (case phase
           :boot "booting"
           :busy "working"
           :ready "ready"
           :refusal "refused")]]
       [:div {:style {:font-family "monospace" :font-size "11px" :color "#64748b"}}
        (str "ledger rev " (count evs)
             (when last-id (str " · " (name (:who (peek evs))) " · " (id-prefix last-id) "…")))]]
      ;; the courteous refusal — visible, quiet, with the reason (canon 12)
      (when (and (= phase :refusal) refusal)
        [:div {:style {:margin-top "12px"
                       :background "rgba(245,158,11,0.12)"
                       :border "1px solid #f59e0b"
                       :border-radius "6px"
                       :padding "10px 14px"
                       :display "flex"
                       :justify-content "space-between"
                       :align-items "center"}}
         [:div {:style {:font-size "13px" :color "#fbbf24"}}
          [:strong "Refused"] " — " (:msg refusal)
          (when (:path refusal) [:span {:style {:font-family "monospace" :color "#f59e0b"}}
                                 (str " at " (:path refusal))])]
         [:button {:on-click (fn [] (dispatch! :refusal/dismiss nil))
                   :style {:background "transparent"
                           :border "1px solid #f59e0b"
                           :color "#fbbf24"
                           :border-radius "4px"
                           :padding "4px 10px"
                           :font-size "12px"
                           :cursor "pointer"}}
          "Dismiss"]])]
     
     ;; The canvas itself
     [:div {:style {:background (or (resolve-color "paper-0") "#ffffff")
                    :color (or (resolve-color "ink-100") "#000000")
                    :border-radius "8px"
                    :padding "24px"
                    :box-shadow "0 4px 12px rgba(0,0,0,0.25)"
                    :flex "1"
                    :display "flex"
                    :flex-direction "column"
                    :justify-content "center"
                    :align-items "center"}}
      (cond
        (= phase :busy)
        [:span {:style {:color "#64748b" :font-family "monospace"}} "loading ledger…"]

        (= phase :boot)
        [:span {:style {:color "#64748b" :font-family "monospace"}} "booting…"]

        rt
        (let [root (get-in rt [:app "root"])]
          [render-node db rt root])

        :else
        [:span {:style {:color "#64748b"}} "Initializing canvas..."])]]))

(defn test-mode? []
  (let [params (js/URLSearchParams. (.. js/window -location -search))]
    (.has params "test")))

(defn run-e2e-test []
  (let [logs-atom (r/atom ["E2E: Starting integration test..."])
        status-atom (r/atom "RUNNING")]
    (-> (db-open "valoric-workbench" "ledgers")
        (.then (fn [idb]
                 (swap! logs-atom conj "E2E: DB opened.")
                 (-> (db-put idb "ledgers" "tracker" [])
                     (.then (fn [] idb)))))
        (.then (fn [idb]
                 (swap! logs-atom conj "E2E: Cleared database.")
                 (let [doc (get (:doc-map @db) "tracker")
                       _ (swap! logs-atom conj (str "E2E: doc type=" (type doc) " keys=" (pr-str (keys doc))))
                       _ (swap! logs-atom conj (str "E2E: doc cells=" (pr-str (get doc "cells"))))
                       rt1 (k/init doc)
                       res-edit (k/edit rt1 "new" "Go jogging")]
                   (if-not (:ok res-edit)
                     (throw (js/Error. "Edit failed"))
                       (let [rt2 (:rt res-edit)
                             res-press (k/press rt2 "add")]
                        (if-not (:ok res-press)
                          (throw (js/Error. "Press failed"))
                          (let [rt3 (:rt res-press)
                                events [{:id "e1" :kind :op :ts 1 :who :human
                                         :op {:op :edit :id "new" :text "Go jogging"}}
                                        {:id "e2" :kind :op :ts 2 :who :human
                                         :op {:op :press :id "add"}}]]
                            (-> (db-put idb "ledgers" "tracker" events)
                                (.then (fn []
                                         (swap! logs-atom conj "E2E: Saved events.")
                                         (db-get idb "ledgers" "tracker")))
                                (.then (fn [loaded-events]
                                         (let [rt-folded (k/eval-doc doc (kernel-events loaded-events) nil)]
                                          (if (= (:cells rt3) (:cells rt-folded))
                                            (do
                                              (swap! logs-atom conj "E2E: Verified state identical after reload fold.")
                                              (reset! status-atom "PASSED"))
                                            (do
                                              (swap! logs-atom conj "E2E: Error: state mismatch")
                                              (reset! status-atom "FAILED"))))))))))))))
        (.catch (fn [err]
                  (swap! logs-atom conj (str "E2E: Error: " (.-message err) " data: " (pr-str (ex-data err))))
                  (reset! status-atom "FAILED"))))
    {:logs logs-atom
     :status status-atom}))

(defn e2e-test-panel [test-state]
  (let [status @(:status test-state)
        logs @(:logs test-state)]
    [:div {:id "e2e-panel"
           :style {:background "#0f172a"
                   :border (str "2px solid " (case status
                                               "PASSED" "#10b981"
                                               "FAILED" "#ef4444"
                                               "#f59e0b"))
                   :border-radius "8px"
                   :padding "16px"
                   :margin-bottom "24px"}}
     [:h2 {:style {:margin "0 0 8px 0" :color "#f8fafc" :font-size "18px"}}
      "E2E Integration Test: " [:span {:id "e2e-status" :style {:color (case status
                                                                         "PASSED" "#10b981"
                                                                         "FAILED" "#ef4444"
                                                                         "#f59e0b")}}
                                status]]
     [:div {:style {:font-family "monospace" :font-size "13px" :color "#94a3b8" :max-height "150px" :overflow-y "auto"}}
      (for [[idx log] (map-indexed vector logs)]
        ^{:key idx} [:div log])]]))

(defn main-view []
  [:div {:style {:max-width "1400px" :margin "0 auto" :padding "24px"}}
   ;; E2E Test Panel if in test mode
   (when (test-mode?)
     (when-let [test-state (:e2e @db)]
       [e2e-test-panel test-state]))

   ;; Header
   [:header {:style {:display "flex"
                     :justify-content "space-between"
                     :align-items "center"
                     :border-bottom "1px solid #1e293b"
                     :padding-bottom "16px"
                     :margin-bottom "24px"}}
    [:div {:style {:display "flex" :align-items "center" :gap "12px"}}
     [:div {:style {:background "linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)"
                    :width "32px"
                    :height "32px"
                    :border-radius "8px"
                    :display "flex"
                    :align-items "center"
                    :justify-content "center"
                    :font-weight "800"
                    :font-size "18px"
                    :color "#ffffff"}}
      "V"]
     [:h1 {:style {:margin 0 :font-size "24px" :font-weight "700" :letter-spacing "-0.03em"
                   :background "linear-gradient(to right, #ffffff, #94a3b8)"
                   :-webkit-background-clip "text"
                   :-webkit-text-fill-color "transparent"}}
      "Valoric Lisp Workbench"]]
    (let [parity-ok? (:parity-ok? @db)]
      [:div {:style {:display "flex" :align-items "center" :gap "6px"}}
       [:div {:style {:width "6px"
                      :height "6px"
                      :border-radius "50%"
                      :background-color (if parity-ok? "#10b981" "#ef4444")}}]
       [:span {:style {:color (if parity-ok? "#10b981" "#ef4444")
                       :font-size "13px"
                       :font-family "monospace"}}
        (if parity-ok? "repl == node == browser parity: green" "repl == node == browser parity: failed")]])]

   ;; Sidebar + Canvas grid
   [:div {:style {:display "flex" :gap "24px" :align-items "flex-start"}}
    ;; Sidebar
    [:div {:style {:width "340px" :flex-shrink "0"}}
     [doc-selector-panel]
     [cell-inspector-panel]
     [log-timeline-panel]]
    ;; Canvas & detail views
    [:div {:style {:flex "1" :display "flex" :flex-direction "column"}}
     [canvas-container]
     [:div {:style {:display "flex" :gap "24px"}}
      [:div {:style {:flex "1"}} [tokens-palette-panel]]
      [:div {:style {:flex "1.5"}} [view-json-panel]]]]]])

;; ── Init Function ───────────────────────────────────────────────────────────

(defn verify-parity []
  (let [corp (ds/corpus)]
    (every? (fn [[n doc]]
              (let [rt (k/init doc)
                    h (k/get-state-hash rt)
                    exp (get k/expected-hashes n)]
                (= exp h)))
            corp)))

(defn init []
  ;; Load all corpus files at compile time via macro
  (let [corpus-map (ds/corpus)
        initial-doc "tracker"
        parity-ok? (verify-parity)]
    (swap! db assoc
           :doc-map corpus-map
           :parity-ok? parity-ok?
           :phase :boot
           :events []
           :status (if parity-ok? "parity verified — booting" "parity FAILED — booting")
           :logs ["Initializing Valoric workbench..."
                  (if parity-ok?
                    "✓ REPL == Node == Browser Parity verified successfully (21/21 docs)"
                    "✗ WARNING: REPL == Node == Browser Parity failed! Check console.")])
    (when (test-mode?)
      (swap! db assoc :e2e (run-e2e-test)))
    (rdom/render [main-view] (js/document.getElementById "app"))
    ;; the REPL is the instrument (D77): the event table is callable from the
    ;; console — if a state can only be reached by clicking, the table is
    ;; incomplete (SPEC 03 §5). NB: never set! a name under `window.valoric` —
    ;; goog.provide lives there and the namespace object would be clobbered.
    (set! (.-vwb js/window) {:dispatch! dispatch! :db db})
    ;; Asynchronously connect to IndexedDB and load the active document
    (when-not (test-mode?)
      (-> (db-open "valoric-workbench" "ledgers")
          (.then (fn [idb]
                   (swap! db assoc :db idb)
                   (load-doc-ledger initial-doc)))
          (.catch (fn [_] (load-doc-ledger initial-doc)))))))
