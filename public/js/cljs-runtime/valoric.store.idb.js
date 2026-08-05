goog.provide('valoric.store.idb');
valoric.store.idb.db_open = (function valoric$store$idb$db_open(db_name,store_name){
return (new Promise((function (resolve,reject){
if(cljs.core.not(window.indexedDB)){
var G__15330 = (new Error("IndexedDB not supported"));
return (reject.cljs$core$IFn$_invoke$arity$1 ? reject.cljs$core$IFn$_invoke$arity$1(G__15330) : reject.call(null,G__15330));
} else {
var req = window.indexedDB.open(db_name,(1));
(req.onupgradeneeded = (function (e){
var db = e.target.result;
if(cljs.core.truth_(db.objectStoreNames.contains(store_name))){
return null;
} else {
return db.createObjectStore(store_name);
}
}));

(req.onsuccess = (function (e){
var G__15331 = e.target.result;
return (resolve.cljs$core$IFn$_invoke$arity$1 ? resolve.cljs$core$IFn$_invoke$arity$1(G__15331) : resolve.call(null,G__15331));
}));

return (req.onerror = (function (e){
var G__15332 = e.target.error;
return (reject.cljs$core$IFn$_invoke$arity$1 ? reject.cljs$core$IFn$_invoke$arity$1(G__15332) : reject.call(null,G__15332));
}));
}
})));
});
valoric.store.idb.db_get = (function valoric$store$idb$db_get(db,store_name,key){
return (new Promise((function (resolve,reject){
try{var tx = db.transaction(store_name,"readonly");
var store = tx.objectStore(store_name);
var req = store.get(key);
(req.onsuccess = (function (e){
var res = e.target.result;
var G__15334 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(res,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
return (resolve.cljs$core$IFn$_invoke$arity$1 ? resolve.cljs$core$IFn$_invoke$arity$1(G__15334) : resolve.call(null,G__15334));
}));

return (req.onerror = (function (e){
var G__15335 = e.target.error;
return (reject.cljs$core$IFn$_invoke$arity$1 ? reject.cljs$core$IFn$_invoke$arity$1(G__15335) : reject.call(null,G__15335));
}));
}catch (e15333){var ex = e15333;
return (reject.cljs$core$IFn$_invoke$arity$1 ? reject.cljs$core$IFn$_invoke$arity$1(ex) : reject.call(null,ex));
}})));
});
valoric.store.idb.db_put = (function valoric$store$idb$db_put(db,store_name,key,val){
return (new Promise((function (resolve,reject){
try{var tx = db.transaction(store_name,"readwrite");
var store = tx.objectStore(store_name);
var req = store.put(cljs.core.clj__GT_js(val),key);
(req.onsuccess = (function (e){
var G__15337 = e.target.result;
return (resolve.cljs$core$IFn$_invoke$arity$1 ? resolve.cljs$core$IFn$_invoke$arity$1(G__15337) : resolve.call(null,G__15337));
}));

return (req.onerror = (function (e){
var G__15338 = e.target.error;
return (reject.cljs$core$IFn$_invoke$arity$1 ? reject.cljs$core$IFn$_invoke$arity$1(G__15338) : reject.call(null,G__15338));
}));
}catch (e15336){var ex = e15336;
return (reject.cljs$core$IFn$_invoke$arity$1 ? reject.cljs$core$IFn$_invoke$arity$1(ex) : reject.call(null,ex));
}})));
});
/**
 * Get-then-put inside ONE readwrite transaction: the canonical IndexedDB
 *   read-modify-write. A transaction blocks concurrent transactions, so a burst
 *   of appends never reads stale state — two separate transactions would read
 *   the same base and the later write would lose the earlier one.
 */
valoric.store.idb.db_append = (function valoric$store$idb$db_append(db,store_name,key,evt){
return (new Promise((function (resolve,reject){
try{var tx = db.transaction(store_name,"readwrite");
var store = tx.objectStore(store_name);
var req = store.get(key);
(req.onsuccess = (function (e){
var next = cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(e.target.result,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),evt);
var put_req = store.put(cljs.core.clj__GT_js(next),key);
(put_req.onsuccess = (function (_){
return (resolve.cljs$core$IFn$_invoke$arity$1 ? resolve.cljs$core$IFn$_invoke$arity$1(next) : resolve.call(null,next));
}));

return (put_req.onerror = (function (e2){
var G__15340 = e2.target.error;
return (reject.cljs$core$IFn$_invoke$arity$1 ? reject.cljs$core$IFn$_invoke$arity$1(G__15340) : reject.call(null,G__15340));
}));
}));

return (req.onerror = (function (e){
var G__15341 = e.target.error;
return (reject.cljs$core$IFn$_invoke$arity$1 ? reject.cljs$core$IFn$_invoke$arity$1(G__15341) : reject.call(null,G__15341));
}));
}catch (e15339){var ex = e15339;
return (reject.cljs$core$IFn$_invoke$arity$1 ? reject.cljs$core$IFn$_invoke$arity$1(ex) : reject.call(null,ex));
}})));
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {valoric.store.LedgerStore}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
valoric.store.idb.IdbStore = (function (db,store_name,__meta,__extmap,__hash){
this.db = db;
this.store_name = store_name;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(valoric.store.idb.IdbStore.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5301__auto__,null);
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k15343,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__15347 = k15343;
var G__15347__$1 = (((G__15347 instanceof cljs.core.Keyword))?G__15347.fqn:null);
switch (G__15347__$1) {
case "db":
return self__.db;

break;
case "store-name":
return self__.store_name;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k15343,else__5303__auto__);

}
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__15348){
var vec__15349 = p__15348;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15349,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15349,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null,ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#valoric.store.idb.IdbStore{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"db","db",993250759),self__.db],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"store-name","store-name",1423922810),self__.store_name],null))], null),self__.__extmap));
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__15342){
var self__ = this;
var G__15342__$1 = this;
return (new cljs.core.RecordIter((0),G__15342__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"db","db",993250759),new cljs.core.Keyword(null,"store-name","store-name",1423922810)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new valoric.store.idb.IdbStore(self__.db,self__.store_name,self__.__meta,self__.__extmap,self__.__hash));
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1779614514 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this15344,other15345){
var self__ = this;
var this15344__$1 = this;
return (((!((other15345 == null)))) && ((((this15344__$1.constructor === other15345.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15344__$1.db,other15345.db)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15344__$1.store_name,other15345.store_name)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15344__$1.__extmap,other15345.__extmap)))))))));
}));

(valoric.store.idb.IdbStore.prototype.valoric$store$LedgerStore$ = cljs.core.PROTOCOL_SENTINEL);

(valoric.store.idb.IdbStore.prototype.valoric$store$LedgerStore$append_BANG_$arity$3 = (function (_,ledger,evt){
var self__ = this;
var ___$1 = this;
return valoric.store.idb.db_append(self__.db,self__.store_name,ledger,evt);
}));

(valoric.store.idb.IdbStore.prototype.valoric$store$LedgerStore$read_all$arity$2 = (function (_,ledger_id){
var self__ = this;
var ___$1 = this;
return valoric.store.idb.db_get(self__.db,self__.store_name,ledger_id).then((function (evs){
var or__5002__auto__ = evs;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
}));
}));

(valoric.store.idb.IdbStore.prototype.valoric$store$LedgerStore$branches$arity$2 = (function (_,ledger_id){
var self__ = this;
var ___$1 = this;
return Promise.resolve(cljs.core.PersistentVector.EMPTY);
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),null,new cljs.core.Keyword(null,"store-name","store-name",1423922810),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new valoric.store.idb.IdbStore(self__.db,self__.store_name,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k15343){
var self__ = this;
var this__5307__auto____$1 = this;
var G__15352 = k15343;
var G__15352__$1 = (((G__15352 instanceof cljs.core.Keyword))?G__15352.fqn:null);
switch (G__15352__$1) {
case "db":
case "store-name":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k15343);

}
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__15342){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__15353 = cljs.core.keyword_identical_QMARK_;
var expr__15354 = k__5309__auto__;
if(cljs.core.truth_((pred__15353.cljs$core$IFn$_invoke$arity$2 ? pred__15353.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),expr__15354) : pred__15353.call(null,new cljs.core.Keyword(null,"db","db",993250759),expr__15354)))){
return (new valoric.store.idb.IdbStore(G__15342,self__.store_name,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__15353.cljs$core$IFn$_invoke$arity$2 ? pred__15353.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"store-name","store-name",1423922810),expr__15354) : pred__15353.call(null,new cljs.core.Keyword(null,"store-name","store-name",1423922810),expr__15354)))){
return (new valoric.store.idb.IdbStore(self__.db,G__15342,self__.__meta,self__.__extmap,null));
} else {
return (new valoric.store.idb.IdbStore(self__.db,self__.store_name,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__15342),null));
}
}
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"db","db",993250759),self__.db,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"store-name","store-name",1423922810),self__.store_name,null))], null),self__.__extmap));
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__15342){
var self__ = this;
var this__5299__auto____$1 = this;
return (new valoric.store.idb.IdbStore(self__.db,self__.store_name,G__15342,self__.__extmap,self__.__hash));
}));

(valoric.store.idb.IdbStore.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(valoric.store.idb.IdbStore.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"db","db",-1661185010,null),new cljs.core.Symbol(null,"store-name","store-name",-1230512959,null)], null);
}));

(valoric.store.idb.IdbStore.cljs$lang$type = true);

(valoric.store.idb.IdbStore.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"valoric.store.idb/IdbStore",null,(1),null));
}));

(valoric.store.idb.IdbStore.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"valoric.store.idb/IdbStore");
}));

/**
 * Positional factory function for valoric.store.idb/IdbStore.
 */
valoric.store.idb.__GT_IdbStore = (function valoric$store$idb$__GT_IdbStore(db,store_name){
return (new valoric.store.idb.IdbStore(db,store_name,null,null,null));
});

/**
 * Factory function for valoric.store.idb/IdbStore, taking a map of keywords to field values.
 */
valoric.store.idb.map__GT_IdbStore = (function valoric$store$idb$map__GT_IdbStore(G__15346){
var extmap__5342__auto__ = (function (){var G__15356 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__15346,new cljs.core.Keyword(null,"db","db",993250759),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"store-name","store-name",1423922810)], 0));
if(cljs.core.record_QMARK_(G__15346)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__15356);
} else {
return G__15356;
}
})();
return (new valoric.store.idb.IdbStore(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(G__15346),new cljs.core.Keyword(null,"store-name","store-name",1423922810).cljs$core$IFn$_invoke$arity$1(G__15346),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

valoric.store.idb.make_idb_store = (function valoric$store$idb$make_idb_store(idb,store_name){
return valoric.store.idb.__GT_IdbStore(idb,store_name);
});
/**
 * Adapter extension: overwrite the ledger's whole vector. The truthful
 *   persistence of undo (drop the last op) and reset (empty the ledger) on a
 *   flat vector store — see the ns docstring.
 */
valoric.store.idb.replace_BANG_ = (function valoric$store$idb$replace_BANG_(store,ledger_id,events){
return valoric.store.idb.db_put(new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(store),new cljs.core.Keyword(null,"store-name","store-name",1423922810).cljs$core$IFn$_invoke$arity$1(store),ledger_id,events).then((function (_){
return events;
}));
});

//# sourceMappingURL=valoric.store.idb.js.map
