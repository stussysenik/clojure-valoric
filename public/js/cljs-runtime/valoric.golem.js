goog.provide('valoric.golem');
valoric.golem.max_repairs = (2);
valoric.golem.initial_credits = (25);
valoric.golem.providers = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"stub","stub",1339145807),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"stub","stub",1339145807),new cljs.core.Keyword(null,"name","name",1843675177),"Stub (headless)"], null),new cljs.core.Keyword(null,"cerebras","cerebras",-34362965),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"cerebras","cerebras",-34362965),new cljs.core.Keyword(null,"model","model",331153215),"gpt-oss-120b",new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword("env","CEREBRAS","env/CEREBRAS",-352989788)], null),new cljs.core.Keyword(null,"anthropic","anthropic",1984254165),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"anthropic","anthropic",1984254165),new cljs.core.Keyword(null,"model","model",331153215),"claude-sonnet-4-20250514",new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword("env","ANTHROPIC","env/ANTHROPIC",2024302408)], null),new cljs.core.Keyword(null,"openai","openai",460618262),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"openai","openai",460618262),new cljs.core.Keyword(null,"model","model",331153215),"gpt-5",new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword("env","OPENAI","env/OPENAI",1931151612)], null)], null);
/**
 * gate-1 then gate-2 over one doc. First refusal short-circuits.
 */
valoric.golem.run_gates = (function valoric$golem$run_gates(doc){
var g1 = valoric.kernel.gate1.shape(doc);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(g1))){
return valoric.kernel.gate2.check(doc);
} else {
return g1;
}
});
/**
 * prompt + doc-context → provider → gates → repair(≤2) → result.
 * Returns {:ok true :doc :calls :trace} on accept,
 * {:ok false :reason :repairs-exhausted :calls :trace} on refuse.
 * The exact gate error is re-fed to the provider on each repair (SPEC 05 §4);
 * the trace is the visible kintsugi (canon 16).
 */
valoric.golem.propose = (function valoric$golem$propose(provider,prompt,ctx){
var max_calls = (valoric.golem.max_repairs + (1));
var calls = (1);
var trace = cljs.core.PersistentVector.EMPTY;
var last_error = null;
while(true){
var ctx_SINGLEQUOTE_ = (function (){var G__39151 = ctx;
if(cljs.core.truth_(last_error)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39151,new cljs.core.Keyword(null,"gate-error","gate-error",1332545427),last_error);
} else {
return G__39151;
}
})();
var doc = (provider.cljs$core$IFn$_invoke$arity$2 ? provider.cljs$core$IFn$_invoke$arity$2(prompt,ctx_SINGLEQUOTE_) : provider.call(null,prompt,ctx_SINGLEQUOTE_));
var g = valoric.golem.run_gates(doc);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(g))){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"ok","ok",967785236),true,new cljs.core.Keyword(null,"doc","doc",1913296891),doc,new cljs.core.Keyword(null,"calls","calls",-433802344),calls,new cljs.core.Keyword(null,"trace","trace",-1082747415),trace], null);
} else {
if((calls >= max_calls)){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"reason","reason",-2070751759),new cljs.core.Keyword(null,"repairs-exhausted","repairs-exhausted",-1401307686),new cljs.core.Keyword(null,"calls","calls",-433802344),calls,new cljs.core.Keyword(null,"trace","trace",-1082747415),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(trace,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"calls","calls",-433802344),calls,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.first(new cljs.core.Keyword(null,"errors","errors",-908790718).cljs$core$IFn$_invoke$arity$1(g))], null))], null);
} else {
var G__39220 = (calls + (1));
var G__39221 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(trace,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"calls","calls",-433802344),calls,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.first(new cljs.core.Keyword(null,"errors","errors",-908790718).cljs$core$IFn$_invoke$arity$1(g))], null));
var G__39222 = cljs.core.first(new cljs.core.Keyword(null,"errors","errors",-908790718).cljs$core$IFn$_invoke$arity$1(g));
calls = G__39220;
trace = G__39221;
last_error = G__39222;
continue;
}
}
break;
}
});
/**
 * Fold credits from golem events. Accept events carry :delta -1,
 * refuse events :delta 0.
 */
valoric.golem.credits = (function valoric$golem$credits(var_args){
var G__39158 = arguments.length;
switch (G__39158) {
case 1:
return valoric.golem.credits.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return valoric.golem.credits.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(valoric.golem.credits.cljs$core$IFn$_invoke$arity$1 = (function (events){
return valoric.golem.credits.cljs$core$IFn$_invoke$arity$2(events,valoric.golem.initial_credits);
}));

(valoric.golem.credits.cljs$core$IFn$_invoke$arity$2 = (function (events,initial){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (c,e){
return (c + (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"delta","delta",108939957).cljs$core$IFn$_invoke$arity$1(e);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})());
}),initial,events);
}));

(valoric.golem.credits.cljs$lang$maxFixedArity = 2);

/**
 * The golem submit, human-in-the-loop. Guards credits BEFORE the provider
 * is called — so a refused proposal is never billable (SPEC 05 §7).
 * Returns {:credits :event :result}.
 */
valoric.golem.submit = (function valoric$golem$submit(provider,prompt,ctx,events,initial){
var c = valoric.golem.credits.cljs$core$IFn$_invoke$arity$2(events,initial);
if((c === (0))){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"credits","credits",785860820),c,new cljs.core.Keyword(null,"event","event",301435442),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"golem-refuse","golem-refuse",-46307026),new cljs.core.Keyword(null,"delta","delta",108939957),(0),new cljs.core.Keyword(null,"prompt","prompt",-78109487),prompt,new cljs.core.Keyword(null,"reason","reason",-2070751759),new cljs.core.Keyword(null,"zero-credits","zero-credits",-1794931586)], null),new cljs.core.Keyword(null,"result","result",1415092211),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"reason","reason",-2070751759),new cljs.core.Keyword(null,"zero-credits","zero-credits",-1794931586)], null)], null);
} else {
var result = valoric.golem.propose(provider,prompt,ctx);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result))){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"credits","credits",785860820),(c - (1)),new cljs.core.Keyword(null,"event","event",301435442),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"golem-accept","golem-accept",-1150593476),new cljs.core.Keyword(null,"delta","delta",108939957),(-1),new cljs.core.Keyword(null,"prompt","prompt",-78109487),prompt,new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(result),new cljs.core.Keyword(null,"trace","trace",-1082747415),new cljs.core.Keyword(null,"trace","trace",-1082747415).cljs$core$IFn$_invoke$arity$1(result)], null),new cljs.core.Keyword(null,"result","result",1415092211),result], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"credits","credits",785860820),c,new cljs.core.Keyword(null,"event","event",301435442),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"golem-refuse","golem-refuse",-46307026),new cljs.core.Keyword(null,"delta","delta",108939957),(0),new cljs.core.Keyword(null,"prompt","prompt",-78109487),prompt,new cljs.core.Keyword(null,"reason","reason",-2070751759),new cljs.core.Keyword(null,"repairs-exhausted","repairs-exhausted",-1401307686),new cljs.core.Keyword(null,"trace","trace",-1082747415),new cljs.core.Keyword(null,"trace","trace",-1082747415).cljs$core$IFn$_invoke$arity$1(result)], null),new cljs.core.Keyword(null,"result","result",1415092211),result], null);
}
}
});

//# sourceMappingURL=valoric.golem.js.map
