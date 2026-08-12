goog.provide('shadow.remote.runtime.tap_support');
shadow.remote.runtime.tap_support.tap_subscribe = (function shadow$remote$runtime$tap_support$tap_subscribe(p__17303,p__17304){
var map__17305 = p__17303;
var map__17305__$1 = cljs.core.__destructure_map(map__17305);
var svc = map__17305__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17305__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17305__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17305__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__17306 = p__17304;
var map__17306__$1 = cljs.core.__destructure_map(map__17306);
var msg = map__17306__$1;
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17306__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var summary = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17306__$1,new cljs.core.Keyword(null,"summary","summary",380847952));
var history__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17306__$1,new cljs.core.Keyword(null,"history","history",-247395220));
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__17306__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(subs_ref,cljs.core.assoc,from,msg);

if(cljs.core.truth_(history__$1)){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-subscribed","tap-subscribed",-1882247432),new cljs.core.Keyword(null,"history","history",-247395220),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (oid){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"oid","oid",-768692334),oid,new cljs.core.Keyword(null,"summary","summary",380847952),shadow.remote.runtime.obj_support.obj_describe_STAR_(obj_support,oid)], null);
}),shadow.remote.runtime.obj_support.get_tap_history(obj_support,num)))], null));
} else {
return null;
}
});
shadow.remote.runtime.tap_support.tap_unsubscribe = (function shadow$remote$runtime$tap_support$tap_unsubscribe(p__17311,p__17312){
var map__17313 = p__17311;
var map__17313__$1 = cljs.core.__destructure_map(map__17313);
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17313__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var map__17314 = p__17312;
var map__17314__$1 = cljs.core.__destructure_map(map__17314);
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17314__$1,new cljs.core.Keyword(null,"from","from",1815293044));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,from);
});
shadow.remote.runtime.tap_support.request_tap_history = (function shadow$remote$runtime$tap_support$request_tap_history(p__17319,p__17320){
var map__17321 = p__17319;
var map__17321__$1 = cljs.core.__destructure_map(map__17321);
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17321__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17321__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__17322 = p__17320;
var map__17322__$1 = cljs.core.__destructure_map(map__17322);
var msg = map__17322__$1;
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__17322__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
var tap_ids = shadow.remote.runtime.obj_support.get_tap_history(obj_support,num);
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-history","tap-history",-282803347),new cljs.core.Keyword(null,"oids","oids",-1580877688),tap_ids], null));
});
shadow.remote.runtime.tap_support.tool_disconnect = (function shadow$remote$runtime$tap_support$tool_disconnect(p__17325,tid){
var map__17326 = p__17325;
var map__17326__$1 = cljs.core.__destructure_map(map__17326);
var svc = map__17326__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17326__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,tid);
});
shadow.remote.runtime.tap_support.start = (function shadow$remote$runtime$tap_support$start(runtime,obj_support){
var subs_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var tap_fn = (function shadow$remote$runtime$tap_support$start_$_runtime_tap(obj){
if((!((obj == null)))){
var oid = shadow.remote.runtime.obj_support.register(obj_support,obj,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"from","from",1815293044),new cljs.core.Keyword(null,"tap","tap",-1086702463)], null));
var seq__17336 = cljs.core.seq(cljs.core.deref(subs_ref));
var chunk__17337 = null;
var count__17338 = (0);
var i__17339 = (0);
while(true){
if((i__17339 < count__17338)){
var vec__17357 = chunk__17337.cljs$core$IIndexed$_nth$arity$2(null,i__17339);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17357,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17357,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__17371 = seq__17336;
var G__17372 = chunk__17337;
var G__17373 = count__17338;
var G__17374 = (i__17339 + (1));
seq__17336 = G__17371;
chunk__17337 = G__17372;
count__17338 = G__17373;
i__17339 = G__17374;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__17336);
if(temp__5804__auto__){
var seq__17336__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__17336__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__17336__$1);
var G__17381 = cljs.core.chunk_rest(seq__17336__$1);
var G__17382 = c__5525__auto__;
var G__17383 = cljs.core.count(c__5525__auto__);
var G__17384 = (0);
seq__17336 = G__17381;
chunk__17337 = G__17382;
count__17338 = G__17383;
i__17339 = G__17384;
continue;
} else {
var vec__17361 = cljs.core.first(seq__17336__$1);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17361,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17361,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__17385 = cljs.core.next(seq__17336__$1);
var G__17386 = null;
var G__17387 = (0);
var G__17388 = (0);
seq__17336 = G__17385;
chunk__17337 = G__17386;
count__17338 = G__17387;
i__17339 = G__17388;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
});
var svc = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229),obj_support,new cljs.core.Keyword(null,"tap-fn","tap-fn",1573556461),tap_fn,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911),subs_ref], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tap-subscribe","tap-subscribe",411179050),(function (p1__17328_SHARP_){
return shadow.remote.runtime.tap_support.tap_subscribe(svc,p1__17328_SHARP_);
}),new cljs.core.Keyword(null,"tap-unsubscribe","tap-unsubscribe",1183890755),(function (p1__17329_SHARP_){
return shadow.remote.runtime.tap_support.tap_unsubscribe(svc,p1__17329_SHARP_);
}),new cljs.core.Keyword(null,"request-tap-history","request-tap-history",-670837812),(function (p1__17330_SHARP_){
return shadow.remote.runtime.tap_support.request_tap_history(svc,p1__17330_SHARP_);
})], null),new cljs.core.Keyword(null,"on-tool-disconnect","on-tool-disconnect",693464366),(function (p1__17331_SHARP_){
return shadow.remote.runtime.tap_support.tool_disconnect(svc,p1__17331_SHARP_);
})], null));

cljs.core.add_tap(tap_fn);

return svc;
});
shadow.remote.runtime.tap_support.stop = (function shadow$remote$runtime$tap_support$stop(p__17364){
var map__17365 = p__17364;
var map__17365__$1 = cljs.core.__destructure_map(map__17365);
var svc = map__17365__$1;
var tap_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17365__$1,new cljs.core.Keyword(null,"tap-fn","tap-fn",1573556461));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17365__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
cljs.core.remove_tap(tap_fn);

return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674));
});

//# sourceMappingURL=shadow.remote.runtime.tap_support.js.map
