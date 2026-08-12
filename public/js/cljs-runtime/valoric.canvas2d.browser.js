goog.provide('valoric.canvas2d.browser');
if((typeof valoric !== 'undefined') && (typeof valoric.canvas2d !== 'undefined') && (typeof valoric.canvas2d.browser !== 'undefined') && (typeof valoric.canvas2d.browser.scene_atom !== 'undefined')){
} else {
valoric.canvas2d.browser.scene_atom = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof valoric !== 'undefined') && (typeof valoric.canvas2d !== 'undefined') && (typeof valoric.canvas2d.browser !== 'undefined') && (typeof valoric.canvas2d.browser.env_atom !== 'undefined')){
} else {
valoric.canvas2d.browser.env_atom = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof valoric !== 'undefined') && (typeof valoric.canvas2d !== 'undefined') && (typeof valoric.canvas2d.browser !== 'undefined') && (typeof valoric.canvas2d.browser.cache_atom !== 'undefined')){
} else {
valoric.canvas2d.browser.cache_atom = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof valoric !== 'undefined') && (typeof valoric.canvas2d !== 'undefined') && (typeof valoric.canvas2d.browser !== 'undefined') && (typeof valoric.canvas2d.browser.props_atom !== 'undefined')){
} else {
valoric.canvas2d.browser.props_atom = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof valoric !== 'undefined') && (typeof valoric.canvas2d !== 'undefined') && (typeof valoric.canvas2d.browser !== 'undefined') && (typeof valoric.canvas2d.browser.drag !== 'undefined')){
} else {
valoric.canvas2d.browser.drag = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
valoric.canvas2d.browser.paint_BANG_ = (function valoric$canvas2d$browser$paint_BANG_(ctx,p__36555){
var map__36556 = p__36555;
var map__36556__$1 = cljs.core.__destructure_map(map__36556);
var color = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36556__$1,new cljs.core.Keyword(null,"color","color",1011675173));
(ctx.fillStyle = color);

return (ctx.strokeStyle = color);
});
valoric.canvas2d.browser.path_BANG_ = (function valoric$canvas2d$browser$path_BANG_(ctx,p__36557){
var map__36558 = p__36557;
var map__36558__$1 = cljs.core.__destructure_map(map__36558);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36558__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36558__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36558__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36558__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var radius = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36558__$1,new cljs.core.Keyword(null,"radius","radius",-2073122258));
ctx.beginPath();

if(cljs.core.truth_((function (){var and__5000__auto__ = radius;
if(cljs.core.truth_(and__5000__auto__)){
return (((radius > (0))) && ((!((ctx.roundRect == null)))));
} else {
return and__5000__auto__;
}
})())){
return ctx.roundRect(x,y,w,h,radius);
} else {
return ctx.rect(x,y,w,h);
}
});
/**
 * Paint a command stream. The caller owns the transform (the camera);
 *   commands are in scene coordinates.
 */
valoric.canvas2d.browser.draw_BANG_ = (function valoric$canvas2d$browser$draw_BANG_(ctx,commands){
var seq__36559_36601 = cljs.core.seq(commands);
var chunk__36560_36602 = null;
var count__36561_36603 = (0);
var i__36562_36604 = (0);
while(true){
if((i__36562_36604 < count__36561_36603)){
var map__36573_36605 = chunk__36560_36602.cljs$core$IIndexed$_nth$arity$2(null,i__36562_36604);
var map__36573_36606__$1 = cljs.core.__destructure_map(map__36573_36605);
var command_36607 = map__36573_36606__$1;
var op_36608 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36573_36606__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var G__36574_36609 = op_36608;
var G__36574_36610__$1 = (((G__36574_36609 instanceof cljs.core.Keyword))?G__36574_36609.fqn:null);
switch (G__36574_36610__$1) {
case "fill-rect":
valoric.canvas2d.browser.paint_BANG_(ctx,command_36607);

valoric.canvas2d.browser.path_BANG_(ctx,command_36607);

ctx.fill();

break;
case "stroke-rect":
valoric.canvas2d.browser.paint_BANG_(ctx,command_36607);

ctx.strokeRect(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(command_36607),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(command_36607),new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(command_36607),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(command_36607));

break;
case "line":
(ctx.strokeStyle = new cljs.core.Keyword(null,"color","color",1011675173).cljs$core$IFn$_invoke$arity$1(command_36607));

(ctx.lineWidth = (1));

ctx.beginPath();

ctx.moveTo(new cljs.core.Keyword(null,"x1","x1",-1863922247).cljs$core$IFn$_invoke$arity$1(command_36607),new cljs.core.Keyword(null,"y1","y1",589123466).cljs$core$IFn$_invoke$arity$1(command_36607));

ctx.lineTo(new cljs.core.Keyword(null,"x2","x2",-1362513475).cljs$core$IFn$_invoke$arity$1(command_36607),new cljs.core.Keyword(null,"y2","y2",-718691301).cljs$core$IFn$_invoke$arity$1(command_36607));

ctx.stroke();

break;
case "text":
valoric.canvas2d.browser.paint_BANG_(ctx,command_36607);

(ctx.font = new cljs.core.Keyword(null,"font","font",-1506159249).cljs$core$IFn$_invoke$arity$1(command_36607));

(ctx.textBaseline = "middle");

(ctx.textAlign = (function (){var G__36575 = new cljs.core.Keyword(null,"align","align",1964212802).cljs$core$IFn$_invoke$arity$1(command_36607);
switch (G__36575) {
case "center":
return "center";

break;
case "right":
return "right";

break;
default:
return "left";

}
})());

var map__36576_36613 = command_36607;
var map__36576_36614__$1 = cljs.core.__destructure_map(map__36576_36613);
var x_36615 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36576_36614__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y_36616 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36576_36614__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w_36617 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36576_36614__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h_36618 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36576_36614__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var tx_36619 = (function (){var G__36577 = new cljs.core.Keyword(null,"align","align",1964212802).cljs$core$IFn$_invoke$arity$1(command_36607);
switch (G__36577) {
case "center":
return (x_36615 + (w_36617 / (2)));

break;
case "right":
return (x_36615 + w_36617);

break;
default:
return x_36615;

}
})();
ctx.save();

ctx.beginPath();

ctx.rect(x_36615,y_36616,w_36617,h_36618);

ctx.clip();

ctx.fillText(new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(command_36607),tx_36619,y_36616);

ctx.restore();

break;
case "image":

break;
default:
throw (new Error(["unsupported canvas command: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(op_36608)].join('')));

}


var G__36621 = seq__36559_36601;
var G__36622 = chunk__36560_36602;
var G__36623 = count__36561_36603;
var G__36624 = (i__36562_36604 + (1));
seq__36559_36601 = G__36621;
chunk__36560_36602 = G__36622;
count__36561_36603 = G__36623;
i__36562_36604 = G__36624;
continue;
} else {
var temp__5804__auto___36625 = cljs.core.seq(seq__36559_36601);
if(temp__5804__auto___36625){
var seq__36559_36626__$1 = temp__5804__auto___36625;
if(cljs.core.chunked_seq_QMARK_(seq__36559_36626__$1)){
var c__5525__auto___36627 = cljs.core.chunk_first(seq__36559_36626__$1);
var G__36628 = cljs.core.chunk_rest(seq__36559_36626__$1);
var G__36629 = c__5525__auto___36627;
var G__36630 = cljs.core.count(c__5525__auto___36627);
var G__36631 = (0);
seq__36559_36601 = G__36628;
chunk__36560_36602 = G__36629;
count__36561_36603 = G__36630;
i__36562_36604 = G__36631;
continue;
} else {
var map__36578_36632 = cljs.core.first(seq__36559_36626__$1);
var map__36578_36633__$1 = cljs.core.__destructure_map(map__36578_36632);
var command_36634 = map__36578_36633__$1;
var op_36635 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36578_36633__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var G__36579_36636 = op_36635;
var G__36579_36637__$1 = (((G__36579_36636 instanceof cljs.core.Keyword))?G__36579_36636.fqn:null);
switch (G__36579_36637__$1) {
case "fill-rect":
valoric.canvas2d.browser.paint_BANG_(ctx,command_36634);

valoric.canvas2d.browser.path_BANG_(ctx,command_36634);

ctx.fill();

break;
case "stroke-rect":
valoric.canvas2d.browser.paint_BANG_(ctx,command_36634);

ctx.strokeRect(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(command_36634),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(command_36634),new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(command_36634),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(command_36634));

break;
case "line":
(ctx.strokeStyle = new cljs.core.Keyword(null,"color","color",1011675173).cljs$core$IFn$_invoke$arity$1(command_36634));

(ctx.lineWidth = (1));

ctx.beginPath();

ctx.moveTo(new cljs.core.Keyword(null,"x1","x1",-1863922247).cljs$core$IFn$_invoke$arity$1(command_36634),new cljs.core.Keyword(null,"y1","y1",589123466).cljs$core$IFn$_invoke$arity$1(command_36634));

ctx.lineTo(new cljs.core.Keyword(null,"x2","x2",-1362513475).cljs$core$IFn$_invoke$arity$1(command_36634),new cljs.core.Keyword(null,"y2","y2",-718691301).cljs$core$IFn$_invoke$arity$1(command_36634));

ctx.stroke();

break;
case "text":
valoric.canvas2d.browser.paint_BANG_(ctx,command_36634);

(ctx.font = new cljs.core.Keyword(null,"font","font",-1506159249).cljs$core$IFn$_invoke$arity$1(command_36634));

(ctx.textBaseline = "middle");

(ctx.textAlign = (function (){var G__36580 = new cljs.core.Keyword(null,"align","align",1964212802).cljs$core$IFn$_invoke$arity$1(command_36634);
switch (G__36580) {
case "center":
return "center";

break;
case "right":
return "right";

break;
default:
return "left";

}
})());

var map__36581_36640 = command_36634;
var map__36581_36641__$1 = cljs.core.__destructure_map(map__36581_36640);
var x_36642 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36581_36641__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y_36643 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36581_36641__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w_36644 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36581_36641__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h_36645 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36581_36641__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var tx_36646 = (function (){var G__36582 = new cljs.core.Keyword(null,"align","align",1964212802).cljs$core$IFn$_invoke$arity$1(command_36634);
switch (G__36582) {
case "center":
return (x_36642 + (w_36644 / (2)));

break;
case "right":
return (x_36642 + w_36644);

break;
default:
return x_36642;

}
})();
ctx.save();

ctx.beginPath();

ctx.rect(x_36642,y_36643,w_36644,h_36645);

ctx.clip();

ctx.fillText(new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(command_36634),tx_36646,y_36643);

ctx.restore();

break;
case "image":

break;
default:
throw (new Error(["unsupported canvas command: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(op_36635)].join('')));

}


var G__36648 = cljs.core.next(seq__36559_36626__$1);
var G__36649 = null;
var G__36650 = (0);
var G__36651 = (0);
seq__36559_36601 = G__36648;
chunk__36560_36602 = G__36649;
count__36561_36603 = G__36650;
i__36562_36604 = G__36651;
continue;
}
} else {
}
}
break;
}

return commands;
});
/**
 * The vwb contract: draw a laid-out tree's commands onto a canvas context.
 */
valoric.canvas2d.browser.render_BANG_ = (function valoric$canvas2d$browser$render_BANG_(ctx,tree,env){
return valoric.canvas2d.browser.draw_BANG_(ctx,valoric.canvas2d.draw_commands(tree,env));
});
/**
 * The injected measure: the same font the backend paints with, so layout
 *   and paint agree (SPEC 04 §3 register split).
 */
valoric.canvas2d.browser.ctx_measure = (function valoric$canvas2d$browser$ctx_measure(ctx){
return (function (text,size,family){
(ctx.font = ["400 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(size),"px ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(family)].join(''));

return ctx.measureText((function (){var or__5002__auto__ = text;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})()).width;
});
});
/**
 * Recompute env + command stream for the current fold (cached per fold
 *   identity — the camera pans without re-laying-out).
 */
valoric.canvas2d.browser.project_BANG_ = (function valoric$canvas2d$browser$project_BANG_(el,p__36583){
var map__36584 = p__36583;
var map__36584__$1 = cljs.core.__destructure_map(map__36584);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36584__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var theme = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36584__$1,new cljs.core.Keyword(null,"theme","theme",-1247880880));
var rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36584__$1,new cljs.core.Keyword(null,"rt","rt",623480692));
if(cljs.core.truth_(el)){
var e = valoric.canvas.env(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"frame","frame",-1711082588),frame,new cljs.core.Keyword(null,"theme","theme",-1247880880),theme,new cljs.core.Keyword(null,"measure","measure",-1857519826),valoric.canvas2d.browser.ctx_measure(el.getContext("2d"))], null));
cljs.core.reset_BANG_(valoric.canvas2d.browser.env_atom,e);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.canvas2d.browser.cache_atom)))){
return null;
} else {
var tree = valoric.canvas.layout(cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(valoric.kernel.render_view(rt)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),false], 0)),e);
cljs.core.reset_BANG_(valoric.canvas2d.browser.scene_atom,tree);

return cljs.core.reset_BANG_(valoric.canvas2d.browser.cache_atom,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rt","rt",623480692),rt,new cljs.core.Keyword(null,"commands","commands",161008658),valoric.canvas2d.draw_commands(tree,e)], null));
}
} else {
return null;
}
});
valoric.canvas2d.browser.draw_scene_BANG_ = (function valoric$canvas2d$browser$draw_scene_BANG_(el,p__36585){
var map__36586 = p__36585;
var map__36586__$1 = cljs.core.__destructure_map(map__36586);
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36586__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var theme = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36586__$1,new cljs.core.Keyword(null,"theme","theme",-1247880880));
if(cljs.core.truth_((function (){var and__5000__auto__ = el;
if(cljs.core.truth_(and__5000__auto__)){
var and__5000__auto____$1 = cljs.core.deref(valoric.canvas2d.browser.env_atom);
if(cljs.core.truth_(and__5000__auto____$1)){
return cljs.core.deref(valoric.canvas2d.browser.cache_atom);
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
})())){
var ctx = el.getContext("2d");
var dpr = window.devicePixelRatio;
var cw = el.clientWidth;
var ch = el.clientHeight;
if((cw > (0))){
(el.width = (cw * dpr));

(el.height = (ch * dpr));

var map__36587 = camera;
var map__36587__$1 = cljs.core.__destructure_map(map__36587);
var pan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36587__$1,new cljs.core.Keyword(null,"pan","pan",-307712792));
var zoom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36587__$1,new cljs.core.Keyword(null,"zoom","zoom",-1827487038));
var zs = (zoom / 1000.0);
var scale = (dpr * zs);
(ctx.fillStyle = valoric.ds.color_of("surface-desk",theme));

ctx.fillRect((0),(0),el.width,el.height);

ctx.setTransform(scale,(0),(0),scale,(dpr * cljs.core.nth.cljs$core$IFn$_invoke$arity$2(pan,(0))),(dpr * cljs.core.nth.cljs$core$IFn$_invoke$arity$2(pan,(1))));

(ctx.fillStyle = valoric.ds.color_of("surface-raised",theme));

ctx.fillRect((0),(0),(cw / zs),(ch / zs));

return valoric.canvas2d.browser.draw_BANG_(ctx,new cljs.core.Keyword(null,"commands","commands",161008658).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.canvas2d.browser.cache_atom)));
} else {
return null;
}
} else {
return null;
}
});
valoric.canvas2d.browser.on_pointer_down = (function valoric$canvas2d$browser$on_pointer_down(e){
var map__36588 = cljs.core.deref(valoric.canvas2d.browser.props_atom);
var map__36588__$1 = cljs.core.__destructure_map(map__36588);
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36588__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var dispatch_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36588__$1,new cljs.core.Keyword(null,"dispatch!","dispatch!",-1927281664));
if(cljs.core.truth_(dispatch_BANG_)){
var ox = e.offsetX;
var oy = e.offsetY;
var hit = valoric.canvas.hit_test(cljs.core.deref(valoric.canvas2d.browser.scene_atom),valoric.camera.scene_of(camera,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ox,oy], null)));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(hit,"k"),"button")){
var G__36589 = new cljs.core.Keyword("run","press","run/press",-1963208266);
var G__36590 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(hit,"id");
return (dispatch_BANG_.cljs$core$IFn$_invoke$arity$2 ? dispatch_BANG_.cljs$core$IFn$_invoke$arity$2(G__36589,G__36590) : dispatch_BANG_.call(null,G__36589,G__36590));
} else {
return cljs.core.reset_BANG_(valoric.canvas2d.browser.drag,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ox,oy], null));
}
} else {
return null;
}
});
valoric.canvas2d.browser.on_pointer_move = (function valoric$canvas2d$browser$on_pointer_move(e){
var temp__5804__auto__ = cljs.core.deref(valoric.canvas2d.browser.drag);
if(cljs.core.truth_(temp__5804__auto__)){
var vec__36591 = temp__5804__auto__;
var px = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36591,(0),null);
var py = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36591,(1),null);
var map__36594 = cljs.core.deref(valoric.canvas2d.browser.props_atom);
var map__36594__$1 = cljs.core.__destructure_map(map__36594);
var dispatch_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36594__$1,new cljs.core.Keyword(null,"dispatch!","dispatch!",-1927281664));
if(cljs.core.truth_(dispatch_BANG_)){
var ox = e.offsetX;
var oy = e.offsetY;
var G__36595_36652 = new cljs.core.Keyword("view","pan","view/pan",-302677187);
var G__36596_36653 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"dx","dx",-381796732),(ox - px),new cljs.core.Keyword(null,"dy","dy",1719547243),(oy - py)], null);
(dispatch_BANG_.cljs$core$IFn$_invoke$arity$2 ? dispatch_BANG_.cljs$core$IFn$_invoke$arity$2(G__36595_36652,G__36596_36653) : dispatch_BANG_.call(null,G__36595_36652,G__36596_36653));

return cljs.core.reset_BANG_(valoric.canvas2d.browser.drag,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ox,oy], null));
} else {
return null;
}
} else {
return null;
}
});
valoric.canvas2d.browser.on_wheel = (function valoric$canvas2d$browser$on_wheel(e){
var map__36597 = cljs.core.deref(valoric.canvas2d.browser.props_atom);
var map__36597__$1 = cljs.core.__destructure_map(map__36597);
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36597__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var dispatch_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36597__$1,new cljs.core.Keyword(null,"dispatch!","dispatch!",-1927281664));
if(cljs.core.truth_(dispatch_BANG_)){
e.preventDefault();

var G__36598 = new cljs.core.Keyword("view","zoom-at","view/zoom-at",-172956878);
var G__36599 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"px","px",281329899),e.offsetX,new cljs.core.Keyword(null,"py","py",1397985916),e.offsetY,new cljs.core.Keyword(null,"factor","factor",-2103172748),(((e.deltaY < (0)))?1.1:0.909)], null);
return (dispatch_BANG_.cljs$core$IFn$_invoke$arity$2 ? dispatch_BANG_.cljs$core$IFn$_invoke$arity$2(G__36598,G__36599) : dispatch_BANG_.call(null,G__36598,G__36599));
} else {
return null;
}
});
/**
 * The design stage (SPEC 03 §3): a canvas sized to its container; the
 *   scene is the current fold drawn through the camera. Props:
 *   {:frame :theme :camera :rt :dispatch! :on-size} — chrome state and the
 *   event table are the only inputs.
 */
valoric.canvas2d.browser.seat = (function valoric$canvas2d$browser$seat(props){
var cnode = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var last_size = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (this$){
var el = reagent.dom.dom_node(this$);
cljs.core.reset_BANG_(cnode,el);

el.addEventListener("wheel",valoric.canvas2d.browser.on_wheel,({"passive": false}));

valoric.canvas2d.browser.project_BANG_(el,cljs.core.deref(valoric.canvas2d.browser.props_atom));

valoric.canvas2d.browser.draw_scene_BANG_(el,cljs.core.deref(valoric.canvas2d.browser.props_atom));

var s = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),el.clientWidth,new cljs.core.Keyword(null,"h","h",1109658740),el.clientHeight], null);
cljs.core.reset_BANG_(last_size,s);

var temp__5804__auto__ = new cljs.core.Keyword(null,"on-size","on-size",1708786715).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.canvas2d.browser.props_atom));
if(cljs.core.truth_(temp__5804__auto__)){
var on_size = temp__5804__auto__;
return (on_size.cljs$core$IFn$_invoke$arity$1 ? on_size.cljs$core$IFn$_invoke$arity$1(s) : on_size.call(null,s));
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (_){
var el = cljs.core.deref(cnode);
if(cljs.core.truth_(el)){
valoric.canvas2d.browser.project_BANG_(el,cljs.core.deref(valoric.canvas2d.browser.props_atom));

valoric.canvas2d.browser.draw_scene_BANG_(el,cljs.core.deref(valoric.canvas2d.browser.props_atom));

var s = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),el.clientWidth,new cljs.core.Keyword(null,"h","h",1109658740),el.clientHeight], null);
if(cljs.core.truth_((function (){var and__5000__auto__ = new cljs.core.Keyword(null,"on-size","on-size",1708786715).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.canvas2d.browser.props_atom));
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(s,cljs.core.deref(last_size));
} else {
return and__5000__auto__;
}
})())){
cljs.core.reset_BANG_(last_size,s);

var fexpr__36600 = new cljs.core.Keyword(null,"on-size","on-size",1708786715).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.canvas2d.browser.props_atom));
return (fexpr__36600.cljs$core$IFn$_invoke$arity$1 ? fexpr__36600.cljs$core$IFn$_invoke$arity$1(s) : fexpr__36600.call(null,s));
} else {
return null;
}
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-will-unmount","component-will-unmount",-2058314698),(function (this$){
var el = reagent.dom.dom_node(this$);
return el.removeEventListener("wheel",valoric.canvas2d.browser.on_wheel);
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (p){
cljs.core.reset_BANG_(valoric.canvas2d.browser.props_atom,p);

return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"canvas","canvas",-1798817489),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"h-100%","h-100%",-973837158),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"select-none","select-none",1502161564)], 0)),new cljs.core.Keyword(null,"on-pointer-down","on-pointer-down",573334138),valoric.canvas2d.browser.on_pointer_down,new cljs.core.Keyword(null,"on-pointer-move","on-pointer-move",-775121695),valoric.canvas2d.browser.on_pointer_move,new cljs.core.Keyword(null,"on-pointer-up","on-pointer-up",385194000),(function (_){
return cljs.core.reset_BANG_(valoric.canvas2d.browser.drag,null);
}),new cljs.core.Keyword(null,"on-pointer-leave","on-pointer-leave",253985380),(function (_){
return cljs.core.reset_BANG_(valoric.canvas2d.browser.drag,null);
})], null)], null);
})], null));
});

//# sourceMappingURL=valoric.canvas2d.browser.js.map
