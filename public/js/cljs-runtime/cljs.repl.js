goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__15767){
var map__15769 = p__15767;
var map__15769__$1 = cljs.core.__destructure_map(map__15769);
var m = map__15769__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15769__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15769__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return [(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__15778_16135 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__15779_16136 = null;
var count__15780_16137 = (0);
var i__15781_16138 = (0);
while(true){
if((i__15781_16138 < count__15780_16137)){
var f_16139 = chunk__15779_16136.cljs$core$IIndexed$_nth$arity$2(null,i__15781_16138);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_16139], 0));


var G__16141 = seq__15778_16135;
var G__16142 = chunk__15779_16136;
var G__16143 = count__15780_16137;
var G__16144 = (i__15781_16138 + (1));
seq__15778_16135 = G__16141;
chunk__15779_16136 = G__16142;
count__15780_16137 = G__16143;
i__15781_16138 = G__16144;
continue;
} else {
var temp__5804__auto___16145 = cljs.core.seq(seq__15778_16135);
if(temp__5804__auto___16145){
var seq__15778_16146__$1 = temp__5804__auto___16145;
if(cljs.core.chunked_seq_QMARK_(seq__15778_16146__$1)){
var c__5525__auto___16147 = cljs.core.chunk_first(seq__15778_16146__$1);
var G__16148 = cljs.core.chunk_rest(seq__15778_16146__$1);
var G__16149 = c__5525__auto___16147;
var G__16150 = cljs.core.count(c__5525__auto___16147);
var G__16151 = (0);
seq__15778_16135 = G__16148;
chunk__15779_16136 = G__16149;
count__15780_16137 = G__16150;
i__15781_16138 = G__16151;
continue;
} else {
var f_16152 = cljs.core.first(seq__15778_16146__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_16152], 0));


var G__16153 = cljs.core.next(seq__15778_16146__$1);
var G__16154 = null;
var G__16155 = (0);
var G__16156 = (0);
seq__15778_16135 = G__16153;
chunk__15779_16136 = G__16154;
count__15780_16137 = G__16155;
i__15781_16138 = G__16156;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_16159 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_16159], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_16159)))?cljs.core.second(arglists_16159):arglists_16159)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__15823_16165 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__15824_16166 = null;
var count__15825_16167 = (0);
var i__15826_16168 = (0);
while(true){
if((i__15826_16168 < count__15825_16167)){
var vec__15847_16171 = chunk__15824_16166.cljs$core$IIndexed$_nth$arity$2(null,i__15826_16168);
var name_16172 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15847_16171,(0),null);
var map__15850_16173 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15847_16171,(1),null);
var map__15850_16174__$1 = cljs.core.__destructure_map(map__15850_16173);
var doc_16175 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15850_16174__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_16176 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15850_16174__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_16172], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_16176], 0));

if(cljs.core.truth_(doc_16175)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_16175], 0));
} else {
}


var G__16190 = seq__15823_16165;
var G__16191 = chunk__15824_16166;
var G__16192 = count__15825_16167;
var G__16193 = (i__15826_16168 + (1));
seq__15823_16165 = G__16190;
chunk__15824_16166 = G__16191;
count__15825_16167 = G__16192;
i__15826_16168 = G__16193;
continue;
} else {
var temp__5804__auto___16196 = cljs.core.seq(seq__15823_16165);
if(temp__5804__auto___16196){
var seq__15823_16198__$1 = temp__5804__auto___16196;
if(cljs.core.chunked_seq_QMARK_(seq__15823_16198__$1)){
var c__5525__auto___16199 = cljs.core.chunk_first(seq__15823_16198__$1);
var G__16200 = cljs.core.chunk_rest(seq__15823_16198__$1);
var G__16201 = c__5525__auto___16199;
var G__16202 = cljs.core.count(c__5525__auto___16199);
var G__16203 = (0);
seq__15823_16165 = G__16200;
chunk__15824_16166 = G__16201;
count__15825_16167 = G__16202;
i__15826_16168 = G__16203;
continue;
} else {
var vec__15859_16205 = cljs.core.first(seq__15823_16198__$1);
var name_16206 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15859_16205,(0),null);
var map__15862_16207 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15859_16205,(1),null);
var map__15862_16208__$1 = cljs.core.__destructure_map(map__15862_16207);
var doc_16209 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15862_16208__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_16210 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15862_16208__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_16206], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_16210], 0));

if(cljs.core.truth_(doc_16209)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_16209], 0));
} else {
}


var G__16213 = cljs.core.next(seq__15823_16198__$1);
var G__16214 = null;
var G__16215 = (0);
var G__16216 = (0);
seq__15823_16165 = G__16213;
chunk__15824_16166 = G__16214;
count__15825_16167 = G__16215;
i__15826_16168 = G__16216;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5804__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5804__auto__)){
var fnspec = temp__5804__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__15870 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__15871 = null;
var count__15872 = (0);
var i__15873 = (0);
while(true){
if((i__15873 < count__15872)){
var role = chunk__15871.cljs$core$IIndexed$_nth$arity$2(null,i__15873);
var temp__5804__auto___16218__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___16218__$1)){
var spec_16219 = temp__5804__auto___16218__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_16219)], 0));
} else {
}


var G__16222 = seq__15870;
var G__16223 = chunk__15871;
var G__16224 = count__15872;
var G__16225 = (i__15873 + (1));
seq__15870 = G__16222;
chunk__15871 = G__16223;
count__15872 = G__16224;
i__15873 = G__16225;
continue;
} else {
var temp__5804__auto____$1 = cljs.core.seq(seq__15870);
if(temp__5804__auto____$1){
var seq__15870__$1 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__15870__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15870__$1);
var G__16227 = cljs.core.chunk_rest(seq__15870__$1);
var G__16228 = c__5525__auto__;
var G__16229 = cljs.core.count(c__5525__auto__);
var G__16230 = (0);
seq__15870 = G__16227;
chunk__15871 = G__16228;
count__15872 = G__16229;
i__15873 = G__16230;
continue;
} else {
var role = cljs.core.first(seq__15870__$1);
var temp__5804__auto___16234__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___16234__$2)){
var spec_16237 = temp__5804__auto___16234__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_16237)], 0));
} else {
}


var G__16238 = cljs.core.next(seq__15870__$1);
var G__16239 = null;
var G__16240 = (0);
var G__16241 = (0);
seq__15870 = G__16238;
chunk__15871 = G__16239;
count__15872 = G__16240;
i__15873 = G__16241;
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
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__15935 = datafied_throwable;
var map__15935__$1 = cljs.core.__destructure_map(map__15935);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15935__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15935__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__15935__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__15936 = cljs.core.last(via);
var map__15936__$1 = cljs.core.__destructure_map(map__15936);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15936__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15936__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15936__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__15937 = data;
var map__15937__$1 = cljs.core.__destructure_map(map__15937);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15937__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15937__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15937__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__15938 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__15938__$1 = cljs.core.__destructure_map(map__15938);
var top_data = map__15938__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15938__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__15947 = phase;
var G__15947__$1 = (((G__15947 instanceof cljs.core.Keyword))?G__15947.fqn:null);
switch (G__15947__$1) {
case "read-source":
var map__15953 = data;
var map__15953__$1 = cljs.core.__destructure_map(map__15953);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15953__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15953__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__15958 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__15958__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15958,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__15958);
var G__15958__$2 = (cljs.core.truth_((function (){var fexpr__15961 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__15961.cljs$core$IFn$_invoke$arity$1 ? fexpr__15961.cljs$core$IFn$_invoke$arity$1(source) : fexpr__15961.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__15958__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__15958__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15958__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__15958__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__15976 = top_data;
var G__15976__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15976,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__15976);
var G__15976__$2 = (cljs.core.truth_((function (){var fexpr__15978 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__15978.cljs$core$IFn$_invoke$arity$1 ? fexpr__15978.cljs$core$IFn$_invoke$arity$1(source) : fexpr__15978.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__15976__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__15976__$1);
var G__15976__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15976__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__15976__$2);
var G__15976__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15976__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__15976__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15976__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__15976__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__15980 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15980,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15980,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15980,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15980,(3),null);
var G__15983 = top_data;
var G__15983__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15983,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__15983);
var G__15983__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15983__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__15983__$1);
var G__15983__$3 = (cljs.core.truth_((function (){var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15983__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__15983__$2);
var G__15983__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15983__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__15983__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__15983__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__15983__$4;
}

break;
case "execution":
var vec__15990 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15990,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15990,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15990,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15990,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__15921_SHARP_){
var or__5002__auto__ = (p1__15921_SHARP_ == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__16001 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__16001.cljs$core$IFn$_invoke$arity$1 ? fexpr__16001.cljs$core$IFn$_invoke$arity$1(p1__15921_SHARP_) : fexpr__16001.call(null,p1__15921_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return line;
}
})();
var G__16004 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__16004__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16004,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__16004);
var G__16004__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16004__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__16004__$1);
var G__16004__$3 = (cljs.core.truth_((function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16004__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__16004__$2);
var G__16004__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16004__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__16004__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16004__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__16004__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__15947__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__16048){
var map__16049 = p__16048;
var map__16049__$1 = cljs.core.__destructure_map(map__16049);
var triage_data = map__16049__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16049__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16049__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16049__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16049__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16049__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16049__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16049__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16049__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = source;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = line;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5002__auto__ = class$;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__16056 = phase;
var G__16056__$1 = (((G__16056 instanceof cljs.core.Keyword))?G__16056.fqn:null);
switch (G__16056__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__16069 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__16070 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16071 = loc;
var G__16072 = (cljs.core.truth_(spec)?(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__16073_16308 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__16074_16309 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__16075_16310 = true;
var _STAR_print_fn_STAR__temp_val__16076_16311 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__16075_16310);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__16076_16311);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__16031_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__16031_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__16074_16309);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__16073_16308);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null,"%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__16069,G__16070,G__16071,G__16072) : format.call(null,G__16069,G__16070,G__16071,G__16072));

break;
case "macroexpansion":
var G__16080 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__16081 = cause_type;
var G__16082 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16083 = loc;
var G__16084 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__16080,G__16081,G__16082,G__16083,G__16084) : format.call(null,G__16080,G__16081,G__16082,G__16083,G__16084));

break;
case "compile-syntax-check":
var G__16089 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__16090 = cause_type;
var G__16091 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16092 = loc;
var G__16093 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__16089,G__16090,G__16091,G__16092,G__16093) : format.call(null,G__16089,G__16090,G__16091,G__16092,G__16093));

break;
case "compilation":
var G__16096 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__16097 = cause_type;
var G__16098 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16099 = loc;
var G__16100 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__16096,G__16097,G__16098,G__16099,G__16100) : format.call(null,G__16096,G__16097,G__16098,G__16099,G__16100));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__16101 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__16102 = symbol;
var G__16103 = loc;
var G__16104 = (function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__16106_16329 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__16107_16330 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__16108_16331 = true;
var _STAR_print_fn_STAR__temp_val__16109_16332 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__16108_16331);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__16109_16332);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__16047_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__16047_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__16107_16330);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__16106_16329);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__16101,G__16102,G__16103,G__16104) : format.call(null,G__16101,G__16102,G__16103,G__16104));
} else {
var G__16112 = "Execution error%s at %s(%s).\n%s\n";
var G__16113 = cause_type;
var G__16114 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16115 = loc;
var G__16116 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__16112,G__16113,G__16114,G__16115,G__16116) : format.call(null,G__16112,G__16113,G__16114,G__16115,G__16116));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__16056__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
