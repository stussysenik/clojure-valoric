goog.provide('valoric.kernel.gate1');
valoric.kernel.gate1.max_depth = (4);
valoric.kernel.gate1.max_expr = (8);
valoric.kernel.gate1.dirs = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["v",null,"h",null], null), null);
valoric.kernel.gate1.cols = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, ["3",null,"4",null,"6",null,"2",null], null), null);
valoric.kernel.gate1.slots = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["label",null,"text",null], null), null);
valoric.kernel.gate1.wire_fns = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 6, ["read-int",null,"upper",null,"show-bool",null,"id-str",null,"show-int",null,"count",null], null), null);
valoric.kernel.gate1.bins = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 5, ["*",null,"%",null,"/",null,"-",null,"+",null], null), null);
valoric.kernel.gate1.acts = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 7, ["incr",null,"drop",null,"patch",null,"move",null,"toggle",null,"append",null,"set",null], null), null);
valoric.kernel.gate1.step_kinds = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["key",null,"field",null,"row",null], null), null);
valoric.kernel.gate1.ty_words = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["int",null,"str",null,"bool",null], null), null);
valoric.kernel.gate1.expr_tags = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 5, ["cell",null,"fn",null,"field",null,"op",null,"lit",null], null), null);
valoric.kernel.gate1.role_ladder = new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, ["head","sub","body","note","nav","item","media","val"], null);
valoric.kernel.gate1.aligns = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["center",null,"start",null,"end",null], null), null);
valoric.kernel.gate1.tokens = (function valoric$kernel$gate1$tokens(){
return valoric.ds.tokens();
});
valoric.kernel.gate1.numeric_key = (function valoric$kernel$gate1$numeric_key(k){
try{return parseInt(k);
}catch (e38451){var _ = e38451;
return Number.MAX_SAFE_INTEGER;
}});
valoric.kernel.gate1.rank_ladder = new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, ["micro","inline","unit","within-group","group-pad","between-groups","between-sections","page"], null);
valoric.kernel.gate1.step_ladder = new cljs.core.PersistentVector(null, 13, 5, cljs.core.PersistentVector.EMPTY_NODE, ["_2","_1","0","1","2","3","4","5","6","7","mono_2","mono_1","mono0"], null);
valoric.kernel.gate1.radius_ladder = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["s","m","l","full"], null);
valoric.kernel.gate1.motion_ladder = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["fast","base","slow","ease"], null);
valoric.kernel.gate1.stroke_ladder = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["hair","thin","thick"], null);
valoric.kernel.gate1.elev_ladder = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["1","2","3","hard"], null);
valoric.kernel.gate1.measure_ladder = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["narrow","text","wide","full"], null);
valoric.kernel.gate1.family_ladder = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["sans","serif","mono"], null);
valoric.kernel.gate1.weight_ladder = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, ["light","book","med","bold","black"], null);
valoric.kernel.gate1.track_ladder = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["tight","flat","wide"], null);
valoric.kernel.gate1.tone_paints = (function valoric$kernel$gate1$tone_paints(){
var iter__5480__auto__ = (function valoric$kernel$gate1$tone_paints_$_iter__38452(s__38453){
return (new cljs.core.LazySeq(null,(function (){
var s__38453__$1 = s__38453;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__38453__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var ramp = cljs.core.first(xs__6360__auto__);
var iterys__5476__auto__ = ((function (s__38453__$1,ramp,xs__6360__auto__,temp__5804__auto__){
return (function valoric$kernel$gate1$tone_paints_$_iter__38452_$_iter__38454(s__38455){
return (new cljs.core.LazySeq(null,((function (s__38453__$1,ramp,xs__6360__auto__,temp__5804__auto__){
return (function (){
var s__38455__$1 = s__38455;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__38455__$1);
if(temp__5804__auto____$1){
var s__38455__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__38455__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__38455__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__38457 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__38456 = (0);
while(true){
if((i__38456 < size__5479__auto__)){
var step = cljs.core._nth(c__5478__auto__,i__38456);
cljs.core.chunk_append(b__38457,[cljs.core.name(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''));

var G__38585 = (i__38456 + (1));
i__38456 = G__38585;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__38457),valoric$kernel$gate1$tone_paints_$_iter__38452_$_iter__38454(cljs.core.chunk_rest(s__38455__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__38457),null);
}
} else {
var step = cljs.core.first(s__38455__$2);
return cljs.core.cons([cljs.core.name(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),valoric$kernel$gate1$tone_paints_$_iter__38452_$_iter__38454(cljs.core.rest(s__38455__$2)));
}
} else {
return null;
}
break;
}
});})(s__38453__$1,ramp,xs__6360__auto__,temp__5804__auto__))
,null,null));
});})(s__38453__$1,ramp,xs__6360__auto__,temp__5804__auto__))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.numeric_key,cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.tokens(),cljs.core.name(ramp))))));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$kernel$gate1$tone_paints_$_iter__38452(cljs.core.rest(s__38453__$1)));
} else {
var G__38586 = cljs.core.rest(s__38453__$1);
s__38453__$1 = G__38586;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ink","ink",1753764830),new cljs.core.Keyword(null,"paper","paper",-836673493),new cljs.core.Keyword(null,"blue","blue",-622100620),new cljs.core.Keyword(null,"amber","amber",-1205391175),new cljs.core.Keyword(null,"green","green",-945526839),new cljs.core.Keyword(null,"red","red",-969428204)], null));
});
valoric.kernel.gate1.paint_ladder = (function valoric$kernel$gate1$paint_ladder(){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.tokens(),"semantic"))),valoric.kernel.gate1.tone_paints());
});
valoric.kernel.gate1.paint_set = (function valoric$kernel$gate1$paint_set(){
return cljs.core.set(valoric.kernel.gate1.paint_ladder());
});
valoric.kernel.gate1.motion_ms = (function valoric$kernel$gate1$motion_ms(n){
var temp__5802__auto__ = cljs.core.re_matches(/(\d+)ms/,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.tokens(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion",n], null)));
if(cljs.core.truth_(temp__5802__auto__)){
var vec__38458 = temp__5802__auto__;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38458,(0),null);
var ms = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38458,(1),null);
return parseInt(ms);
} else {
return Number.MAX_SAFE_INTEGER;
}
});
valoric.kernel.gate1.word_seats = cljs.core.PersistentHashMap.fromArrays(["track","align","pad","measure","radius","shadow","stroke","family","motion","weight","step"],[new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"what","what",987290269),"a track",new cljs.core.Keyword(null,"plural","plural",-881591021),"tracks",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.track_ladder], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"what","what",987290269),"an alignment",new cljs.core.Keyword(null,"plural","plural",-881591021),"alignments",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.aligns], null),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"what","what",987290269),"a space rank",new cljs.core.Keyword(null,"plural","plural",-881591021),"space ranks",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.rank_ladder,new cljs.core.Keyword(null,"vals","vals",768058733),(function (n){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.tokens(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",n], null)),null], null);
}),new cljs.core.Keyword(null,"nearest?","nearest?",-1599773225),true], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"what","what",987290269),"a measure",new cljs.core.Keyword(null,"plural","plural",-881591021),"measures",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.measure_ladder], null),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"what","what",987290269),"a radius",new cljs.core.Keyword(null,"plural","plural",-881591021),"radii",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.radius_ladder,new cljs.core.Keyword(null,"vals","vals",768058733),(function (n){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.tokens(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",n], null)),null], null);
}),new cljs.core.Keyword(null,"nearest?","nearest?",-1599773225),true], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"what","what",987290269),"an elevation",new cljs.core.Keyword(null,"plural","plural",-881591021),"elevations",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.elev_ladder], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"what","what",987290269),"a stroke",new cljs.core.Keyword(null,"plural","plural",-881591021),"strokes",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.stroke_ladder], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"what","what",987290269),"a family",new cljs.core.Keyword(null,"plural","plural",-881591021),"families",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.family_ladder], null),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"what","what",987290269),"a motion",new cljs.core.Keyword(null,"plural","plural",-881591021),"motions",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.motion_ladder,new cljs.core.Keyword(null,"vals","vals",768058733),(function (n){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.kernel.gate1.motion_ms(n),null], null);
}),new cljs.core.Keyword(null,"nearest?","nearest?",-1599773225),true], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"what","what",987290269),"a weight",new cljs.core.Keyword(null,"plural","plural",-881591021),"weights",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.weight_ladder], null),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"what","what",987290269),"a type step",new cljs.core.Keyword(null,"plural","plural",-881591021),"type steps",new cljs.core.Keyword(null,"ladder","ladder",956303832),valoric.kernel.gate1.step_ladder,new cljs.core.Keyword(null,"vals","vals",768058733),(function (n){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.tokens(),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale",n,"s"], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.tokens(),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale",n,"l"], null))], null);
}),new cljs.core.Keyword(null,"typed","typed",-1899219128),true,new cljs.core.Keyword(null,"nearest?","nearest?",-1599773225),true], null)]);
valoric.kernel.gate1.refuse = (function valoric$kernel$gate1$refuse(path,msg){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("refusal",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g1","g1",1986774193),new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null));
});
valoric.kernel.gate1.found = (function valoric$kernel$gate1$found(v){
if((v == null)){
return "nothing";
} else {
if(cljs.core.map_QMARK_(v)){
return "an object";
} else {
if(cljs.core.vector_QMARK_(v)){
return "an array";
} else {
if(typeof v === 'string'){
return "a string";
} else {
if(cljs.core.integer_QMARK_(v)){
return "an integer";
} else {
if(cljs.core.boolean_QMARK_(v)){
return "a bool";
} else {
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([v], 0));

}
}
}
}
}
}
});
valoric.kernel.gate1.obj_seat = (function valoric$kernel$gate1$obj_seat(path,v){
if(cljs.core.map_QMARK_(v)){
return v;
} else {
return valoric.kernel.gate1.refuse(path,["expected an object, found ",valoric.kernel.gate1.found(v)].join(''));
}
});
valoric.kernel.gate1.arr_seat = (function valoric$kernel$gate1$arr_seat(path,v){
if(cljs.core.vector_QMARK_(v)){
return v;
} else {
return valoric.kernel.gate1.refuse(path,["expected an array, found ",valoric.kernel.gate1.found(v)].join(''));
}
});
valoric.kernel.gate1.str_seat = (function valoric$kernel$gate1$str_seat(path,v){
if(typeof v === 'string'){
return v;
} else {
return valoric.kernel.gate1.refuse(path,["expected a string, found ",valoric.kernel.gate1.found(v)].join(''));
}
});
valoric.kernel.gate1.int_seat = (function valoric$kernel$gate1$int_seat(path,v){
if(cljs.core.integer_QMARK_(v)){
return v;
} else {
return valoric.kernel.gate1.refuse(path,["expected an integer, found ",valoric.kernel.gate1.found(v)].join(''));
}
});
valoric.kernel.gate1.id = (function valoric$kernel$gate1$id(path,v){
var s = valoric.kernel.gate1.str_seat(path,v);
if(cljs.core.truth_(cljs.core.re_matches(/[a-z][a-z0-9-]{0,63}/,s))){
} else {
valoric.kernel.gate1.refuse(path,["id \"",s,"\" is not [a-z][a-z0-9-]{0,63}"].join(''));
}

return s;
});
valoric.kernel.gate1.keys_BANG_ = (function valoric$kernel$gate1$keys_BANG_(o,path,required,opt){
var allow = (function (){var G__38461 = cljs.core.set(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(required,opt));
if(cljs.core.contains_QMARK_(cljs.core.set(required),"k")){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(G__38461,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","role"], null));
} else {
return G__38461;
}
})();
var seq__38462_38591 = cljs.core.seq(required);
var chunk__38463_38592 = null;
var count__38464_38593 = (0);
var i__38465_38594 = (0);
while(true){
if((i__38465_38594 < count__38464_38593)){
var k_38595 = chunk__38463_38592.cljs$core$IIndexed$_nth$arity$2(null,i__38465_38594);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,k_38595) == null)){
valoric.kernel.gate1.refuse(path,["missing key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_38595),"\""].join(''));
} else {
}


var G__38596 = seq__38462_38591;
var G__38597 = chunk__38463_38592;
var G__38598 = count__38464_38593;
var G__38599 = (i__38465_38594 + (1));
seq__38462_38591 = G__38596;
chunk__38463_38592 = G__38597;
count__38464_38593 = G__38598;
i__38465_38594 = G__38599;
continue;
} else {
var temp__5804__auto___38600 = cljs.core.seq(seq__38462_38591);
if(temp__5804__auto___38600){
var seq__38462_38601__$1 = temp__5804__auto___38600;
if(cljs.core.chunked_seq_QMARK_(seq__38462_38601__$1)){
var c__5525__auto___38602 = cljs.core.chunk_first(seq__38462_38601__$1);
var G__38603 = cljs.core.chunk_rest(seq__38462_38601__$1);
var G__38604 = c__5525__auto___38602;
var G__38605 = cljs.core.count(c__5525__auto___38602);
var G__38606 = (0);
seq__38462_38591 = G__38603;
chunk__38463_38592 = G__38604;
count__38464_38593 = G__38605;
i__38465_38594 = G__38606;
continue;
} else {
var k_38607 = cljs.core.first(seq__38462_38601__$1);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,k_38607) == null)){
valoric.kernel.gate1.refuse(path,["missing key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_38607),"\""].join(''));
} else {
}


var G__38608 = cljs.core.next(seq__38462_38601__$1);
var G__38609 = null;
var G__38610 = (0);
var G__38611 = (0);
seq__38462_38591 = G__38608;
chunk__38463_38592 = G__38609;
count__38464_38593 = G__38610;
i__38465_38594 = G__38611;
continue;
}
} else {
}
}
break;
}

var seq__38466 = cljs.core.seq(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.keys(o)));
var chunk__38467 = null;
var count__38468 = (0);
var i__38469 = (0);
while(true){
if((i__38469 < count__38468)){
var k = chunk__38467.cljs$core$IIndexed$_nth$arity$2(null,i__38469);
if(cljs.core.truth_((allow.cljs$core$IFn$_invoke$arity$1 ? allow.cljs$core$IFn$_invoke$arity$1(k) : allow.call(null,k)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,k),["unknown key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));
}


var G__38612 = seq__38466;
var G__38613 = chunk__38467;
var G__38614 = count__38468;
var G__38615 = (i__38469 + (1));
seq__38466 = G__38612;
chunk__38467 = G__38613;
count__38468 = G__38614;
i__38469 = G__38615;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38466);
if(temp__5804__auto__){
var seq__38466__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38466__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38466__$1);
var G__38616 = cljs.core.chunk_rest(seq__38466__$1);
var G__38617 = c__5525__auto__;
var G__38618 = cljs.core.count(c__5525__auto__);
var G__38619 = (0);
seq__38466 = G__38616;
chunk__38467 = G__38617;
count__38468 = G__38618;
i__38469 = G__38619;
continue;
} else {
var k = cljs.core.first(seq__38466__$1);
if(cljs.core.truth_((allow.cljs$core$IFn$_invoke$arity$1 ? allow.cljs$core$IFn$_invoke$arity$1(k) : allow.call(null,k)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,k),["unknown key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));
}


var G__38620 = cljs.core.next(seq__38466__$1);
var G__38621 = null;
var G__38622 = (0);
var G__38623 = (0);
seq__38466 = G__38620;
chunk__38467 = G__38621;
count__38468 = G__38622;
i__38469 = G__38623;
continue;
}
} else {
return null;
}
}
break;
}
});
valoric.kernel.gate1.near = (function valoric$kernel$gate1$near(entries,n,typed){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (e){
if(cljs.core.truth_(typed)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(e)),"(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"v","v",21465059).cljs$core$IFn$_invoke$arity$1(e)),"/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(e)),")"].join('');
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(e)),"(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"v","v",21465059).cljs$core$IFn$_invoke$arity$1(e)),")"].join('');
}
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"v","v",21465059),cljs.core.take.cljs$core$IFn$_invoke$arity$2((2),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.juxt.cljs$core$IFn$_invoke$arity$2((function (p1__38470_SHARP_){
return cljs.core.abs((new cljs.core.Keyword(null,"v","v",21465059).cljs$core$IFn$_invoke$arity$1(p1__38470_SHARP_) - n));
}),new cljs.core.Keyword(null,"v","v",21465059)),entries)))));
});
valoric.kernel.gate1.word_seat = (function valoric$kernel$gate1$word_seat(seat,path,v){
var map__38471 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.word_seats,seat);
var map__38471__$1 = cljs.core.__destructure_map(map__38471);
var what = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38471__$1,new cljs.core.Keyword(null,"what","what",987290269));
var plural = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38471__$1,new cljs.core.Keyword(null,"plural","plural",-881591021));
var ladder = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38471__$1,new cljs.core.Keyword(null,"ladder","ladder",956303832));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38471__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var nearest_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38471__$1,new cljs.core.Keyword(null,"nearest?","nearest?",-1599773225));
var typed = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38471__$1,new cljs.core.Keyword(null,"typed","typed",-1899219128));
if(cljs.core.integer_QMARK_(v)){
if(cljs.core.truth_(nearest_QMARK_)){
return valoric.kernel.gate1.refuse(path,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)," is not ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(what),"; nearest: ",valoric.kernel.gate1.near(cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (n){
var vec__38475 = (vals.cljs$core$IFn$_invoke$arity$1 ? vals.cljs$core$IFn$_invoke$arity$1(n) : vals.call(null,n));
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38475,(0),null);
var l = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38475,(1),null);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),n,new cljs.core.Keyword(null,"v","v",21465059),x,new cljs.core.Keyword(null,"line","line",212345235),l], null);
}),ladder),v,typed)].join(''));
} else {
return valoric.kernel.gate1.refuse(path,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)," is not ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(what),"; ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(plural),": ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",ladder)].join(''));
}
} else {
var s = valoric.kernel.gate1.str_seat(path,v);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([s]),ladder))){
return null;
} else {
return valoric.kernel.gate1.refuse(path,["\"",s,"\" is not ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(what),"; ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(plural),": ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",ladder)].join(''));
}
}
});
valoric.kernel.gate1.rank_seat = (function valoric$kernel$gate1$rank_seat(p,v){
return valoric.kernel.gate1.word_seat("pad",p,v);
});
valoric.kernel.gate1.step_seat = (function valoric$kernel$gate1$step_seat(p,v){
return valoric.kernel.gate1.word_seat("step",p,v);
});
valoric.kernel.gate1.radius_seat = (function valoric$kernel$gate1$radius_seat(p,v){
return valoric.kernel.gate1.word_seat("radius",p,v);
});
valoric.kernel.gate1.motion_seat = (function valoric$kernel$gate1$motion_seat(p,v){
return valoric.kernel.gate1.word_seat("motion",p,v);
});
valoric.kernel.gate1.stroke_seat = (function valoric$kernel$gate1$stroke_seat(p,v){
return valoric.kernel.gate1.word_seat("stroke",p,v);
});
valoric.kernel.gate1.elev_seat = (function valoric$kernel$gate1$elev_seat(p,v){
return valoric.kernel.gate1.word_seat("shadow",p,v);
});
valoric.kernel.gate1.measure_seat = (function valoric$kernel$gate1$measure_seat(p,v){
return valoric.kernel.gate1.word_seat("measure",p,v);
});
valoric.kernel.gate1.align_seat = (function valoric$kernel$gate1$align_seat(p,v){
return valoric.kernel.gate1.word_seat("align",p,v);
});
valoric.kernel.gate1.family_seat = (function valoric$kernel$gate1$family_seat(p,v){
return valoric.kernel.gate1.word_seat("family",p,v);
});
valoric.kernel.gate1.weight_seat = (function valoric$kernel$gate1$weight_seat(p,v){
return valoric.kernel.gate1.word_seat("weight",p,v);
});
valoric.kernel.gate1.track_seat = (function valoric$kernel$gate1$track_seat(p,v){
return valoric.kernel.gate1.word_seat("track",p,v);
});
valoric.kernel.gate1.paint_seat = (function valoric$kernel$gate1$paint_seat(path,v){
var s = valoric.kernel.gate1.str_seat(path,v);
if(cljs.core.contains_QMARK_(valoric.kernel.gate1.paint_set(),s)){
return null;
} else {
return valoric.kernel.gate1.refuse(path,((clojure.string.starts_with_QMARK_(s,"#"))?["\"",s,"\" is not a color; color is roles and ramp tones"," \u2014 hex is unrepresentable"].join(''):["\"",s,"\" is not a color; colors: ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",valoric.kernel.gate1.paint_ladder())].join('')));
}
});
valoric.kernel.gate1.dir_seat = (function valoric$kernel$gate1$dir_seat(path,v){
var s = valoric.kernel.gate1.str_seat(path,v);
if(cljs.core.truth_((valoric.kernel.gate1.dirs.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.dirs.cljs$core$IFn$_invoke$arity$1(s) : valoric.kernel.gate1.dirs.call(null,s)))){
return null;
} else {
return valoric.kernel.gate1.refuse(path,["unknown dir \"",s,"\""].join(''));
}
});
valoric.kernel.gate1.cols_seat = (function valoric$kernel$gate1$cols_seat(path,v){
if(cljs.core.integer_QMARK_(v)){
return valoric.kernel.gate1.refuse(path,["column count ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)," is not a member; grids take 2, 3, 4, 6"].join(''));
} else {
var s = valoric.kernel.gate1.str_seat(path,v);
if(cljs.core.truth_((valoric.kernel.gate1.cols.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.cols.cljs$core$IFn$_invoke$arity$1(s) : valoric.kernel.gate1.cols.call(null,s)))){
return null;
} else {
return valoric.kernel.gate1.refuse(path,["unknown column count \"",s,"\"; grids take 2, 3, 4, 6"].join(''));
}
}
});
valoric.kernel.gate1.style = (function valoric$kernel$gate1$style(v,path){
var o = valoric.kernel.gate1.obj_seat(path,v);
if(cljs.core.empty_QMARK_(o)){
valoric.kernel.gate1.refuse(path,"\"style\":{} is not canonical; an absent style is the canonical form");
} else {
}

var seq__38478 = cljs.core.seq(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.keys(o)));
var chunk__38479 = null;
var count__38480 = (0);
var i__38481 = (0);
while(true){
if((i__38481 < count__38480)){
var k = chunk__38479.cljs$core$IIndexed$_nth$arity$2(null,i__38481);
var p_38628 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,k);
var fv_38629 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,k);
var G__38484_38630 = k;
switch (G__38484_38630) {
case "bg":
valoric.kernel.gate1.paint_seat(p_38628,fv_38629);

break;
case "fg":
valoric.kernel.gate1.paint_seat(p_38628,fv_38629);

break;
case "border":
var bo_38632 = valoric.kernel.gate1.obj_seat(p_38628,fv_38629);
valoric.kernel.gate1.stroke_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_38628,"w"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(bo_38632,"w"));

valoric.kernel.gate1.paint_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_38628,"p"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(bo_38632,"p"));

break;
case "shadow":
valoric.kernel.gate1.elev_seat(p_38628,fv_38629);

break;
case "measure":
valoric.kernel.gate1.measure_seat(p_38628,fv_38629);

break;
case "align":
valoric.kernel.gate1.align_seat(p_38628,fv_38629);

break;
case "family":
valoric.kernel.gate1.family_seat(p_38628,fv_38629);

break;
case "weight":
valoric.kernel.gate1.weight_seat(p_38628,fv_38629);

break;
case "track":
valoric.kernel.gate1.track_seat(p_38628,fv_38629);

break;
case "motion":
valoric.kernel.gate1.motion_seat(p_38628,fv_38629);

break;
case "pad":
valoric.kernel.gate1.rank_seat(p_38628,fv_38629);

break;
case "radius":
valoric.kernel.gate1.radius_seat(p_38628,fv_38629);

break;
case "step":
valoric.kernel.gate1.step_seat(p_38628,fv_38629);

break;
default:
valoric.kernel.gate1.refuse(p_38628,["unknown key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));

}


var G__38633 = seq__38478;
var G__38634 = chunk__38479;
var G__38635 = count__38480;
var G__38636 = (i__38481 + (1));
seq__38478 = G__38633;
chunk__38479 = G__38634;
count__38480 = G__38635;
i__38481 = G__38636;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38478);
if(temp__5804__auto__){
var seq__38478__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38478__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38478__$1);
var G__38637 = cljs.core.chunk_rest(seq__38478__$1);
var G__38638 = c__5525__auto__;
var G__38639 = cljs.core.count(c__5525__auto__);
var G__38640 = (0);
seq__38478 = G__38637;
chunk__38479 = G__38638;
count__38480 = G__38639;
i__38481 = G__38640;
continue;
} else {
var k = cljs.core.first(seq__38478__$1);
var p_38641 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,k);
var fv_38642 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,k);
var G__38485_38643 = k;
switch (G__38485_38643) {
case "bg":
valoric.kernel.gate1.paint_seat(p_38641,fv_38642);

break;
case "fg":
valoric.kernel.gate1.paint_seat(p_38641,fv_38642);

break;
case "border":
var bo_38645 = valoric.kernel.gate1.obj_seat(p_38641,fv_38642);
valoric.kernel.gate1.stroke_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_38641,"w"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(bo_38645,"w"));

valoric.kernel.gate1.paint_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_38641,"p"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(bo_38645,"p"));

break;
case "shadow":
valoric.kernel.gate1.elev_seat(p_38641,fv_38642);

break;
case "measure":
valoric.kernel.gate1.measure_seat(p_38641,fv_38642);

break;
case "align":
valoric.kernel.gate1.align_seat(p_38641,fv_38642);

break;
case "family":
valoric.kernel.gate1.family_seat(p_38641,fv_38642);

break;
case "weight":
valoric.kernel.gate1.weight_seat(p_38641,fv_38642);

break;
case "track":
valoric.kernel.gate1.track_seat(p_38641,fv_38642);

break;
case "motion":
valoric.kernel.gate1.motion_seat(p_38641,fv_38642);

break;
case "pad":
valoric.kernel.gate1.rank_seat(p_38641,fv_38642);

break;
case "radius":
valoric.kernel.gate1.radius_seat(p_38641,fv_38642);

break;
case "step":
valoric.kernel.gate1.step_seat(p_38641,fv_38642);

break;
default:
valoric.kernel.gate1.refuse(p_38641,["unknown key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));

}


var G__38646 = cljs.core.next(seq__38478__$1);
var G__38647 = null;
var G__38648 = (0);
var G__38649 = (0);
seq__38478 = G__38646;
chunk__38479 = G__38647;
count__38480 = G__38648;
i__38481 = G__38649;
continue;
}
} else {
return null;
}
}
break;
}
});
valoric.kernel.gate1.style_opt = (function valoric$kernel$gate1$style_opt(o,path){
if(cljs.core.contains_QMARK_(o,"style")){
return valoric.kernel.gate1.style(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"style"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"style"));
} else {
return null;
}
});
valoric.kernel.gate1.role_opt = (function valoric$kernel$gate1$role_opt(o,path){
if(cljs.core.contains_QMARK_(o,"role")){
var p = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"role");
var s = valoric.kernel.gate1.str_seat(p,cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"role"));
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s,"none")){
return valoric.kernel.gate1.refuse(p,["role \"none\" on node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"\" is not canonical; an absent role is the canonical form"].join(''));
} else {
if(cljs.core.not(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([s]),valoric.kernel.gate1.role_ladder))){
return valoric.kernel.gate1.refuse(p,["unknown role \"",s,"\" on node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"\"; roles: ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",valoric.kernel.gate1.role_ladder)].join(''));
} else {
return null;
}
}
} else {
return null;
}
});
valoric.kernel.gate1.ty = (function valoric$kernel$gate1$ty(v,path,depth){
if(typeof v === 'string'){
if(cljs.core.truth_((valoric.kernel.gate1.ty_words.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.ty_words.cljs$core$IFn$_invoke$arity$1(v) : valoric.kernel.gate1.ty_words.call(null,v)))){
return v;
} else {
return valoric.kernel.gate1.refuse(path,["unknown ty \"",v,"\""].join(''));
}
} else {
if(cljs.core.map_QMARK_(v)){
if((depth >= valoric.kernel.gate1.max_depth)){
valoric.kernel.gate1.refuse(path,["type depth ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((depth + (1)))," exceeds MAX_DEPTH=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate1.max_depth)].join(''));
} else {
}

var t = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"t"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t"));
var G__38486 = t;
switch (G__38486) {
case "list":
var G__38487 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of");
var G__38488 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
var G__38489 = (depth + (1));
return (valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3(G__38487,G__38488,G__38489) : valoric.kernel.gate1.ty.call(null,G__38487,G__38488,G__38489));

break;
case "rec":
var fs = valoric.kernel.gate1.arr_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fields"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields"));
var seq__38490 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(fs)));
var chunk__38491 = null;
var count__38492 = (0);
var i__38493 = (0);
while(true){
if((i__38493 < count__38492)){
var i = chunk__38491.cljs$core$IIndexed$_nth$arity$2(null,i__38493);
var fo_38651 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fs,i));
valoric.kernel.gate1.keys_BANG_(fo_38651,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["name","ty"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"name"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38651,"name"));

var G__38500_38652 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38651,"ty");
var G__38501_38653 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"ty"], 0));
var G__38502_38654 = (depth + (1));
(valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3(G__38500_38652,G__38501_38653,G__38502_38654) : valoric.kernel.gate1.ty.call(null,G__38500_38652,G__38501_38653,G__38502_38654));


var G__38655 = seq__38490;
var G__38656 = chunk__38491;
var G__38657 = count__38492;
var G__38658 = (i__38493 + (1));
seq__38490 = G__38655;
chunk__38491 = G__38656;
count__38492 = G__38657;
i__38493 = G__38658;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38490);
if(temp__5804__auto__){
var seq__38490__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38490__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38490__$1);
var G__38659 = cljs.core.chunk_rest(seq__38490__$1);
var G__38660 = c__5525__auto__;
var G__38661 = cljs.core.count(c__5525__auto__);
var G__38662 = (0);
seq__38490 = G__38659;
chunk__38491 = G__38660;
count__38492 = G__38661;
i__38493 = G__38662;
continue;
} else {
var i = cljs.core.first(seq__38490__$1);
var fo_38663 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fs,i));
valoric.kernel.gate1.keys_BANG_(fo_38663,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["name","ty"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"name"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38663,"name"));

var G__38503_38664 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38663,"ty");
var G__38504_38665 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"ty"], 0));
var G__38505_38666 = (depth + (1));
(valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3(G__38503_38664,G__38504_38665,G__38505_38666) : valoric.kernel.gate1.ty.call(null,G__38503_38664,G__38504_38665,G__38505_38666));


var G__38667 = cljs.core.next(seq__38490__$1);
var G__38668 = null;
var G__38669 = (0);
var G__38670 = (0);
seq__38490 = G__38667;
chunk__38491 = G__38668;
count__38492 = G__38669;
i__38493 = G__38670;
continue;
}
} else {
return null;
}
}
break;
}

break;
default:
return valoric.kernel.gate1.refuse(path,["unknown composite ty \"",t,"\""].join(''));

}
} else {
return valoric.kernel.gate1.refuse(path,["expected a string or object for ty, found ",valoric.kernel.gate1.found(v)].join(''));

}
}
});
valoric.kernel.gate1.val_seat = (function valoric$kernel$gate1$val_seat(v,path){
if(typeof v === 'string'){
return v;
} else {
if(cljs.core.integer_QMARK_(v)){
return v;
} else {
if(cljs.core.boolean_QMARK_(v)){
return v;
} else {
if(cljs.core.map_QMARK_(v)){
var t = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"t"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t"));
var G__38506 = t;
switch (G__38506) {
case "list":
valoric.kernel.gate1.keys_BANG_(v,path,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["items","of","t"], null),null);

valoric.kernel.gate1.ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of"),(0));

var items = valoric.kernel.gate1.arr_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"items"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"items"));
var seq__38507 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(items)));
var chunk__38508 = null;
var count__38509 = (0);
var i__38510 = (0);
while(true){
if((i__38510 < count__38509)){
var i = chunk__38508.cljs$core$IIndexed$_nth$arity$2(null,i__38510);
var G__38515_38672 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,i);
var G__38516_38673 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"items",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
(valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2(G__38515_38672,G__38516_38673) : valoric.kernel.gate1.val_seat.call(null,G__38515_38672,G__38516_38673));


var G__38674 = seq__38507;
var G__38675 = chunk__38508;
var G__38676 = count__38509;
var G__38677 = (i__38510 + (1));
seq__38507 = G__38674;
chunk__38508 = G__38675;
count__38509 = G__38676;
i__38510 = G__38677;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38507);
if(temp__5804__auto__){
var seq__38507__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38507__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38507__$1);
var G__38678 = cljs.core.chunk_rest(seq__38507__$1);
var G__38679 = c__5525__auto__;
var G__38680 = cljs.core.count(c__5525__auto__);
var G__38681 = (0);
seq__38507 = G__38678;
chunk__38508 = G__38679;
count__38509 = G__38680;
i__38510 = G__38681;
continue;
} else {
var i = cljs.core.first(seq__38507__$1);
var G__38517_38682 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,i);
var G__38518_38683 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"items",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
(valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2(G__38517_38682,G__38518_38683) : valoric.kernel.gate1.val_seat.call(null,G__38517_38682,G__38518_38683));


var G__38684 = cljs.core.next(seq__38507__$1);
var G__38685 = null;
var G__38686 = (0);
var G__38687 = (0);
seq__38507 = G__38684;
chunk__38508 = G__38685;
count__38509 = G__38686;
i__38510 = G__38687;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "rec":
valoric.kernel.gate1.keys_BANG_(v,path,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["fields","t"], null),null);

var fs = valoric.kernel.gate1.arr_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fields"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields"));
var seq__38519 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(fs)));
var chunk__38520 = null;
var count__38521 = (0);
var i__38522 = (0);
while(true){
if((i__38522 < count__38521)){
var i = chunk__38520.cljs$core$IIndexed$_nth$arity$2(null,i__38522);
var fo_38688 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fs,i));
valoric.kernel.gate1.keys_BANG_(fo_38688,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["k","v"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38688,"k"));

var G__38527_38689 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38688,"v");
var G__38528_38690 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"v"], 0));
(valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2(G__38527_38689,G__38528_38690) : valoric.kernel.gate1.val_seat.call(null,G__38527_38689,G__38528_38690));


var G__38691 = seq__38519;
var G__38692 = chunk__38520;
var G__38693 = count__38521;
var G__38694 = (i__38522 + (1));
seq__38519 = G__38691;
chunk__38520 = G__38692;
count__38521 = G__38693;
i__38522 = G__38694;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38519);
if(temp__5804__auto__){
var seq__38519__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38519__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38519__$1);
var G__38695 = cljs.core.chunk_rest(seq__38519__$1);
var G__38696 = c__5525__auto__;
var G__38697 = cljs.core.count(c__5525__auto__);
var G__38698 = (0);
seq__38519 = G__38695;
chunk__38520 = G__38696;
count__38521 = G__38697;
i__38522 = G__38698;
continue;
} else {
var i = cljs.core.first(seq__38519__$1);
var fo_38699 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fs,i));
valoric.kernel.gate1.keys_BANG_(fo_38699,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["k","v"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38699,"k"));

var G__38529_38700 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38699,"v");
var G__38530_38701 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"v"], 0));
(valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2(G__38529_38700,G__38530_38701) : valoric.kernel.gate1.val_seat.call(null,G__38529_38700,G__38530_38701));


var G__38702 = cljs.core.next(seq__38519__$1);
var G__38703 = null;
var G__38704 = (0);
var G__38705 = (0);
seq__38519 = G__38702;
chunk__38520 = G__38703;
count__38521 = G__38704;
i__38522 = G__38705;
continue;
}
} else {
return null;
}
}
break;
}

break;
default:
return valoric.kernel.gate1.refuse(path,["unknown val kind \"",t,"\""].join(''));

}
} else {
return valoric.kernel.gate1.refuse(path,["expected an integer, string, bool or object, found ",valoric.kernel.gate1.found(v)].join(''));

}
}
}
}
});
valoric.kernel.gate1.expr = (function valoric$kernel$gate1$expr(v,path,depth){
var o = valoric.kernel.gate1.obj_seat(path,v);
var ks = cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.keys(o));
var tags = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.expr_tags,ks);
if(cljs.core.empty_QMARK_(tags)){
return valoric.kernel.gate1.refuse(path,((cljs.core.empty_QMARK_(ks))?"an operand names no source":["unknown operand source \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.first(ks)),"\""].join('')));
} else {
if((cljs.core.count(tags) > (1))){
return valoric.kernel.gate1.refuse(path,["an operand names ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(tags))," sources: ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",tags)].join(''));
} else {
var G__38531 = cljs.core.first(tags);
switch (G__38531) {
case "lit":
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["lit"], null),null);

return valoric.kernel.gate1.val_seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"lit"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"lit"));

break;
case "cell":
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cell"], null),null);

return valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"cell"));

break;
case "field":
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["field"], null),null);

return valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"field"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"field"));

break;
case "op":
if((depth >= valoric.kernel.gate1.max_expr)){
valoric.kernel.gate1.refuse(path,["an expression nests past MAX_EXPR=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate1.max_expr)].join(''));
} else {
}

valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["l","op","r"], null),null);

var op_38707 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"op"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"op"));
if(cljs.core.truth_((valoric.kernel.gate1.bins.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.bins.cljs$core$IFn$_invoke$arity$1(op_38707) : valoric.kernel.gate1.bins.call(null,op_38707)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"op"),["unknown operator \"",op_38707,"\""].join(''));
}

var G__38532_38708 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"l");
var G__38533_38709 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"l");
var G__38534_38710 = (depth + (1));
(valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3(G__38532_38708,G__38533_38709,G__38534_38710) : valoric.kernel.gate1.expr.call(null,G__38532_38708,G__38533_38709,G__38534_38710));

var G__38535 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"r");
var G__38536 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"r");
var G__38537 = (depth + (1));
return (valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3(G__38535,G__38536,G__38537) : valoric.kernel.gate1.expr.call(null,G__38535,G__38536,G__38537));

break;
case "fn":
if((depth >= valoric.kernel.gate1.max_expr)){
valoric.kernel.gate1.refuse(path,["an expression nests past MAX_EXPR=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate1.max_expr)].join(''));
} else {
}

valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["fn","of"], null),null);

var f_38711 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fn"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"fn"));
if(cljs.core.truth_((valoric.kernel.gate1.wire_fns.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.wire_fns.cljs$core$IFn$_invoke$arity$1(f_38711) : valoric.kernel.gate1.wire_fns.call(null,f_38711)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fn"),["unknown fn \"",f_38711,"\""].join(''));
}

var G__38538 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"of");
var G__38539 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
var G__38540 = (depth + (1));
return (valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3(G__38538,G__38539,G__38540) : valoric.kernel.gate1.expr.call(null,G__38538,G__38539,G__38540));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38531)].join('')));

}

}
}
});
valoric.kernel.gate1.cell = (function valoric$kernel$gate1$cell(v,path){
var o = valoric.kernel.gate1.obj_seat(path,v);
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["id","ty"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["from","init"], null));

var has_init = cljs.core.contains_QMARK_(o,"init");
var has_from = cljs.core.contains_QMARK_(o,"from");
if(((has_init) && (has_from))){
return valoric.kernel.gate1.refuse(path,"a cell states \"init\" or \"from\", never both");
} else {
if((!(((has_init) || (has_from))))){
return valoric.kernel.gate1.refuse(path,"a cell states \"init\" or \"from\", it states neither");
} else {
var cid = valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));
var _ = ((has_init)?valoric.kernel.gate1.val_seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"init"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"init")):null);
var ___$1 = ((has_from)?valoric.kernel.gate1.expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"from"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"from"),(0)):null);
var t = valoric.kernel.gate1.ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"ty"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"ty"),(0));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cid,t], null);

}
}
});
valoric.kernel.gate1.edge = (function valoric$kernel$gate1$edge(v,path){
var o = valoric.kernel.gate1.obj_seat(path,v);
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["dst","fn","slot","src"], null),null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"dst"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"dst"));

var f_38712 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fn"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"fn"));
if(cljs.core.truth_((valoric.kernel.gate1.wire_fns.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.wire_fns.cljs$core$IFn$_invoke$arity$1(f_38712) : valoric.kernel.gate1.wire_fns.call(null,f_38712)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fn"),["unknown fn \"",f_38712,"\""].join(''));
}

var sl_38713 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"slot"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"slot"));
if(cljs.core.truth_((valoric.kernel.gate1.slots.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.slots.cljs$core$IFn$_invoke$arity$1(sl_38713) : valoric.kernel.gate1.slots.call(null,sl_38713)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"slot"),["unknown slot \"",sl_38713,"\""].join(''));
}

var src = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"src"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"src"));
if(clojure.string.starts_with_QMARK_(src,".")){
return null;
} else {
return valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"src"),src);
}
});
valoric.kernel.gate1.path_val = (function valoric$kernel$gate1$path_val(v,path){
var o = valoric.kernel.gate1.obj_seat(path,v);
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["root","steps"], null),null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"root"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"root"));

var sj = valoric.kernel.gate1.arr_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"steps"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"steps"));
var seq__38541 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(sj)));
var chunk__38542 = null;
var count__38543 = (0);
var i__38544 = (0);
while(true){
if((i__38544 < count__38543)){
var i = chunk__38542.cljs$core$IIndexed$_nth$arity$2(null,i__38544);
var so_38714 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sj,i));
valoric.kernel.gate1.keys_BANG_(so_38714,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["k","v"], null),null);

var k_38715 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(so_38714,"k"));
var vv_38716 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"v"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(so_38714,"v"));
if(cljs.core.truth_((valoric.kernel.gate1.step_kinds.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.step_kinds.cljs$core$IFn$_invoke$arity$1(k_38715) : valoric.kernel.gate1.step_kinds.call(null,k_38715)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),["unknown step kind \"",k_38715,"\""].join(''));
}


var G__38717 = seq__38541;
var G__38718 = chunk__38542;
var G__38719 = count__38543;
var G__38720 = (i__38544 + (1));
seq__38541 = G__38717;
chunk__38542 = G__38718;
count__38543 = G__38719;
i__38544 = G__38720;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38541);
if(temp__5804__auto__){
var seq__38541__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38541__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38541__$1);
var G__38721 = cljs.core.chunk_rest(seq__38541__$1);
var G__38722 = c__5525__auto__;
var G__38723 = cljs.core.count(c__5525__auto__);
var G__38724 = (0);
seq__38541 = G__38721;
chunk__38542 = G__38722;
count__38543 = G__38723;
i__38544 = G__38724;
continue;
} else {
var i = cljs.core.first(seq__38541__$1);
var so_38725 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sj,i));
valoric.kernel.gate1.keys_BANG_(so_38725,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["k","v"], null),null);

var k_38726 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(so_38725,"k"));
var vv_38727 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"v"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(so_38725,"v"));
if(cljs.core.truth_((valoric.kernel.gate1.step_kinds.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.step_kinds.cljs$core$IFn$_invoke$arity$1(k_38726) : valoric.kernel.gate1.step_kinds.call(null,k_38726)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),["unknown step kind \"",k_38726,"\""].join(''));
}


var G__38728 = cljs.core.next(seq__38541__$1);
var G__38729 = null;
var G__38730 = (0);
var G__38731 = (0);
seq__38541 = G__38728;
chunk__38542 = G__38729;
count__38543 = G__38730;
i__38544 = G__38731;
continue;
}
} else {
return null;
}
}
break;
}
});
valoric.kernel.gate1.act = (function valoric$kernel$gate1$act(v,path){
var o = valoric.kernel.gate1.obj_seat(path,v);
if(cljs.core.contains_QMARK_(o,"a")){
} else {
valoric.kernel.gate1.refuse(path,"missing key \"a\"");
}

var a = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"a"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"a"));
var G__38545 = a;
switch (G__38545) {
case "set":
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["a","cell","to"], null),null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"cell"));

return valoric.kernel.gate1.val_seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"to"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"to"));

break;
case "toggle":
if(cljs.core.contains_QMARK_(o,"path")){
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["a","path"], null),null);

return valoric.kernel.gate1.path_val(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"path"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"path"));
} else {
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["a","cell"], null),null);

return valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"cell"));
}

break;
case "incr":
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["a","cell"], null),null);

return valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"cell"));

break;
case "append":
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["a","fields","list","seq"], null),null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"list"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"list"));

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"seq"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"seq"));

var fj = valoric.kernel.gate1.arr_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fields"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"fields"));
var seq__38546 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(fj)));
var chunk__38547 = null;
var count__38548 = (0);
var i__38549 = (0);
while(true){
if((i__38549 < count__38548)){
var i = chunk__38547.cljs$core$IIndexed$_nth$arity$2(null,i__38549);
var fo_38733 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fj,i));
valoric.kernel.gate1.keys_BANG_(fo_38733,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["from","name"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"name"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38733,"name"));

valoric.kernel.gate1.expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38733,"from"),cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"from"], 0)),(0));


var G__38734 = seq__38546;
var G__38735 = chunk__38547;
var G__38736 = count__38548;
var G__38737 = (i__38549 + (1));
seq__38546 = G__38734;
chunk__38547 = G__38735;
count__38548 = G__38736;
i__38549 = G__38737;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38546);
if(temp__5804__auto__){
var seq__38546__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38546__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38546__$1);
var G__38738 = cljs.core.chunk_rest(seq__38546__$1);
var G__38739 = c__5525__auto__;
var G__38740 = cljs.core.count(c__5525__auto__);
var G__38741 = (0);
seq__38546 = G__38738;
chunk__38547 = G__38739;
count__38548 = G__38740;
i__38549 = G__38741;
continue;
} else {
var i = cljs.core.first(seq__38546__$1);
var fo_38742 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fj,i));
valoric.kernel.gate1.keys_BANG_(fo_38742,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["from","name"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"name"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38742,"name"));

valoric.kernel.gate1.expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_38742,"from"),cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"from"], 0)),(0));


var G__38743 = cljs.core.next(seq__38546__$1);
var G__38744 = null;
var G__38745 = (0);
var G__38746 = (0);
seq__38546 = G__38743;
chunk__38547 = G__38744;
count__38548 = G__38745;
i__38549 = G__38746;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "drop":
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["a","key","list"], null),null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"list"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"list"));

return valoric.kernel.gate1.expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"key"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"key"),(0));

break;
case "patch":
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["a","path","to"], null),null);

valoric.kernel.gate1.path_val(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"path"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"path"));

return valoric.kernel.gate1.val_seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"to"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"to"));

break;
case "move":
valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["a","from","key","to"], null),null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"from"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"from"));

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"to"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"to"));

return valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"key"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"key"));

break;
default:
return valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"a"),["unknown action \"",a,"\""].join(''));

}
});
valoric.kernel.gate1.node_seats = new cljs.core.PersistentArrayMap(null, 8, ["stack",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"required","required",1807647006),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, ["dir","gap","id","k","kids"], null)], null),"text",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"required","required",1807647006),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["content","id","k"], null)], null),"button",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"required","required",1807647006),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["act","id","k","label"], null)], null),"input",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"required","required",1807647006),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cell","id","k","placeholder"], null)], null),"each",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"required","required",1807647006),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["id","k","kids","src"], null)], null),"img",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"required","required",1807647006),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["alt","id","k","src"], null)], null),"grid",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"required","required",1807647006),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cols","gap","id","k","kids"], null)], null),"screen",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"required","required",1807647006),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["at","id","k","kids"], null)], null)], null);
valoric.kernel.gate1.child_seats = cljs.core.update_vals(valoric.kernel.gate1.node_seats,(function (p__38550){
var map__38551 = p__38550;
var map__38551__$1 = cljs.core.__destructure_map(map__38551);
var required = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38551__$1,new cljs.core.Keyword(null,"required","required",1807647006));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"required","required",1807647006),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(required,"pos")], null);
}));
valoric.kernel.gate1.ty_name = (function valoric$kernel$gate1$ty_name(t){
if(cljs.core.map_QMARK_(t)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"t");
} else {
return t;
}
});
valoric.kernel.gate1.at_cell = (function valoric$kernel$gate1$at_cell(at,path,cell_tys){
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cell_tys,at,new cljs.core.Keyword("valoric.kernel.gate1","none","valoric.kernel.gate1/none",3567193));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.Keyword("valoric.kernel.gate1","none","valoric.kernel.gate1/none",3567193))){
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"at"),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(at),"\""].join(''));
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.ty_name(t),"str")){
return null;
} else {
return valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"at"),["router cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(at),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate1.ty_name(t)),", a router needs str"].join(''));
}
});
valoric.kernel.gate1.screens = (function valoric$kernel$gate1$screens(ks,path){
if(cljs.core.empty_QMARK_(ks)){
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"kids"),"a router has no screens");
} else {
}

var seen = cljs.core.volatile_BANG_(cljs.core.PersistentHashSet.EMPTY);
var seq__38552 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(ks)));
var chunk__38553 = null;
var count__38554 = (0);
var i__38555 = (0);
while(true){
if((i__38555 < count__38554)){
var i = chunk__38553.cljs$core$IIndexed$_nth$arity$2(null,i__38555);
var kid_38747 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ks,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,"id"], null));
if(cljs.core.contains_QMARK_(cljs.core.deref(seen),kid_38747)){
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"id"], 0)),["screen \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(kid_38747),"\" is already declared"].join(''));
} else {
}

seen.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(seen.cljs$core$IDeref$_deref$arity$1(null),kid_38747));


var G__38748 = seq__38552;
var G__38749 = chunk__38553;
var G__38750 = count__38554;
var G__38751 = (i__38555 + (1));
seq__38552 = G__38748;
chunk__38553 = G__38749;
count__38554 = G__38750;
i__38555 = G__38751;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38552);
if(temp__5804__auto__){
var seq__38552__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38552__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38552__$1);
var G__38752 = cljs.core.chunk_rest(seq__38552__$1);
var G__38753 = c__5525__auto__;
var G__38754 = cljs.core.count(c__5525__auto__);
var G__38755 = (0);
seq__38552 = G__38752;
chunk__38553 = G__38753;
count__38554 = G__38754;
i__38555 = G__38755;
continue;
} else {
var i = cljs.core.first(seq__38552__$1);
var kid_38756 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ks,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,"id"], null));
if(cljs.core.contains_QMARK_(cljs.core.deref(seen),kid_38756)){
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"id"], 0)),["screen \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(kid_38756),"\" is already declared"].join(''));
} else {
}

seen.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(seen.cljs$core$IDeref$_deref$arity$1(null),kid_38756));


var G__38757 = cljs.core.next(seq__38552__$1);
var G__38758 = null;
var G__38759 = (0);
var G__38760 = (0);
seq__38552 = G__38757;
chunk__38553 = G__38758;
count__38554 = G__38759;
i__38555 = G__38760;
continue;
}
} else {
return null;
}
}
break;
}
});
valoric.kernel.gate1.kids = (function valoric$kernel$gate1$kids(v,path,cell_tys){
var ks = valoric.kernel.gate1.arr_seat(path,v);
var seq__38556_38761 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(ks)));
var chunk__38557_38762 = null;
var count__38558_38763 = (0);
var i__38559_38764 = (0);
while(true){
if((i__38559_38764 < count__38558_38763)){
var i_38765 = chunk__38557_38762.cljs$core$IIndexed$_nth$arity$2(null,i__38559_38764);
var G__38566_38766 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ks,i_38765);
var G__38567_38767 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,i_38765);
var G__38568_38768 = cell_tys;
(valoric.kernel.gate1.child.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.child.cljs$core$IFn$_invoke$arity$3(G__38566_38766,G__38567_38767,G__38568_38768) : valoric.kernel.gate1.child.call(null,G__38566_38766,G__38567_38767,G__38568_38768));


var G__38769 = seq__38556_38761;
var G__38770 = chunk__38557_38762;
var G__38771 = count__38558_38763;
var G__38772 = (i__38559_38764 + (1));
seq__38556_38761 = G__38769;
chunk__38557_38762 = G__38770;
count__38558_38763 = G__38771;
i__38559_38764 = G__38772;
continue;
} else {
var temp__5804__auto___38773 = cljs.core.seq(seq__38556_38761);
if(temp__5804__auto___38773){
var seq__38556_38774__$1 = temp__5804__auto___38773;
if(cljs.core.chunked_seq_QMARK_(seq__38556_38774__$1)){
var c__5525__auto___38775 = cljs.core.chunk_first(seq__38556_38774__$1);
var G__38776 = cljs.core.chunk_rest(seq__38556_38774__$1);
var G__38777 = c__5525__auto___38775;
var G__38778 = cljs.core.count(c__5525__auto___38775);
var G__38779 = (0);
seq__38556_38761 = G__38776;
chunk__38557_38762 = G__38777;
count__38558_38763 = G__38778;
i__38559_38764 = G__38779;
continue;
} else {
var i_38780 = cljs.core.first(seq__38556_38774__$1);
var G__38569_38781 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ks,i_38780);
var G__38570_38782 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,i_38780);
var G__38571_38783 = cell_tys;
(valoric.kernel.gate1.child.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.child.cljs$core$IFn$_invoke$arity$3(G__38569_38781,G__38570_38782,G__38571_38783) : valoric.kernel.gate1.child.call(null,G__38569_38781,G__38570_38782,G__38571_38783));


var G__38784 = cljs.core.next(seq__38556_38774__$1);
var G__38785 = null;
var G__38786 = (0);
var G__38787 = (0);
seq__38556_38761 = G__38784;
chunk__38557_38762 = G__38785;
count__38558_38763 = G__38786;
i__38559_38764 = G__38787;
continue;
}
} else {
}
}
break;
}

return ks;
});
valoric.kernel.gate1.node_kind = (function valoric$kernel$gate1$node_kind(o,path,k,cell_tys){
var required = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.node_seats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,new cljs.core.Keyword(null,"required","required",1807647006)], null));
var G__38572 = k;
switch (G__38572) {
case "stack":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.dir_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"dir"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"dir"));

valoric.kernel.gate1.rank_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"gap"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"gap"));

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));

return valoric.kernel.gate1.kids(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"kids"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"kids"),cell_tys);

break;
case "text":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"content"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"content"));

return valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));

break;
case "button":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.act(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"act"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"act"));

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));

return valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"label"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"label"));

break;
case "input":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"cell"));

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));

return valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"placeholder"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"placeholder"));

break;
case "each":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"src"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"src"));

return valoric.kernel.gate1.kids(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"kids"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"kids"),cell_tys);

break;
case "img":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"src"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"src"));

return valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"alt"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"alt"));

break;
case "grid":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.cols_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cols"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"cols"));

valoric.kernel.gate1.rank_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"gap"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"gap"));

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));

return valoric.kernel.gate1.kids(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"kids"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"kids"),cell_tys);

break;
case "screen":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

var at_38789 = valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"at"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"at"));
valoric.kernel.gate1.at_cell(at_38789,path,cell_tys);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));

var ks = valoric.kernel.gate1.kids(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"kids"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"kids"),cell_tys);
return valoric.kernel.gate1.screens(ks,path);

break;
default:
return valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"k"),["unknown kind \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));

}
});
valoric.kernel.gate1.child_kind = (function valoric$kernel$gate1$child_kind(o,path,k,cell_tys){
var required = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.child_seats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,new cljs.core.Keyword(null,"required","required",1807647006)], null));
var G__38573 = k;
switch (G__38573) {
case "stack":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.dir_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"dir"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"dir"));

valoric.kernel.gate1.rank_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"gap"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"gap"));

return valoric.kernel.gate1.kids(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"kids"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"kids"),cell_tys);

break;
case "text":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

return valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"content"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"content"));

break;
case "button":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.act(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"act"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"act"));

return valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"label"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"label"));

break;
case "input":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"cell"));

return valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"placeholder"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"placeholder"));

break;
case "each":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"src"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"src"));

return valoric.kernel.gate1.kids(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"kids"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"kids"),cell_tys);

break;
case "img":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"src"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"src"));

return valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"alt"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"alt"));

break;
case "grid":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.cols_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cols"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"cols"));

valoric.kernel.gate1.rank_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"gap"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"gap"));

return valoric.kernel.gate1.kids(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"kids"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"kids"),cell_tys);

break;
case "screen":
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

var at_38791 = valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"at"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"at"));
valoric.kernel.gate1.at_cell(at_38791,path,cell_tys);

var ks = valoric.kernel.gate1.kids(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"kids"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"kids"),cell_tys);
return valoric.kernel.gate1.screens(ks,path);

break;
default:
return valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"k"),["unknown kind \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));

}
});
valoric.kernel.gate1.node = (function valoric$kernel$gate1$node(v,path,cell_tys){
var o = valoric.kernel.gate1.obj_seat(path,v);
if(cljs.core.contains_QMARK_(o,"k")){
} else {
valoric.kernel.gate1.refuse(path,"missing key \"k\"");
}

var k = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"k"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"k"));
valoric.kernel.gate1.node_kind(o,path,k,cell_tys);

valoric.kernel.gate1.style_opt(o,path);

return valoric.kernel.gate1.role_opt(o,path);
});
valoric.kernel.gate1.child = (function valoric$kernel$gate1$child(v,path,cell_tys){
var o = valoric.kernel.gate1.obj_seat(path,v);
if(cljs.core.contains_QMARK_(o,"k")){
} else {
valoric.kernel.gate1.refuse(path,"missing key \"k\"");
}

var k = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"k"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"k"));
var required = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.child_seats,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,new cljs.core.Keyword(null,"required","required",1807647006)], null));
valoric.kernel.gate1.keys_BANG_(o,path,required,null);

valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"id"));

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"pos"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"pos"));

valoric.kernel.gate1.child_kind(o,path,k,cell_tys);

valoric.kernel.gate1.style_opt(o,path);

return valoric.kernel.gate1.role_opt(o,path);
});
valoric.kernel.gate1.app = (function valoric$kernel$gate1$app(doc){
var o = valoric.kernel.gate1.obj_seat(cljs.core.PersistentVector.EMPTY,doc);
valoric.kernel.gate1.keys_BANG_(o,cljs.core.PersistentVector.EMPTY,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells","edges","root","v"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["clock"], null));

var cells = valoric.kernel.gate1.arr_seat(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells"], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"cells"));
var pairs = cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (i,c){
return valoric.kernel.gate1.cell(c,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i], null));
}),cells);
var cell_tys = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__38574){
var vec__38575 = p__38574;
var cid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38575,(0),null);
var t = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38575,(1),null);
if(cljs.core.contains_QMARK_(m,cid)){
return m;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,cid,t);
}
}),cljs.core.PersistentArrayMap.EMPTY,pairs);
var edges = valoric.kernel.gate1.arr_seat(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges"], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"edges"));
var seq__38578_38792 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__38579_38793 = null;
var count__38580_38794 = (0);
var i__38581_38795 = (0);
while(true){
if((i__38581_38795 < count__38580_38794)){
var i_38796 = chunk__38579_38793.cljs$core$IIndexed$_nth$arity$2(null,i__38581_38795);
valoric.kernel.gate1.edge(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_38796),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges",i_38796], null));


var G__38797 = seq__38578_38792;
var G__38798 = chunk__38579_38793;
var G__38799 = count__38580_38794;
var G__38800 = (i__38581_38795 + (1));
seq__38578_38792 = G__38797;
chunk__38579_38793 = G__38798;
count__38580_38794 = G__38799;
i__38581_38795 = G__38800;
continue;
} else {
var temp__5804__auto___38801 = cljs.core.seq(seq__38578_38792);
if(temp__5804__auto___38801){
var seq__38578_38802__$1 = temp__5804__auto___38801;
if(cljs.core.chunked_seq_QMARK_(seq__38578_38802__$1)){
var c__5525__auto___38803 = cljs.core.chunk_first(seq__38578_38802__$1);
var G__38804 = cljs.core.chunk_rest(seq__38578_38802__$1);
var G__38805 = c__5525__auto___38803;
var G__38806 = cljs.core.count(c__5525__auto___38803);
var G__38807 = (0);
seq__38578_38792 = G__38804;
chunk__38579_38793 = G__38805;
count__38580_38794 = G__38806;
i__38581_38795 = G__38807;
continue;
} else {
var i_38808 = cljs.core.first(seq__38578_38802__$1);
valoric.kernel.gate1.edge(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_38808),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges",i_38808], null));


var G__38809 = cljs.core.next(seq__38578_38802__$1);
var G__38810 = null;
var G__38811 = (0);
var G__38812 = (0);
seq__38578_38792 = G__38809;
chunk__38579_38793 = G__38810;
count__38580_38794 = G__38811;
i__38581_38795 = G__38812;
continue;
}
} else {
}
}
break;
}

valoric.kernel.gate1.node(cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"root"),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["root"], null),cell_tys);

valoric.kernel.gate1.int_seat(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["v"], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"v"));

if(cljs.core.contains_QMARK_(o,"clock")){
valoric.kernel.gate1.str_seat(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["clock"], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"clock"));
} else {
}

return doc;
});
/**
 * Gate 1 — shape. Validates the wire EDN document in place; returns
 *   {:ok true :doc doc} or {:ok false :errors [{:gate :g1 :path [...] :msg ...}]}.
 *   The first refusal in canonical document order is returned.
 */
valoric.kernel.gate1.shape = (function valoric$kernel$gate1$shape(doc){
try{valoric.kernel.gate1.app(doc);

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),true,new cljs.core.Keyword(null,"doc","doc",1913296891),doc], null);
}catch (e38582){if((e38582 instanceof cljs.core.ExceptionInfo)){
var e = e38582;
if(cljs.core.truth_(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(cljs.core.ex_data(e)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"errors","errors",-908790718),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.select_keys(cljs.core.ex_data(e),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"msg","msg",-1386103444)], null))], null)], null);
} else {
throw e;
}
} else {
throw e38582;

}
}});
/**
 * The refusal's human line: at <path>: <msg>.
 */
valoric.kernel.gate1.render_error = (function valoric$kernel$gate1$render_error(p__38583){
var map__38584 = p__38583;
var map__38584__$1 = cljs.core.__destructure_map(map__38584);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38584__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var msg = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38584__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
return ["at ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path], 0)),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('');
});

//# sourceMappingURL=valoric.kernel.gate1.js.map
