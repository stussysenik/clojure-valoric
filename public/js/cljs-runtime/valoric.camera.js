goog.provide('valoric.camera');
valoric.camera.min_zoom = (250);
valoric.camera.max_zoom = (2000);
valoric.camera.default_camera = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pan","pan",-307712792),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(0)], null),new cljs.core.Keyword(null,"zoom","zoom",-1827487038),(1000)], null);
/**
 * The closed legal range: per-mille int in [250…2000].
 */
valoric.camera.clamp_zoom = (function valoric$camera$clamp_zoom(z){
var x__5087__auto__ = valoric.camera.min_zoom;
var y__5088__auto__ = (function (){var x__5090__auto__ = valoric.camera.max_zoom;
var y__5091__auto__ = z;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
});
/**
 * The device px of a scene point: screen = scene · z/1000 + pan.
 */
valoric.camera.screen_of = (function valoric$camera$screen_of(p__22480,p__22481){
var map__22482 = p__22480;
var map__22482__$1 = cljs.core.__destructure_map(map__22482);
var pan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22482__$1,new cljs.core.Keyword(null,"pan","pan",-307712792));
var zoom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22482__$1,new cljs.core.Keyword(null,"zoom","zoom",-1827487038));
var vec__22483 = p__22481;
var sx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22483,(0),null);
var sy = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22483,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(pan,(0)) + ((sx * zoom) / 1000.0)),(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(pan,(1)) + ((sy * zoom) / 1000.0))], null);
});
/**
 * The scene point under a device point: scene = (screen − pan) · 1000/z.
 */
valoric.camera.scene_of = (function valoric$camera$scene_of(p__22486,p__22487){
var map__22488 = p__22486;
var map__22488__$1 = cljs.core.__destructure_map(map__22488);
var pan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22488__$1,new cljs.core.Keyword(null,"pan","pan",-307712792));
var zoom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22488__$1,new cljs.core.Keyword(null,"zoom","zoom",-1827487038));
var vec__22489 = p__22487;
var dx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22489,(0),null);
var dy = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22489,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((dx - cljs.core.nth.cljs$core$IFn$_invoke$arity$2(pan,(0))) * (1000.0 / zoom)),((dy - cljs.core.nth.cljs$core$IFn$_invoke$arity$2(pan,(1))) * (1000.0 / zoom))], null);
});
valoric.camera.rnd = (function valoric$camera$rnd(x){
return Math.round(x);
});
/**
 * Anchored zoom (SPEC 03 §4): the scene point under the pointer is
 *   invariant. factor is a multiplier (1.1 = +10%). The new pan is chosen so
 *   the pointer's scene point maps back to the same device point. The zoom is
 *   an integer per-mille and the pan rounds to whole device px, so the
 *   equation holds to under one device pixel — the gate asserts it. At the
 *   clamp bounds the camera is returned unchanged (pan included).
 */
valoric.camera.zoom_at = (function valoric$camera$zoom_at(p__22492,p__22493,factor){
var map__22494 = p__22492;
var map__22494__$1 = cljs.core.__destructure_map(map__22494);
var cam = map__22494__$1;
var pan = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22494__$1,new cljs.core.Keyword(null,"pan","pan",-307712792));
var zoom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22494__$1,new cljs.core.Keyword(null,"zoom","zoom",-1827487038));
var vec__22495 = p__22493;
var px = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22495,(0),null);
var py = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22495,(1),null);
var z2 = valoric.camera.clamp_zoom(valoric.camera.rnd((zoom * factor)));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(z2,zoom)){
return cam;
} else {
var sx = ((px - cljs.core.nth.cljs$core$IFn$_invoke$arity$2(pan,(0))) * (1000.0 / zoom));
var sy = ((py - cljs.core.nth.cljs$core$IFn$_invoke$arity$2(pan,(1))) * (1000.0 / zoom));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pan","pan",-307712792),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.camera.rnd((px - ((sx * z2) / 1000.0))),valoric.camera.rnd((py - ((sy * z2) / 1000.0)))], null),new cljs.core.Keyword(null,"zoom","zoom",-1827487038),z2], null);
}
});

//# sourceMappingURL=valoric.camera.js.map
