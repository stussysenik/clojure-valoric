(ns valoric.ledger
  (:require [clojure.string :as str]
            [clojure.edn :as edn]
            [valoric.kernel :as k]
            #?(:cljs [goog.crypt :as crypt])
            #?(:cljs [goog.crypt.Sha256 :as Sha256])))

;; ── Hashing Helpers ─────────────────────────────────────────────────────────

(defn sha-256 [s]
  #?(:clj
     (let [digest (java.security.MessageDigest/getInstance "SHA-256")
           hash (.digest digest (.getBytes s "UTF-8"))]
       (apply str (map #(format "%02x" %) hash)))
     :cljs
     (let [sha (js/goog.crypt.Sha256.)
           bytes (js/goog.crypt.stringToByteArray s)]
       (.update sha bytes)
       (js/goog.crypt.byteArrayToHex (.digest sha)))))

;; ── Path Parsing ────────────────────────────────────────────────────────────

(defn- parse-int [s]
  #?(:clj (Integer/parseInt s)
     :cljs (js/parseInt s 10)))

(defn- parse-path [path]
  (if (or (nil? path) (empty? path))
    []
    (mapv (fn [part]
            (let [lb (.indexOf part "[")]
              (if (= lb -1)
                {:key part :idx nil}
                (let [rb (.indexOf part "]" lb)
                      k (.substring part 0 lb)
                      idx-str (.substring part (inc lb) rb)
                      idx (parse-int idx-str)]
                  {:key k :idx idx}))))
          (clojure.string/split path #"\."))))

;; ── Immutable Patches ───────────────────────────────────────────────────────

(defn- set-at-path [m path-segs val]
  (if (empty? path-segs)
    val
    (let [seg (first path-segs)
          rk (:key seg)
          idx (:idx seg)
          rest-segs (rest path-segs)]
      (if (nil? idx)
        ;; Object segment
        (let [cur-obj (or m {})
              child (get cur-obj rk)
              next-child (set-at-path child rest-segs val)]
          (assoc cur-obj rk next-child))
        ;; Array segment
        (let [cur-obj (or m {})
              arr (get cur-obj rk [])
              len (count arr)
              arr (if (< len (inc idx))
                    (vec (concat arr (repeat (- (inc idx) len) nil)))
                    arr)
              child (nth arr idx)
              next-child (set-at-path child rest-segs val)
              next-arr (assoc arr idx next-child)]
          (assoc cur-obj rk next-arr))))))

(defn- insert-at-path [m path-segs val]
  (if (empty? path-segs)
    (throw (ex-info "empty insert path" {}))
    (let [seg (first path-segs)
          rk (:key seg)
          idx (:idx seg)
          rest-segs (rest path-segs)]
      (if (empty? rest-segs)
        ;; Last segment: must be array with index
        (if (nil? idx)
          (throw (ex-info "insert requires array index" {}))
          (let [cur-obj (or m {})
                arr (get cur-obj rk [])
                len (count arr)
                next-arr (cond
                           (>= idx len) (conj (vec arr) val)
                           :else (let [left (subvec (vec arr) 0 idx)
                                       right (subvec (vec arr) idx)]
                                   (vec (concat left [val] right))))]
            (assoc cur-obj rk next-arr)))
        ;; Intermediate segment
        (if (nil? idx)
          ;; Object
          (let [cur-obj (or m {})
                child (get cur-obj rk)
                next-child (insert-at-path child rest-segs val)]
            (assoc cur-obj rk next-child))
          ;; Array
          (let [cur-obj (or m {})
                arr (get cur-obj rk [])
                len (count arr)
                arr (if (< len (inc idx))
                      (vec (concat arr (repeat (- (inc idx) len) nil)))
                      arr)
                child (nth arr idx)
                next-child (insert-at-path child rest-segs val)
                next-arr (assoc arr idx next-child)]
            (assoc cur-obj rk next-arr)))))))

(defn- remove-at-path [m path-segs]
  (if (empty? path-segs)
    (throw (ex-info "empty remove path" {}))
    (let [seg (first path-segs)
          rk (:key seg)
          idx (:idx seg)
          rest-segs (rest path-segs)]
      (if (empty? rest-segs)
        ;; Last segment: remove from map or vector
        (if (nil? idx)
          ;; Remove key from map
          (dissoc m rk)
          ;; Remove element at index from vector
          (let [arr (get m rk)
                len (count arr)]
            (if (or (nil? arr) (>= idx len))
              m
              (let [left (subvec (vec arr) 0 idx)
                    right (subvec (vec arr) (inc idx))]
                (assoc m rk (vec (concat left right)))))))
        ;; Intermediate segment
        (if (nil? idx)
          ;; Object
          (let [child (get m rk)
                next-child (remove-at-path child rest-segs)]
            (assoc m rk next-child))
          ;; Array
          (let [arr (get m rk)
                child (nth arr idx)
                next-child (remove-at-path child rest-segs)
                next-arr (assoc arr idx next-child)]
            (assoc m rk next-arr)))))))

;; ── Core Ops & Fold ─────────────────────────────────────────────────────────

(defn- patch-item-to-json [p]
  (let [verb (get p :verb)
        verb-str (cond
                   (keyword? verb) (clojure.string/capitalize (name verb))
                   :else (clojure.string/capitalize (str verb)))]
    {"newV" (get p :new-v)
     "oldV" (get p :old-v)
     "path" (get p :path)
     "verb" verb-str}))

(defn op-hash [op]
  (let [fwd-json (mapv patch-item-to-json (get op :fwd))
        inv-json (mapv patch-item-to-json (get op :inv))
        op-map {"from" (get op :from)
                "fwd" fwd-json
                "id" ""
                "inv" inv-json
                "name" (get op :name)
                "to" (get op :to)}
        serialized (k/to-json-str op-map)]
    (sha-256 serialized)))

(defn apply-op [state op]
  (let [fwd (get op :fwd)
        s (or state {})]
    (reduce (fn [acc patch]
              (let [verb (get patch :verb)
                    path (get patch :path)
                    segs (parse-path path)
                    new-v (get patch :new-v)]
                (case verb
                  (:set :Set "Set") (set-at-path acc segs new-v)
                  (:insert :Insert "Insert") (insert-at-path acc segs new-v)
                  (:remove :Remove "Remove") (remove-at-path acc segs))))
            s
            fwd)))

(defn fold [genesis ops]
  (let [state (reduce apply-op genesis ops)]
    {:rev (count ops)
     :state state}))

(defn invert [op]
  (assoc op
         :name (str "undo:" (:name op))
         :fwd (:inv op)
         :inv (:fwd op)))

;; ── Event stream (Haxe kernel/events) ───────────────────────────────────────
;; One event — keystroke-granular, from human, golem, or import alike.
;; `:w` is the Writer (provenance is free because events are labeled, D46);
;; `:p` carries the payload, `{:p "text" :f "" :t "hello"}` for key/struct.

(def writers #{:human :golem :import})

(defn- validate-event [e]
  (when-not (contains? writers (:w e))
    (throw (ex-info (str "unknown writer: " (pr-str (:w e)) " — the closed set is " writers)
                    {:event e})))
  (when-not (contains? #{:key :pointer :struct :mark :accept :reject} (:k e))
    (throw (ex-info (str "unknown event kind: " (pr-str (:k e)))
                    {:event e})))
  e)

(defn- event-path [e]
  (let [p (:p e)]
    (when (and (map? p) (string? (:p p)))
      (:p p))))

(defn- event-field [e f]
  (when (map? (:p e))
    (get (:p e) f)))

(defn- op-from-group [group]
  (let [first-e (first group)
        last-e (last group)
        path (event-path first-e)
        has-path? (and path (not (empty? path)))
        name (case (:k first-e)
               :key (str "key:\"" path "\"")
               :pointer (str "pointer:\"" path "\"")
               :struct (str "struct:\"" path "\"")
               :mark "mark"
               :accept "accept"
               :reject "reject")
        fwd (cond
              (and (contains? #{:key :struct} (:k first-e)) has-path?)
              [{:path path :verb :set :old-v nil :new-v (event-field last-e :t)}]
              (= (:k first-e) :mark)
              [{:path "" :verb :set :old-v nil :new-v true}]
              :else [])
        inv (cond
              (and (contains? #{:key :struct} (:k first-e)) has-path?)
              [{:path path :verb :set :old-v nil :new-v (event-field first-e :f)}]
              (= (:k first-e) :mark)
              [{:path "" :verb :set :old-v nil :new-v nil}]
              :else [])
        op {:id "" :name name :fwd fwd :inv inv :from (:i first-e) :to (:i last-e)}]
    (assoc op :id (op-hash op))))

;; Group adjacent events (same writer, same kind, same path, ≤12ms apart, no
;; mark) into one typed op — the seam where human edit, golem proposal and
;; import become the same reversible op. Port of Ops.coalesce (Ops.hx:69).
(defn coalesce [events]
  (if (empty? events)
    []
    (let [events (mapv validate-event events)]
      (loop [evs (rest events)
             prev (first events)
             group [(first events)]
             ops []]
        (if (empty? evs)
          (conj ops (op-from-group group))
          (let [e (first evs)
                close? (or (= (:k e) :mark)
                           (not= (:w e) (:w prev))
                           (not= (:k e) (:k prev))
                           (not= (event-path e) (event-path prev))
                           (> (- (:t e) (:t prev)) 12))]
            (if close?
              (recur (rest evs) e [e] (conj ops (op-from-group group)))
              (recur (rest evs) e (conj group e) ops))))))))

;; Who proposed what (D46): a pure read over the event stream. Each coalesced
;; op is same-writer by construction, so its writer is events[from].w.
(defn provenance [events]
  (let [by-idx (into {} (map (fn [e] [(:i e) e]) events))]
    (mapv (fn [op]
            {:op (:name op)
             :from (:from op)
             :to (:to op)
             :who (:w (get by-idx (:from op)))})
          (coalesce events))))

;; ── Version DAG ─────────────────────────────────────────────────────────────

(defn vhash [parents ops]
  (let [ver-map {"ops" (vec (sort ops))
                 "parents" (vec (sort parents))
                 "v" ""}
        serialized (k/to-json-str ver-map)]
    (sha-256 serialized)))

(defn commit [head ops]
  (let [parents (if (or (nil? head) (empty? head)) [] [head])
        op-ids (mapv :id ops)
        h (vhash parents op-ids)
        version {"v" h
                 "parents" parents
                 "ops" op-ids}]
    {:version version :head h}))

(defn state [genesis versions all-ops head]
  (let [v-map (into {} (map (fn [v] [(get v "v") v]) versions))
        op-map (into {} (map (fn [o] [(:id o) o]) all-ops))
        chain (loop [curr head
                     acc ()]
                (if (or (nil? curr) (empty? curr))
                  acc
                  (if-let [version (get v-map curr)]
                    (let [parents (get version "parents")
                          next-curr (if (seq parents) (first parents) nil)]
                      (recur next-curr (conj acc curr)))
                    acc)))
        ops-in-order (mapcat (fn [vid]
                               (if-let [version (get v-map vid)]
                                     (keep op-map (get version "ops"))
                                     []))
                             chain)]
    (fold genesis ops-in-order)))
