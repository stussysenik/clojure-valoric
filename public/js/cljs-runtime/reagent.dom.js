goog.provide('reagent.dom');
var module$node_modules$react_dom$index=shadow.js.require("module$node_modules$react_dom$index", {});
if((typeof reagent !== 'undefined') && (typeof reagent.dom !== 'undefined') && (typeof reagent.dom.roots !== 'undefined')){
} else {
reagent.dom.roots = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
reagent.dom.unmount_comp = (function reagent$dom$unmount_comp(container){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(reagent.dom.roots,cljs.core.dissoc,container);

return module$node_modules$react_dom$index.unmountComponentAtNode(container);
});
reagent.dom.render_comp = (function reagent$dom$render_comp(comp,container,callback){
var _STAR_always_update_STAR__orig_val__8879 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__8880 = true;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__8880);

try{return module$node_modules$react_dom$index.render((comp.cljs$core$IFn$_invoke$arity$0 ? comp.cljs$core$IFn$_invoke$arity$0() : comp.call(null)),container,(function (){
var _STAR_always_update_STAR__orig_val__8881 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__8882 = false;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__8882);

try{cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(reagent.dom.roots,cljs.core.assoc,container,comp);

reagent.impl.batching.flush_after_render();

if((!((callback == null)))){
return (callback.cljs$core$IFn$_invoke$arity$0 ? callback.cljs$core$IFn$_invoke$arity$0() : callback.call(null));
} else {
return null;
}
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__8881);
}}));
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__8879);
}});
reagent.dom.re_render_component = (function reagent$dom$re_render_component(comp,container){
return reagent.dom.render_comp(comp,container,null);
});
/**
 * Render a Reagent component into the DOM. The first argument may be
 *   either a vector (using Reagent's Hiccup syntax), or a React element.
 *   The second argument should be a DOM node.
 * 
 *   Optionally takes a callback that is called when the component is in place.
 * 
 *   Returns the mounted component instance.
 */
reagent.dom.render = (function reagent$dom$render(var_args){
var G__8896 = arguments.length;
switch (G__8896) {
case 2:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(reagent.dom.render.cljs$core$IFn$_invoke$arity$2 = (function (comp,container){
return reagent.dom.render.cljs$core$IFn$_invoke$arity$3(comp,container,reagent.impl.template._STAR_current_default_compiler_STAR_);
}));

(reagent.dom.render.cljs$core$IFn$_invoke$arity$3 = (function (comp,container,callback_or_compiler){
reagent.ratom.flush_BANG_();

var vec__8901 = ((cljs.core.map_QMARK_(callback_or_compiler))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"compiler","compiler",-267926731).cljs$core$IFn$_invoke$arity$1(callback_or_compiler),new cljs.core.Keyword(null,"callback","callback",-705136228).cljs$core$IFn$_invoke$arity$1(callback_or_compiler)], null):((cljs.core.fn_QMARK_(callback_or_compiler))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [reagent.impl.template._STAR_current_default_compiler_STAR_,callback_or_compiler], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [callback_or_compiler,null], null)
));
var compiler = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__8901,(0),null);
var callback = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__8901,(1),null);
var f = (function (){
return reagent.impl.protocols.as_element(compiler,((cljs.core.fn_QMARK_(comp))?(comp.cljs$core$IFn$_invoke$arity$0 ? comp.cljs$core$IFn$_invoke$arity$0() : comp.call(null)):comp));
});
return reagent.dom.render_comp(f,container,callback);
}));

(reagent.dom.render.cljs$lang$maxFixedArity = 3);

/**
 * Remove a component from the given DOM node.
 */
reagent.dom.unmount_component_at_node = (function reagent$dom$unmount_component_at_node(container){
return reagent.dom.unmount_comp(container);
});
/**
 * Returns the root DOM node of a mounted component.
 */
reagent.dom.dom_node = (function reagent$dom$dom_node(this$){
return module$node_modules$react_dom$index.findDOMNode(this$);
});
/**
 * Force re-rendering of all mounted Reagent components. This is
 *   probably only useful in a development environment, when you want to
 *   update components in response to some dynamic changes to code.
 * 
 *   Note that force-update-all may not update root components. This
 *   happens if a component 'foo' is mounted with `(render [foo])` (since
 *   functions are passed by value, and not by reference, in
 *   ClojureScript). To get around this you'll have to introduce a layer
 *   of indirection, for example by using `(render [#'foo])` instead.
 */
reagent.dom.force_update_all = (function reagent$dom$force_update_all(){
reagent.ratom.flush_BANG_();

var seq__8918_8971 = cljs.core.seq(cljs.core.deref(reagent.dom.roots));
var chunk__8919_8972 = null;
var count__8920_8973 = (0);
var i__8921_8974 = (0);
while(true){
if((i__8921_8974 < count__8920_8973)){
var vec__8944_8976 = chunk__8919_8972.cljs$core$IIndexed$_nth$arity$2(null,i__8921_8974);
var container_8977 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__8944_8976,(0),null);
var comp_8978 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__8944_8976,(1),null);
reagent.dom.re_render_component(comp_8978,container_8977);


var G__8988 = seq__8918_8971;
var G__8989 = chunk__8919_8972;
var G__8990 = count__8920_8973;
var G__8993 = (i__8921_8974 + (1));
seq__8918_8971 = G__8988;
chunk__8919_8972 = G__8989;
count__8920_8973 = G__8990;
i__8921_8974 = G__8993;
continue;
} else {
var temp__5804__auto___8996 = cljs.core.seq(seq__8918_8971);
if(temp__5804__auto___8996){
var seq__8918_8997__$1 = temp__5804__auto___8996;
if(cljs.core.chunked_seq_QMARK_(seq__8918_8997__$1)){
var c__5525__auto___8998 = cljs.core.chunk_first(seq__8918_8997__$1);
var G__8999 = cljs.core.chunk_rest(seq__8918_8997__$1);
var G__9000 = c__5525__auto___8998;
var G__9001 = cljs.core.count(c__5525__auto___8998);
var G__9002 = (0);
seq__8918_8971 = G__8999;
chunk__8919_8972 = G__9000;
count__8920_8973 = G__9001;
i__8921_8974 = G__9002;
continue;
} else {
var vec__8950_9003 = cljs.core.first(seq__8918_8997__$1);
var container_9004 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__8950_9003,(0),null);
var comp_9005 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__8950_9003,(1),null);
reagent.dom.re_render_component(comp_9005,container_9004);


var G__9006 = cljs.core.next(seq__8918_8997__$1);
var G__9007 = null;
var G__9008 = (0);
var G__9009 = (0);
seq__8918_8971 = G__9006;
chunk__8919_8972 = G__9007;
count__8920_8973 = G__9008;
i__8921_8974 = G__9009;
continue;
}
} else {
}
}
break;
}

return reagent.impl.batching.flush_after_render();
});

//# sourceMappingURL=reagent.dom.js.map
