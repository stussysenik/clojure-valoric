(ns valoric.webgpu
  "WebGPU backend for the semantic canvas projection (SPEC 03 §3,
  BackendKind :webgpu — D-C19 tier 2 post-launch, stub for v0 demo).
  The command stream is identical to Canvas2D (:fill-rect :text :line
  :image); the backend only changes HOW the commands hit the GPU.
  Metal is the native counterpart (D-C14: Tauri shell, post-launch);
  the command stream is host-neutral so both backends read the same
  IR — one projection, many GPUs."
  (:require [valoric.ds :as ds]
            [clojure.string :as str]))

(def backend-kinds #{:webgpu})

(defn render
  "WebGPU backend registry entry. For the v0 demo this is a stub that
   logs the command stream — a real WebGPU pipeline (shader setup,
   vertex buffers, render passes) is post-launch work (D-C19 tier 2).
   The important contract: the command stream is host-neutral, so the
   WebGPU backend reads the SAME commands as Canvas2D. Switching backends
   is a config change, not a document change (IR stays the same)."
  [backend tree e]
  (if (= backend :webgpu)
    (do
      (js/console.log (str "[webgpu] would render " (count (get tree :kids [])) " top-level nodes with " (count (tree-seq map? identity tree)) " total nodes"))
      ;; Return a marker so the seat knows the backend was invoked
      [{:op :webgpu-stub :node-count (count (tree-seq map? identity tree))}])
    (throw (ex-info "unsupported webgpu backend" {:backend backend
                                                  :legal backend-kinds}))))

(defn available?
  "Check if WebGPU is available in this browser. The v0 demo runs on
   Canvas2D everywhere; WebGPU is a progressive enhancement (D-C19)."
  []
  (and (exists? js/navigator)
       (exists? (.-gpu js/navigator))
       true))
