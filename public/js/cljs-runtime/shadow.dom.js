goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_11873 = (function (this$){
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
return shadow$dom$IElement$_to_dom$dyn_11873(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_11877 = (function (this$){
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
return shadow$dom$SVGElement$_to_svg$dyn_11877(this$);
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
var G__10123 = arguments.length;
switch (G__10123) {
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
var G__10127 = arguments.length;
switch (G__10127) {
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
var G__10136 = arguments.length;
switch (G__10136) {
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
}catch (e10157){if((e10157 instanceof Object)){
var e = e10157;
return console.log("didnt support attachEvent",el,e);
} else {
throw e10157;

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
var seq__10177 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__10178 = null;
var count__10179 = (0);
var i__10180 = (0);
while(true){
if((i__10180 < count__10179)){
var el = chunk__10178.cljs$core$IIndexed$_nth$arity$2(null,i__10180);
var handler_11936__$1 = ((function (seq__10177,chunk__10178,count__10179,i__10180,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__10177,chunk__10178,count__10179,i__10180,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_11936__$1);


var G__11937 = seq__10177;
var G__11938 = chunk__10178;
var G__11939 = count__10179;
var G__11940 = (i__10180 + (1));
seq__10177 = G__11937;
chunk__10178 = G__11938;
count__10179 = G__11939;
i__10180 = G__11940;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10177);
if(temp__5804__auto__){
var seq__10177__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10177__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10177__$1);
var G__11946 = cljs.core.chunk_rest(seq__10177__$1);
var G__11948 = c__5525__auto__;
var G__11949 = cljs.core.count(c__5525__auto__);
var G__11950 = (0);
seq__10177 = G__11946;
chunk__10178 = G__11948;
count__10179 = G__11949;
i__10180 = G__11950;
continue;
} else {
var el = cljs.core.first(seq__10177__$1);
var handler_11959__$1 = ((function (seq__10177,chunk__10178,count__10179,i__10180,el,seq__10177__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__10177,chunk__10178,count__10179,i__10180,el,seq__10177__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_11959__$1);


var G__11960 = cljs.core.next(seq__10177__$1);
var G__11961 = null;
var G__11962 = (0);
var G__11963 = (0);
seq__10177 = G__11960;
chunk__10178 = G__11961;
count__10179 = G__11962;
i__10180 = G__11963;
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
var G__10228 = arguments.length;
switch (G__10228) {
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
var seq__10273 = cljs.core.seq(events);
var chunk__10274 = null;
var count__10275 = (0);
var i__10276 = (0);
while(true){
if((i__10276 < count__10275)){
var vec__10290 = chunk__10274.cljs$core$IIndexed$_nth$arity$2(null,i__10276);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10290,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10290,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__11965 = seq__10273;
var G__11966 = chunk__10274;
var G__11967 = count__10275;
var G__11968 = (i__10276 + (1));
seq__10273 = G__11965;
chunk__10274 = G__11966;
count__10275 = G__11967;
i__10276 = G__11968;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10273);
if(temp__5804__auto__){
var seq__10273__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10273__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10273__$1);
var G__11969 = cljs.core.chunk_rest(seq__10273__$1);
var G__11970 = c__5525__auto__;
var G__11971 = cljs.core.count(c__5525__auto__);
var G__11972 = (0);
seq__10273 = G__11969;
chunk__10274 = G__11970;
count__10275 = G__11971;
i__10276 = G__11972;
continue;
} else {
var vec__10295 = cljs.core.first(seq__10273__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10295,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10295,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__11973 = cljs.core.next(seq__10273__$1);
var G__11974 = null;
var G__11975 = (0);
var G__11976 = (0);
seq__10273 = G__11973;
chunk__10274 = G__11974;
count__10275 = G__11975;
i__10276 = G__11976;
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
var seq__10298 = cljs.core.seq(styles);
var chunk__10299 = null;
var count__10300 = (0);
var i__10301 = (0);
while(true){
if((i__10301 < count__10300)){
var vec__10310 = chunk__10299.cljs$core$IIndexed$_nth$arity$2(null,i__10301);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10310,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10310,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__11979 = seq__10298;
var G__11980 = chunk__10299;
var G__11981 = count__10300;
var G__11982 = (i__10301 + (1));
seq__10298 = G__11979;
chunk__10299 = G__11980;
count__10300 = G__11981;
i__10301 = G__11982;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10298);
if(temp__5804__auto__){
var seq__10298__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10298__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10298__$1);
var G__11985 = cljs.core.chunk_rest(seq__10298__$1);
var G__11986 = c__5525__auto__;
var G__11987 = cljs.core.count(c__5525__auto__);
var G__11988 = (0);
seq__10298 = G__11985;
chunk__10299 = G__11986;
count__10300 = G__11987;
i__10301 = G__11988;
continue;
} else {
var vec__10340 = cljs.core.first(seq__10298__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10340,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10340,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__11989 = cljs.core.next(seq__10298__$1);
var G__11990 = null;
var G__11991 = (0);
var G__11992 = (0);
seq__10298 = G__11989;
chunk__10299 = G__11990;
count__10300 = G__11991;
i__10301 = G__11992;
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
var G__10393_11993 = key;
var G__10393_11994__$1 = (((G__10393_11993 instanceof cljs.core.Keyword))?G__10393_11993.fqn:null);
switch (G__10393_11994__$1) {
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
var ks_11999 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_11999,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_11999,"aria-");
}
})())){
el.setAttribute(ks_11999,value);
} else {
(el[ks_11999] = value);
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
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__10454){
var map__10455 = p__10454;
var map__10455__$1 = cljs.core.__destructure_map(map__10455);
var props = map__10455__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__10455__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__10462 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10462,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10462,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10462,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__10466 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__10466,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__10466;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__10500 = arguments.length;
switch (G__10500) {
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

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__10524){
var vec__10525 = p__10524;
var seq__10526 = cljs.core.seq(vec__10525);
var first__10527 = cljs.core.first(seq__10526);
var seq__10526__$1 = cljs.core.next(seq__10526);
var nn = first__10527;
var first__10527__$1 = cljs.core.first(seq__10526__$1);
var seq__10526__$2 = cljs.core.next(seq__10526__$1);
var np = first__10527__$1;
var nc = seq__10526__$2;
var node = vec__10525;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__10535 = nn;
var G__10536 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__10535,G__10536) : create_fn.call(null,G__10535,G__10536));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__10538 = nn;
var G__10539 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__10538,G__10539) : create_fn.call(null,G__10538,G__10539));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__10544 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10544,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10544,(1),null);
var seq__10548_12009 = cljs.core.seq(node_children);
var chunk__10549_12010 = null;
var count__10550_12011 = (0);
var i__10551_12012 = (0);
while(true){
if((i__10551_12012 < count__10550_12011)){
var child_struct_12014 = chunk__10549_12010.cljs$core$IIndexed$_nth$arity$2(null,i__10551_12012);
var children_12015 = shadow.dom.dom_node(child_struct_12014);
if(cljs.core.seq_QMARK_(children_12015)){
var seq__10603_12016 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_12015));
var chunk__10605_12017 = null;
var count__10606_12018 = (0);
var i__10607_12019 = (0);
while(true){
if((i__10607_12019 < count__10606_12018)){
var child_12020 = chunk__10605_12017.cljs$core$IIndexed$_nth$arity$2(null,i__10607_12019);
if(cljs.core.truth_(child_12020)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12020);


var G__12021 = seq__10603_12016;
var G__12022 = chunk__10605_12017;
var G__12023 = count__10606_12018;
var G__12024 = (i__10607_12019 + (1));
seq__10603_12016 = G__12021;
chunk__10605_12017 = G__12022;
count__10606_12018 = G__12023;
i__10607_12019 = G__12024;
continue;
} else {
var G__12025 = seq__10603_12016;
var G__12026 = chunk__10605_12017;
var G__12027 = count__10606_12018;
var G__12028 = (i__10607_12019 + (1));
seq__10603_12016 = G__12025;
chunk__10605_12017 = G__12026;
count__10606_12018 = G__12027;
i__10607_12019 = G__12028;
continue;
}
} else {
var temp__5804__auto___12029 = cljs.core.seq(seq__10603_12016);
if(temp__5804__auto___12029){
var seq__10603_12030__$1 = temp__5804__auto___12029;
if(cljs.core.chunked_seq_QMARK_(seq__10603_12030__$1)){
var c__5525__auto___12031 = cljs.core.chunk_first(seq__10603_12030__$1);
var G__12032 = cljs.core.chunk_rest(seq__10603_12030__$1);
var G__12033 = c__5525__auto___12031;
var G__12034 = cljs.core.count(c__5525__auto___12031);
var G__12035 = (0);
seq__10603_12016 = G__12032;
chunk__10605_12017 = G__12033;
count__10606_12018 = G__12034;
i__10607_12019 = G__12035;
continue;
} else {
var child_12036 = cljs.core.first(seq__10603_12030__$1);
if(cljs.core.truth_(child_12036)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12036);


var G__12038 = cljs.core.next(seq__10603_12030__$1);
var G__12039 = null;
var G__12040 = (0);
var G__12041 = (0);
seq__10603_12016 = G__12038;
chunk__10605_12017 = G__12039;
count__10606_12018 = G__12040;
i__10607_12019 = G__12041;
continue;
} else {
var G__12042 = cljs.core.next(seq__10603_12030__$1);
var G__12043 = null;
var G__12044 = (0);
var G__12045 = (0);
seq__10603_12016 = G__12042;
chunk__10605_12017 = G__12043;
count__10606_12018 = G__12044;
i__10607_12019 = G__12045;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_12015);
}


var G__12046 = seq__10548_12009;
var G__12047 = chunk__10549_12010;
var G__12048 = count__10550_12011;
var G__12049 = (i__10551_12012 + (1));
seq__10548_12009 = G__12046;
chunk__10549_12010 = G__12047;
count__10550_12011 = G__12048;
i__10551_12012 = G__12049;
continue;
} else {
var temp__5804__auto___12050 = cljs.core.seq(seq__10548_12009);
if(temp__5804__auto___12050){
var seq__10548_12051__$1 = temp__5804__auto___12050;
if(cljs.core.chunked_seq_QMARK_(seq__10548_12051__$1)){
var c__5525__auto___12052 = cljs.core.chunk_first(seq__10548_12051__$1);
var G__12053 = cljs.core.chunk_rest(seq__10548_12051__$1);
var G__12054 = c__5525__auto___12052;
var G__12055 = cljs.core.count(c__5525__auto___12052);
var G__12056 = (0);
seq__10548_12009 = G__12053;
chunk__10549_12010 = G__12054;
count__10550_12011 = G__12055;
i__10551_12012 = G__12056;
continue;
} else {
var child_struct_12057 = cljs.core.first(seq__10548_12051__$1);
var children_12058 = shadow.dom.dom_node(child_struct_12057);
if(cljs.core.seq_QMARK_(children_12058)){
var seq__10643_12059 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_12058));
var chunk__10645_12060 = null;
var count__10646_12061 = (0);
var i__10647_12062 = (0);
while(true){
if((i__10647_12062 < count__10646_12061)){
var child_12063 = chunk__10645_12060.cljs$core$IIndexed$_nth$arity$2(null,i__10647_12062);
if(cljs.core.truth_(child_12063)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12063);


var G__12064 = seq__10643_12059;
var G__12065 = chunk__10645_12060;
var G__12066 = count__10646_12061;
var G__12067 = (i__10647_12062 + (1));
seq__10643_12059 = G__12064;
chunk__10645_12060 = G__12065;
count__10646_12061 = G__12066;
i__10647_12062 = G__12067;
continue;
} else {
var G__12068 = seq__10643_12059;
var G__12069 = chunk__10645_12060;
var G__12070 = count__10646_12061;
var G__12071 = (i__10647_12062 + (1));
seq__10643_12059 = G__12068;
chunk__10645_12060 = G__12069;
count__10646_12061 = G__12070;
i__10647_12062 = G__12071;
continue;
}
} else {
var temp__5804__auto___12072__$1 = cljs.core.seq(seq__10643_12059);
if(temp__5804__auto___12072__$1){
var seq__10643_12073__$1 = temp__5804__auto___12072__$1;
if(cljs.core.chunked_seq_QMARK_(seq__10643_12073__$1)){
var c__5525__auto___12074 = cljs.core.chunk_first(seq__10643_12073__$1);
var G__12075 = cljs.core.chunk_rest(seq__10643_12073__$1);
var G__12076 = c__5525__auto___12074;
var G__12077 = cljs.core.count(c__5525__auto___12074);
var G__12078 = (0);
seq__10643_12059 = G__12075;
chunk__10645_12060 = G__12076;
count__10646_12061 = G__12077;
i__10647_12062 = G__12078;
continue;
} else {
var child_12079 = cljs.core.first(seq__10643_12073__$1);
if(cljs.core.truth_(child_12079)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12079);


var G__12080 = cljs.core.next(seq__10643_12073__$1);
var G__12081 = null;
var G__12082 = (0);
var G__12083 = (0);
seq__10643_12059 = G__12080;
chunk__10645_12060 = G__12081;
count__10646_12061 = G__12082;
i__10647_12062 = G__12083;
continue;
} else {
var G__12084 = cljs.core.next(seq__10643_12073__$1);
var G__12085 = null;
var G__12086 = (0);
var G__12087 = (0);
seq__10643_12059 = G__12084;
chunk__10645_12060 = G__12085;
count__10646_12061 = G__12086;
i__10647_12062 = G__12087;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_12058);
}


var G__12088 = cljs.core.next(seq__10548_12051__$1);
var G__12089 = null;
var G__12090 = (0);
var G__12091 = (0);
seq__10548_12009 = G__12088;
chunk__10549_12010 = G__12089;
count__10550_12011 = G__12090;
i__10551_12012 = G__12091;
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
var seq__10691 = cljs.core.seq(node);
var chunk__10692 = null;
var count__10693 = (0);
var i__10694 = (0);
while(true){
if((i__10694 < count__10693)){
var n = chunk__10692.cljs$core$IIndexed$_nth$arity$2(null,i__10694);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__12099 = seq__10691;
var G__12100 = chunk__10692;
var G__12101 = count__10693;
var G__12102 = (i__10694 + (1));
seq__10691 = G__12099;
chunk__10692 = G__12100;
count__10693 = G__12101;
i__10694 = G__12102;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10691);
if(temp__5804__auto__){
var seq__10691__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10691__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10691__$1);
var G__12104 = cljs.core.chunk_rest(seq__10691__$1);
var G__12105 = c__5525__auto__;
var G__12106 = cljs.core.count(c__5525__auto__);
var G__12107 = (0);
seq__10691 = G__12104;
chunk__10692 = G__12105;
count__10693 = G__12106;
i__10694 = G__12107;
continue;
} else {
var n = cljs.core.first(seq__10691__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__12109 = cljs.core.next(seq__10691__$1);
var G__12110 = null;
var G__12111 = (0);
var G__12112 = (0);
seq__10691 = G__12109;
chunk__10692 = G__12110;
count__10693 = G__12111;
i__10694 = G__12112;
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
var G__10717 = arguments.length;
switch (G__10717) {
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
var G__10725 = arguments.length;
switch (G__10725) {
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
var G__10740 = arguments.length;
switch (G__10740) {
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
var len__5726__auto___12122 = arguments.length;
var i__5727__auto___12123 = (0);
while(true){
if((i__5727__auto___12123 < len__5726__auto___12122)){
args__5732__auto__.push((arguments[i__5727__auto___12123]));

var G__12124 = (i__5727__auto___12123 + (1));
i__5727__auto___12123 = G__12124;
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
var seq__10774_12125 = cljs.core.seq(nodes);
var chunk__10775_12126 = null;
var count__10776_12127 = (0);
var i__10777_12128 = (0);
while(true){
if((i__10777_12128 < count__10776_12127)){
var node_12130 = chunk__10775_12126.cljs$core$IIndexed$_nth$arity$2(null,i__10777_12128);
fragment.appendChild(shadow.dom._to_dom(node_12130));


var G__12131 = seq__10774_12125;
var G__12132 = chunk__10775_12126;
var G__12133 = count__10776_12127;
var G__12134 = (i__10777_12128 + (1));
seq__10774_12125 = G__12131;
chunk__10775_12126 = G__12132;
count__10776_12127 = G__12133;
i__10777_12128 = G__12134;
continue;
} else {
var temp__5804__auto___12136 = cljs.core.seq(seq__10774_12125);
if(temp__5804__auto___12136){
var seq__10774_12137__$1 = temp__5804__auto___12136;
if(cljs.core.chunked_seq_QMARK_(seq__10774_12137__$1)){
var c__5525__auto___12138 = cljs.core.chunk_first(seq__10774_12137__$1);
var G__12139 = cljs.core.chunk_rest(seq__10774_12137__$1);
var G__12140 = c__5525__auto___12138;
var G__12141 = cljs.core.count(c__5525__auto___12138);
var G__12142 = (0);
seq__10774_12125 = G__12139;
chunk__10775_12126 = G__12140;
count__10776_12127 = G__12141;
i__10777_12128 = G__12142;
continue;
} else {
var node_12144 = cljs.core.first(seq__10774_12137__$1);
fragment.appendChild(shadow.dom._to_dom(node_12144));


var G__12145 = cljs.core.next(seq__10774_12137__$1);
var G__12146 = null;
var G__12147 = (0);
var G__12148 = (0);
seq__10774_12125 = G__12145;
chunk__10775_12126 = G__12146;
count__10776_12127 = G__12147;
i__10777_12128 = G__12148;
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
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq10763){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq10763));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__10794_12149 = cljs.core.seq(scripts);
var chunk__10795_12150 = null;
var count__10796_12151 = (0);
var i__10797_12152 = (0);
while(true){
if((i__10797_12152 < count__10796_12151)){
var vec__10825_12153 = chunk__10795_12150.cljs$core$IIndexed$_nth$arity$2(null,i__10797_12152);
var script_tag_12154 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10825_12153,(0),null);
var script_body_12155 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10825_12153,(1),null);
eval(script_body_12155);


var G__12156 = seq__10794_12149;
var G__12157 = chunk__10795_12150;
var G__12158 = count__10796_12151;
var G__12159 = (i__10797_12152 + (1));
seq__10794_12149 = G__12156;
chunk__10795_12150 = G__12157;
count__10796_12151 = G__12158;
i__10797_12152 = G__12159;
continue;
} else {
var temp__5804__auto___12160 = cljs.core.seq(seq__10794_12149);
if(temp__5804__auto___12160){
var seq__10794_12161__$1 = temp__5804__auto___12160;
if(cljs.core.chunked_seq_QMARK_(seq__10794_12161__$1)){
var c__5525__auto___12162 = cljs.core.chunk_first(seq__10794_12161__$1);
var G__12163 = cljs.core.chunk_rest(seq__10794_12161__$1);
var G__12164 = c__5525__auto___12162;
var G__12165 = cljs.core.count(c__5525__auto___12162);
var G__12166 = (0);
seq__10794_12149 = G__12163;
chunk__10795_12150 = G__12164;
count__10796_12151 = G__12165;
i__10797_12152 = G__12166;
continue;
} else {
var vec__10837_12170 = cljs.core.first(seq__10794_12161__$1);
var script_tag_12171 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10837_12170,(0),null);
var script_body_12172 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10837_12170,(1),null);
eval(script_body_12172);


var G__12177 = cljs.core.next(seq__10794_12161__$1);
var G__12178 = null;
var G__12179 = (0);
var G__12180 = (0);
seq__10794_12149 = G__12177;
chunk__10795_12150 = G__12178;
count__10796_12151 = G__12179;
i__10797_12152 = G__12180;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__10840){
var vec__10842 = p__10840;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10842,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10842,(1),null);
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
var G__10855 = arguments.length;
switch (G__10855) {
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
var seq__10880 = cljs.core.seq(style_keys);
var chunk__10881 = null;
var count__10882 = (0);
var i__10883 = (0);
while(true){
if((i__10883 < count__10882)){
var it = chunk__10881.cljs$core$IIndexed$_nth$arity$2(null,i__10883);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__12190 = seq__10880;
var G__12191 = chunk__10881;
var G__12192 = count__10882;
var G__12193 = (i__10883 + (1));
seq__10880 = G__12190;
chunk__10881 = G__12191;
count__10882 = G__12192;
i__10883 = G__12193;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10880);
if(temp__5804__auto__){
var seq__10880__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10880__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10880__$1);
var G__12194 = cljs.core.chunk_rest(seq__10880__$1);
var G__12195 = c__5525__auto__;
var G__12196 = cljs.core.count(c__5525__auto__);
var G__12197 = (0);
seq__10880 = G__12194;
chunk__10881 = G__12195;
count__10882 = G__12196;
i__10883 = G__12197;
continue;
} else {
var it = cljs.core.first(seq__10880__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__12198 = cljs.core.next(seq__10880__$1);
var G__12199 = null;
var G__12200 = (0);
var G__12201 = (0);
seq__10880 = G__12198;
chunk__10881 = G__12199;
count__10882 = G__12200;
i__10883 = G__12201;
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

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k10895,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__10916 = k10895;
var G__10916__$1 = (((G__10916 instanceof cljs.core.Keyword))?G__10916.fqn:null);
switch (G__10916__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k10895,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__10919){
var vec__10920 = p__10919;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10920,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10920,(1),null);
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

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__10894){
var self__ = this;
var G__10894__$1 = this;
return (new cljs.core.RecordIter((0),G__10894__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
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

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this10896,other10897){
var self__ = this;
var this10896__$1 = this;
return (((!((other10897 == null)))) && ((((this10896__$1.constructor === other10897.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10896__$1.x,other10897.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10896__$1.y,other10897.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10896__$1.__extmap,other10897.__extmap)))))))));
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

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k10895){
var self__ = this;
var this__5307__auto____$1 = this;
var G__10946 = k10895;
var G__10946__$1 = (((G__10946 instanceof cljs.core.Keyword))?G__10946.fqn:null);
switch (G__10946__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k10895);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__10894){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__10954 = cljs.core.keyword_identical_QMARK_;
var expr__10955 = k__5309__auto__;
if(cljs.core.truth_((pred__10954.cljs$core$IFn$_invoke$arity$2 ? pred__10954.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__10955) : pred__10954.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__10955)))){
return (new shadow.dom.Coordinate(G__10894,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__10954.cljs$core$IFn$_invoke$arity$2 ? pred__10954.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__10955) : pred__10954.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__10955)))){
return (new shadow.dom.Coordinate(self__.x,G__10894,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__10894),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__10894){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__10894,self__.__extmap,self__.__hash));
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
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__10908){
var extmap__5342__auto__ = (function (){var G__10969 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__10908,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__10908)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__10969);
} else {
return G__10969;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__10908),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__10908),null,cljs.core.not_empty(extmap__5342__auto__),null));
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

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k11007,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__11019 = k11007;
var G__11019__$1 = (((G__11019 instanceof cljs.core.Keyword))?G__11019.fqn:null);
switch (G__11019__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k11007,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__11022){
var vec__11023 = p__11022;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11023,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11023,(1),null);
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

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__11006){
var self__ = this;
var G__11006__$1 = this;
return (new cljs.core.RecordIter((0),G__11006__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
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

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this11008,other11009){
var self__ = this;
var this11008__$1 = this;
return (((!((other11009 == null)))) && ((((this11008__$1.constructor === other11009.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this11008__$1.w,other11009.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this11008__$1.h,other11009.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this11008__$1.__extmap,other11009.__extmap)))))))));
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

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k11007){
var self__ = this;
var this__5307__auto____$1 = this;
var G__11058 = k11007;
var G__11058__$1 = (((G__11058 instanceof cljs.core.Keyword))?G__11058.fqn:null);
switch (G__11058__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k11007);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__11006){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__11070 = cljs.core.keyword_identical_QMARK_;
var expr__11071 = k__5309__auto__;
if(cljs.core.truth_((pred__11070.cljs$core$IFn$_invoke$arity$2 ? pred__11070.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__11071) : pred__11070.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__11071)))){
return (new shadow.dom.Size(G__11006,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__11070.cljs$core$IFn$_invoke$arity$2 ? pred__11070.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__11071) : pred__11070.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__11071)))){
return (new shadow.dom.Size(self__.w,G__11006,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__11006),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__11006){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__11006,self__.__extmap,self__.__hash));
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
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__11012){
var extmap__5342__auto__ = (function (){var G__11119 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__11012,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__11012)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__11119);
} else {
return G__11119;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__11012),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__11012),null,cljs.core.not_empty(extmap__5342__auto__),null));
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
var G__12266 = (i + (1));
var G__12267 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__12266;
ret = G__12267;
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
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__11332){
var vec__11334 = p__11332;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11334,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11334,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__11355 = arguments.length;
switch (G__11355) {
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
var G__12305 = ps;
var G__12306 = (i + (1));
el__$1 = G__12305;
i = G__12306;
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
var vec__11574 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11574,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11574,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11574,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__11578_12317 = cljs.core.seq(props);
var chunk__11579_12318 = null;
var count__11580_12319 = (0);
var i__11581_12320 = (0);
while(true){
if((i__11581_12320 < count__11580_12319)){
var vec__11650_12324 = chunk__11579_12318.cljs$core$IIndexed$_nth$arity$2(null,i__11581_12320);
var k_12325 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11650_12324,(0),null);
var v_12326 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11650_12324,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_12325);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_12325),v_12326);


var G__12327 = seq__11578_12317;
var G__12328 = chunk__11579_12318;
var G__12329 = count__11580_12319;
var G__12330 = (i__11581_12320 + (1));
seq__11578_12317 = G__12327;
chunk__11579_12318 = G__12328;
count__11580_12319 = G__12329;
i__11581_12320 = G__12330;
continue;
} else {
var temp__5804__auto___12331 = cljs.core.seq(seq__11578_12317);
if(temp__5804__auto___12331){
var seq__11578_12332__$1 = temp__5804__auto___12331;
if(cljs.core.chunked_seq_QMARK_(seq__11578_12332__$1)){
var c__5525__auto___12333 = cljs.core.chunk_first(seq__11578_12332__$1);
var G__12334 = cljs.core.chunk_rest(seq__11578_12332__$1);
var G__12335 = c__5525__auto___12333;
var G__12336 = cljs.core.count(c__5525__auto___12333);
var G__12337 = (0);
seq__11578_12317 = G__12334;
chunk__11579_12318 = G__12335;
count__11580_12319 = G__12336;
i__11581_12320 = G__12337;
continue;
} else {
var vec__11659_12338 = cljs.core.first(seq__11578_12332__$1);
var k_12339 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11659_12338,(0),null);
var v_12340 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11659_12338,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_12339);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_12339),v_12340);


var G__12347 = cljs.core.next(seq__11578_12332__$1);
var G__12348 = null;
var G__12349 = (0);
var G__12350 = (0);
seq__11578_12317 = G__12347;
chunk__11579_12318 = G__12348;
count__11580_12319 = G__12349;
i__11581_12320 = G__12350;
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
var vec__11694 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11694,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11694,(1),null);
var seq__11698_12363 = cljs.core.seq(node_children);
var chunk__11700_12364 = null;
var count__11701_12365 = (0);
var i__11702_12366 = (0);
while(true){
if((i__11702_12366 < count__11701_12365)){
var child_struct_12368 = chunk__11700_12364.cljs$core$IIndexed$_nth$arity$2(null,i__11702_12366);
if((!((child_struct_12368 == null)))){
if(typeof child_struct_12368 === 'string'){
var text_12374 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_12374),child_struct_12368].join(''));
} else {
var children_12377 = shadow.dom.svg_node(child_struct_12368);
if(cljs.core.seq_QMARK_(children_12377)){
var seq__11782_12379 = cljs.core.seq(children_12377);
var chunk__11784_12380 = null;
var count__11785_12381 = (0);
var i__11786_12382 = (0);
while(true){
if((i__11786_12382 < count__11785_12381)){
var child_12388 = chunk__11784_12380.cljs$core$IIndexed$_nth$arity$2(null,i__11786_12382);
if(cljs.core.truth_(child_12388)){
node.appendChild(child_12388);


var G__12390 = seq__11782_12379;
var G__12391 = chunk__11784_12380;
var G__12392 = count__11785_12381;
var G__12393 = (i__11786_12382 + (1));
seq__11782_12379 = G__12390;
chunk__11784_12380 = G__12391;
count__11785_12381 = G__12392;
i__11786_12382 = G__12393;
continue;
} else {
var G__12398 = seq__11782_12379;
var G__12399 = chunk__11784_12380;
var G__12400 = count__11785_12381;
var G__12401 = (i__11786_12382 + (1));
seq__11782_12379 = G__12398;
chunk__11784_12380 = G__12399;
count__11785_12381 = G__12400;
i__11786_12382 = G__12401;
continue;
}
} else {
var temp__5804__auto___12402 = cljs.core.seq(seq__11782_12379);
if(temp__5804__auto___12402){
var seq__11782_12403__$1 = temp__5804__auto___12402;
if(cljs.core.chunked_seq_QMARK_(seq__11782_12403__$1)){
var c__5525__auto___12404 = cljs.core.chunk_first(seq__11782_12403__$1);
var G__12405 = cljs.core.chunk_rest(seq__11782_12403__$1);
var G__12406 = c__5525__auto___12404;
var G__12407 = cljs.core.count(c__5525__auto___12404);
var G__12408 = (0);
seq__11782_12379 = G__12405;
chunk__11784_12380 = G__12406;
count__11785_12381 = G__12407;
i__11786_12382 = G__12408;
continue;
} else {
var child_12410 = cljs.core.first(seq__11782_12403__$1);
if(cljs.core.truth_(child_12410)){
node.appendChild(child_12410);


var G__12412 = cljs.core.next(seq__11782_12403__$1);
var G__12413 = null;
var G__12414 = (0);
var G__12415 = (0);
seq__11782_12379 = G__12412;
chunk__11784_12380 = G__12413;
count__11785_12381 = G__12414;
i__11786_12382 = G__12415;
continue;
} else {
var G__12418 = cljs.core.next(seq__11782_12403__$1);
var G__12419 = null;
var G__12420 = (0);
var G__12421 = (0);
seq__11782_12379 = G__12418;
chunk__11784_12380 = G__12419;
count__11785_12381 = G__12420;
i__11786_12382 = G__12421;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_12377);
}
}


var G__12422 = seq__11698_12363;
var G__12423 = chunk__11700_12364;
var G__12424 = count__11701_12365;
var G__12425 = (i__11702_12366 + (1));
seq__11698_12363 = G__12422;
chunk__11700_12364 = G__12423;
count__11701_12365 = G__12424;
i__11702_12366 = G__12425;
continue;
} else {
var G__12427 = seq__11698_12363;
var G__12428 = chunk__11700_12364;
var G__12429 = count__11701_12365;
var G__12430 = (i__11702_12366 + (1));
seq__11698_12363 = G__12427;
chunk__11700_12364 = G__12428;
count__11701_12365 = G__12429;
i__11702_12366 = G__12430;
continue;
}
} else {
var temp__5804__auto___12432 = cljs.core.seq(seq__11698_12363);
if(temp__5804__auto___12432){
var seq__11698_12433__$1 = temp__5804__auto___12432;
if(cljs.core.chunked_seq_QMARK_(seq__11698_12433__$1)){
var c__5525__auto___12435 = cljs.core.chunk_first(seq__11698_12433__$1);
var G__12436 = cljs.core.chunk_rest(seq__11698_12433__$1);
var G__12437 = c__5525__auto___12435;
var G__12438 = cljs.core.count(c__5525__auto___12435);
var G__12439 = (0);
seq__11698_12363 = G__12436;
chunk__11700_12364 = G__12437;
count__11701_12365 = G__12438;
i__11702_12366 = G__12439;
continue;
} else {
var child_struct_12440 = cljs.core.first(seq__11698_12433__$1);
if((!((child_struct_12440 == null)))){
if(typeof child_struct_12440 === 'string'){
var text_12442 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_12442),child_struct_12440].join(''));
} else {
var children_12444 = shadow.dom.svg_node(child_struct_12440);
if(cljs.core.seq_QMARK_(children_12444)){
var seq__11829_12445 = cljs.core.seq(children_12444);
var chunk__11831_12446 = null;
var count__11832_12447 = (0);
var i__11833_12448 = (0);
while(true){
if((i__11833_12448 < count__11832_12447)){
var child_12450 = chunk__11831_12446.cljs$core$IIndexed$_nth$arity$2(null,i__11833_12448);
if(cljs.core.truth_(child_12450)){
node.appendChild(child_12450);


var G__12456 = seq__11829_12445;
var G__12457 = chunk__11831_12446;
var G__12458 = count__11832_12447;
var G__12459 = (i__11833_12448 + (1));
seq__11829_12445 = G__12456;
chunk__11831_12446 = G__12457;
count__11832_12447 = G__12458;
i__11833_12448 = G__12459;
continue;
} else {
var G__12460 = seq__11829_12445;
var G__12461 = chunk__11831_12446;
var G__12462 = count__11832_12447;
var G__12463 = (i__11833_12448 + (1));
seq__11829_12445 = G__12460;
chunk__11831_12446 = G__12461;
count__11832_12447 = G__12462;
i__11833_12448 = G__12463;
continue;
}
} else {
var temp__5804__auto___12464__$1 = cljs.core.seq(seq__11829_12445);
if(temp__5804__auto___12464__$1){
var seq__11829_12465__$1 = temp__5804__auto___12464__$1;
if(cljs.core.chunked_seq_QMARK_(seq__11829_12465__$1)){
var c__5525__auto___12466 = cljs.core.chunk_first(seq__11829_12465__$1);
var G__12467 = cljs.core.chunk_rest(seq__11829_12465__$1);
var G__12468 = c__5525__auto___12466;
var G__12469 = cljs.core.count(c__5525__auto___12466);
var G__12470 = (0);
seq__11829_12445 = G__12467;
chunk__11831_12446 = G__12468;
count__11832_12447 = G__12469;
i__11833_12448 = G__12470;
continue;
} else {
var child_12472 = cljs.core.first(seq__11829_12465__$1);
if(cljs.core.truth_(child_12472)){
node.appendChild(child_12472);


var G__12473 = cljs.core.next(seq__11829_12465__$1);
var G__12474 = null;
var G__12475 = (0);
var G__12476 = (0);
seq__11829_12445 = G__12473;
chunk__11831_12446 = G__12474;
count__11832_12447 = G__12475;
i__11833_12448 = G__12476;
continue;
} else {
var G__12478 = cljs.core.next(seq__11829_12465__$1);
var G__12479 = null;
var G__12480 = (0);
var G__12481 = (0);
seq__11829_12445 = G__12478;
chunk__11831_12446 = G__12479;
count__11832_12447 = G__12480;
i__11833_12448 = G__12481;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_12444);
}
}


var G__12484 = cljs.core.next(seq__11698_12433__$1);
var G__12485 = null;
var G__12486 = (0);
var G__12487 = (0);
seq__11698_12363 = G__12484;
chunk__11700_12364 = G__12485;
count__11701_12365 = G__12486;
i__11702_12366 = G__12487;
continue;
} else {
var G__12489 = cljs.core.next(seq__11698_12433__$1);
var G__12490 = null;
var G__12491 = (0);
var G__12492 = (0);
seq__11698_12363 = G__12489;
chunk__11700_12364 = G__12490;
count__11701_12365 = G__12491;
i__11702_12366 = G__12492;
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
var len__5726__auto___12496 = arguments.length;
var i__5727__auto___12497 = (0);
while(true){
if((i__5727__auto___12497 < len__5726__auto___12496)){
args__5732__auto__.push((arguments[i__5727__auto___12497]));

var G__12499 = (i__5727__auto___12497 + (1));
i__5727__auto___12497 = G__12499;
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
(shadow.dom.svg.cljs$lang$applyTo = (function (seq11853){
var G__11854 = cljs.core.first(seq11853);
var seq11853__$1 = cljs.core.next(seq11853);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__11854,seq11853__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
