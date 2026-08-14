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
try{return Long.parseLong(k);
}catch (e32526){if((e32526 instanceof valoric.kernel.gate1.Exception)){
var _ = e32526;
return Long.MAX_VALUE;
} else {
throw e32526;

}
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
var iter__5480__auto__ = (function valoric$kernel$gate1$tone_paints_$_iter__32531(s__32532){
return (new cljs.core.LazySeq(null,(function (){
var s__32532__$1 = s__32532;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__32532__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var ramp = cljs.core.first(xs__6360__auto__);
var iterys__5476__auto__ = ((function (s__32532__$1,ramp,xs__6360__auto__,temp__5804__auto__){
return (function valoric$kernel$gate1$tone_paints_$_iter__32531_$_iter__32533(s__32534){
return (new cljs.core.LazySeq(null,((function (s__32532__$1,ramp,xs__6360__auto__,temp__5804__auto__){
return (function (){
var s__32534__$1 = s__32534;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__32534__$1);
if(temp__5804__auto____$1){
var s__32534__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__32534__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__32534__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__32536 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__32535 = (0);
while(true){
if((i__32535 < size__5479__auto__)){
var step = cljs.core._nth(c__5478__auto__,i__32535);
cljs.core.chunk_append(b__32536,[cljs.core.name(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''));

var G__33036 = (i__32535 + (1));
i__32535 = G__33036;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__32536),valoric$kernel$gate1$tone_paints_$_iter__32531_$_iter__32533(cljs.core.chunk_rest(s__32534__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__32536),null);
}
} else {
var step = cljs.core.first(s__32534__$2);
return cljs.core.cons([cljs.core.name(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),valoric$kernel$gate1$tone_paints_$_iter__32531_$_iter__32533(cljs.core.rest(s__32534__$2)));
}
} else {
return null;
}
break;
}
});})(s__32532__$1,ramp,xs__6360__auto__,temp__5804__auto__))
,null,null));
});})(s__32532__$1,ramp,xs__6360__auto__,temp__5804__auto__))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.numeric_key,cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.tokens(),cljs.core.name(ramp))))));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$kernel$gate1$tone_paints_$_iter__32531(cljs.core.rest(s__32532__$1)));
} else {
var G__33037 = cljs.core.rest(s__32532__$1);
s__32532__$1 = G__33037;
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
var vec__32540 = temp__5802__auto__;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32540,(0),null);
var ms = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32540,(1),null);
return Long.parseLong(ms);
} else {
return Long.MAX_VALUE;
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
var allow = (function (){var G__32553 = cljs.core.set(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(required,opt));
if(cljs.core.contains_QMARK_(cljs.core.set(required),"k")){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(G__32553,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","role"], null));
} else {
return G__32553;
}
})();
var seq__32554_33062 = cljs.core.seq(required);
var chunk__32555_33063 = null;
var count__32556_33064 = (0);
var i__32557_33065 = (0);
while(true){
if((i__32557_33065 < count__32556_33064)){
var k_33066 = chunk__32555_33063.cljs$core$IIndexed$_nth$arity$2(null,i__32557_33065);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,k_33066) == null)){
valoric.kernel.gate1.refuse(path,["missing key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_33066),"\""].join(''));
} else {
}


var G__33081 = seq__32554_33062;
var G__33082 = chunk__32555_33063;
var G__33083 = count__32556_33064;
var G__33084 = (i__32557_33065 + (1));
seq__32554_33062 = G__33081;
chunk__32555_33063 = G__33082;
count__32556_33064 = G__33083;
i__32557_33065 = G__33084;
continue;
} else {
var temp__5804__auto___33085 = cljs.core.seq(seq__32554_33062);
if(temp__5804__auto___33085){
var seq__32554_33090__$1 = temp__5804__auto___33085;
if(cljs.core.chunked_seq_QMARK_(seq__32554_33090__$1)){
var c__5525__auto___33091 = cljs.core.chunk_first(seq__32554_33090__$1);
var G__33092 = cljs.core.chunk_rest(seq__32554_33090__$1);
var G__33093 = c__5525__auto___33091;
var G__33094 = cljs.core.count(c__5525__auto___33091);
var G__33095 = (0);
seq__32554_33062 = G__33092;
chunk__32555_33063 = G__33093;
count__32556_33064 = G__33094;
i__32557_33065 = G__33095;
continue;
} else {
var k_33096 = cljs.core.first(seq__32554_33090__$1);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,k_33096) == null)){
valoric.kernel.gate1.refuse(path,["missing key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_33096),"\""].join(''));
} else {
}


var G__33097 = cljs.core.next(seq__32554_33090__$1);
var G__33098 = null;
var G__33099 = (0);
var G__33100 = (0);
seq__32554_33062 = G__33097;
chunk__32555_33063 = G__33098;
count__32556_33064 = G__33099;
i__32557_33065 = G__33100;
continue;
}
} else {
}
}
break;
}

var seq__32567 = cljs.core.seq(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.keys(o)));
var chunk__32568 = null;
var count__32569 = (0);
var i__32570 = (0);
while(true){
if((i__32570 < count__32569)){
var k = chunk__32568.cljs$core$IIndexed$_nth$arity$2(null,i__32570);
if(cljs.core.truth_((allow.cljs$core$IFn$_invoke$arity$1 ? allow.cljs$core$IFn$_invoke$arity$1(k) : allow.call(null,k)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,k),["unknown key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));
}


var G__33103 = seq__32567;
var G__33104 = chunk__32568;
var G__33105 = count__32569;
var G__33106 = (i__32570 + (1));
seq__32567 = G__33103;
chunk__32568 = G__33104;
count__32569 = G__33105;
i__32570 = G__33106;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32567);
if(temp__5804__auto__){
var seq__32567__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32567__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32567__$1);
var G__33107 = cljs.core.chunk_rest(seq__32567__$1);
var G__33108 = c__5525__auto__;
var G__33109 = cljs.core.count(c__5525__auto__);
var G__33110 = (0);
seq__32567 = G__33107;
chunk__32568 = G__33108;
count__32569 = G__33109;
i__32570 = G__33110;
continue;
} else {
var k = cljs.core.first(seq__32567__$1);
if(cljs.core.truth_((allow.cljs$core$IFn$_invoke$arity$1 ? allow.cljs$core$IFn$_invoke$arity$1(k) : allow.call(null,k)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,k),["unknown key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));
}


var G__33111 = cljs.core.next(seq__32567__$1);
var G__33112 = null;
var G__33113 = (0);
var G__33114 = (0);
seq__32567 = G__33111;
chunk__32568 = G__33112;
count__32569 = G__33113;
i__32570 = G__33114;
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
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"v","v",21465059),cljs.core.take.cljs$core$IFn$_invoke$arity$2((2),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.juxt.cljs$core$IFn$_invoke$arity$2((function (p1__32578_SHARP_){
return cljs.core.abs((new cljs.core.Keyword(null,"v","v",21465059).cljs$core$IFn$_invoke$arity$1(p1__32578_SHARP_) - n));
}),new cljs.core.Keyword(null,"v","v",21465059)),entries)))));
});
valoric.kernel.gate1.word_seat = (function valoric$kernel$gate1$word_seat(seat,path,v){
var map__32584 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate1.word_seats,seat);
var map__32584__$1 = cljs.core.__destructure_map(map__32584);
var what = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32584__$1,new cljs.core.Keyword(null,"what","what",987290269));
var plural = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32584__$1,new cljs.core.Keyword(null,"plural","plural",-881591021));
var ladder = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32584__$1,new cljs.core.Keyword(null,"ladder","ladder",956303832));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32584__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var nearest_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32584__$1,new cljs.core.Keyword(null,"nearest?","nearest?",-1599773225));
var typed = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32584__$1,new cljs.core.Keyword(null,"typed","typed",-1899219128));
if(cljs.core.integer_QMARK_(v)){
if(cljs.core.truth_(nearest_QMARK_)){
return valoric.kernel.gate1.refuse(path,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)," is not ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(what),"; nearest: ",valoric.kernel.gate1.near(cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (n){
var vec__32590 = (vals.cljs$core$IFn$_invoke$arity$1 ? vals.cljs$core$IFn$_invoke$arity$1(n) : vals.call(null,n));
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32590,(0),null);
var l = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32590,(1),null);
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

var seq__32621 = cljs.core.seq(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.keys(o)));
var chunk__32622 = null;
var count__32623 = (0);
var i__32624 = (0);
while(true){
if((i__32624 < count__32623)){
var k = chunk__32622.cljs$core$IIndexed$_nth$arity$2(null,i__32624);
var p_33120 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,k);
var fv_33121 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,k);
var G__32633_33122 = k;
switch (G__32633_33122) {
case "bg":
valoric.kernel.gate1.paint_seat(p_33120,fv_33121);

break;
case "fg":
valoric.kernel.gate1.paint_seat(p_33120,fv_33121);

break;
case "border":
var bo_33124 = valoric.kernel.gate1.obj_seat(p_33120,fv_33121);
valoric.kernel.gate1.stroke_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33120,"w"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(bo_33124,"w"));

valoric.kernel.gate1.paint_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33120,"p"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(bo_33124,"p"));

break;
case "shadow":
valoric.kernel.gate1.elev_seat(p_33120,fv_33121);

break;
case "measure":
valoric.kernel.gate1.measure_seat(p_33120,fv_33121);

break;
case "align":
valoric.kernel.gate1.align_seat(p_33120,fv_33121);

break;
case "family":
valoric.kernel.gate1.family_seat(p_33120,fv_33121);

break;
case "weight":
valoric.kernel.gate1.weight_seat(p_33120,fv_33121);

break;
case "track":
valoric.kernel.gate1.track_seat(p_33120,fv_33121);

break;
case "motion":
valoric.kernel.gate1.motion_seat(p_33120,fv_33121);

break;
case "pad":
valoric.kernel.gate1.rank_seat(p_33120,fv_33121);

break;
case "radius":
valoric.kernel.gate1.radius_seat(p_33120,fv_33121);

break;
case "step":
valoric.kernel.gate1.step_seat(p_33120,fv_33121);

break;
default:
valoric.kernel.gate1.refuse(p_33120,["unknown key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));

}


var G__33125 = seq__32621;
var G__33126 = chunk__32622;
var G__33127 = count__32623;
var G__33128 = (i__32624 + (1));
seq__32621 = G__33125;
chunk__32622 = G__33126;
count__32623 = G__33127;
i__32624 = G__33128;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32621);
if(temp__5804__auto__){
var seq__32621__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32621__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32621__$1);
var G__33129 = cljs.core.chunk_rest(seq__32621__$1);
var G__33130 = c__5525__auto__;
var G__33131 = cljs.core.count(c__5525__auto__);
var G__33132 = (0);
seq__32621 = G__33129;
chunk__32622 = G__33130;
count__32623 = G__33131;
i__32624 = G__33132;
continue;
} else {
var k = cljs.core.first(seq__32621__$1);
var p_33133 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,k);
var fv_33134 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,k);
var G__32641_33135 = k;
switch (G__32641_33135) {
case "bg":
valoric.kernel.gate1.paint_seat(p_33133,fv_33134);

break;
case "fg":
valoric.kernel.gate1.paint_seat(p_33133,fv_33134);

break;
case "border":
var bo_33137 = valoric.kernel.gate1.obj_seat(p_33133,fv_33134);
valoric.kernel.gate1.stroke_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33133,"w"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(bo_33137,"w"));

valoric.kernel.gate1.paint_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33133,"p"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(bo_33137,"p"));

break;
case "shadow":
valoric.kernel.gate1.elev_seat(p_33133,fv_33134);

break;
case "measure":
valoric.kernel.gate1.measure_seat(p_33133,fv_33134);

break;
case "align":
valoric.kernel.gate1.align_seat(p_33133,fv_33134);

break;
case "family":
valoric.kernel.gate1.family_seat(p_33133,fv_33134);

break;
case "weight":
valoric.kernel.gate1.weight_seat(p_33133,fv_33134);

break;
case "track":
valoric.kernel.gate1.track_seat(p_33133,fv_33134);

break;
case "motion":
valoric.kernel.gate1.motion_seat(p_33133,fv_33134);

break;
case "pad":
valoric.kernel.gate1.rank_seat(p_33133,fv_33134);

break;
case "radius":
valoric.kernel.gate1.radius_seat(p_33133,fv_33134);

break;
case "step":
valoric.kernel.gate1.step_seat(p_33133,fv_33134);

break;
default:
valoric.kernel.gate1.refuse(p_33133,["unknown key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),"\""].join(''));

}


var G__33138 = cljs.core.next(seq__32621__$1);
var G__33139 = null;
var G__33140 = (0);
var G__33141 = (0);
seq__32621 = G__33138;
chunk__32622 = G__33139;
count__32623 = G__33140;
i__32624 = G__33141;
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
var G__32651 = t;
switch (G__32651) {
case "list":
var G__32652 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of");
var G__32653 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
var G__32654 = (depth + (1));
return (valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3(G__32652,G__32653,G__32654) : valoric.kernel.gate1.ty.call(null,G__32652,G__32653,G__32654));

break;
case "rec":
var fs = valoric.kernel.gate1.arr_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fields"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields"));
var seq__32655 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(fs)));
var chunk__32656 = null;
var count__32657 = (0);
var i__32658 = (0);
while(true){
if((i__32658 < count__32657)){
var i = chunk__32656.cljs$core$IIndexed$_nth$arity$2(null,i__32658);
var fo_33144 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fs,i));
valoric.kernel.gate1.keys_BANG_(fo_33144,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["name","ty"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"name"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33144,"name"));

var G__32694_33146 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33144,"ty");
var G__32695_33147 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"ty"], 0));
var G__32696_33148 = (depth + (1));
(valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3(G__32694_33146,G__32695_33147,G__32696_33148) : valoric.kernel.gate1.ty.call(null,G__32694_33146,G__32695_33147,G__32696_33148));


var G__33149 = seq__32655;
var G__33150 = chunk__32656;
var G__33151 = count__32657;
var G__33152 = (i__32658 + (1));
seq__32655 = G__33149;
chunk__32656 = G__33150;
count__32657 = G__33151;
i__32658 = G__33152;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32655);
if(temp__5804__auto__){
var seq__32655__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32655__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32655__$1);
var G__33153 = cljs.core.chunk_rest(seq__32655__$1);
var G__33154 = c__5525__auto__;
var G__33155 = cljs.core.count(c__5525__auto__);
var G__33156 = (0);
seq__32655 = G__33153;
chunk__32656 = G__33154;
count__32657 = G__33155;
i__32658 = G__33156;
continue;
} else {
var i = cljs.core.first(seq__32655__$1);
var fo_33157 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fs,i));
valoric.kernel.gate1.keys_BANG_(fo_33157,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["name","ty"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"name"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33157,"name"));

var G__32707_33158 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33157,"ty");
var G__32708_33159 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"ty"], 0));
var G__32709_33160 = (depth + (1));
(valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.ty.cljs$core$IFn$_invoke$arity$3(G__32707_33158,G__32708_33159,G__32709_33160) : valoric.kernel.gate1.ty.call(null,G__32707_33158,G__32708_33159,G__32709_33160));


var G__33161 = cljs.core.next(seq__32655__$1);
var G__33162 = null;
var G__33163 = (0);
var G__33164 = (0);
seq__32655 = G__33161;
chunk__32656 = G__33162;
count__32657 = G__33163;
i__32658 = G__33164;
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
var G__32752 = t;
switch (G__32752) {
case "list":
valoric.kernel.gate1.keys_BANG_(v,path,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["items","of","t"], null),null);

valoric.kernel.gate1.ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of"),(0));

var items = valoric.kernel.gate1.arr_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"items"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"items"));
var seq__32777 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(items)));
var chunk__32778 = null;
var count__32779 = (0);
var i__32780 = (0);
while(true){
if((i__32780 < count__32779)){
var i = chunk__32778.cljs$core$IIndexed$_nth$arity$2(null,i__32780);
var G__32810_33166 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,i);
var G__32811_33167 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"items",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
(valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2(G__32810_33166,G__32811_33167) : valoric.kernel.gate1.val_seat.call(null,G__32810_33166,G__32811_33167));


var G__33168 = seq__32777;
var G__33169 = chunk__32778;
var G__33170 = count__32779;
var G__33171 = (i__32780 + (1));
seq__32777 = G__33168;
chunk__32778 = G__33169;
count__32779 = G__33170;
i__32780 = G__33171;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32777);
if(temp__5804__auto__){
var seq__32777__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32777__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32777__$1);
var G__33172 = cljs.core.chunk_rest(seq__32777__$1);
var G__33173 = c__5525__auto__;
var G__33174 = cljs.core.count(c__5525__auto__);
var G__33175 = (0);
seq__32777 = G__33172;
chunk__32778 = G__33173;
count__32779 = G__33174;
i__32780 = G__33175;
continue;
} else {
var i = cljs.core.first(seq__32777__$1);
var G__32812_33176 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,i);
var G__32813_33177 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"items",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
(valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2(G__32812_33176,G__32813_33177) : valoric.kernel.gate1.val_seat.call(null,G__32812_33176,G__32813_33177));


var G__33178 = cljs.core.next(seq__32777__$1);
var G__33179 = null;
var G__33180 = (0);
var G__33181 = (0);
seq__32777 = G__33178;
chunk__32778 = G__33179;
count__32779 = G__33180;
i__32780 = G__33181;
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
var seq__32814 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(fs)));
var chunk__32815 = null;
var count__32816 = (0);
var i__32817 = (0);
while(true){
if((i__32817 < count__32816)){
var i = chunk__32815.cljs$core$IIndexed$_nth$arity$2(null,i__32817);
var fo_33184 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fs,i));
valoric.kernel.gate1.keys_BANG_(fo_33184,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["k","v"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33184,"k"));

var G__32834_33186 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33184,"v");
var G__32835_33187 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"v"], 0));
(valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2(G__32834_33186,G__32835_33187) : valoric.kernel.gate1.val_seat.call(null,G__32834_33186,G__32835_33187));


var G__33188 = seq__32814;
var G__33189 = chunk__32815;
var G__33190 = count__32816;
var G__33191 = (i__32817 + (1));
seq__32814 = G__33188;
chunk__32815 = G__33189;
count__32816 = G__33190;
i__32817 = G__33191;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32814);
if(temp__5804__auto__){
var seq__32814__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32814__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32814__$1);
var G__33194 = cljs.core.chunk_rest(seq__32814__$1);
var G__33195 = c__5525__auto__;
var G__33196 = cljs.core.count(c__5525__auto__);
var G__33197 = (0);
seq__32814 = G__33194;
chunk__32815 = G__33195;
count__32816 = G__33196;
i__32817 = G__33197;
continue;
} else {
var i = cljs.core.first(seq__32814__$1);
var fo_33198 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fs,i));
valoric.kernel.gate1.keys_BANG_(fo_33198,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["k","v"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33198,"k"));

var G__32842_33207 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33198,"v");
var G__32843_33208 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"v"], 0));
(valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate1.val_seat.cljs$core$IFn$_invoke$arity$2(G__32842_33207,G__32843_33208) : valoric.kernel.gate1.val_seat.call(null,G__32842_33207,G__32843_33208));


var G__33209 = cljs.core.next(seq__32814__$1);
var G__33210 = null;
var G__33211 = (0);
var G__33212 = (0);
seq__32814 = G__33209;
chunk__32815 = G__33210;
count__32816 = G__33211;
i__32817 = G__33212;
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
var G__32941 = cljs.core.first(tags);
switch (G__32941) {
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

var op_33221 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"op"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"op"));
if(cljs.core.truth_((valoric.kernel.gate1.bins.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.bins.cljs$core$IFn$_invoke$arity$1(op_33221) : valoric.kernel.gate1.bins.call(null,op_33221)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"op"),["unknown operator \"",op_33221,"\""].join(''));
}

var G__32942_33222 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"l");
var G__32943_33223 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"l");
var G__32944_33224 = (depth + (1));
(valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3(G__32942_33222,G__32943_33223,G__32944_33224) : valoric.kernel.gate1.expr.call(null,G__32942_33222,G__32943_33223,G__32944_33224));

var G__32945 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"r");
var G__32946 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"r");
var G__32947 = (depth + (1));
return (valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3(G__32945,G__32946,G__32947) : valoric.kernel.gate1.expr.call(null,G__32945,G__32946,G__32947));

break;
case "fn":
if((depth >= valoric.kernel.gate1.max_expr)){
valoric.kernel.gate1.refuse(path,["an expression nests past MAX_EXPR=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate1.max_expr)].join(''));
} else {
}

valoric.kernel.gate1.keys_BANG_(o,path,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["fn","of"], null),null);

var f_33226 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fn"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"fn"));
if(cljs.core.truth_((valoric.kernel.gate1.wire_fns.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.wire_fns.cljs$core$IFn$_invoke$arity$1(f_33226) : valoric.kernel.gate1.wire_fns.call(null,f_33226)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fn"),["unknown fn \"",f_33226,"\""].join(''));
}

var G__32948 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"of");
var G__32949 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
var G__32950 = (depth + (1));
return (valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.expr.cljs$core$IFn$_invoke$arity$3(G__32948,G__32949,G__32950) : valoric.kernel.gate1.expr.call(null,G__32948,G__32949,G__32950));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32941)].join('')));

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

var f_33256 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fn"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"fn"));
if(cljs.core.truth_((valoric.kernel.gate1.wire_fns.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.wire_fns.cljs$core$IFn$_invoke$arity$1(f_33256) : valoric.kernel.gate1.wire_fns.call(null,f_33256)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"fn"),["unknown fn \"",f_33256,"\""].join(''));
}

var sl_33257 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"slot"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"slot"));
if(cljs.core.truth_((valoric.kernel.gate1.slots.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.slots.cljs$core$IFn$_invoke$arity$1(sl_33257) : valoric.kernel.gate1.slots.call(null,sl_33257)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"slot"),["unknown slot \"",sl_33257,"\""].join(''));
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
var seq__32959 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(sj)));
var chunk__32960 = null;
var count__32961 = (0);
var i__32962 = (0);
while(true){
if((i__32962 < count__32961)){
var i = chunk__32960.cljs$core$IIndexed$_nth$arity$2(null,i__32962);
var so_33263 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sj,i));
valoric.kernel.gate1.keys_BANG_(so_33263,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["k","v"], null),null);

var k_33264 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(so_33263,"k"));
var vv_33265 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"v"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(so_33263,"v"));
if(cljs.core.truth_((valoric.kernel.gate1.step_kinds.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.step_kinds.cljs$core$IFn$_invoke$arity$1(k_33264) : valoric.kernel.gate1.step_kinds.call(null,k_33264)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),["unknown step kind \"",k_33264,"\""].join(''));
}


var G__33270 = seq__32959;
var G__33271 = chunk__32960;
var G__33272 = count__32961;
var G__33273 = (i__32962 + (1));
seq__32959 = G__33270;
chunk__32960 = G__33271;
count__32961 = G__33272;
i__32962 = G__33273;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32959);
if(temp__5804__auto__){
var seq__32959__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32959__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32959__$1);
var G__33278 = cljs.core.chunk_rest(seq__32959__$1);
var G__33279 = c__5525__auto__;
var G__33280 = cljs.core.count(c__5525__auto__);
var G__33281 = (0);
seq__32959 = G__33278;
chunk__32960 = G__33279;
count__32961 = G__33280;
i__32962 = G__33281;
continue;
} else {
var i = cljs.core.first(seq__32959__$1);
var so_33282 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(sj,i));
valoric.kernel.gate1.keys_BANG_(so_33282,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["k","v"], null),null);

var k_33296 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(so_33282,"k"));
var vv_33297 = valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"v"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(so_33282,"v"));
if(cljs.core.truth_((valoric.kernel.gate1.step_kinds.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate1.step_kinds.cljs$core$IFn$_invoke$arity$1(k_33296) : valoric.kernel.gate1.step_kinds.call(null,k_33296)))){
} else {
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"steps",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"k"], 0)),["unknown step kind \"",k_33296,"\""].join(''));
}


var G__33298 = cljs.core.next(seq__32959__$1);
var G__33299 = null;
var G__33300 = (0);
var G__33301 = (0);
seq__32959 = G__33298;
chunk__32960 = G__33299;
count__32961 = G__33300;
i__32962 = G__33301;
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
var G__32967 = a;
switch (G__32967) {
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
var seq__32968 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(fj)));
var chunk__32969 = null;
var count__32970 = (0);
var i__32971 = (0);
while(true){
if((i__32971 < count__32970)){
var i = chunk__32969.cljs$core$IIndexed$_nth$arity$2(null,i__32971);
var fo_33310 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fj,i));
valoric.kernel.gate1.keys_BANG_(fo_33310,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["from","name"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"name"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33310,"name"));

valoric.kernel.gate1.expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33310,"from"),cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"from"], 0)),(0));


var G__33411 = seq__32968;
var G__33412 = chunk__32969;
var G__33413 = count__32970;
var G__33414 = (i__32971 + (1));
seq__32968 = G__33411;
chunk__32969 = G__33412;
count__32970 = G__33413;
i__32971 = G__33414;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32968);
if(temp__5804__auto__){
var seq__32968__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32968__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32968__$1);
var G__33415 = cljs.core.chunk_rest(seq__32968__$1);
var G__33416 = c__5525__auto__;
var G__33417 = cljs.core.count(c__5525__auto__);
var G__33418 = (0);
seq__32968 = G__33415;
chunk__32969 = G__33416;
count__32970 = G__33417;
i__32971 = G__33418;
continue;
} else {
var i = cljs.core.first(seq__32968__$1);
var fo_33419 = valoric.kernel.gate1.obj_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fj,i));
valoric.kernel.gate1.keys_BANG_(fo_33419,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["from","name"], null),null);

valoric.kernel.gate1.str_seat(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"name"], 0)),cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33419,"name"));

valoric.kernel.gate1.expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(fo_33419,"from"),cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"from"], 0)),(0));


var G__33420 = cljs.core.next(seq__32968__$1);
var G__33421 = null;
var G__33422 = (0);
var G__33423 = (0);
seq__32968 = G__33420;
chunk__32969 = G__33421;
count__32970 = G__33422;
i__32971 = G__33423;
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
valoric.kernel.gate1.child_seats = cljs.core.update_vals(valoric.kernel.gate1.node_seats,(function (p__32982){
var map__32983 = p__32982;
var map__32983__$1 = cljs.core.__destructure_map(map__32983);
var required = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__32983__$1,new cljs.core.Keyword(null,"required","required",1807647006));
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
var seq__32987 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(ks)));
var chunk__32988 = null;
var count__32989 = (0);
var i__32990 = (0);
while(true){
if((i__32990 < count__32989)){
var i = chunk__32988.cljs$core$IIndexed$_nth$arity$2(null,i__32990);
var kid_33461 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ks,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,"id"], null));
if(cljs.core.contains_QMARK_(cljs.core.deref(seen),kid_33461)){
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"id"], 0)),["screen \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(kid_33461),"\" is already declared"].join(''));
} else {
}

seen.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(seen.cljs$core$IDeref$_deref$arity$1(null),kid_33461));


var G__33462 = seq__32987;
var G__33463 = chunk__32988;
var G__33464 = count__32989;
var G__33465 = (i__32990 + (1));
seq__32987 = G__33462;
chunk__32988 = G__33463;
count__32989 = G__33464;
i__32990 = G__33465;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32987);
if(temp__5804__auto__){
var seq__32987__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32987__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32987__$1);
var G__33466 = cljs.core.chunk_rest(seq__32987__$1);
var G__33467 = c__5525__auto__;
var G__33468 = cljs.core.count(c__5525__auto__);
var G__33469 = (0);
seq__32987 = G__33466;
chunk__32988 = G__33467;
count__32989 = G__33468;
i__32990 = G__33469;
continue;
} else {
var i = cljs.core.first(seq__32987__$1);
var kid_33470 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ks,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,"id"], null));
if(cljs.core.contains_QMARK_(cljs.core.deref(seen),kid_33470)){
valoric.kernel.gate1.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"id"], 0)),["screen \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(kid_33470),"\" is already declared"].join(''));
} else {
}

seen.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(seen.cljs$core$IDeref$_deref$arity$1(null),kid_33470));


var G__33471 = cljs.core.next(seq__32987__$1);
var G__33472 = null;
var G__33473 = (0);
var G__33474 = (0);
seq__32987 = G__33471;
chunk__32988 = G__33472;
count__32989 = G__33473;
i__32990 = G__33474;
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
var seq__32994_33479 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(ks)));
var chunk__32995_33480 = null;
var count__32996_33481 = (0);
var i__32997_33482 = (0);
while(true){
if((i__32997_33482 < count__32996_33481)){
var i_33490 = chunk__32995_33480.cljs$core$IIndexed$_nth$arity$2(null,i__32997_33482);
var G__33004_33491 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ks,i_33490);
var G__33005_33492 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,i_33490);
var G__33006_33493 = cell_tys;
(valoric.kernel.gate1.child.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.child.cljs$core$IFn$_invoke$arity$3(G__33004_33491,G__33005_33492,G__33006_33493) : valoric.kernel.gate1.child.call(null,G__33004_33491,G__33005_33492,G__33006_33493));


var G__33494 = seq__32994_33479;
var G__33495 = chunk__32995_33480;
var G__33496 = count__32996_33481;
var G__33497 = (i__32997_33482 + (1));
seq__32994_33479 = G__33494;
chunk__32995_33480 = G__33495;
count__32996_33481 = G__33496;
i__32997_33482 = G__33497;
continue;
} else {
var temp__5804__auto___33498 = cljs.core.seq(seq__32994_33479);
if(temp__5804__auto___33498){
var seq__32994_33499__$1 = temp__5804__auto___33498;
if(cljs.core.chunked_seq_QMARK_(seq__32994_33499__$1)){
var c__5525__auto___33500 = cljs.core.chunk_first(seq__32994_33499__$1);
var G__33501 = cljs.core.chunk_rest(seq__32994_33499__$1);
var G__33502 = c__5525__auto___33500;
var G__33503 = cljs.core.count(c__5525__auto___33500);
var G__33504 = (0);
seq__32994_33479 = G__33501;
chunk__32995_33480 = G__33502;
count__32996_33481 = G__33503;
i__32997_33482 = G__33504;
continue;
} else {
var i_33505 = cljs.core.first(seq__32994_33499__$1);
var G__33011_33506 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ks,i_33505);
var G__33012_33507 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,i_33505);
var G__33013_33508 = cell_tys;
(valoric.kernel.gate1.child.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate1.child.cljs$core$IFn$_invoke$arity$3(G__33011_33506,G__33012_33507,G__33013_33508) : valoric.kernel.gate1.child.call(null,G__33011_33506,G__33012_33507,G__33013_33508));


var G__33509 = cljs.core.next(seq__32994_33499__$1);
var G__33510 = null;
var G__33511 = (0);
var G__33512 = (0);
seq__32994_33479 = G__33509;
chunk__32995_33480 = G__33510;
count__32996_33481 = G__33511;
i__32997_33482 = G__33512;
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
var G__33014 = k;
switch (G__33014) {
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

var at_33593 = valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"at"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"at"));
valoric.kernel.gate1.at_cell(at_33593,path,cell_tys);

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
var G__33019 = k;
switch (G__33019) {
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

var at_33617 = valoric.kernel.gate1.id(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"at"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"at"));
valoric.kernel.gate1.at_cell(at_33617,path,cell_tys);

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
var cell_tys = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__33024){
var vec__33025 = p__33024;
var cid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33025,(0),null);
var t = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33025,(1),null);
if(cljs.core.contains_QMARK_(m,cid)){
return m;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,cid,t);
}
}),cljs.core.PersistentArrayMap.EMPTY,pairs);
var edges = valoric.kernel.gate1.arr_seat(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges"], null),cljs.core.get.cljs$core$IFn$_invoke$arity$2(o,"edges"));
var seq__33028_33665 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__33029_33666 = null;
var count__33030_33667 = (0);
var i__33031_33668 = (0);
while(true){
if((i__33031_33668 < count__33030_33667)){
var i_33669 = chunk__33029_33666.cljs$core$IIndexed$_nth$arity$2(null,i__33031_33668);
valoric.kernel.gate1.edge(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_33669),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges",i_33669], null));


var G__33670 = seq__33028_33665;
var G__33671 = chunk__33029_33666;
var G__33672 = count__33030_33667;
var G__33673 = (i__33031_33668 + (1));
seq__33028_33665 = G__33670;
chunk__33029_33666 = G__33671;
count__33030_33667 = G__33672;
i__33031_33668 = G__33673;
continue;
} else {
var temp__5804__auto___33678 = cljs.core.seq(seq__33028_33665);
if(temp__5804__auto___33678){
var seq__33028_33679__$1 = temp__5804__auto___33678;
if(cljs.core.chunked_seq_QMARK_(seq__33028_33679__$1)){
var c__5525__auto___33680 = cljs.core.chunk_first(seq__33028_33679__$1);
var G__33685 = cljs.core.chunk_rest(seq__33028_33679__$1);
var G__33686 = c__5525__auto___33680;
var G__33687 = cljs.core.count(c__5525__auto___33680);
var G__33688 = (0);
seq__33028_33665 = G__33685;
chunk__33029_33666 = G__33686;
count__33030_33667 = G__33687;
i__33031_33668 = G__33688;
continue;
} else {
var i_33689 = cljs.core.first(seq__33028_33679__$1);
valoric.kernel.gate1.edge(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_33689),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges",i_33689], null));


var G__33692 = cljs.core.next(seq__33028_33679__$1);
var G__33693 = null;
var G__33694 = (0);
var G__33695 = (0);
seq__33028_33665 = G__33692;
chunk__33029_33666 = G__33693;
count__33030_33667 = G__33694;
i__33031_33668 = G__33695;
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
}catch (e33032){if((e33032 instanceof clojure.lang.ExceptionInfo)){
var e = e33032;
if(cljs.core.truth_(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(cljs.core.ex_data(e)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"errors","errors",-908790718),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.select_keys(cljs.core.ex_data(e),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"msg","msg",-1386103444)], null))], null)], null);
} else {
throw e;
}
} else {
throw e33032;

}
}});
/**
 * The refusal's human line: at <path>: <msg>.
 */
valoric.kernel.gate1.render_error = (function valoric$kernel$gate1$render_error(p__33033){
var map__33034 = p__33033;
var map__33034__$1 = cljs.core.__destructure_map(map__33034);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33034__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var msg = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33034__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
return ["at ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path], 0)),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('');
});

//# sourceMappingURL=valoric.kernel.gate1.js.map
