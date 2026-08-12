goog.provide('valoric.canvas2d');
valoric.canvas2d.backend_kinds = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"canvas2d","canvas2d",986037189),null], null), null);
valoric.canvas2d.color = (function valoric$canvas2d$color(e,spec){
var fexpr__22401 = new cljs.core.Keyword(null,"color","color",1011675173).cljs$core$IFn$_invoke$arity$1(e);
return (fexpr__22401.cljs$core$IFn$_invoke$arity$1 ? fexpr__22401.cljs$core$IFn$_invoke$arity$1(spec) : fexpr__22401.call(null,spec));
});
valoric.canvas2d.node_color = (function valoric$canvas2d$node_color(e,node,key,fallback){
return valoric.canvas2d.color(e,(function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style",key], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return fallback;
}
})());
});
valoric.canvas2d.step_of = (function valoric$canvas2d$step_of(e,node){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(e,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"type","type",1174270348),(function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","step"], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "0";
}
})()], null));
});
valoric.canvas2d.family_of = (function valoric$canvas2d$family_of(e,node){
var st = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","family"], null));
var step = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","step"], null),"");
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
valoric.canvas2d.radius_of = (function valoric$canvas2d$radius_of(e,node,h){
var r = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","radius"], null));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(r,"full")){
return (h / (2));
} else {
if(cljs.core.truth_(r)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(e,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"radius","radius",-2073122258),r], null),(0));
} else {
return (0);

}
}
});
valoric.canvas2d.fill_command = (function valoric$canvas2d$fill_command(e,node,color){
var map__22402 = new cljs.core.Keyword(null,"rect","rect",-108902628).cljs$core$IFn$_invoke$arity$1(node);
var map__22402__$1 = cljs.core.__destructure_map(map__22402);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22402__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22402__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22402__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22402__$1,new cljs.core.Keyword(null,"h","h",1109658740));
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"fill-rect","fill-rect",185815096),new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),w,new cljs.core.Keyword(null,"h","h",1109658740),h,new cljs.core.Keyword(null,"color","color",1011675173),color,new cljs.core.Keyword(null,"radius","radius",-2073122258),valoric.canvas2d.radius_of(e,node,h)], null);
});
valoric.canvas2d.text_command = (function valoric$canvas2d$text_command(var_args){
var args__5732__auto__ = [];
var len__5726__auto___22415 = arguments.length;
var i__5727__auto___22416 = (0);
while(true){
if((i__5727__auto___22416 < len__5726__auto___22415)){
args__5732__auto__.push((arguments[i__5727__auto___22416]));

var G__22417 = (i__5727__auto___22416 + (1));
i__5727__auto___22416 = G__22417;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return valoric.canvas2d.text_command.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(valoric.canvas2d.text_command.cljs$core$IFn$_invoke$arity$variadic = (function (e,node,text,p__22407){
var vec__22408 = p__22407;
var fg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22408,(0),null);
var map__22411 = new cljs.core.Keyword(null,"rect","rect",-108902628).cljs$core$IFn$_invoke$arity$1(node);
var map__22411__$1 = cljs.core.__destructure_map(map__22411);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22411__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22411__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22411__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22411__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var t = valoric.canvas2d.step_of(e,node);
return cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"align","align",1964212802),new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"font","font",-1506159249),new cljs.core.Keyword(null,"h","h",1109658740),new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"text","text",-1790561697)],[(y + (h / (2))),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","align"], null)),valoric.canvas2d.node_color(e,node,"fg",(function (){var or__5002__auto__ = fg;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "ink-100";
}
})()),w,new cljs.core.Keyword(null,"text","text",-1790561697),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"w"))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"s")),"px ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.canvas2d.family_of(e,node))].join(''),h,x,cljs.core.str.cljs$core$IFn$_invoke$arity$1(text)]);
}));

(valoric.canvas2d.text_command.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(valoric.canvas2d.text_command.cljs$lang$applyTo = (function (seq22403){
var G__22404 = cljs.core.first(seq22403);
var seq22403__$1 = cljs.core.next(seq22403);
var G__22405 = cljs.core.first(seq22403__$1);
var seq22403__$2 = cljs.core.next(seq22403__$1);
var G__22406 = cljs.core.first(seq22403__$2);
var seq22403__$3 = cljs.core.next(seq22403__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__22404,G__22405,G__22406,seq22403__$3);
}));

valoric.canvas2d.line_command = (function valoric$canvas2d$line_command(x1,y1,x2,y2,color){
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"x1","x1",-1863922247),x1,new cljs.core.Keyword(null,"y1","y1",589123466),y1,new cljs.core.Keyword(null,"x2","x2",-1362513475),x2,new cljs.core.Keyword(null,"y2","y2",-718691301),y2,new cljs.core.Keyword(null,"color","color",1011675173),color], null);
});
valoric.canvas2d.node_commands = (function valoric$canvas2d$node_commands(e,node){
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k");
var map__22413 = new cljs.core.Keyword(null,"rect","rect",-108902628).cljs$core$IFn$_invoke$arity$1(node);
var map__22413__$1 = cljs.core.__destructure_map(map__22413);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22413__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22413__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22413__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22413__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var kids = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p1__22412_SHARP_){
return (valoric.canvas2d.node_commands.cljs$core$IFn$_invoke$arity$2 ? valoric.canvas2d.node_commands.cljs$core$IFn$_invoke$arity$2(e,p1__22412_SHARP_) : valoric.canvas2d.node_commands.call(null,e,p1__22412_SHARP_));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(node);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids");
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return cljs.core.PersistentVector.EMPTY;
}
}
})()], 0));
var fill = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["grid",null,"each",null,"stack",null], null), null),k))?valoric.canvas2d.fill_command(e,node,valoric.canvas2d.node_color(e,node,"bg","paper-0")):null);
var leaf = (function (){var G__22414 = k;
switch (G__22414) {
case "text":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.canvas2d.text_command(e,node,cljs.core.get.cljs$core$IFn$_invoke$arity$3(node,"content",""))], null);

break;
case "button":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.canvas2d.fill_command(e,node,valoric.canvas2d.node_color(e,node,"bg","ink-100")),valoric.canvas2d.text_command.cljs$core$IFn$_invoke$arity$variadic(e,node,cljs.core.get.cljs$core$IFn$_invoke$arity$3(node,"label",""),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["paper-0"], 0))], null);

break;
case "input":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.canvas2d.fill_command(e,node,valoric.canvas2d.node_color(e,node,"bg","paper-20")),valoric.canvas2d.text_command(e,node,(function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"value");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"placeholder");
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return "";
}
}
})()),valoric.canvas2d.line_command(x,((y + h) + -0.5),(x + w),((y + h) + -0.5),valoric.canvas2d.color(e,"ink-30"))], null);

break;
case "img":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"image","image",-58725096),new cljs.core.Keyword(null,"src","src",-1651076051),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"src"),new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),w,new cljs.core.Keyword(null,"h","h",1109658740),h], null),valoric.canvas2d.fill_command(e,node,valoric.canvas2d.color(e,"paper-10"))], null);

break;
default:
return cljs.core.PersistentVector.EMPTY;

}
})();
var hairline = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"each"))?cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (kid){
var kr = new cljs.core.Keyword(null,"rect","rect",-108902628).cljs$core$IFn$_invoke$arity$1(kid);
return valoric.canvas2d.line_command(x,(new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(kr) + new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(kr)),(x + w),(new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(kr) + new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(kr)),valoric.canvas2d.color(e,"ink-30"));
}),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(node);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids");
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return cljs.core.PersistentVector.EMPTY;
}
}
})()):null);
return cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((cljs.core.truth_(fill)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [fill], null):null),leaf,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([kids,hairline], 0)));
});
/**
 * Return the complete Canvas2D command stream for a laid-out tree.
 */
valoric.canvas2d.draw_commands = (function valoric$canvas2d$draw_commands(tree,e){
return valoric.canvas2d.node_commands(e,tree);
});
/**
 * Backend registry entry. Unknown backends are refused rather than falling
 *   through to a different renderer.
 */
valoric.canvas2d.render = (function valoric$canvas2d$render(backend,tree,e){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(backend,new cljs.core.Keyword(null,"canvas2d","canvas2d",986037189))){
return valoric.canvas2d.draw_commands(tree,e);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("unsupported canvas backend",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"backend","backend",-847489124),backend,new cljs.core.Keyword(null,"legal","legal",302401964),valoric.canvas2d.backend_kinds], null));
}
});

//# sourceMappingURL=valoric.canvas2d.js.map
