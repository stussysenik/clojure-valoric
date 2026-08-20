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
valoric.canvas2d.browser.paint_BANG_ = (function valoric$canvas2d$browser$paint_BANG_(ctx,p__6991){
var map__6992 = p__6991;
var map__6992__$1 = cljs.core.__destructure_map(map__6992);
var color = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6992__$1,new cljs.core.Keyword(null,"color","color",1011675173));
(ctx.fillStyle = color);

return (ctx.strokeStyle = color);
});
valoric.canvas2d.browser.path_BANG_ = (function valoric$canvas2d$browser$path_BANG_(ctx,p__6993){
var map__6994 = p__6993;
var map__6994__$1 = cljs.core.__destructure_map(map__6994);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6994__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6994__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6994__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6994__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var radius = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6994__$1,new cljs.core.Keyword(null,"radius","radius",-2073122258));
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
var seq__6995_7037 = cljs.core.seq(commands);
var chunk__6996_7038 = null;
var count__6997_7039 = (0);
var i__6998_7040 = (0);
while(true){
if((i__6998_7040 < count__6997_7039)){
var map__7009_7041 = chunk__6996_7038.cljs$core$IIndexed$_nth$arity$2(null,i__6998_7040);
var map__7009_7042__$1 = cljs.core.__destructure_map(map__7009_7041);
var command_7043 = map__7009_7042__$1;
var op_7044 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7009_7042__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var G__7010_7045 = op_7044;
var G__7010_7046__$1 = (((G__7010_7045 instanceof cljs.core.Keyword))?G__7010_7045.fqn:null);
switch (G__7010_7046__$1) {
case "fill-rect":
valoric.canvas2d.browser.paint_BANG_(ctx,command_7043);

valoric.canvas2d.browser.path_BANG_(ctx,command_7043);

ctx.fill();

break;
case "stroke-rect":
valoric.canvas2d.browser.paint_BANG_(ctx,command_7043);

ctx.strokeRect(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(command_7043),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(command_7043),new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(command_7043),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(command_7043));

break;
case "line":
(ctx.strokeStyle = new cljs.core.Keyword(null,"color","color",1011675173).cljs$core$IFn$_invoke$arity$1(command_7043));

(ctx.lineWidth = (1));

ctx.beginPath();

ctx.moveTo(new cljs.core.Keyword(null,"x1","x1",-1863922247).cljs$core$IFn$_invoke$arity$1(command_7043),new cljs.core.Keyword(null,"y1","y1",589123466).cljs$core$IFn$_invoke$arity$1(command_7043));

ctx.lineTo(new cljs.core.Keyword(null,"x2","x2",-1362513475).cljs$core$IFn$_invoke$arity$1(command_7043),new cljs.core.Keyword(null,"y2","y2",-718691301).cljs$core$IFn$_invoke$arity$1(command_7043));

ctx.stroke();

break;
case "text":
valoric.canvas2d.browser.paint_BANG_(ctx,command_7043);

(ctx.font = new cljs.core.Keyword(null,"font","font",-1506159249).cljs$core$IFn$_invoke$arity$1(command_7043));

(ctx.textBaseline = "middle");

(ctx.textAlign = (function (){var G__7011 = new cljs.core.Keyword(null,"align","align",1964212802).cljs$core$IFn$_invoke$arity$1(command_7043);
switch (G__7011) {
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

var map__7012_7049 = command_7043;
var map__7012_7050__$1 = cljs.core.__destructure_map(map__7012_7049);
var x_7051 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7012_7050__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y_7052 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7012_7050__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w_7053 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7012_7050__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h_7054 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7012_7050__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var tx_7055 = (function (){var G__7013 = new cljs.core.Keyword(null,"align","align",1964212802).cljs$core$IFn$_invoke$arity$1(command_7043);
switch (G__7013) {
case "center":
return (x_7051 + (w_7053 / (2)));

break;
case "right":
return (x_7051 + w_7053);

break;
default:
return x_7051;

}
})();
ctx.save();

ctx.beginPath();

ctx.rect(x_7051,y_7052,w_7053,h_7054);

ctx.clip();

ctx.fillText(new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(command_7043),tx_7055,y_7052);

ctx.restore();

break;
case "image":

break;
default:
throw (new Error(["unsupported canvas command: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(op_7044)].join('')));

}


var G__7057 = seq__6995_7037;
var G__7058 = chunk__6996_7038;
var G__7059 = count__6997_7039;
var G__7060 = (i__6998_7040 + (1));
seq__6995_7037 = G__7057;
chunk__6996_7038 = G__7058;
count__6997_7039 = G__7059;
i__6998_7040 = G__7060;
continue;
} else {
var temp__5804__auto___7061 = cljs.core.seq(seq__6995_7037);
if(temp__5804__auto___7061){
var seq__6995_7062__$1 = temp__5804__auto___7061;
if(cljs.core.chunked_seq_QMARK_(seq__6995_7062__$1)){
var c__5525__auto___7063 = cljs.core.chunk_first(seq__6995_7062__$1);
var G__7064 = cljs.core.chunk_rest(seq__6995_7062__$1);
var G__7065 = c__5525__auto___7063;
var G__7066 = cljs.core.count(c__5525__auto___7063);
var G__7067 = (0);
seq__6995_7037 = G__7064;
chunk__6996_7038 = G__7065;
count__6997_7039 = G__7066;
i__6998_7040 = G__7067;
continue;
} else {
var map__7014_7068 = cljs.core.first(seq__6995_7062__$1);
var map__7014_7069__$1 = cljs.core.__destructure_map(map__7014_7068);
var command_7070 = map__7014_7069__$1;
var op_7071 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7014_7069__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var G__7015_7072 = op_7071;
var G__7015_7073__$1 = (((G__7015_7072 instanceof cljs.core.Keyword))?G__7015_7072.fqn:null);
switch (G__7015_7073__$1) {
case "fill-rect":
valoric.canvas2d.browser.paint_BANG_(ctx,command_7070);

valoric.canvas2d.browser.path_BANG_(ctx,command_7070);

ctx.fill();

break;
case "stroke-rect":
valoric.canvas2d.browser.paint_BANG_(ctx,command_7070);

ctx.strokeRect(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(command_7070),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(command_7070),new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(command_7070),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(command_7070));

break;
case "line":
(ctx.strokeStyle = new cljs.core.Keyword(null,"color","color",1011675173).cljs$core$IFn$_invoke$arity$1(command_7070));

(ctx.lineWidth = (1));

ctx.beginPath();

ctx.moveTo(new cljs.core.Keyword(null,"x1","x1",-1863922247).cljs$core$IFn$_invoke$arity$1(command_7070),new cljs.core.Keyword(null,"y1","y1",589123466).cljs$core$IFn$_invoke$arity$1(command_7070));

ctx.lineTo(new cljs.core.Keyword(null,"x2","x2",-1362513475).cljs$core$IFn$_invoke$arity$1(command_7070),new cljs.core.Keyword(null,"y2","y2",-718691301).cljs$core$IFn$_invoke$arity$1(command_7070));

ctx.stroke();

break;
case "text":
valoric.canvas2d.browser.paint_BANG_(ctx,command_7070);

(ctx.font = new cljs.core.Keyword(null,"font","font",-1506159249).cljs$core$IFn$_invoke$arity$1(command_7070));

(ctx.textBaseline = "middle");

(ctx.textAlign = (function (){var G__7016 = new cljs.core.Keyword(null,"align","align",1964212802).cljs$core$IFn$_invoke$arity$1(command_7070);
switch (G__7016) {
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

var map__7017_7076 = command_7070;
var map__7017_7077__$1 = cljs.core.__destructure_map(map__7017_7076);
var x_7078 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7017_7077__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y_7079 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7017_7077__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w_7080 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7017_7077__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h_7081 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7017_7077__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var tx_7082 = (function (){var G__7018 = new cljs.core.Keyword(null,"align","align",1964212802).cljs$core$IFn$_invoke$arity$1(command_7070);
switch (G__7018) {
case "center":
return (x_7078 + (w_7080 / (2)));

break;
case "right":
return (x_7078 + w_7080);

break;
default:
return x_7078;

}
})();
ctx.save();

ctx.beginPath();

ctx.rect(x_7078,y_7079,w_7080,h_7081);

ctx.clip();

ctx.fillText(new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(command_7070),tx_7082,y_7079);

ctx.restore();

break;
case "image":

break;
default:
throw (new Error(["unsupported canvas command: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(op_7071)].join('')));

}


var G__7084 = cljs.core.next(seq__6995_7062__$1);
var G__7085 = null;
var G__7086 = (0);
var G__7087 = (0);
seq__6995_7037 = G__7084;
chunk__6996_7038 = G__7085;
count__6997_7039 = G__7086;
i__6998_7040 = G__7087;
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
valoric.canvas2d.browser.project_BANG_ = (function valoric$canvas2d$browser$project_BANG_(el,p__7019){
var map__7020 = p__7019;
var map__7020__$1 = cljs.core.__destructure_map(map__7020);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7020__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var theme = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7020__$1,new cljs.core.Keyword(null,"theme","theme",-1247880880));
var rt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7020__$1,new cljs.core.Keyword(null,"rt","rt",623480692));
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
valoric.canvas2d.browser.draw_scene_BANG_ = (function valoric$canvas2d$browser$draw_scene_BANG_(el,p__7021){
var map__7022 = p__7021;
var map__7022__$1 = cljs.core.__destructure_map(map__7022);
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7022__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var theme = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7022__$1,new cljs.core.Keyword(null,"theme","theme",-1247880880));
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

var map__7023 = camera;
var map__7023__$1 = cljs.core.__destructure_map(map__7023);
var pan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7023__$1,new cljs.core.Keyword(null,"pan","pan",-307712792));
var zoom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7023__$1,new cljs.core.Keyword(null,"zoom","zoom",-1827487038));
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
var map__7024 = cljs.core.deref(valoric.canvas2d.browser.props_atom);
var map__7024__$1 = cljs.core.__destructure_map(map__7024);
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7024__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var dispatch_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7024__$1,new cljs.core.Keyword(null,"dispatch!","dispatch!",-1927281664));
if(cljs.core.truth_(dispatch_BANG_)){
var ox = e.offsetX;
var oy = e.offsetY;
var hit = valoric.canvas.hit_test(cljs.core.deref(valoric.canvas2d.browser.scene_atom),valoric.camera.scene_of(camera,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ox,oy], null)));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(hit,"k"),"button")){
var G__7025 = new cljs.core.Keyword("run","press","run/press",-1963208266);
var G__7026 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(hit,"id");
return (dispatch_BANG_.cljs$core$IFn$_invoke$arity$2 ? dispatch_BANG_.cljs$core$IFn$_invoke$arity$2(G__7025,G__7026) : dispatch_BANG_.call(null,G__7025,G__7026));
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
var vec__7027 = temp__5804__auto__;
var px = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7027,(0),null);
var py = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7027,(1),null);
var map__7030 = cljs.core.deref(valoric.canvas2d.browser.props_atom);
var map__7030__$1 = cljs.core.__destructure_map(map__7030);
var dispatch_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7030__$1,new cljs.core.Keyword(null,"dispatch!","dispatch!",-1927281664));
if(cljs.core.truth_(dispatch_BANG_)){
var ox = e.offsetX;
var oy = e.offsetY;
var G__7031_7089 = new cljs.core.Keyword("view","pan","view/pan",-302677187);
var G__7032_7090 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"dx","dx",-381796732),(ox - px),new cljs.core.Keyword(null,"dy","dy",1719547243),(oy - py)], null);
(dispatch_BANG_.cljs$core$IFn$_invoke$arity$2 ? dispatch_BANG_.cljs$core$IFn$_invoke$arity$2(G__7031_7089,G__7032_7090) : dispatch_BANG_.call(null,G__7031_7089,G__7032_7090));

return cljs.core.reset_BANG_(valoric.canvas2d.browser.drag,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ox,oy], null));
} else {
return null;
}
} else {
return null;
}
});
valoric.canvas2d.browser.on_wheel = (function valoric$canvas2d$browser$on_wheel(e){
var map__7033 = cljs.core.deref(valoric.canvas2d.browser.props_atom);
var map__7033__$1 = cljs.core.__destructure_map(map__7033);
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7033__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var dispatch_BANG_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7033__$1,new cljs.core.Keyword(null,"dispatch!","dispatch!",-1927281664));
if(cljs.core.truth_(dispatch_BANG_)){
e.preventDefault();

var G__7034 = new cljs.core.Keyword("view","zoom-at","view/zoom-at",-172956878);
var G__7035 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"px","px",281329899),e.offsetX,new cljs.core.Keyword(null,"py","py",1397985916),e.offsetY,new cljs.core.Keyword(null,"factor","factor",-2103172748),(((e.deltaY < (0)))?1.1:0.909)], null);
return (dispatch_BANG_.cljs$core$IFn$_invoke$arity$2 ? dispatch_BANG_.cljs$core$IFn$_invoke$arity$2(G__7034,G__7035) : dispatch_BANG_.call(null,G__7034,G__7035));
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

var fexpr__7036 = new cljs.core.Keyword(null,"on-size","on-size",1708786715).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.canvas2d.browser.props_atom));
return (fexpr__7036.cljs$core$IFn$_invoke$arity$1 ? fexpr__7036.cljs$core$IFn$_invoke$arity$1(s) : fexpr__7036.call(null,s));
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
