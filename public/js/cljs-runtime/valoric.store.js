goog.provide('valoric.store');

/**
 * @interface
 */
valoric.store.LedgerStore = function(){};

var valoric$store$LedgerStore$append_BANG_$dyn_51874 = (function (store,ledger,evt){
var x__5350__auto__ = (((store == null))?null:store);
var m__5351__auto__ = (valoric.store.append_BANG_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(store,ledger,evt) : m__5351__auto__.call(null,store,ledger,evt));
} else {
var m__5349__auto__ = (valoric.store.append_BANG_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(store,ledger,evt) : m__5349__auto__.call(null,store,ledger,evt));
} else {
throw cljs.core.missing_protocol("LedgerStore.append!",store);
}
}
});
/**
 * Persist evt onto the ledger; returns the new ledger (SPEC 02 §1: every
 *   change is a conjoin). A refused or unpersistable evt is the caller's
 *   problem to surface — the store never swallows a failure.
 */
valoric.store.append_BANG_ = (function valoric$store$append_BANG_(store,ledger,evt){
if((((!((store == null)))) && ((!((store.valoric$store$LedgerStore$append_BANG_$arity$3 == null)))))){
return store.valoric$store$LedgerStore$append_BANG_$arity$3(store,ledger,evt);
} else {
return valoric$store$LedgerStore$append_BANG_$dyn_51874(store,ledger,evt);
}
});

var valoric$store$LedgerStore$read_all$dyn_51875 = (function (store,ledger_id){
var x__5350__auto__ = (((store == null))?null:store);
var m__5351__auto__ = (valoric.store.read_all[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(store,ledger_id) : m__5351__auto__.call(null,store,ledger_id));
} else {
var m__5349__auto__ = (valoric.store.read_all["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(store,ledger_id) : m__5349__auto__.call(null,store,ledger_id));
} else {
throw cljs.core.missing_protocol("LedgerStore.read-all",store);
}
}
});
/**
 * The ledger's event vector, in order, or [] for a ledger never written.
 */
valoric.store.read_all = (function valoric$store$read_all(store,ledger_id){
if((((!((store == null)))) && ((!((store.valoric$store$LedgerStore$read_all$arity$2 == null)))))){
return store.valoric$store$LedgerStore$read_all$arity$2(store,ledger_id);
} else {
return valoric$store$LedgerStore$read_all$dyn_51875(store,ledger_id);
}
});

var valoric$store$LedgerStore$branches$dyn_51878 = (function (store,ledger_id){
var x__5350__auto__ = (((store == null))?null:store);
var m__5351__auto__ = (valoric.store.branches[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(store,ledger_id) : m__5351__auto__.call(null,store,ledger_id));
} else {
var m__5349__auto__ = (valoric.store.branches["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(store,ledger_id) : m__5349__auto__.call(null,store,ledger_id));
} else {
throw cljs.core.missing_protocol("LedgerStore.branches",store);
}
}
});
/**
 * The reachable version heads of the ledger. A flat workbench ledger has
 *   none and says so — an honest [] is not a missing feature (SPEC 02 §2:
 *   branch = fork the vector with a parent pointer; until forks exist there
 *   is nothing to list).
 */
valoric.store.branches = (function valoric$store$branches(store,ledger_id){
if((((!((store == null)))) && ((!((store.valoric$store$LedgerStore$branches$arity$2 == null)))))){
return store.valoric$store$LedgerStore$branches$arity$2(store,ledger_id);
} else {
return valoric$store$LedgerStore$branches$dyn_51878(store,ledger_id);
}
});


//# sourceMappingURL=valoric.store.js.map
