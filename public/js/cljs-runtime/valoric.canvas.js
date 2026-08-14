goog.provide('valoric.canvas');
valoric.canvas.parse_int = (function valoric$canvas$parse_int(s){
return parseInt(s,(10));
});
/**
 * The layout environment: token-derived values plus the injected measure.
 *   :color resolves a style spec to a hex, per theme (dark = ramp swap, D-C20).
 */
valoric.canvas.env = (function valoric$canvas$env(p__20247){
var map__20248 = p__20247;
var map__20248__$1 = cljs.core.__destructure_map(map__20248);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20248__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var theme = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20248__$1,new cljs.core.Keyword(null,"theme","theme",-1247880880));
var measure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20248__$1,new cljs.core.Keyword(null,"measure","measure",-1857519826));
var t = valoric.ds.tokens();
return cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"sans","sans",940952512),new cljs.core.Keyword(null,"space","space",348133475),new cljs.core.Keyword(null,"frame","frame",-1711082588),new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"serif","serif",984284934),new cljs.core.Keyword(null,"each-gap","each-gap",497927110),new cljs.core.Keyword(null,"body-pad","body-pad",1867072904),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"radius","radius",-2073122258),new cljs.core.Keyword(null,"measure","measure",-1857519826),new cljs.core.Keyword(null,"mono","mono",-1777958350)],[cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","sans"], null)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"space"),frame,(function (spec){
return valoric.ds.color_of(spec,theme);
}),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","serif"], null)),(8),(16),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale"], null)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"radius"),measure,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","mono"], null))]);
});
valoric.canvas.pad_of = (function valoric$canvas$pad_of(node,e){
var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(e,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"space","space",348133475),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","pad"], null))], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (4);
}
});
valoric.canvas.step_of = (function valoric$canvas$step_of(node,e){
var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(e,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"type","type",1174270348),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","step"], null),"0")], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(e,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"type","type",1174270348),"0"], null));
}
});
valoric.canvas.family_of = (function valoric$canvas$family_of(node,e){
var st = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","family"], null));
var step = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","step"], null),"0");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(st,"serif")){
return new cljs.core.Keyword(null,"serif","serif",984284934).cljs$core$IFn$_invoke$arity$1(e);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(st,"mono")){
return new cljs.core.Keyword(null,"mono","mono",-1777958350).cljs$core$IFn$_invoke$arity$1(e);
} else {
if(((clojure.string.starts_with_QMARK_(step,"mono")) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(step,"_1")) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(step,"_2")))))){
return new cljs.core.Keyword(null,"mono","mono",-1777958350).cljs$core$IFn$_invoke$arity$1(e);
} else {
return new cljs.core.Keyword(null,"sans","sans",940952512).cljs$core$IFn$_invoke$arity$1(e);

}
}
}
});
/**
 * A leaf's rect at (x, y): text and button take their natural width unless
 *   the box constrains them (:natural false = stretch to the box width);
 *   input and img fill the box width. Heights come from the type scale's
 *   line-height and the node's padding.
 */
valoric.canvas.leaf_rect = (function valoric$canvas$leaf_rect(node,e,box){
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k");
var pad = valoric.canvas.pad_of(node,e);
var t = valoric.canvas.step_of(node,e);
var x = new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(box);
var y = new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(box);
var w = new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(box);
var G__20260 = k;
switch (G__20260) {
case "text":
var mw = (function (){var x__5087__auto__ = (1);
var y__5088__auto__ = (function (){var G__20262 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(node,"content","");
var G__20263 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"s");
var G__20264 = valoric.canvas.family_of(node,e);
var fexpr__20261 = new cljs.core.Keyword(null,"measure","measure",-1857519826).cljs$core$IFn$_invoke$arity$1(e);
return (fexpr__20261.cljs$core$IFn$_invoke$arity$3 ? fexpr__20261.cljs$core$IFn$_invoke$arity$3(G__20262,G__20263,G__20264) : fexpr__20261.call(null,G__20262,G__20263,G__20264));
})();
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),(cljs.core.truth_(new cljs.core.Keyword(null,"natural","natural",722422122).cljs$core$IFn$_invoke$arity$1(box))?mw:(function (){var x__5090__auto__ = mw;
var y__5091__auto__ = w;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})()),new cljs.core.Keyword(null,"h","h",1109658740),cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"l")], null)], null);

break;
case "button":
var mw = (function (){var x__5087__auto__ = (24);
var y__5088__auto__ = (((2) * pad) + (function (){var G__20272 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(node,"label","");
var G__20273 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"s");
var G__20274 = valoric.canvas.family_of(node,e);
var fexpr__20271 = new cljs.core.Keyword(null,"measure","measure",-1857519826).cljs$core$IFn$_invoke$arity$1(e);
return (fexpr__20271.cljs$core$IFn$_invoke$arity$3 ? fexpr__20271.cljs$core$IFn$_invoke$arity$3(G__20272,G__20273,G__20274) : fexpr__20271.call(null,G__20272,G__20273,G__20274));
})());
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),(function (){var x__5090__auto__ = mw;
var y__5091__auto__ = w;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})(),new cljs.core.Keyword(null,"h","h",1109658740),(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"l") + ((2) * pad))], null)], null);

break;
case "input":
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),(cljs.core.truth_(new cljs.core.Keyword(null,"natural","natural",722422122).cljs$core$IFn$_invoke$arity$1(box))?(0):w),new cljs.core.Keyword(null,"h","h",1109658740),((cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"l") + ((2) * pad)) + (2))], null)], null);

break;
case "img":
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),w,new cljs.core.Keyword(null,"h","h",1109658740),(function (){var x__5087__auto__ = (24);
var y__5088__auto__ = (w / (2));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})()], null)], null);

break;
default:
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),w,new cljs.core.Keyword(null,"h","h",1109658740),(24)], null)], null);

}
});
valoric.canvas.place = (function valoric$canvas$place(node,rect){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(node,new cljs.core.Keyword(null,"rect","rect",-108902628),rect);
});
/**
 * A column: children at full inner width, stacked with the stack's
 *   space-token gap (an each node stacks its item rows with the each gap).
 */
valoric.canvas.v_layout = (function valoric$canvas$v_layout(node,e,box){
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k");
var pad = valoric.canvas.pad_of(node,e);
var gap = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(e,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"space","space",348133475),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"gap")], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"each"))?new cljs.core.Keyword(null,"each-gap","each-gap",497927110).cljs$core$IFn$_invoke$arity$1(e):(0)));
var ix = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(box) + pad);
var iw = (function (){var x__5087__auto__ = (0);
var y__5088__auto__ = (new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(box) - ((2) * pad));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var iny = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(box) + pad);
var kids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids");
var y = iny;
var out = cljs.core.PersistentVector.EMPTY;
while(true){
var temp__5802__auto__ = cljs.core.first(kids);
if(cljs.core.truth_(temp__5802__auto__)){
var kid = temp__5802__auto__;
var kid_SINGLEQUOTE_ = (function (){var G__20281 = kid;
var G__20282 = e;
var G__20283 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),ix,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),iw], null);
return (valoric.canvas.layout_one.cljs$core$IFn$_invoke$arity$3 ? valoric.canvas.layout_one.cljs$core$IFn$_invoke$arity$3(G__20281,G__20282,G__20283) : valoric.canvas.layout_one.call(null,G__20281,G__20282,G__20283));
})();
var h = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(kid_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.Keyword(null,"h","h",1109658740)], null));
var G__20370 = cljs.core.next(kids);
var G__20371 = ((y + h) + gap);
var G__20372 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out,kid_SINGLEQUOTE_);
kids = G__20370;
y = G__20371;
out = G__20372;
continue;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(node,new cljs.core.Keyword(null,"kids","kids",1156670771),out,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(box),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(box),new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(box),new cljs.core.Keyword(null,"h","h",1109658740),(function (){var x__5087__auto__ = (0);
var y__5088__auto__ = (((y - gap) - iny) + ((2) * pad));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})()], null)], 0));
}
break;
}
});
/**
 * A row: children at natural width (text/button), inputs split the leftover
 *   width; the row's height is the tallest child and children stretch to it —
 *   the same cross-axis law the DOM face renders with.
 */
valoric.canvas.h_layout = (function valoric$canvas$h_layout(node,e,box){
var pad = valoric.canvas.pad_of(node,e);
var gap = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(e,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"space","space",348133475),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"gap")], null),(0));
var ix = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(box) + pad);
var iw = (function (){var x__5087__auto__ = (0);
var y__5088__auto__ = (new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(box) - ((2) * pad));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var iny = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(box) + pad);
var laid = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__20284_SHARP_){
var G__20288 = p1__20284_SHARP_;
var G__20289 = e;
var G__20290 = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0),new cljs.core.Keyword(null,"w","w",354169001),iw,new cljs.core.Keyword(null,"natural","natural",722422122),true], null);
return (valoric.canvas.layout_one.cljs$core$IFn$_invoke$arity$3 ? valoric.canvas.layout_one.cljs$core$IFn$_invoke$arity$3(G__20288,G__20289,G__20290) : valoric.canvas.layout_one.call(null,G__20288,G__20289,G__20290));
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids"));
var fixed = cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__20285_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__20285_SHARP_,"k"),"input")){
return (0);
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__20285_SHARP_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.Keyword(null,"w","w",354169001)], null));
}
}),laid));
var n_inputs = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20286_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__20286_SHARP_,"k"),"input");
}),laid));
var shared = (((n_inputs > (0)))?(function (){var x__5087__auto__ = (0);
var y__5088__auto__ = (((iw - fixed) - (gap * (function (){var x__5087__auto____$1 = (0);
var y__5088__auto__ = (cljs.core.count(laid) - (1));
return ((x__5087__auto____$1 > y__5088__auto__) ? x__5087__auto____$1 : y__5088__auto__);
})())) / n_inputs);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})():(0));
var max_h = ((cljs.core.seq(laid))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__20287_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__20287_SHARP_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.Keyword(null,"h","h",1109658740)], null));
}),laid)):(0));
var placed = (function (){var kids = laid;
var x = ix;
var out = cljs.core.PersistentVector.EMPTY;
while(true){
var temp__5802__auto__ = cljs.core.first(kids);
if(cljs.core.truth_(temp__5802__auto__)){
var k_SINGLEQUOTE_ = temp__5802__auto__;
var w = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k_SINGLEQUOTE_,"k"),"input"))?shared:cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(k_SINGLEQUOTE_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.Keyword(null,"w","w",354169001)], null)));
var G__20393 = cljs.core.next(kids);
var G__20394 = ((x + w) + gap);
var G__20395 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out,valoric.canvas.place(k_SINGLEQUOTE_,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),iny,new cljs.core.Keyword(null,"w","w",354169001),w,new cljs.core.Keyword(null,"h","h",1109658740),max_h], null)));
kids = G__20393;
x = G__20394;
out = G__20395;
continue;
} else {
return out;
}
break;
}
})();
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(node,new cljs.core.Keyword(null,"kids","kids",1156670771),placed,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(box),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(box),new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(box),new cljs.core.Keyword(null,"h","h",1109658740),(((2) * pad) + max_h)], null)], 0));
});
/**
 * A grid: cols equal columns, children fill row by row, each row's height
 *   is the tallest child, rows separated by the space-token gap.
 */
valoric.canvas.g_layout = (function valoric$canvas$g_layout(node,e,box){
var pad = valoric.canvas.pad_of(node,e);
var gap = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(e,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"space","space",348133475),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"gap")], null),(0));
var raw_cols = cljs.core.get.cljs$core$IFn$_invoke$arity$3(node,"cols",(1));
var cols = (function (){var x__5087__auto__ = (1);
var y__5088__auto__ = ((typeof raw_cols === 'string')?valoric.canvas.parse_int(raw_cols):(raw_cols | (0)));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var ix = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(box) + pad);
var iy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(box) + pad);
var iw = (function (){var x__5087__auto__ = (0);
var y__5088__auto__ = (new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(box) - ((2) * pad));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var cw = (((iw === (0)))?(0):((iw - (gap * (cols - (1)))) / cols));
var rows = cljs.core.partition_all.cljs$core$IFn$_invoke$arity$2(cols,cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids"));
var placed = (function (){var rows__$1 = rows;
var y = iy;
var out = cljs.core.PersistentVector.EMPTY;
while(true){
var temp__5802__auto__ = cljs.core.first(rows__$1);
if(cljs.core.truth_(temp__5802__auto__)){
var row = temp__5802__auto__;
var laid = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(((function (rows__$1,y,out,row,temp__5802__auto__,pad,gap,raw_cols,cols,ix,iy,iw,cw,rows){
return (function (p1__20296_SHARP_){
var G__20314 = p1__20296_SHARP_;
var G__20315 = e;
var G__20316 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0),new cljs.core.Keyword(null,"w","w",354169001),cw], null);
return (valoric.canvas.layout_one.cljs$core$IFn$_invoke$arity$3 ? valoric.canvas.layout_one.cljs$core$IFn$_invoke$arity$3(G__20314,G__20315,G__20316) : valoric.canvas.layout_one.call(null,G__20314,G__20315,G__20316));
});})(rows__$1,y,out,row,temp__5802__auto__,pad,gap,raw_cols,cols,ix,iy,iw,cw,rows))
,row);
var rh = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (rows__$1,y,out,laid,row,temp__5802__auto__,pad,gap,raw_cols,cols,ix,iy,iw,cw,rows){
return (function (p1__20297_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__20297_SHARP_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.Keyword(null,"h","h",1109658740)], null));
});})(rows__$1,y,out,laid,row,temp__5802__auto__,pad,gap,raw_cols,cols,ix,iy,iw,cw,rows))
,laid));
var row_SINGLEQUOTE_ = cljs.core.mapv.cljs$core$IFn$_invoke$arity$3(((function (rows__$1,y,out,laid,rh,row,temp__5802__auto__,pad,gap,raw_cols,cols,ix,iy,iw,cw,rows){
return (function (n,i){
return valoric.canvas.place(n,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),(ix + (i * (cw + gap))),new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),cw,new cljs.core.Keyword(null,"h","h",1109658740),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.Keyword(null,"h","h",1109658740)], null))], null));
});})(rows__$1,y,out,laid,rh,row,temp__5802__auto__,pad,gap,raw_cols,cols,ix,iy,iw,cw,rows))
,laid,cljs.core.range.cljs$core$IFn$_invoke$arity$0());
var G__20414 = cljs.core.next(rows__$1);
var G__20415 = ((y + rh) + gap);
var G__20416 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(out,row_SINGLEQUOTE_);
rows__$1 = G__20414;
y = G__20415;
out = G__20416;
continue;
} else {
return out;
}
break;
}
})();
var last_y = ((cljs.core.seq(placed))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__20299_SHARP_){
return (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__20299_SHARP_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) + cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__20299_SHARP_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.Keyword(null,"h","h",1109658740)], null)));
}),placed)):iy);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(node,new cljs.core.Keyword(null,"kids","kids",1156670771),placed,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(box),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(box),new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(box),new cljs.core.Keyword(null,"h","h",1109658740),((last_y - iy) + ((2) * pad))], null)], 0));
});
/**
 * Layout one node inside a box. The box gives the available width; a
 *   :natural box asks for unconstrained (measured) widths — the h-stack's
 *   cross-axis query.
 */
valoric.canvas.layout_one = (function valoric$canvas$layout_one(node,e,box){
var G__20327 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k");
switch (G__20327) {
case "stack":
case "each":
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"dir"),"v")) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k"),"each")))){
return valoric.canvas.v_layout(node,e,box);
} else {
return valoric.canvas.h_layout(node,e,box);
}

break;
case "grid":
return valoric.canvas.g_layout(node,e,box);

break;
case "screen":
var G__20330 = cljs.core.first(cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids"));
var G__20331 = e;
var G__20332 = box;
return (valoric.canvas.layout_one.cljs$core$IFn$_invoke$arity$3 ? valoric.canvas.layout_one.cljs$core$IFn$_invoke$arity$3(G__20330,G__20331,G__20332) : valoric.canvas.layout_one.call(null,G__20330,G__20331,G__20332));

break;
default:
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([node,valoric.canvas.leaf_rect(node,e,box)], 0));

}
});
/**
 * The projection: the semantic view tree → the same tree with :rect on every
 *   node, laid out inside the frame (root box = frame minus the body pad —
 *   the canvas face's creation body). Pure; identical trees in, identical
 *   rects out.
 */
valoric.canvas.layout = (function valoric$canvas$layout(tree,e){
var fw = new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"frame","frame",-1711082588).cljs$core$IFn$_invoke$arity$1(e));
var fh = new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"frame","frame",-1711082588).cljs$core$IFn$_invoke$arity$1(e));
var bp = new cljs.core.Keyword(null,"body-pad","body-pad",1867072904).cljs$core$IFn$_invoke$arity$1(e);
return valoric.canvas.layout_one(tree,e,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),bp,new cljs.core.Keyword(null,"y","y",-1757859776),bp,new cljs.core.Keyword(null,"w","w",354169001),(fw - ((2) * bp))], null));
});
/**
 * The deepest interactive node (button/input) whose rect contains the scene
 *   point, or nil. Children win over parents, later siblings over earlier —
 *   the painter's order, so what is drawn on top answers.
 */
valoric.canvas.hit_test = (function valoric$canvas$hit_test(tree,p__20336){
var vec__20337 = p__20336;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20337,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20337,(1),null);
var or__5002__auto__ = cljs.core.some((function (p1__20335_SHARP_){
var G__20340 = p1__20335_SHARP_;
var G__20341 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [x,y], null);
return (valoric.canvas.hit_test.cljs$core$IFn$_invoke$arity$2 ? valoric.canvas.hit_test.cljs$core$IFn$_invoke$arity$2(G__20340,G__20341) : valoric.canvas.hit_test.call(null,G__20340,G__20341));
}),cljs.core.reverse((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(tree);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(tree,"kids");
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return cljs.core.PersistentVector.EMPTY;
}
}
})()));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var r = new cljs.core.Keyword(null,"rect","rect",-108902628).cljs$core$IFn$_invoke$arity$1(tree);
if(((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["input",null,"button",null], null), null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(tree,"k"))) && ((((((new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(r) <= x)) && ((x <= (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(r) + new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(r)))))) && ((((new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(r) <= y)) && ((y <= (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(r) + new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(r)))))))))){
return tree;
} else {
return null;
}
}
});

//# sourceMappingURL=valoric.canvas.js.map
