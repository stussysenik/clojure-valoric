goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_11769 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null,this$));
} else {
var m__5349__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_11769(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_11777 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null,this$));
} else {
var m__5349__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_11777(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__10114 = coll;
var G__10115 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__10114,G__10115) : shadow.dom.lazy_native_coll_seq.call(null,G__10114,G__10115));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5002__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null);
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__10119 = arguments.length;
switch (G__10119) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__10121 = arguments.length;
switch (G__10121) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__10124 = arguments.length;
switch (G__10124) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__10133 = arguments.length;
switch (G__10133) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__10137 = arguments.length;
switch (G__10137) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__10144 = arguments.length;
switch (G__10144) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e10150){if((e10150 instanceof Object)){
var e = e10150;
return console.log("didnt support attachEvent",el,e);
} else {
throw e10150;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__10166 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__10167 = null;
var count__10168 = (0);
var i__10169 = (0);
while(true){
if((i__10169 < count__10168)){
var el = chunk__10167.cljs$core$IIndexed$_nth$arity$2(null,i__10169);
var handler_11850__$1 = ((function (seq__10166,chunk__10167,count__10168,i__10169,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__10166,chunk__10167,count__10168,i__10169,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_11850__$1);


var G__11852 = seq__10166;
var G__11853 = chunk__10167;
var G__11854 = count__10168;
var G__11855 = (i__10169 + (1));
seq__10166 = G__11852;
chunk__10167 = G__11853;
count__10168 = G__11854;
i__10169 = G__11855;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10166);
if(temp__5804__auto__){
var seq__10166__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10166__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10166__$1);
var G__11856 = cljs.core.chunk_rest(seq__10166__$1);
var G__11857 = c__5525__auto__;
var G__11858 = cljs.core.count(c__5525__auto__);
var G__11859 = (0);
seq__10166 = G__11856;
chunk__10167 = G__11857;
count__10168 = G__11858;
i__10169 = G__11859;
continue;
} else {
var el = cljs.core.first(seq__10166__$1);
var handler_11860__$1 = ((function (seq__10166,chunk__10167,count__10168,i__10169,el,seq__10166__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__10166,chunk__10167,count__10168,i__10169,el,seq__10166__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_11860__$1);


var G__11863 = cljs.core.next(seq__10166__$1);
var G__11864 = null;
var G__11865 = (0);
var G__11866 = (0);
seq__10166 = G__11863;
chunk__10167 = G__11864;
count__10168 = G__11865;
i__10169 = G__11866;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__10194 = arguments.length;
switch (G__10194) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__10218 = cljs.core.seq(events);
var chunk__10219 = null;
var count__10220 = (0);
var i__10221 = (0);
while(true){
if((i__10221 < count__10220)){
var vec__10245 = chunk__10219.cljs$core$IIndexed$_nth$arity$2(null,i__10221);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10245,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10245,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__11871 = seq__10218;
var G__11872 = chunk__10219;
var G__11873 = count__10220;
var G__11874 = (i__10221 + (1));
seq__10218 = G__11871;
chunk__10219 = G__11872;
count__10220 = G__11873;
i__10221 = G__11874;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10218);
if(temp__5804__auto__){
var seq__10218__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10218__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10218__$1);
var G__11877 = cljs.core.chunk_rest(seq__10218__$1);
var G__11878 = c__5525__auto__;
var G__11879 = cljs.core.count(c__5525__auto__);
var G__11880 = (0);
seq__10218 = G__11877;
chunk__10219 = G__11878;
count__10220 = G__11879;
i__10221 = G__11880;
continue;
} else {
var vec__10257 = cljs.core.first(seq__10218__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10257,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10257,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__11882 = cljs.core.next(seq__10218__$1);
var G__11883 = null;
var G__11884 = (0);
var G__11885 = (0);
seq__10218 = G__11882;
chunk__10219 = G__11883;
count__10220 = G__11884;
i__10221 = G__11885;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__10269 = cljs.core.seq(styles);
var chunk__10270 = null;
var count__10271 = (0);
var i__10272 = (0);
while(true){
if((i__10272 < count__10271)){
var vec__10301 = chunk__10270.cljs$core$IIndexed$_nth$arity$2(null,i__10272);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10301,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10301,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__11889 = seq__10269;
var G__11890 = chunk__10270;
var G__11891 = count__10271;
var G__11892 = (i__10272 + (1));
seq__10269 = G__11889;
chunk__10270 = G__11890;
count__10271 = G__11891;
i__10272 = G__11892;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10269);
if(temp__5804__auto__){
var seq__10269__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10269__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10269__$1);
var G__11894 = cljs.core.chunk_rest(seq__10269__$1);
var G__11895 = c__5525__auto__;
var G__11896 = cljs.core.count(c__5525__auto__);
var G__11897 = (0);
seq__10269 = G__11894;
chunk__10270 = G__11895;
count__10271 = G__11896;
i__10272 = G__11897;
continue;
} else {
var vec__10315 = cljs.core.first(seq__10269__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10315,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10315,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__11898 = cljs.core.next(seq__10269__$1);
var G__11899 = null;
var G__11900 = (0);
var G__11901 = (0);
seq__10269 = G__11898;
chunk__10270 = G__11899;
count__10271 = G__11900;
i__10272 = G__11901;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__10348_11902 = key;
var G__10348_11903__$1 = (((G__10348_11902 instanceof cljs.core.Keyword))?G__10348_11902.fqn:null);
switch (G__10348_11903__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_11916 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_11916,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_11916,"aria-");
}
})())){
el.setAttribute(ks_11916,value);
} else {
(el[ks_11916] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__10434){
var map__10435 = p__10434;
var map__10435__$1 = cljs.core.__destructure_map(map__10435);
var props = map__10435__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__10435__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__10436 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10436,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10436,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10436,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__10441 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__10441,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__10441;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__10443 = arguments.length;
switch (G__10443) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__10453){
var vec__10454 = p__10453;
var seq__10455 = cljs.core.seq(vec__10454);
var first__10456 = cljs.core.first(seq__10455);
var seq__10455__$1 = cljs.core.next(seq__10455);
var nn = first__10456;
var first__10456__$1 = cljs.core.first(seq__10455__$1);
var seq__10455__$2 = cljs.core.next(seq__10455__$1);
var np = first__10456__$1;
var nc = seq__10455__$2;
var node = vec__10454;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__10465 = nn;
var G__10466 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__10465,G__10466) : create_fn.call(null,G__10465,G__10466));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__10467 = nn;
var G__10468 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__10467,G__10468) : create_fn.call(null,G__10467,G__10468));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__10478 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10478,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10478,(1),null);
var seq__10481_11928 = cljs.core.seq(node_children);
var chunk__10482_11929 = null;
var count__10483_11930 = (0);
var i__10484_11931 = (0);
while(true){
if((i__10484_11931 < count__10483_11930)){
var child_struct_11934 = chunk__10482_11929.cljs$core$IIndexed$_nth$arity$2(null,i__10484_11931);
var children_11936 = shadow.dom.dom_node(child_struct_11934);
if(cljs.core.seq_QMARK_(children_11936)){
var seq__10547_11937 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_11936));
var chunk__10549_11938 = null;
var count__10550_11939 = (0);
var i__10551_11940 = (0);
while(true){
if((i__10551_11940 < count__10550_11939)){
var child_11942 = chunk__10549_11938.cljs$core$IIndexed$_nth$arity$2(null,i__10551_11940);
if(cljs.core.truth_(child_11942)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_11942);


var G__11943 = seq__10547_11937;
var G__11944 = chunk__10549_11938;
var G__11945 = count__10550_11939;
var G__11946 = (i__10551_11940 + (1));
seq__10547_11937 = G__11943;
chunk__10549_11938 = G__11944;
count__10550_11939 = G__11945;
i__10551_11940 = G__11946;
continue;
} else {
var G__11951 = seq__10547_11937;
var G__11952 = chunk__10549_11938;
var G__11953 = count__10550_11939;
var G__11954 = (i__10551_11940 + (1));
seq__10547_11937 = G__11951;
chunk__10549_11938 = G__11952;
count__10550_11939 = G__11953;
i__10551_11940 = G__11954;
continue;
}
} else {
var temp__5804__auto___11955 = cljs.core.seq(seq__10547_11937);
if(temp__5804__auto___11955){
var seq__10547_11958__$1 = temp__5804__auto___11955;
if(cljs.core.chunked_seq_QMARK_(seq__10547_11958__$1)){
var c__5525__auto___11959 = cljs.core.chunk_first(seq__10547_11958__$1);
var G__11960 = cljs.core.chunk_rest(seq__10547_11958__$1);
var G__11961 = c__5525__auto___11959;
var G__11962 = cljs.core.count(c__5525__auto___11959);
var G__11963 = (0);
seq__10547_11937 = G__11960;
chunk__10549_11938 = G__11961;
count__10550_11939 = G__11962;
i__10551_11940 = G__11963;
continue;
} else {
var child_11964 = cljs.core.first(seq__10547_11958__$1);
if(cljs.core.truth_(child_11964)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_11964);


var G__11966 = cljs.core.next(seq__10547_11958__$1);
var G__11967 = null;
var G__11968 = (0);
var G__11969 = (0);
seq__10547_11937 = G__11966;
chunk__10549_11938 = G__11967;
count__10550_11939 = G__11968;
i__10551_11940 = G__11969;
continue;
} else {
var G__11970 = cljs.core.next(seq__10547_11958__$1);
var G__11971 = null;
var G__11972 = (0);
var G__11973 = (0);
seq__10547_11937 = G__11970;
chunk__10549_11938 = G__11971;
count__10550_11939 = G__11972;
i__10551_11940 = G__11973;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_11936);
}


var G__11975 = seq__10481_11928;
var G__11976 = chunk__10482_11929;
var G__11977 = count__10483_11930;
var G__11978 = (i__10484_11931 + (1));
seq__10481_11928 = G__11975;
chunk__10482_11929 = G__11976;
count__10483_11930 = G__11977;
i__10484_11931 = G__11978;
continue;
} else {
var temp__5804__auto___11979 = cljs.core.seq(seq__10481_11928);
if(temp__5804__auto___11979){
var seq__10481_11987__$1 = temp__5804__auto___11979;
if(cljs.core.chunked_seq_QMARK_(seq__10481_11987__$1)){
var c__5525__auto___11988 = cljs.core.chunk_first(seq__10481_11987__$1);
var G__11991 = cljs.core.chunk_rest(seq__10481_11987__$1);
var G__11992 = c__5525__auto___11988;
var G__11993 = cljs.core.count(c__5525__auto___11988);
var G__11994 = (0);
seq__10481_11928 = G__11991;
chunk__10482_11929 = G__11992;
count__10483_11930 = G__11993;
i__10484_11931 = G__11994;
continue;
} else {
var child_struct_11995 = cljs.core.first(seq__10481_11987__$1);
var children_11998 = shadow.dom.dom_node(child_struct_11995);
if(cljs.core.seq_QMARK_(children_11998)){
var seq__10573_11999 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_11998));
var chunk__10575_12000 = null;
var count__10576_12001 = (0);
var i__10577_12002 = (0);
while(true){
if((i__10577_12002 < count__10576_12001)){
var child_12005 = chunk__10575_12000.cljs$core$IIndexed$_nth$arity$2(null,i__10577_12002);
if(cljs.core.truth_(child_12005)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12005);


var G__12006 = seq__10573_11999;
var G__12007 = chunk__10575_12000;
var G__12008 = count__10576_12001;
var G__12009 = (i__10577_12002 + (1));
seq__10573_11999 = G__12006;
chunk__10575_12000 = G__12007;
count__10576_12001 = G__12008;
i__10577_12002 = G__12009;
continue;
} else {
var G__12013 = seq__10573_11999;
var G__12014 = chunk__10575_12000;
var G__12015 = count__10576_12001;
var G__12016 = (i__10577_12002 + (1));
seq__10573_11999 = G__12013;
chunk__10575_12000 = G__12014;
count__10576_12001 = G__12015;
i__10577_12002 = G__12016;
continue;
}
} else {
var temp__5804__auto___12017__$1 = cljs.core.seq(seq__10573_11999);
if(temp__5804__auto___12017__$1){
var seq__10573_12019__$1 = temp__5804__auto___12017__$1;
if(cljs.core.chunked_seq_QMARK_(seq__10573_12019__$1)){
var c__5525__auto___12024 = cljs.core.chunk_first(seq__10573_12019__$1);
var G__12026 = cljs.core.chunk_rest(seq__10573_12019__$1);
var G__12027 = c__5525__auto___12024;
var G__12028 = cljs.core.count(c__5525__auto___12024);
var G__12029 = (0);
seq__10573_11999 = G__12026;
chunk__10575_12000 = G__12027;
count__10576_12001 = G__12028;
i__10577_12002 = G__12029;
continue;
} else {
var child_12030 = cljs.core.first(seq__10573_12019__$1);
if(cljs.core.truth_(child_12030)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12030);


var G__12031 = cljs.core.next(seq__10573_12019__$1);
var G__12032 = null;
var G__12033 = (0);
var G__12034 = (0);
seq__10573_11999 = G__12031;
chunk__10575_12000 = G__12032;
count__10576_12001 = G__12033;
i__10577_12002 = G__12034;
continue;
} else {
var G__12035 = cljs.core.next(seq__10573_12019__$1);
var G__12036 = null;
var G__12037 = (0);
var G__12038 = (0);
seq__10573_11999 = G__12035;
chunk__10575_12000 = G__12036;
count__10576_12001 = G__12037;
i__10577_12002 = G__12038;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_11998);
}


var G__12039 = cljs.core.next(seq__10481_11987__$1);
var G__12040 = null;
var G__12041 = (0);
var G__12042 = (0);
seq__10481_11928 = G__12039;
chunk__10482_11929 = G__12040;
count__10483_11930 = G__12041;
i__10484_11931 = G__12042;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__10636 = cljs.core.seq(node);
var chunk__10637 = null;
var count__10638 = (0);
var i__10639 = (0);
while(true){
if((i__10639 < count__10638)){
var n = chunk__10637.cljs$core$IIndexed$_nth$arity$2(null,i__10639);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__12052 = seq__10636;
var G__12053 = chunk__10637;
var G__12054 = count__10638;
var G__12055 = (i__10639 + (1));
seq__10636 = G__12052;
chunk__10637 = G__12053;
count__10638 = G__12054;
i__10639 = G__12055;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10636);
if(temp__5804__auto__){
var seq__10636__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10636__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10636__$1);
var G__12056 = cljs.core.chunk_rest(seq__10636__$1);
var G__12057 = c__5525__auto__;
var G__12058 = cljs.core.count(c__5525__auto__);
var G__12059 = (0);
seq__10636 = G__12056;
chunk__10637 = G__12057;
count__10638 = G__12058;
i__10639 = G__12059;
continue;
} else {
var n = cljs.core.first(seq__10636__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__12060 = cljs.core.next(seq__10636__$1);
var G__12061 = null;
var G__12062 = (0);
var G__12063 = (0);
seq__10636 = G__12060;
chunk__10637 = G__12061;
count__10638 = G__12062;
i__10639 = G__12063;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__10666 = arguments.length;
switch (G__10666) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__10669 = arguments.length;
switch (G__10669) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__10678 = arguments.length;
switch (G__10678) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5002__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5732__auto__ = [];
var len__5726__auto___12083 = arguments.length;
var i__5727__auto___12086 = (0);
while(true){
if((i__5727__auto___12086 < len__5726__auto___12083)){
args__5732__auto__.push((arguments[i__5727__auto___12086]));

var G__12087 = (i__5727__auto___12086 + (1));
i__5727__auto___12086 = G__12087;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__10707_12088 = cljs.core.seq(nodes);
var chunk__10708_12089 = null;
var count__10709_12090 = (0);
var i__10710_12091 = (0);
while(true){
if((i__10710_12091 < count__10709_12090)){
var node_12092 = chunk__10708_12089.cljs$core$IIndexed$_nth$arity$2(null,i__10710_12091);
fragment.appendChild(shadow.dom._to_dom(node_12092));


var G__12093 = seq__10707_12088;
var G__12094 = chunk__10708_12089;
var G__12095 = count__10709_12090;
var G__12096 = (i__10710_12091 + (1));
seq__10707_12088 = G__12093;
chunk__10708_12089 = G__12094;
count__10709_12090 = G__12095;
i__10710_12091 = G__12096;
continue;
} else {
var temp__5804__auto___12097 = cljs.core.seq(seq__10707_12088);
if(temp__5804__auto___12097){
var seq__10707_12098__$1 = temp__5804__auto___12097;
if(cljs.core.chunked_seq_QMARK_(seq__10707_12098__$1)){
var c__5525__auto___12099 = cljs.core.chunk_first(seq__10707_12098__$1);
var G__12100 = cljs.core.chunk_rest(seq__10707_12098__$1);
var G__12101 = c__5525__auto___12099;
var G__12102 = cljs.core.count(c__5525__auto___12099);
var G__12103 = (0);
seq__10707_12088 = G__12100;
chunk__10708_12089 = G__12101;
count__10709_12090 = G__12102;
i__10710_12091 = G__12103;
continue;
} else {
var node_12104 = cljs.core.first(seq__10707_12098__$1);
fragment.appendChild(shadow.dom._to_dom(node_12104));


var G__12105 = cljs.core.next(seq__10707_12098__$1);
var G__12106 = null;
var G__12107 = (0);
var G__12108 = (0);
seq__10707_12088 = G__12105;
chunk__10708_12089 = G__12106;
count__10709_12090 = G__12107;
i__10710_12091 = G__12108;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq10696){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq10696));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__10733_12113 = cljs.core.seq(scripts);
var chunk__10734_12114 = null;
var count__10735_12115 = (0);
var i__10736_12116 = (0);
while(true){
if((i__10736_12116 < count__10735_12115)){
var vec__10756_12117 = chunk__10734_12114.cljs$core$IIndexed$_nth$arity$2(null,i__10736_12116);
var script_tag_12119 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10756_12117,(0),null);
var script_body_12120 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10756_12117,(1),null);
eval(script_body_12120);


var G__12121 = seq__10733_12113;
var G__12122 = chunk__10734_12114;
var G__12123 = count__10735_12115;
var G__12124 = (i__10736_12116 + (1));
seq__10733_12113 = G__12121;
chunk__10734_12114 = G__12122;
count__10735_12115 = G__12123;
i__10736_12116 = G__12124;
continue;
} else {
var temp__5804__auto___12125 = cljs.core.seq(seq__10733_12113);
if(temp__5804__auto___12125){
var seq__10733_12126__$1 = temp__5804__auto___12125;
if(cljs.core.chunked_seq_QMARK_(seq__10733_12126__$1)){
var c__5525__auto___12127 = cljs.core.chunk_first(seq__10733_12126__$1);
var G__12128 = cljs.core.chunk_rest(seq__10733_12126__$1);
var G__12129 = c__5525__auto___12127;
var G__12130 = cljs.core.count(c__5525__auto___12127);
var G__12131 = (0);
seq__10733_12113 = G__12128;
chunk__10734_12114 = G__12129;
count__10735_12115 = G__12130;
i__10736_12116 = G__12131;
continue;
} else {
var vec__10764_12135 = cljs.core.first(seq__10733_12126__$1);
var script_tag_12136 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10764_12135,(0),null);
var script_body_12137 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10764_12135,(1),null);
eval(script_body_12137);


var G__12138 = cljs.core.next(seq__10733_12126__$1);
var G__12139 = null;
var G__12140 = (0);
var G__12141 = (0);
seq__10733_12113 = G__12138;
chunk__10734_12114 = G__12139;
count__10735_12115 = G__12140;
i__10736_12116 = G__12141;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__10770){
var vec__10772 = p__10770;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10772,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10772,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__10781 = arguments.length;
switch (G__10781) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__10801 = cljs.core.seq(style_keys);
var chunk__10802 = null;
var count__10803 = (0);
var i__10804 = (0);
while(true){
if((i__10804 < count__10803)){
var it = chunk__10802.cljs$core$IIndexed$_nth$arity$2(null,i__10804);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__12147 = seq__10801;
var G__12148 = chunk__10802;
var G__12149 = count__10803;
var G__12150 = (i__10804 + (1));
seq__10801 = G__12147;
chunk__10802 = G__12148;
count__10803 = G__12149;
i__10804 = G__12150;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10801);
if(temp__5804__auto__){
var seq__10801__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10801__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10801__$1);
var G__12152 = cljs.core.chunk_rest(seq__10801__$1);
var G__12153 = c__5525__auto__;
var G__12154 = cljs.core.count(c__5525__auto__);
var G__12155 = (0);
seq__10801 = G__12152;
chunk__10802 = G__12153;
count__10803 = G__12154;
i__10804 = G__12155;
continue;
} else {
var it = cljs.core.first(seq__10801__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__12157 = cljs.core.next(seq__10801__$1);
var G__12158 = null;
var G__12159 = (0);
var G__12160 = (0);
seq__10801 = G__12157;
chunk__10802 = G__12158;
count__10803 = G__12159;
i__10804 = G__12160;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5301__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k10830,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__10842 = k10830;
var G__10842__$1 = (((G__10842 instanceof cljs.core.Keyword))?G__10842.fqn:null);
switch (G__10842__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k10830,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__10844){
var vec__10846 = p__10844;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10846,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10846,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null,ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__10829){
var self__ = this;
var G__10829__$1 = this;
return (new cljs.core.RecordIter((0),G__10829__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this10831,other10832){
var self__ = this;
var this10831__$1 = this;
return (((!((other10832 == null)))) && ((((this10831__$1.constructor === other10832.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10831__$1.x,other10832.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10831__$1.y,other10832.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10831__$1.__extmap,other10832.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k10830){
var self__ = this;
var this__5307__auto____$1 = this;
var G__10869 = k10830;
var G__10869__$1 = (((G__10869 instanceof cljs.core.Keyword))?G__10869.fqn:null);
switch (G__10869__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k10830);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__10829){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__10872 = cljs.core.keyword_identical_QMARK_;
var expr__10873 = k__5309__auto__;
if(cljs.core.truth_((pred__10872.cljs$core$IFn$_invoke$arity$2 ? pred__10872.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__10873) : pred__10872.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__10873)))){
return (new shadow.dom.Coordinate(G__10829,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__10872.cljs$core$IFn$_invoke$arity$2 ? pred__10872.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__10873) : pred__10872.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__10873)))){
return (new shadow.dom.Coordinate(self__.x,G__10829,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__10829),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__10829){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__10829,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__10838){
var extmap__5342__auto__ = (function (){var G__10896 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__10838,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__10838)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__10896);
} else {
return G__10896;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__10838),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__10838),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5301__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k10908,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__10924 = k10908;
var G__10924__$1 = (((G__10924 instanceof cljs.core.Keyword))?G__10924.fqn:null);
switch (G__10924__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k10908,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__10925){
var vec__10927 = p__10925;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10927,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10927,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null,ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Size{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__10907){
var self__ = this;
var G__10907__$1 = this;
return (new cljs.core.RecordIter((0),G__10907__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this10909,other10910){
var self__ = this;
var this10909__$1 = this;
return (((!((other10910 == null)))) && ((((this10909__$1.constructor === other10910.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10909__$1.w,other10910.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10909__$1.h,other10910.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10909__$1.__extmap,other10910.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k10908){
var self__ = this;
var this__5307__auto____$1 = this;
var G__10950 = k10908;
var G__10950__$1 = (((G__10950 instanceof cljs.core.Keyword))?G__10950.fqn:null);
switch (G__10950__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k10908);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__10907){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__10953 = cljs.core.keyword_identical_QMARK_;
var expr__10954 = k__5309__auto__;
if(cljs.core.truth_((pred__10953.cljs$core$IFn$_invoke$arity$2 ? pred__10953.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__10954) : pred__10953.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__10954)))){
return (new shadow.dom.Size(G__10907,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__10953.cljs$core$IFn$_invoke$arity$2 ? pred__10953.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__10954) : pred__10953.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__10954)))){
return (new shadow.dom.Size(self__.w,G__10907,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__10907),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__10907){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__10907,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__10913){
var extmap__5342__auto__ = (function (){var G__10977 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__10913,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__10913)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__10977);
} else {
return G__10977;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__10913),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__10913),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5590__auto__ = opts;
var l__5591__auto__ = a__5590__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5591__auto__)){
var G__12191 = (i + (1));
var G__12192 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__12191;
ret = G__12192;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__11030){
var vec__11031 = p__11030;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11031,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11031,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__11040 = arguments.length;
switch (G__11040) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5802__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5802__auto__)){
var child = temp__5802__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__12198 = ps;
var G__12199 = (i + (1));
el__$1 = G__12198;
i = G__12199;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null,parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__11238 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11238,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11238,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11238,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__11261_12200 = cljs.core.seq(props);
var chunk__11262_12201 = null;
var count__11263_12202 = (0);
var i__11264_12203 = (0);
while(true){
if((i__11264_12203 < count__11263_12202)){
var vec__11338_12204 = chunk__11262_12201.cljs$core$IIndexed$_nth$arity$2(null,i__11264_12203);
var k_12205 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11338_12204,(0),null);
var v_12206 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11338_12204,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_12205);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_12205),v_12206);


var G__12207 = seq__11261_12200;
var G__12208 = chunk__11262_12201;
var G__12209 = count__11263_12202;
var G__12210 = (i__11264_12203 + (1));
seq__11261_12200 = G__12207;
chunk__11262_12201 = G__12208;
count__11263_12202 = G__12209;
i__11264_12203 = G__12210;
continue;
} else {
var temp__5804__auto___12211 = cljs.core.seq(seq__11261_12200);
if(temp__5804__auto___12211){
var seq__11261_12212__$1 = temp__5804__auto___12211;
if(cljs.core.chunked_seq_QMARK_(seq__11261_12212__$1)){
var c__5525__auto___12213 = cljs.core.chunk_first(seq__11261_12212__$1);
var G__12214 = cljs.core.chunk_rest(seq__11261_12212__$1);
var G__12215 = c__5525__auto___12213;
var G__12216 = cljs.core.count(c__5525__auto___12213);
var G__12217 = (0);
seq__11261_12200 = G__12214;
chunk__11262_12201 = G__12215;
count__11263_12202 = G__12216;
i__11264_12203 = G__12217;
continue;
} else {
var vec__11354_12218 = cljs.core.first(seq__11261_12212__$1);
var k_12219 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11354_12218,(0),null);
var v_12220 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11354_12218,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_12219);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_12219),v_12220);


var G__12221 = cljs.core.next(seq__11261_12212__$1);
var G__12222 = null;
var G__12223 = (0);
var G__12224 = (0);
seq__11261_12200 = G__12221;
chunk__11262_12201 = G__12222;
count__11263_12202 = G__12223;
i__11264_12203 = G__12224;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null);
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__11394 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11394,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11394,(1),null);
var seq__11397_12225 = cljs.core.seq(node_children);
var chunk__11399_12226 = null;
var count__11400_12227 = (0);
var i__11401_12228 = (0);
while(true){
if((i__11401_12228 < count__11400_12227)){
var child_struct_12229 = chunk__11399_12226.cljs$core$IIndexed$_nth$arity$2(null,i__11401_12228);
if((!((child_struct_12229 == null)))){
if(typeof child_struct_12229 === 'string'){
var text_12230 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_12230),child_struct_12229].join(''));
} else {
var children_12231 = shadow.dom.svg_node(child_struct_12229);
if(cljs.core.seq_QMARK_(children_12231)){
var seq__11624_12232 = cljs.core.seq(children_12231);
var chunk__11626_12233 = null;
var count__11627_12234 = (0);
var i__11628_12235 = (0);
while(true){
if((i__11628_12235 < count__11627_12234)){
var child_12237 = chunk__11626_12233.cljs$core$IIndexed$_nth$arity$2(null,i__11628_12235);
if(cljs.core.truth_(child_12237)){
node.appendChild(child_12237);


var G__12242 = seq__11624_12232;
var G__12243 = chunk__11626_12233;
var G__12244 = count__11627_12234;
var G__12245 = (i__11628_12235 + (1));
seq__11624_12232 = G__12242;
chunk__11626_12233 = G__12243;
count__11627_12234 = G__12244;
i__11628_12235 = G__12245;
continue;
} else {
var G__12247 = seq__11624_12232;
var G__12248 = chunk__11626_12233;
var G__12249 = count__11627_12234;
var G__12250 = (i__11628_12235 + (1));
seq__11624_12232 = G__12247;
chunk__11626_12233 = G__12248;
count__11627_12234 = G__12249;
i__11628_12235 = G__12250;
continue;
}
} else {
var temp__5804__auto___12251 = cljs.core.seq(seq__11624_12232);
if(temp__5804__auto___12251){
var seq__11624_12252__$1 = temp__5804__auto___12251;
if(cljs.core.chunked_seq_QMARK_(seq__11624_12252__$1)){
var c__5525__auto___12253 = cljs.core.chunk_first(seq__11624_12252__$1);
var G__12254 = cljs.core.chunk_rest(seq__11624_12252__$1);
var G__12255 = c__5525__auto___12253;
var G__12256 = cljs.core.count(c__5525__auto___12253);
var G__12257 = (0);
seq__11624_12232 = G__12254;
chunk__11626_12233 = G__12255;
count__11627_12234 = G__12256;
i__11628_12235 = G__12257;
continue;
} else {
var child_12258 = cljs.core.first(seq__11624_12252__$1);
if(cljs.core.truth_(child_12258)){
node.appendChild(child_12258);


var G__12259 = cljs.core.next(seq__11624_12252__$1);
var G__12260 = null;
var G__12261 = (0);
var G__12262 = (0);
seq__11624_12232 = G__12259;
chunk__11626_12233 = G__12260;
count__11627_12234 = G__12261;
i__11628_12235 = G__12262;
continue;
} else {
var G__12263 = cljs.core.next(seq__11624_12252__$1);
var G__12264 = null;
var G__12265 = (0);
var G__12266 = (0);
seq__11624_12232 = G__12263;
chunk__11626_12233 = G__12264;
count__11627_12234 = G__12265;
i__11628_12235 = G__12266;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_12231);
}
}


var G__12267 = seq__11397_12225;
var G__12268 = chunk__11399_12226;
var G__12269 = count__11400_12227;
var G__12270 = (i__11401_12228 + (1));
seq__11397_12225 = G__12267;
chunk__11399_12226 = G__12268;
count__11400_12227 = G__12269;
i__11401_12228 = G__12270;
continue;
} else {
var G__12271 = seq__11397_12225;
var G__12272 = chunk__11399_12226;
var G__12273 = count__11400_12227;
var G__12274 = (i__11401_12228 + (1));
seq__11397_12225 = G__12271;
chunk__11399_12226 = G__12272;
count__11400_12227 = G__12273;
i__11401_12228 = G__12274;
continue;
}
} else {
var temp__5804__auto___12275 = cljs.core.seq(seq__11397_12225);
if(temp__5804__auto___12275){
var seq__11397_12276__$1 = temp__5804__auto___12275;
if(cljs.core.chunked_seq_QMARK_(seq__11397_12276__$1)){
var c__5525__auto___12277 = cljs.core.chunk_first(seq__11397_12276__$1);
var G__12278 = cljs.core.chunk_rest(seq__11397_12276__$1);
var G__12279 = c__5525__auto___12277;
var G__12280 = cljs.core.count(c__5525__auto___12277);
var G__12281 = (0);
seq__11397_12225 = G__12278;
chunk__11399_12226 = G__12279;
count__11400_12227 = G__12280;
i__11401_12228 = G__12281;
continue;
} else {
var child_struct_12282 = cljs.core.first(seq__11397_12276__$1);
if((!((child_struct_12282 == null)))){
if(typeof child_struct_12282 === 'string'){
var text_12283 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_12283),child_struct_12282].join(''));
} else {
var children_12284 = shadow.dom.svg_node(child_struct_12282);
if(cljs.core.seq_QMARK_(children_12284)){
var seq__11677_12285 = cljs.core.seq(children_12284);
var chunk__11679_12286 = null;
var count__11680_12287 = (0);
var i__11681_12288 = (0);
while(true){
if((i__11681_12288 < count__11680_12287)){
var child_12289 = chunk__11679_12286.cljs$core$IIndexed$_nth$arity$2(null,i__11681_12288);
if(cljs.core.truth_(child_12289)){
node.appendChild(child_12289);


var G__12290 = seq__11677_12285;
var G__12291 = chunk__11679_12286;
var G__12292 = count__11680_12287;
var G__12293 = (i__11681_12288 + (1));
seq__11677_12285 = G__12290;
chunk__11679_12286 = G__12291;
count__11680_12287 = G__12292;
i__11681_12288 = G__12293;
continue;
} else {
var G__12294 = seq__11677_12285;
var G__12295 = chunk__11679_12286;
var G__12296 = count__11680_12287;
var G__12297 = (i__11681_12288 + (1));
seq__11677_12285 = G__12294;
chunk__11679_12286 = G__12295;
count__11680_12287 = G__12296;
i__11681_12288 = G__12297;
continue;
}
} else {
var temp__5804__auto___12298__$1 = cljs.core.seq(seq__11677_12285);
if(temp__5804__auto___12298__$1){
var seq__11677_12299__$1 = temp__5804__auto___12298__$1;
if(cljs.core.chunked_seq_QMARK_(seq__11677_12299__$1)){
var c__5525__auto___12300 = cljs.core.chunk_first(seq__11677_12299__$1);
var G__12301 = cljs.core.chunk_rest(seq__11677_12299__$1);
var G__12302 = c__5525__auto___12300;
var G__12303 = cljs.core.count(c__5525__auto___12300);
var G__12304 = (0);
seq__11677_12285 = G__12301;
chunk__11679_12286 = G__12302;
count__11680_12287 = G__12303;
i__11681_12288 = G__12304;
continue;
} else {
var child_12305 = cljs.core.first(seq__11677_12299__$1);
if(cljs.core.truth_(child_12305)){
node.appendChild(child_12305);


var G__12306 = cljs.core.next(seq__11677_12299__$1);
var G__12307 = null;
var G__12308 = (0);
var G__12309 = (0);
seq__11677_12285 = G__12306;
chunk__11679_12286 = G__12307;
count__11680_12287 = G__12308;
i__11681_12288 = G__12309;
continue;
} else {
var G__12310 = cljs.core.next(seq__11677_12299__$1);
var G__12311 = null;
var G__12312 = (0);
var G__12313 = (0);
seq__11677_12285 = G__12310;
chunk__11679_12286 = G__12311;
count__11680_12287 = G__12312;
i__11681_12288 = G__12313;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_12284);
}
}


var G__12314 = cljs.core.next(seq__11397_12276__$1);
var G__12315 = null;
var G__12316 = (0);
var G__12317 = (0);
seq__11397_12225 = G__12314;
chunk__11399_12226 = G__12315;
count__11400_12227 = G__12316;
i__11401_12228 = G__12317;
continue;
} else {
var G__12318 = cljs.core.next(seq__11397_12276__$1);
var G__12319 = null;
var G__12320 = (0);
var G__12321 = (0);
seq__11397_12225 = G__12318;
chunk__11399_12226 = G__12319;
count__11400_12227 = G__12320;
i__11401_12228 = G__12321;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___12323 = arguments.length;
var i__5727__auto___12324 = (0);
while(true){
if((i__5727__auto___12324 < len__5726__auto___12323)){
args__5732__auto__.push((arguments[i__5727__auto___12324]));

var G__12326 = (i__5727__auto___12324 + (1));
i__5727__auto___12324 = G__12326;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq11729){
var G__11730 = cljs.core.first(seq11729);
var seq11729__$1 = cljs.core.next(seq11729);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__11730,seq11729__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
