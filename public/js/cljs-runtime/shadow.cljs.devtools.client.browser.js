goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___18469 = arguments.length;
var i__5727__auto___18470 = (0);
while(true){
if((i__5727__auto___18470 < len__5726__auto___18469)){
args__5732__auto__.push((arguments[i__5727__auto___18470]));

var G__18472 = (i__5727__auto___18470 + (1));
i__5727__auto___18470 = G__18472;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq17923){
var G__17924 = cljs.core.first(seq17923);
var seq17923__$1 = cljs.core.next(seq17923);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__17924,seq17923__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__17925 = cljs.core.seq(sources);
var chunk__17926 = null;
var count__17927 = (0);
var i__17928 = (0);
while(true){
if((i__17928 < count__17927)){
var map__17940 = chunk__17926.cljs$core$IIndexed$_nth$arity$2(null,i__17928);
var map__17940__$1 = cljs.core.__destructure_map(map__17940);
var src = map__17940__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17940__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17940__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17940__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17940__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e17945){var e_18484 = e17945;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_18484);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_18484.message)].join('')));
}

var G__18486 = seq__17925;
var G__18487 = chunk__17926;
var G__18488 = count__17927;
var G__18489 = (i__17928 + (1));
seq__17925 = G__18486;
chunk__17926 = G__18487;
count__17927 = G__18488;
i__17928 = G__18489;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__17925);
if(temp__5804__auto__){
var seq__17925__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__17925__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__17925__$1);
var G__18490 = cljs.core.chunk_rest(seq__17925__$1);
var G__18491 = c__5525__auto__;
var G__18492 = cljs.core.count(c__5525__auto__);
var G__18493 = (0);
seq__17925 = G__18490;
chunk__17926 = G__18491;
count__17927 = G__18492;
i__17928 = G__18493;
continue;
} else {
var map__17949 = cljs.core.first(seq__17925__$1);
var map__17949__$1 = cljs.core.__destructure_map(map__17949);
var src = map__17949__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17949__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17949__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17949__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17949__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e17953){var e_18494 = e17953;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_18494);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_18494.message)].join('')));
}

var G__18495 = cljs.core.next(seq__17925__$1);
var G__18496 = null;
var G__18497 = (0);
var G__18498 = (0);
seq__17925 = G__18495;
chunk__17926 = G__18496;
count__17927 = G__18497;
i__17928 = G__18498;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__17961 = cljs.core.seq(js_requires);
var chunk__17962 = null;
var count__17963 = (0);
var i__17964 = (0);
while(true){
if((i__17964 < count__17963)){
var js_ns = chunk__17962.cljs$core$IIndexed$_nth$arity$2(null,i__17964);
var require_str_18499 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_18499);


var G__18500 = seq__17961;
var G__18501 = chunk__17962;
var G__18502 = count__17963;
var G__18503 = (i__17964 + (1));
seq__17961 = G__18500;
chunk__17962 = G__18501;
count__17963 = G__18502;
i__17964 = G__18503;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__17961);
if(temp__5804__auto__){
var seq__17961__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__17961__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__17961__$1);
var G__18504 = cljs.core.chunk_rest(seq__17961__$1);
var G__18505 = c__5525__auto__;
var G__18506 = cljs.core.count(c__5525__auto__);
var G__18507 = (0);
seq__17961 = G__18504;
chunk__17962 = G__18505;
count__17963 = G__18506;
i__17964 = G__18507;
continue;
} else {
var js_ns = cljs.core.first(seq__17961__$1);
var require_str_18508 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_18508);


var G__18509 = cljs.core.next(seq__17961__$1);
var G__18510 = null;
var G__18511 = (0);
var G__18512 = (0);
seq__17961 = G__18509;
chunk__17962 = G__18510;
count__17963 = G__18511;
i__17964 = G__18512;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__17989){
var map__17991 = p__17989;
var map__17991__$1 = cljs.core.__destructure_map(map__17991);
var msg = map__17991__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17991__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17991__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__17994(s__17995){
return (new cljs.core.LazySeq(null,(function (){
var s__17995__$1 = s__17995;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17995__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var map__18003 = cljs.core.first(xs__6360__auto__);
var map__18003__$1 = cljs.core.__destructure_map(map__18003);
var src = map__18003__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18003__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18003__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__17995__$1,map__18003,map__18003__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__17991,map__17991__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__17994_$_iter__17996(s__17997){
return (new cljs.core.LazySeq(null,((function (s__17995__$1,map__18003,map__18003__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__17991,map__17991__$1,msg,info,reload_info){
return (function (){
var s__17997__$1 = s__17997;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__17997__$1);
if(temp__5804__auto____$1){
var s__17997__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__17997__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17997__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17999 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17998 = (0);
while(true){
if((i__17998 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__17998);
cljs.core.chunk_append(b__17999,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__18513 = (i__17998 + (1));
i__17998 = G__18513;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17999),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__17994_$_iter__17996(cljs.core.chunk_rest(s__17997__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17999),null);
}
} else {
var warning = cljs.core.first(s__17997__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__17994_$_iter__17996(cljs.core.rest(s__17997__$2)));
}
} else {
return null;
}
break;
}
});})(s__17995__$1,map__18003,map__18003__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__17991,map__17991__$1,msg,info,reload_info))
,null,null));
});})(s__17995__$1,map__18003,map__18003__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__17991,map__17991__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__17994(cljs.core.rest(s__17995__$1)));
} else {
var G__18514 = cljs.core.rest(s__17995__$1);
s__17995__$1 = G__18514;
continue;
}
} else {
var G__18515 = cljs.core.rest(s__17995__$1);
s__17995__$1 = G__18515;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__18018_18516 = cljs.core.seq(warnings);
var chunk__18019_18517 = null;
var count__18020_18518 = (0);
var i__18021_18519 = (0);
while(true){
if((i__18021_18519 < count__18020_18518)){
var map__18039_18520 = chunk__18019_18517.cljs$core$IIndexed$_nth$arity$2(null,i__18021_18519);
var map__18039_18521__$1 = cljs.core.__destructure_map(map__18039_18520);
var w_18522 = map__18039_18521__$1;
var msg_18523__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18039_18521__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_18524 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18039_18521__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_18525 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18039_18521__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_18526 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18039_18521__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_18526)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_18524),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_18525),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_18523__$1)].join(''));


var G__18527 = seq__18018_18516;
var G__18528 = chunk__18019_18517;
var G__18529 = count__18020_18518;
var G__18530 = (i__18021_18519 + (1));
seq__18018_18516 = G__18527;
chunk__18019_18517 = G__18528;
count__18020_18518 = G__18529;
i__18021_18519 = G__18530;
continue;
} else {
var temp__5804__auto___18531 = cljs.core.seq(seq__18018_18516);
if(temp__5804__auto___18531){
var seq__18018_18532__$1 = temp__5804__auto___18531;
if(cljs.core.chunked_seq_QMARK_(seq__18018_18532__$1)){
var c__5525__auto___18533 = cljs.core.chunk_first(seq__18018_18532__$1);
var G__18534 = cljs.core.chunk_rest(seq__18018_18532__$1);
var G__18535 = c__5525__auto___18533;
var G__18536 = cljs.core.count(c__5525__auto___18533);
var G__18537 = (0);
seq__18018_18516 = G__18534;
chunk__18019_18517 = G__18535;
count__18020_18518 = G__18536;
i__18021_18519 = G__18537;
continue;
} else {
var map__18050_18538 = cljs.core.first(seq__18018_18532__$1);
var map__18050_18539__$1 = cljs.core.__destructure_map(map__18050_18538);
var w_18540 = map__18050_18539__$1;
var msg_18541__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18050_18539__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_18542 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18050_18539__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_18543 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18050_18539__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_18544 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18050_18539__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_18544)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_18542),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_18543),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_18541__$1)].join(''));


var G__18545 = cljs.core.next(seq__18018_18532__$1);
var G__18546 = null;
var G__18547 = (0);
var G__18548 = (0);
seq__18018_18516 = G__18545;
chunk__18019_18517 = G__18546;
count__18020_18518 = G__18547;
i__18021_18519 = G__18548;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__17988_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__17988_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18076 = node_uri;
G__18076.setQuery(null);

G__18076.setPath(new$);

return G__18076;
})());
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__18083){
var map__18084 = p__18083;
var map__18084__$1 = cljs.core.__destructure_map(map__18084);
var msg = map__18084__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18084__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18084__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__18089 = cljs.core.seq(updates);
var chunk__18091 = null;
var count__18092 = (0);
var i__18093 = (0);
while(true){
if((i__18093 < count__18092)){
var path = chunk__18091.cljs$core$IIndexed$_nth$arity$2(null,i__18093);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__18285_18549 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__18289_18550 = null;
var count__18290_18551 = (0);
var i__18291_18552 = (0);
while(true){
if((i__18291_18552 < count__18290_18551)){
var node_18553 = chunk__18289_18550.cljs$core$IIndexed$_nth$arity$2(null,i__18291_18552);
if(cljs.core.not(node_18553.shadow$old)){
var path_match_18554 = shadow.cljs.devtools.client.browser.match_paths(node_18553.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18554)){
var new_link_18555 = (function (){var G__18332 = node_18553.cloneNode(true);
G__18332.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18554),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18332;
})();
(node_18553.shadow$old = true);

(new_link_18555.onload = ((function (seq__18285_18549,chunk__18289_18550,count__18290_18551,i__18291_18552,seq__18089,chunk__18091,count__18092,i__18093,new_link_18555,path_match_18554,node_18553,path,map__18084,map__18084__$1,msg,updates,reload_info){
return (function (e){
var seq__18333_18556 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18335_18557 = null;
var count__18336_18558 = (0);
var i__18337_18559 = (0);
while(true){
if((i__18337_18559 < count__18336_18558)){
var map__18341_18560 = chunk__18335_18557.cljs$core$IIndexed$_nth$arity$2(null,i__18337_18559);
var map__18341_18561__$1 = cljs.core.__destructure_map(map__18341_18560);
var task_18562 = map__18341_18561__$1;
var fn_str_18563 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18341_18561__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18564 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18341_18561__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18565 = goog.getObjectByName(fn_str_18563,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18564)].join(''));

(fn_obj_18565.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18565.cljs$core$IFn$_invoke$arity$2(path,new_link_18555) : fn_obj_18565.call(null,path,new_link_18555));


var G__18566 = seq__18333_18556;
var G__18567 = chunk__18335_18557;
var G__18568 = count__18336_18558;
var G__18569 = (i__18337_18559 + (1));
seq__18333_18556 = G__18566;
chunk__18335_18557 = G__18567;
count__18336_18558 = G__18568;
i__18337_18559 = G__18569;
continue;
} else {
var temp__5804__auto___18570 = cljs.core.seq(seq__18333_18556);
if(temp__5804__auto___18570){
var seq__18333_18571__$1 = temp__5804__auto___18570;
if(cljs.core.chunked_seq_QMARK_(seq__18333_18571__$1)){
var c__5525__auto___18572 = cljs.core.chunk_first(seq__18333_18571__$1);
var G__18573 = cljs.core.chunk_rest(seq__18333_18571__$1);
var G__18574 = c__5525__auto___18572;
var G__18575 = cljs.core.count(c__5525__auto___18572);
var G__18576 = (0);
seq__18333_18556 = G__18573;
chunk__18335_18557 = G__18574;
count__18336_18558 = G__18575;
i__18337_18559 = G__18576;
continue;
} else {
var map__18342_18577 = cljs.core.first(seq__18333_18571__$1);
var map__18342_18578__$1 = cljs.core.__destructure_map(map__18342_18577);
var task_18579 = map__18342_18578__$1;
var fn_str_18580 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18342_18578__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18581 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18342_18578__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18582 = goog.getObjectByName(fn_str_18580,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18581)].join(''));

(fn_obj_18582.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18582.cljs$core$IFn$_invoke$arity$2(path,new_link_18555) : fn_obj_18582.call(null,path,new_link_18555));


var G__18583 = cljs.core.next(seq__18333_18571__$1);
var G__18584 = null;
var G__18585 = (0);
var G__18586 = (0);
seq__18333_18556 = G__18583;
chunk__18335_18557 = G__18584;
count__18336_18558 = G__18585;
i__18337_18559 = G__18586;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18553);
});})(seq__18285_18549,chunk__18289_18550,count__18290_18551,i__18291_18552,seq__18089,chunk__18091,count__18092,i__18093,new_link_18555,path_match_18554,node_18553,path,map__18084,map__18084__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18554], 0));

goog.dom.insertSiblingAfter(new_link_18555,node_18553);


var G__18587 = seq__18285_18549;
var G__18588 = chunk__18289_18550;
var G__18589 = count__18290_18551;
var G__18590 = (i__18291_18552 + (1));
seq__18285_18549 = G__18587;
chunk__18289_18550 = G__18588;
count__18290_18551 = G__18589;
i__18291_18552 = G__18590;
continue;
} else {
var G__18591 = seq__18285_18549;
var G__18592 = chunk__18289_18550;
var G__18593 = count__18290_18551;
var G__18594 = (i__18291_18552 + (1));
seq__18285_18549 = G__18591;
chunk__18289_18550 = G__18592;
count__18290_18551 = G__18593;
i__18291_18552 = G__18594;
continue;
}
} else {
var G__18595 = seq__18285_18549;
var G__18596 = chunk__18289_18550;
var G__18597 = count__18290_18551;
var G__18598 = (i__18291_18552 + (1));
seq__18285_18549 = G__18595;
chunk__18289_18550 = G__18596;
count__18290_18551 = G__18597;
i__18291_18552 = G__18598;
continue;
}
} else {
var temp__5804__auto___18599 = cljs.core.seq(seq__18285_18549);
if(temp__5804__auto___18599){
var seq__18285_18600__$1 = temp__5804__auto___18599;
if(cljs.core.chunked_seq_QMARK_(seq__18285_18600__$1)){
var c__5525__auto___18601 = cljs.core.chunk_first(seq__18285_18600__$1);
var G__18602 = cljs.core.chunk_rest(seq__18285_18600__$1);
var G__18603 = c__5525__auto___18601;
var G__18604 = cljs.core.count(c__5525__auto___18601);
var G__18605 = (0);
seq__18285_18549 = G__18602;
chunk__18289_18550 = G__18603;
count__18290_18551 = G__18604;
i__18291_18552 = G__18605;
continue;
} else {
var node_18606 = cljs.core.first(seq__18285_18600__$1);
if(cljs.core.not(node_18606.shadow$old)){
var path_match_18607 = shadow.cljs.devtools.client.browser.match_paths(node_18606.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18607)){
var new_link_18608 = (function (){var G__18343 = node_18606.cloneNode(true);
G__18343.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18607),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18343;
})();
(node_18606.shadow$old = true);

(new_link_18608.onload = ((function (seq__18285_18549,chunk__18289_18550,count__18290_18551,i__18291_18552,seq__18089,chunk__18091,count__18092,i__18093,new_link_18608,path_match_18607,node_18606,seq__18285_18600__$1,temp__5804__auto___18599,path,map__18084,map__18084__$1,msg,updates,reload_info){
return (function (e){
var seq__18344_18609 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18346_18610 = null;
var count__18347_18611 = (0);
var i__18348_18612 = (0);
while(true){
if((i__18348_18612 < count__18347_18611)){
var map__18352_18613 = chunk__18346_18610.cljs$core$IIndexed$_nth$arity$2(null,i__18348_18612);
var map__18352_18614__$1 = cljs.core.__destructure_map(map__18352_18613);
var task_18615 = map__18352_18614__$1;
var fn_str_18616 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18352_18614__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18617 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18352_18614__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18618 = goog.getObjectByName(fn_str_18616,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18617)].join(''));

(fn_obj_18618.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18618.cljs$core$IFn$_invoke$arity$2(path,new_link_18608) : fn_obj_18618.call(null,path,new_link_18608));


var G__18619 = seq__18344_18609;
var G__18620 = chunk__18346_18610;
var G__18621 = count__18347_18611;
var G__18622 = (i__18348_18612 + (1));
seq__18344_18609 = G__18619;
chunk__18346_18610 = G__18620;
count__18347_18611 = G__18621;
i__18348_18612 = G__18622;
continue;
} else {
var temp__5804__auto___18623__$1 = cljs.core.seq(seq__18344_18609);
if(temp__5804__auto___18623__$1){
var seq__18344_18624__$1 = temp__5804__auto___18623__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18344_18624__$1)){
var c__5525__auto___18625 = cljs.core.chunk_first(seq__18344_18624__$1);
var G__18626 = cljs.core.chunk_rest(seq__18344_18624__$1);
var G__18627 = c__5525__auto___18625;
var G__18628 = cljs.core.count(c__5525__auto___18625);
var G__18629 = (0);
seq__18344_18609 = G__18626;
chunk__18346_18610 = G__18627;
count__18347_18611 = G__18628;
i__18348_18612 = G__18629;
continue;
} else {
var map__18353_18630 = cljs.core.first(seq__18344_18624__$1);
var map__18353_18631__$1 = cljs.core.__destructure_map(map__18353_18630);
var task_18632 = map__18353_18631__$1;
var fn_str_18633 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18353_18631__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18634 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18353_18631__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18635 = goog.getObjectByName(fn_str_18633,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18634)].join(''));

(fn_obj_18635.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18635.cljs$core$IFn$_invoke$arity$2(path,new_link_18608) : fn_obj_18635.call(null,path,new_link_18608));


var G__18636 = cljs.core.next(seq__18344_18624__$1);
var G__18637 = null;
var G__18638 = (0);
var G__18639 = (0);
seq__18344_18609 = G__18636;
chunk__18346_18610 = G__18637;
count__18347_18611 = G__18638;
i__18348_18612 = G__18639;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18606);
});})(seq__18285_18549,chunk__18289_18550,count__18290_18551,i__18291_18552,seq__18089,chunk__18091,count__18092,i__18093,new_link_18608,path_match_18607,node_18606,seq__18285_18600__$1,temp__5804__auto___18599,path,map__18084,map__18084__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18607], 0));

goog.dom.insertSiblingAfter(new_link_18608,node_18606);


var G__18640 = cljs.core.next(seq__18285_18600__$1);
var G__18641 = null;
var G__18642 = (0);
var G__18643 = (0);
seq__18285_18549 = G__18640;
chunk__18289_18550 = G__18641;
count__18290_18551 = G__18642;
i__18291_18552 = G__18643;
continue;
} else {
var G__18644 = cljs.core.next(seq__18285_18600__$1);
var G__18645 = null;
var G__18646 = (0);
var G__18647 = (0);
seq__18285_18549 = G__18644;
chunk__18289_18550 = G__18645;
count__18290_18551 = G__18646;
i__18291_18552 = G__18647;
continue;
}
} else {
var G__18648 = cljs.core.next(seq__18285_18600__$1);
var G__18649 = null;
var G__18650 = (0);
var G__18651 = (0);
seq__18285_18549 = G__18648;
chunk__18289_18550 = G__18649;
count__18290_18551 = G__18650;
i__18291_18552 = G__18651;
continue;
}
}
} else {
}
}
break;
}


var G__18652 = seq__18089;
var G__18653 = chunk__18091;
var G__18654 = count__18092;
var G__18655 = (i__18093 + (1));
seq__18089 = G__18652;
chunk__18091 = G__18653;
count__18092 = G__18654;
i__18093 = G__18655;
continue;
} else {
var G__18656 = seq__18089;
var G__18657 = chunk__18091;
var G__18658 = count__18092;
var G__18659 = (i__18093 + (1));
seq__18089 = G__18656;
chunk__18091 = G__18657;
count__18092 = G__18658;
i__18093 = G__18659;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18089);
if(temp__5804__auto__){
var seq__18089__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18089__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18089__$1);
var G__18660 = cljs.core.chunk_rest(seq__18089__$1);
var G__18661 = c__5525__auto__;
var G__18662 = cljs.core.count(c__5525__auto__);
var G__18663 = (0);
seq__18089 = G__18660;
chunk__18091 = G__18661;
count__18092 = G__18662;
i__18093 = G__18663;
continue;
} else {
var path = cljs.core.first(seq__18089__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__18354_18664 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__18358_18665 = null;
var count__18359_18666 = (0);
var i__18360_18667 = (0);
while(true){
if((i__18360_18667 < count__18359_18666)){
var node_18668 = chunk__18358_18665.cljs$core$IIndexed$_nth$arity$2(null,i__18360_18667);
if(cljs.core.not(node_18668.shadow$old)){
var path_match_18669 = shadow.cljs.devtools.client.browser.match_paths(node_18668.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18669)){
var new_link_18670 = (function (){var G__18408 = node_18668.cloneNode(true);
G__18408.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18669),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18408;
})();
(node_18668.shadow$old = true);

(new_link_18670.onload = ((function (seq__18354_18664,chunk__18358_18665,count__18359_18666,i__18360_18667,seq__18089,chunk__18091,count__18092,i__18093,new_link_18670,path_match_18669,node_18668,path,seq__18089__$1,temp__5804__auto__,map__18084,map__18084__$1,msg,updates,reload_info){
return (function (e){
var seq__18409_18671 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18411_18672 = null;
var count__18412_18673 = (0);
var i__18413_18674 = (0);
while(true){
if((i__18413_18674 < count__18412_18673)){
var map__18417_18675 = chunk__18411_18672.cljs$core$IIndexed$_nth$arity$2(null,i__18413_18674);
var map__18417_18676__$1 = cljs.core.__destructure_map(map__18417_18675);
var task_18677 = map__18417_18676__$1;
var fn_str_18678 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18417_18676__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18679 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18417_18676__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18680 = goog.getObjectByName(fn_str_18678,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18679)].join(''));

(fn_obj_18680.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18680.cljs$core$IFn$_invoke$arity$2(path,new_link_18670) : fn_obj_18680.call(null,path,new_link_18670));


var G__18681 = seq__18409_18671;
var G__18682 = chunk__18411_18672;
var G__18683 = count__18412_18673;
var G__18684 = (i__18413_18674 + (1));
seq__18409_18671 = G__18681;
chunk__18411_18672 = G__18682;
count__18412_18673 = G__18683;
i__18413_18674 = G__18684;
continue;
} else {
var temp__5804__auto___18685__$1 = cljs.core.seq(seq__18409_18671);
if(temp__5804__auto___18685__$1){
var seq__18409_18686__$1 = temp__5804__auto___18685__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18409_18686__$1)){
var c__5525__auto___18687 = cljs.core.chunk_first(seq__18409_18686__$1);
var G__18688 = cljs.core.chunk_rest(seq__18409_18686__$1);
var G__18689 = c__5525__auto___18687;
var G__18690 = cljs.core.count(c__5525__auto___18687);
var G__18691 = (0);
seq__18409_18671 = G__18688;
chunk__18411_18672 = G__18689;
count__18412_18673 = G__18690;
i__18413_18674 = G__18691;
continue;
} else {
var map__18418_18692 = cljs.core.first(seq__18409_18686__$1);
var map__18418_18693__$1 = cljs.core.__destructure_map(map__18418_18692);
var task_18694 = map__18418_18693__$1;
var fn_str_18695 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18418_18693__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18696 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18418_18693__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18697 = goog.getObjectByName(fn_str_18695,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18696)].join(''));

(fn_obj_18697.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18697.cljs$core$IFn$_invoke$arity$2(path,new_link_18670) : fn_obj_18697.call(null,path,new_link_18670));


var G__18698 = cljs.core.next(seq__18409_18686__$1);
var G__18699 = null;
var G__18700 = (0);
var G__18701 = (0);
seq__18409_18671 = G__18698;
chunk__18411_18672 = G__18699;
count__18412_18673 = G__18700;
i__18413_18674 = G__18701;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18668);
});})(seq__18354_18664,chunk__18358_18665,count__18359_18666,i__18360_18667,seq__18089,chunk__18091,count__18092,i__18093,new_link_18670,path_match_18669,node_18668,path,seq__18089__$1,temp__5804__auto__,map__18084,map__18084__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18669], 0));

goog.dom.insertSiblingAfter(new_link_18670,node_18668);


var G__18702 = seq__18354_18664;
var G__18703 = chunk__18358_18665;
var G__18704 = count__18359_18666;
var G__18705 = (i__18360_18667 + (1));
seq__18354_18664 = G__18702;
chunk__18358_18665 = G__18703;
count__18359_18666 = G__18704;
i__18360_18667 = G__18705;
continue;
} else {
var G__18706 = seq__18354_18664;
var G__18707 = chunk__18358_18665;
var G__18708 = count__18359_18666;
var G__18709 = (i__18360_18667 + (1));
seq__18354_18664 = G__18706;
chunk__18358_18665 = G__18707;
count__18359_18666 = G__18708;
i__18360_18667 = G__18709;
continue;
}
} else {
var G__18710 = seq__18354_18664;
var G__18711 = chunk__18358_18665;
var G__18712 = count__18359_18666;
var G__18713 = (i__18360_18667 + (1));
seq__18354_18664 = G__18710;
chunk__18358_18665 = G__18711;
count__18359_18666 = G__18712;
i__18360_18667 = G__18713;
continue;
}
} else {
var temp__5804__auto___18714__$1 = cljs.core.seq(seq__18354_18664);
if(temp__5804__auto___18714__$1){
var seq__18354_18715__$1 = temp__5804__auto___18714__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18354_18715__$1)){
var c__5525__auto___18716 = cljs.core.chunk_first(seq__18354_18715__$1);
var G__18717 = cljs.core.chunk_rest(seq__18354_18715__$1);
var G__18718 = c__5525__auto___18716;
var G__18719 = cljs.core.count(c__5525__auto___18716);
var G__18720 = (0);
seq__18354_18664 = G__18717;
chunk__18358_18665 = G__18718;
count__18359_18666 = G__18719;
i__18360_18667 = G__18720;
continue;
} else {
var node_18721 = cljs.core.first(seq__18354_18715__$1);
if(cljs.core.not(node_18721.shadow$old)){
var path_match_18722 = shadow.cljs.devtools.client.browser.match_paths(node_18721.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18722)){
var new_link_18723 = (function (){var G__18419 = node_18721.cloneNode(true);
G__18419.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18722),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18419;
})();
(node_18721.shadow$old = true);

(new_link_18723.onload = ((function (seq__18354_18664,chunk__18358_18665,count__18359_18666,i__18360_18667,seq__18089,chunk__18091,count__18092,i__18093,new_link_18723,path_match_18722,node_18721,seq__18354_18715__$1,temp__5804__auto___18714__$1,path,seq__18089__$1,temp__5804__auto__,map__18084,map__18084__$1,msg,updates,reload_info){
return (function (e){
var seq__18420_18724 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18422_18725 = null;
var count__18423_18726 = (0);
var i__18424_18727 = (0);
while(true){
if((i__18424_18727 < count__18423_18726)){
var map__18428_18728 = chunk__18422_18725.cljs$core$IIndexed$_nth$arity$2(null,i__18424_18727);
var map__18428_18729__$1 = cljs.core.__destructure_map(map__18428_18728);
var task_18730 = map__18428_18729__$1;
var fn_str_18731 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18428_18729__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18732 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18428_18729__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18733 = goog.getObjectByName(fn_str_18731,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18732)].join(''));

(fn_obj_18733.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18733.cljs$core$IFn$_invoke$arity$2(path,new_link_18723) : fn_obj_18733.call(null,path,new_link_18723));


var G__18734 = seq__18420_18724;
var G__18735 = chunk__18422_18725;
var G__18736 = count__18423_18726;
var G__18737 = (i__18424_18727 + (1));
seq__18420_18724 = G__18734;
chunk__18422_18725 = G__18735;
count__18423_18726 = G__18736;
i__18424_18727 = G__18737;
continue;
} else {
var temp__5804__auto___18738__$2 = cljs.core.seq(seq__18420_18724);
if(temp__5804__auto___18738__$2){
var seq__18420_18739__$1 = temp__5804__auto___18738__$2;
if(cljs.core.chunked_seq_QMARK_(seq__18420_18739__$1)){
var c__5525__auto___18740 = cljs.core.chunk_first(seq__18420_18739__$1);
var G__18741 = cljs.core.chunk_rest(seq__18420_18739__$1);
var G__18742 = c__5525__auto___18740;
var G__18743 = cljs.core.count(c__5525__auto___18740);
var G__18744 = (0);
seq__18420_18724 = G__18741;
chunk__18422_18725 = G__18742;
count__18423_18726 = G__18743;
i__18424_18727 = G__18744;
continue;
} else {
var map__18429_18745 = cljs.core.first(seq__18420_18739__$1);
var map__18429_18746__$1 = cljs.core.__destructure_map(map__18429_18745);
var task_18747 = map__18429_18746__$1;
var fn_str_18748 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18429_18746__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18749 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18429_18746__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18750 = goog.getObjectByName(fn_str_18748,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18749)].join(''));

(fn_obj_18750.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18750.cljs$core$IFn$_invoke$arity$2(path,new_link_18723) : fn_obj_18750.call(null,path,new_link_18723));


var G__18751 = cljs.core.next(seq__18420_18739__$1);
var G__18752 = null;
var G__18753 = (0);
var G__18754 = (0);
seq__18420_18724 = G__18751;
chunk__18422_18725 = G__18752;
count__18423_18726 = G__18753;
i__18424_18727 = G__18754;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18721);
});})(seq__18354_18664,chunk__18358_18665,count__18359_18666,i__18360_18667,seq__18089,chunk__18091,count__18092,i__18093,new_link_18723,path_match_18722,node_18721,seq__18354_18715__$1,temp__5804__auto___18714__$1,path,seq__18089__$1,temp__5804__auto__,map__18084,map__18084__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18722], 0));

goog.dom.insertSiblingAfter(new_link_18723,node_18721);


var G__18755 = cljs.core.next(seq__18354_18715__$1);
var G__18756 = null;
var G__18757 = (0);
var G__18758 = (0);
seq__18354_18664 = G__18755;
chunk__18358_18665 = G__18756;
count__18359_18666 = G__18757;
i__18360_18667 = G__18758;
continue;
} else {
var G__18759 = cljs.core.next(seq__18354_18715__$1);
var G__18760 = null;
var G__18761 = (0);
var G__18762 = (0);
seq__18354_18664 = G__18759;
chunk__18358_18665 = G__18760;
count__18359_18666 = G__18761;
i__18360_18667 = G__18762;
continue;
}
} else {
var G__18763 = cljs.core.next(seq__18354_18715__$1);
var G__18764 = null;
var G__18765 = (0);
var G__18766 = (0);
seq__18354_18664 = G__18763;
chunk__18358_18665 = G__18764;
count__18359_18666 = G__18765;
i__18360_18667 = G__18766;
continue;
}
}
} else {
}
}
break;
}


var G__18767 = cljs.core.next(seq__18089__$1);
var G__18768 = null;
var G__18769 = (0);
var G__18770 = (0);
seq__18089 = G__18767;
chunk__18091 = G__18768;
count__18092 = G__18769;
i__18093 = G__18770;
continue;
} else {
var G__18771 = cljs.core.next(seq__18089__$1);
var G__18772 = null;
var G__18773 = (0);
var G__18774 = (0);
seq__18089 = G__18771;
chunk__18091 = G__18772;
count__18092 = G__18773;
i__18093 = G__18774;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__18431 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__18431) : success.call(null,G__18431));
}catch (e18430){var e = e18430;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__18432,success,fail){
var map__18433 = p__18432;
var map__18433__$1 = cljs.core.__destructure_map(map__18433);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18433__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__18435 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__18435) : success.call(null,G__18435));
}catch (e18434){var e = e18434;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__18436,done,error){
var map__18437 = p__18436;
var map__18437__$1 = cljs.core.__destructure_map(map__18437);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18437__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__18438,done,error){
var map__18439 = p__18438;
var map__18439__$1 = cljs.core.__destructure_map(map__18439);
var msg = map__18439__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18439__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18439__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18439__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__18440){
var map__18441 = p__18440;
var map__18441__$1 = cljs.core.__destructure_map(map__18441);
var src = map__18441__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18441__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__18442 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__18442) : done.call(null,G__18442));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__18443){
var map__18444 = p__18443;
var map__18444__$1 = cljs.core.__destructure_map(map__18444);
var msg__$1 = map__18444__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18444__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e18445){var ex = e18445;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__18446){
var map__18447 = p__18446;
var map__18447__$1 = cljs.core.__destructure_map(map__18447);
var env = map__18447__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18447__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__18455){
var map__18456 = p__18455;
var map__18456__$1 = cljs.core.__destructure_map(map__18456);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18456__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18456__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__18458){
var map__18459 = p__18458;
var map__18459__$1 = cljs.core.__destructure_map(map__18459);
var svc = map__18459__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18459__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
