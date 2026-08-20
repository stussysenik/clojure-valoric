goog.provide('valoric.workbench');
if((typeof valoric !== 'undefined') && (typeof valoric.workbench !== 'undefined') && (typeof valoric.workbench.db !== 'undefined')){
} else {
valoric.workbench.db = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"doc-map","doc-map",1079722851),new cljs.core.Keyword(null,"stage-size","stage-size",-523454748),new cljs.core.Keyword(null,"harness","harness",840147399),new cljs.core.Keyword(null,"logs","logs",1068148008),new cljs.core.Keyword(null,"events","events",1792552201),new cljs.core.Keyword(null,"mode","mode",654403691),new cljs.core.Keyword(null,"rail","rail",1727572171),new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.Keyword(null,"device-frame","device-frame",1722682544),new cljs.core.Keyword(null,"theme","theme",-1247880880),new cljs.core.Keyword(null,"prompt","prompt",-78109487),new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"credits","credits",785860820),new cljs.core.Keyword(null,"rt","rt",623480692),new cljs.core.Keyword(null,"camera","camera",-1190348585),new cljs.core.Keyword(null,"active-tab","active-tab",1102432568),new cljs.core.Keyword(null,"panels","panels",801034044)],[cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(0),new cljs.core.Keyword(null,"h","h",1109658740),(0)], null),null,cljs.core.PersistentVector.EMPTY,cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"design","design",1241338903),new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.Keyword(null,"boot","boot",2007860585),null,new cljs.core.Keyword(null,"desktop","desktop",1494219798),new cljs.core.Keyword(null,"dark","dark",1818973999),"","tracker","booting\u2026",(25),null,valoric.camera.default_camera,new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"doc","doc",1913296891),true,new cljs.core.Keyword(null,"cells","cells",-985166822),true,new cljs.core.Keyword(null,"logs","logs",1068148008),true,new cljs.core.Keyword(null,"tokens","tokens",-818939304),true,new cljs.core.Keyword(null,"json","json",1279968570),true,new cljs.core.Keyword(null,"chat","chat",-518268339),true], null)]));
}
valoric.workbench.now_ts = (function valoric$workbench$now_ts(){
return Date.now();
});
valoric.workbench.new_evt = (function valoric$workbench$new_evt(op){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()),new cljs.core.Keyword(null,"kind","kind",-717265803),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"ts","ts",1617209904),valoric.workbench.now_ts(),new cljs.core.Keyword(null,"who","who",-235935040),new cljs.core.Keyword(null,"human","human",-772334390),new cljs.core.Keyword(null,"op","op",-1882987955),op], null);
});
valoric.workbench.kernel_events = (function valoric$workbench$kernel_events(evs){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955),evs);
});
valoric.workbench.icon = (function valoric$workbench$icon(k){
var paths = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"frame","frame",-1711082588),new cljs.core.Keyword(null,"reset","reset",-800929946),new cljs.core.Keyword(null,"eye","eye",-1788770007),new cljs.core.Keyword(null,"golem","golem",-632829622),new cljs.core.Keyword(null,"settings","settings",1556144875),new cljs.core.Keyword(null,"search","search",1564939822),new cljs.core.Keyword(null,"pages","pages",-285406513),new cljs.core.Keyword(null,"prompt","prompt",-78109487),new cljs.core.Keyword(null,"undo","undo",-1818036302),new cljs.core.Keyword(null,"zoom-out","zoom-out",681508467),new cljs.core.Keyword(null,"share","share",-589433933),new cljs.core.Keyword(null,"zoom-in","zoom-in",1242180949),new cljs.core.Keyword(null,"play","play",-580418022),new cljs.core.Keyword(null,"add","add",235287739),new cljs.core.Keyword(null,"lock","lock",-488188066),new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.Keyword(null,"shapes","shapes",1897594879)],["M4 4h16v16H4z","M3 12a9 9 0 109-9 9 9 0 00-6 2.5L3 8M3 3v5h5","M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z M12 9a3 3 0 100 6 3 3 0 000-6z","M12 2a3 3 0 00-3 3v1H7a3 3 0 00-3 3v8a3 3 0 003 3h10a3 3 0 003-3V9a3 3 0 00-3-3h-2V5a3 3 0 00-3-3zM9 14h6M9 18h4","M12 8a4 4 0 100 8 4 4 0 000-8zM19 12l1.5 1M5 12L3.5 13M12 5V3M12 21v-2","M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35","M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6","M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z","M3 7v6h6M3 13C5 9 9 5 13 5s5 3 5 7","M5 12h14M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35","M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13","M12 5v14M5 12h14M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35","M8 5v14l11-7z","M12 5v14M5 12h14","M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zM7 11V7a5 5 0 0110 0v4","M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z","M12 2L2 20h20L12 2zM12 7l5 11H7l5-11z"]);
var d = (function (){var or__5002__auto__ = (paths.cljs$core$IFn$_invoke$arity$1 ? paths.cljs$core$IFn$_invoke$arity$1(k) : paths.call(null,k));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})();
if(cljs.core.seq(d)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"stroke","stroke",1741823555),new cljs.core.Keyword(null,"fill","fill",883462889),new cljs.core.Keyword(null,"stroke-linejoin","stroke-linejoin",-1810816406),new cljs.core.Keyword(null,"width","width",-384071477),new cljs.core.Keyword(null,"xmlns","xmlns",-1862095571),new cljs.core.Keyword(null,"stroke-linecap","stroke-linecap",-1201103248),new cljs.core.Keyword(null,"stroke-width","stroke-width",716836435),new cljs.core.Keyword(null,"viewBox","viewBox",-469489477),new cljs.core.Keyword(null,"height","height",1025178622)],["currentColor","none","round",(16),"http://www.w3.org/2000/svg","round",1.7,"0 0 24 24",(16)]),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"d","d",1972142424),d], null)], null)], null);
} else {
return null;
}
});
valoric.workbench.fallback_load = (function valoric$workbench$fallback_load(doc_name,reason){
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),doc_name);
var rt = valoric.kernel.init(doc);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086),doc_name,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"rt","rt",623480692),rt,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"refusal","refusal",-44985842),null,new cljs.core.Keyword(null,"status","status",-1997798413),["loaded ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn \u2014 local only (",cljs.core.str.cljs$core$IFn$_invoke$arity$1(reason),")"].join(''),new cljs.core.Keyword(null,"logs","logs",1068148008),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"logs","logs",1068148008).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),["Loaded corpus app: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn (",cljs.core.str.cljs$core$IFn$_invoke$arity$1(reason),")"].join(''))], 0));
});
valoric.workbench.load_doc_ledger = (function valoric$workbench$load_doc_ledger(doc_name){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"busy","busy",-328286801),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"status","status",-1997798413),["loading ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn\u2026"].join('')], 0));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.update,new cljs.core.Keyword(null,"load-token","load-token",-76977636),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,(0)));

var s = new cljs.core.Keyword(null,"store","store",1512230022).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var token = new cljs.core.Keyword(null,"load-token","load-token",-76977636).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
if(cljs.core.truth_(s)){
return valoric.store.read_all(s,doc_name).then((function (evs){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(token,new cljs.core.Keyword(null,"load-token","load-token",-76977636).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))){
var events = (function (){var or__5002__auto__ = evs;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var rt = valoric.kernel.eval_doc(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),doc_name),valoric.workbench.kernel_events(events),null);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086),doc_name,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"events","events",1792552201),events,new cljs.core.Keyword(null,"rt","rt",623480692),rt,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"refusal","refusal",-44985842),null,new cljs.core.Keyword(null,"status","status",-1997798413),["loaded ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(events))," events restored"].join(''),new cljs.core.Keyword(null,"logs","logs",1068148008),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"logs","logs",1068148008).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),["Loaded corpus app: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn (restored ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(events))," events)"].join(''))], 0));
} else {
return null;
}
})).catch((function (_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(token,new cljs.core.Keyword(null,"load-token","load-token",-76977636).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))){
return valoric.workbench.fallback_load(doc_name,"storage read failed");
} else {
return null;
}
}));
} else {
return valoric.workbench.fallback_load(doc_name,"no database connection");
}
});
valoric.workbench.project_BANG_ = (function valoric$workbench$project_BANG_(){
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"rt","rt",623480692),valoric.kernel.eval_doc(doc,valoric.workbench.kernel_events(new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db))),null));
});
valoric.workbench.persist_replace_BANG_ = (function valoric$workbench$persist_replace_BANG_(evts){
var temp__5804__auto__ = new cljs.core.Keyword(null,"store","store",1512230022).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
if(cljs.core.truth_(temp__5804__auto__)){
var s = temp__5804__auto__;
return valoric.store.idb.replace_BANG_(s,new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),evts).catch((function (err){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.update,new cljs.core.Keyword(null,"logs","logs",1068148008),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["Persist failed: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(err.message)].join('')], 0));
}));
} else {
return null;
}
});
valoric.workbench.persist_append_BANG_ = (function valoric$workbench$persist_append_BANG_(evt){
var temp__5804__auto__ = new cljs.core.Keyword(null,"store","store",1512230022).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
if(cljs.core.truth_(temp__5804__auto__)){
var s = temp__5804__auto__;
return valoric.store.append_BANG_(s,new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),evt).catch((function (err){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.update,new cljs.core.Keyword(null,"logs","logs",1068148008),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["Persist failed: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(err.message)].join('')], 0));
}));
} else {
return null;
}
});
valoric.workbench.refuse_BANG_ = (function valoric$workbench$refuse_BANG_(path,msg){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"refusal","refusal",-44985842),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null),new cljs.core.Keyword(null,"status","status",-1997798413),["refused: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], 0));
});
valoric.workbench.undo_action = (function valoric$workbench$undo_action(){
if(cljs.core.seq(new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))){
var evts = cljs.core.pop(new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"events","events",1792552201),evts);

valoric.workbench.project_BANG_();

valoric.workbench.persist_replace_BANG_(evts);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"ready","ready",1086465795),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"refusal","refusal",-44985842),null,new cljs.core.Keyword(null,"status","status",-1997798413),"undo: dropped the last event",new cljs.core.Keyword(null,"logs","logs",1068148008),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"logs","logs",1068148008).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),"Undo last action")], 0));
} else {
return null;
}
});
valoric.workbench.reset_action = (function valoric$workbench$reset_action(){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY);

valoric.workbench.project_BANG_();

valoric.workbench.persist_replace_BANG_(cljs.core.PersistentVector.EMPTY);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"ready","ready",1086465795),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"refusal","refusal",-44985842),null,new cljs.core.Keyword(null,"status","status",-1997798413),"reset: ledger emptied",new cljs.core.Keyword(null,"logs","logs",1068148008),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"logs","logs",1068148008).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),"Reset document state")], 0));
});
valoric.workbench.theme_toggle_action = (function valoric$workbench$theme_toggle_action(){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.update,new cljs.core.Keyword(null,"theme","theme",-1247880880),(function (p1__7088_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p1__7088_SHARP_,new cljs.core.Keyword(null,"light","light",1918998747))){
return new cljs.core.Keyword(null,"dark","dark",1818973999);
} else {
return new cljs.core.Keyword(null,"light","light",1918998747);
}
}));
});
valoric.workbench.panel_toggle_action = (function valoric$workbench$panel_toggle_action(k){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"panels","panels",801034044),k], null),cljs.core.not);
});
valoric.workbench.tab_select_action = (function valoric$workbench$tab_select_action(k){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"active-tab","active-tab",1102432568),k);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"panels","panels",801034044),k], null),true);
});
valoric.workbench.mode_select_action = (function valoric$workbench$mode_select_action(m){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"mode","mode",654403691),m);
});
valoric.workbench.frame_select_action = (function valoric$workbench$frame_select_action(f){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"device-frame","device-frame",1722682544),f);
});
valoric.workbench.prompt_action = (function valoric$workbench$prompt_action(prompt){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"prompt","prompt",-78109487),prompt,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"status","status",-1997798413),((cljs.core.seq(prompt))?"prompt ready \u2014 propose when you are ready":"prompt cleared")], 0));
});
valoric.workbench.generator_provider = (function valoric$workbench$generator_provider(prompt,ctx){
return valoric.generate.generate(prompt);
});
valoric.workbench.golem_submit_BANG_ = (function valoric$workbench$golem_submit_BANG_(prompt){
if(clojure.string.blank_QMARK_(prompt)){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"status","status",-1997798413),"the prompt is empty \u2014 say what you want to change");
} else {
var events = valoric.workbench.kernel_events(new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)));
var map__7092 = valoric.golem.submit(valoric.workbench.generator_provider,prompt,cljs.core.PersistentArrayMap.EMPTY,events,valoric.golem.initial_credits);
var map__7092__$1 = cljs.core.__destructure_map(map__7092);
var credits = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7092__$1,new cljs.core.Keyword(null,"credits","credits",785860820));
var event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7092__$1,new cljs.core.Keyword(null,"event","event",301435442));
var result = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7092__$1,new cljs.core.Keyword(null,"result","result",1415092211));
var envelope = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(valoric.workbench.new_evt(event),new cljs.core.Keyword(null,"who","who",-235935040),new cljs.core.Keyword(null,"golem","golem",-632829622));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.update,new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([envelope], 0));

if(cljs.core.truth_((function (){var and__5000__auto__ = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result);
if(cljs.core.truth_(and__5000__auto__)){
return new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(result);
} else {
return and__5000__auto__;
}
})())){
var golem_doc_7263 = new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(result);
var golem_name_7264 = ["golem-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__7091_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"golem","golem",-632829622),new cljs.core.Keyword(null,"who","who",-235935040).cljs$core$IFn$_invoke$arity$1(p1__7091_SHARP_));
}),new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))))].join('');
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"doc-map","doc-map",1079722851),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),golem_name_7264,golem_doc_7263));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086),golem_name_7264);
} else {
}

valoric.workbench.project_BANG_();

valoric.workbench.persist_append_BANG_(envelope);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"ready","ready",1086465795),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"refusal","refusal",-44985842),null,new cljs.core.Keyword(null,"status","status",-1997798413),(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result))?["golem accepted \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(credits)," credits left"].join(''):["golem refused: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"reason","reason",-2070751759).cljs$core$IFn$_invoke$arity$1(result))," \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(credits)," credits left"].join('')),new cljs.core.Keyword(null,"logs","logs",1068148008),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"logs","logs",1068148008).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),["Golem ",(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result))?"accepted":"refused"),": ",cljs.core.subs.cljs$core$IFn$_invoke$arity$3((function (){var or__5002__auto__ = prompt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),(0),(60))].join(''))], 0));
}
});
valoric.workbench.current_credits = (function valoric$workbench$current_credits(){
return valoric.golem.credits.cljs$core$IFn$_invoke$arity$1(valoric.workbench.kernel_events(new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db))));
});
valoric.workbench.served_document = (function valoric$workbench$served_document(){
var temp__5804__auto__ = document.getElementById("valoric-document");
if(cljs.core.truth_(temp__5804__auto__)){
var node = temp__5804__auto__;
try{return cljs.reader.read_string.cljs$core$IFn$_invoke$arity$1(node.textContent);
}catch (e7093){var _ = e7093;
return null;
}} else {
return null;
}
});
valoric.workbench.op_for = (function valoric$workbench$op_for(cmd,evt){
var G__7094 = cmd;
var G__7094__$1 = (((G__7094 instanceof cljs.core.Keyword))?G__7094.fqn:null);
switch (G__7094__$1) {
case "run/press":
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"press","press",-1963096513),new cljs.core.Keyword(null,"id","id",-1388402092),evt], null);

break;
case "edit/text":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"edit","edit",-1641834166),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(evt),new cljs.core.Keyword(null,"text","text",-1790561697),new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(evt)], null);

break;
case "doc/select":
return new cljs.core.Keyword("valoric.workbench","load-ledger","valoric.workbench/load-ledger",-1711844613);

break;
case "history/undo":
return new cljs.core.Keyword("valoric.workbench","undo","valoric.workbench/undo",-59419039);

break;
case "history/reset":
return new cljs.core.Keyword("valoric.workbench","reset","valoric.workbench/reset",1132094645);

break;
case "refusal/dismiss":
return new cljs.core.Keyword("valoric.workbench","dismiss","valoric.workbench/dismiss",-1587532038);

break;
case "theme/toggle":
return new cljs.core.Keyword("valoric.workbench","theme","valoric.workbench/theme",207895007);

break;
case "panel/toggle":
return new cljs.core.Keyword("valoric.workbench","panel","valoric.workbench/panel",1564671681);

break;
case "tab/select":
return new cljs.core.Keyword("valoric.workbench","tab","valoric.workbench/tab",-1914843348);

break;
case "mode/select":
return new cljs.core.Keyword("valoric.workbench","mode","valoric.workbench/mode",-709359844);

break;
case "frame/select":
return new cljs.core.Keyword("valoric.workbench","frame","valoric.workbench/frame",-533097453);

break;
case "prompt/input":
return new cljs.core.Keyword("valoric.workbench","prompt-input","valoric.workbench/prompt-input",-1082208251);

break;
case "prompt/submit":
return new cljs.core.Keyword("valoric.workbench","prompt-submit","valoric.workbench/prompt-submit",-336668996);

break;
case "view/zoom-at":
return new cljs.core.Keyword("valoric.workbench","zoom-at","valoric.workbench/zoom-at",-1971127008);

break;
case "view/pan":
return new cljs.core.Keyword("valoric.workbench","pan","valoric.workbench/pan",-824194505);

break;
case "view/fit":
return new cljs.core.Keyword("valoric.workbench","fit","valoric.workbench/fit",-1417163430);

break;
case "view/reset":
return new cljs.core.Keyword("valoric.workbench","reset-camera","valoric.workbench/reset-camera",2139259834);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__7094__$1)].join('')));

}
});
valoric.workbench.zoom_action = (function valoric$workbench$zoom_action(evt){
var map__7095 = evt;
var map__7095__$1 = cljs.core.__destructure_map(map__7095);
var px = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7095__$1,new cljs.core.Keyword(null,"px","px",281329899));
var py = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7095__$1,new cljs.core.Keyword(null,"py","py",1397985916));
var factor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__7095__$1,new cljs.core.Keyword(null,"factor","factor",-2103172748));
var c = new cljs.core.Keyword(null,"camera","camera",-1190348585).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var size = new cljs.core.Keyword(null,"stage-size","stage-size",-523454748).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var p = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var or__5002__auto__ = px;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(size) / (2));
}
})(),(function (){var or__5002__auto__ = py;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(size) / (2));
}
})()], null);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"camera","camera",-1190348585),valoric.camera.zoom_at(c,p,factor));
});
valoric.workbench.fit_action = (function valoric$workbench$fit_action(){
var size = new cljs.core.Keyword(null,"stage-size","stage-size",-523454748).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var frame = valoric.ds.frame_size(new cljs.core.Keyword(null,"device-frame","device-frame",1722682544).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)));
if((new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(size) > (0))){
var z = valoric.camera.clamp_zoom(((function (){var x__5090__auto__ = ((1000) * (new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(size) / new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(frame)));
var y__5091__auto__ = ((1000) * (new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(size) / new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(frame)));
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})() | (0)));
var fw = (new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(frame) * (z / 1000.0));
var fh = (new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(frame) * (z / 1000.0));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"camera","camera",-1190348585),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pan","pan",-307712792),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(size) - fw) / (2)),((new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(size) - fh) / (2))], null),new cljs.core.Keyword(null,"zoom","zoom",-1827487038),z], null));
} else {
return null;
}
});
valoric.workbench.pan_action = (function valoric$workbench$pan_action(evt){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"camera","camera",-1190348585),new cljs.core.Keyword(null,"pan","pan",-307712792)], null),(function (p__7096){
var vec__7097 = p__7096;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7097,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7097,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(x + (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"dx","dx",-381796732).cljs$core$IFn$_invoke$arity$1(evt);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})()),(y + (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"dy","dy",1719547243).cljs$core$IFn$_invoke$arity$1(evt);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})())], null);
}));
});
valoric.workbench.dispatch_BANG_ = (function valoric$workbench$dispatch_BANG_(cmd,evt){
var target = valoric.workbench.op_for(cmd,evt);
var G__7100 = target;
var G__7100__$1 = (((G__7100 instanceof cljs.core.Keyword))?G__7100.fqn:null);
switch (G__7100__$1) {
case "valoric.workbench/load-ledger":
return valoric.workbench.load_doc_ledger(evt);

break;
case "valoric.workbench/undo":
return valoric.workbench.undo_action();

break;
case "valoric.workbench/reset":
return valoric.workbench.reset_action();

break;
case "valoric.workbench/theme":
return valoric.workbench.theme_toggle_action();

break;
case "valoric.workbench/panel":
return valoric.workbench.panel_toggle_action(evt);

break;
case "valoric.workbench/tab":
return valoric.workbench.tab_select_action(evt);

break;
case "valoric.workbench/mode":
return valoric.workbench.mode_select_action(evt);

break;
case "valoric.workbench/frame":
return valoric.workbench.frame_select_action(evt);

break;
case "valoric.workbench/prompt-input":
return valoric.workbench.prompt_action(evt);

break;
case "valoric.workbench/prompt-submit":
return valoric.workbench.golem_submit_BANG_(evt);

break;
case "valoric.workbench/zoom-at":
return valoric.workbench.zoom_action(evt);

break;
case "valoric.workbench/pan":
return valoric.workbench.pan_action(evt);

break;
case "valoric.workbench/fit":
return valoric.workbench.fit_action();

break;
case "valoric.workbench/reset-camera":
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"camera","camera",-1190348585),valoric.camera.default_camera);

break;
case "valoric.workbench/dismiss":
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"ready","ready",1086465795),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"refusal","refusal",-44985842),null,new cljs.core.Keyword(null,"status","status",-1997798413),"refusal dismissed"], 0));

break;
default:
var res = (function (){var G__7101 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(target);
var G__7101__$1 = (((G__7101 instanceof cljs.core.Keyword))?G__7101.fqn:null);
switch (G__7101__$1) {
case "press":
return valoric.kernel.press(new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target));

break;
case "edit":
return valoric.kernel.edit(new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target),new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(target));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__7101__$1)].join('')));

}
})();
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
var evt__$1 = valoric.workbench.new_evt(target);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.update,new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([evt__$1], 0));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"ready","ready",1086465795),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"refusal","refusal",-44985842),null,new cljs.core.Keyword(null,"status","status",-1997798413),["op landed: ",cljs.core.name(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(target))," ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target)], 0))].join('')], 0));

valoric.workbench.project_BANG_();

return valoric.workbench.persist_append_BANG_(evt__$1);
} else {
return valoric.workbench.refuse_BANG_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.Keyword(null,"path","path",-188191168)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(res,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.Keyword(null,"msg","msg",-1386103444)], null)));
}

}
});
valoric.workbench.style_tone = (function valoric$workbench$style_tone(node,pfx,k){
var temp__5804__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style",k], null));
if(cljs.core.truth_(temp__5804__auto__)){
var spec = temp__5804__auto__;
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(valoric.ds.tone_class(pfx,spec));
} else {
return null;
}
});
valoric.workbench.style_space = (function valoric$workbench$style_space(node,pfx,k){
var temp__5804__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style",k], null));
if(cljs.core.truth_(temp__5804__auto__)){
var spec = temp__5804__auto__;
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(valoric.ds.space_class(pfx,spec));
} else {
return null;
}
});
valoric.workbench.style_type = (function valoric$workbench$style_type(node,k){
var temp__5804__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style",k], null));
if(cljs.core.truth_(temp__5804__auto__)){
var step = temp__5804__auto__;
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(valoric.ds.type_class(step));
} else {
return null;
}
});
valoric.workbench.style_radius = (function valoric$workbench$style_radius(node,k){
var temp__5804__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style",k], null));
if(cljs.core.truth_(temp__5804__auto__)){
var r = temp__5804__auto__;
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(valoric.ds.radius_class(r));
} else {
return null;
}
});
valoric.workbench.style_align = (function valoric$workbench$style_align(node){
var G__7102 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","align"], null));
switch (G__7102) {
case "center":
return new cljs.core.Keyword(null,"ta-c","ta-c",-1573563451);

break;
case "right":
return new cljs.core.Keyword(null,"ta-r","ta-r",-1980106876);

break;
default:
return new cljs.core.Keyword(null,"ta-l","ta-l",604998470);

}
});
valoric.workbench.gap_class = (function valoric$workbench$gap_class(node){
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"gap");
if(cljs.core.truth_(temp__5804__auto__)){
var g = temp__5804__auto__;
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(valoric.ds.space_class("gap",g));
} else {
return null;
}
});
valoric.workbench.scope_item = (function valoric$workbench$scope_item(node,key){
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"id");
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(node,"id",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"__",cljs.core.str.cljs$core$IFn$_invoke$arity$1(key)].join('')),"kids",(function (kids){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__7103_SHARP_){
return (valoric.workbench.scope_item.cljs$core$IFn$_invoke$arity$2 ? valoric.workbench.scope_item.cljs$core$IFn$_invoke$arity$2(p1__7103_SHARP_,key) : valoric.workbench.scope_item.call(null,p1__7103_SHARP_,key));
}),kids);
}));
});
valoric.workbench.render_node = (function valoric$workbench$render_node(state_atom,rt,node){
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"id");
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k");
var G__7106 = k;
switch (G__7106) {
case "stack":
var dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"dir");
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx","flx",1299714942),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(dir,"v"))?new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821):new cljs.core.Keyword(null,"flx-row","flx-row",-619870051)),valoric.workbench.gap_class(node),valoric.workbench.style_tone(node,"bg","bg"),valoric.workbench.style_space(node,"pa","pad"),valoric.workbench.style_radius(node,"radius")], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$render_node_$_iter__7107(s__7108){
return (new cljs.core.LazySeq(null,(function (){
var s__7108__$1 = s__7108;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7108__$1);
if(temp__5804__auto__){
var s__7108__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7108__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7108__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7110 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7109 = (0);
while(true){
if((i__7109 < size__5479__auto__)){
var kid = cljs.core._nth(c__5478__auto__,i__7109);
cljs.core.chunk_append(b__7110,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)));

var G__7270 = (i__7109 + (1));
i__7109 = G__7270;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7110),valoric$workbench$render_node_$_iter__7107(cljs.core.chunk_rest(s__7108__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7110),null);
}
} else {
var kid = cljs.core.first(s__7108__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)),valoric$workbench$render_node_$_iter__7107(cljs.core.rest(s__7108__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids"));
})()], null);

break;
case "grid":
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"cols");
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"grid","grid",402978600),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(valoric.ds.grid_class(cols)),valoric.workbench.gap_class(node),valoric.workbench.style_tone(node,"bg","bg"),valoric.workbench.style_space(node,"pa","pad"),valoric.workbench.style_radius(node,"radius")], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$render_node_$_iter__7111(s__7112){
return (new cljs.core.LazySeq(null,(function (){
var s__7112__$1 = s__7112;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7112__$1);
if(temp__5804__auto__){
var s__7112__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7112__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7112__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7114 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7113 = (0);
while(true){
if((i__7113 < size__5479__auto__)){
var kid = cljs.core._nth(c__5478__auto__,i__7113);
cljs.core.chunk_append(b__7114,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)));

var G__7271 = (i__7113 + (1));
i__7113 = G__7271;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7114),valoric$workbench$render_node_$_iter__7111(cljs.core.chunk_rest(s__7112__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7114),null);
}
} else {
var kid = cljs.core.first(s__7112__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)),valoric$workbench$render_node_$_iter__7111(cljs.core.rest(s__7112__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids"));
})()], null);

break;
case "text":
var content = valoric.kernel.slot_val(rt,nid,"text");
var serif_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","family"], null)),"serif");
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"mt0","mt0",-895563994),new cljs.core.Keyword(null,"mb0","mb0",1392815266),(function (){var or__5002__auto__ = valoric.workbench.style_tone(node,"c","fg");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"c-ink-100","c-ink-100",-1113003781);
}
})(),valoric.workbench.style_type(node,"step"),valoric.workbench.style_align(node),((serif_QMARK_)?new cljs.core.Keyword(null,"f-serif","f-serif",-745968074):null)], 0))], null),content], null);

break;
case "button":
var label = valoric.kernel.slot_val(rt,nid,"label");
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("run","press","run/press",-1963208266),nid);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bd-0","bd-0",-2053919049),new cljs.core.Keyword(null,"br-m","br-m",-580174820),new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"fw6","fw6",179650489),(function (){var or__5002__auto__ = valoric.workbench.style_tone(node,"bg","bg");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"bg-ink-100","bg-ink-100",686905458);
}
})(),(function (){var or__5002__auto__ = valoric.workbench.style_tone(node,"c","fg");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"c-paper-0","c-paper-0",984305783);
}
})(),valoric.workbench.style_radius(node,"radius"),valoric.workbench.style_type(node,"step"),valoric.workbench.style_space(node,"pa","pad")], 0))], null),label], null);

break;
case "input":
var cell = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"cell");
var val = valoric.kernel.cell_val(rt,cell);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"type","type",1174270348),"text",new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5002__auto__ = val;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"placeholder"),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"placeholder");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "Creation input";
}
})(),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("edit","text","edit/text",-1785355167),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"text","text",-1790561697),e.target.value], null));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"bg-paper-20","bg-paper-20",-1438614742),new cljs.core.Keyword(null,"c-ink-100","c-ink-100",-1113003781),new cljs.core.Keyword(null,"bd-b","bd-b",1666121602),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null)], null);

break;
case "each":
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"src");
var items = valoric.kernel.cell_val(rt,src);
var sorted_kids = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__7104_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__7104_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids"));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$render_node_$_iter__7115(s__7116){
return (new cljs.core.LazySeq(null,(function (){
var s__7116__$1 = s__7116;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7116__$1);
if(temp__5804__auto__){
var s__7116__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7116__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7116__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7118 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7117 = (0);
while(true){
if((i__7117 < size__5479__auto__)){
var item = cljs.core._nth(c__5478__auto__,i__7117);
cljs.core.chunk_append(b__7118,(function (){var key = valoric.kernel.item_key(item);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"bd-b","bd-b",1666121602),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"pb2","pb2",1844578532),new cljs.core.Keyword(null,"mb1","mb1",476361811),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),(function (){var iter__5480__auto__ = ((function (i__7117,key,item,c__5478__auto__,size__5479__auto__,b__7118,s__7116__$2,temp__5804__auto__,src,items,sorted_kids,G__7106,nid,k){
return (function valoric$workbench$render_node_$_iter__7115_$_iter__7119(s__7120){
return (new cljs.core.LazySeq(null,((function (i__7117,key,item,c__5478__auto__,size__5479__auto__,b__7118,s__7116__$2,temp__5804__auto__,src,items,sorted_kids,G__7106,nid,k){
return (function (){
var s__7120__$1 = s__7120;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__7120__$1);
if(temp__5804__auto____$1){
var s__7120__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__7120__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__7120__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__7122 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__7121 = (0);
while(true){
if((i__7121 < size__5479__auto____$1)){
var kid = cljs.core._nth(c__5478__auto____$1,i__7121);
cljs.core.chunk_append(b__7122,(function (){var scoped_kid = valoric.workbench.scope_item(kid,key);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})());

var G__7272 = (i__7121 + (1));
i__7121 = G__7272;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7122),valoric$workbench$render_node_$_iter__7115_$_iter__7119(cljs.core.chunk_rest(s__7120__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7122),null);
}
} else {
var kid = cljs.core.first(s__7120__$2);
return cljs.core.cons((function (){var scoped_kid = valoric.workbench.scope_item(kid,key);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})(),valoric$workbench$render_node_$_iter__7115_$_iter__7119(cljs.core.rest(s__7120__$2)));
}
} else {
return null;
}
break;
}
});})(i__7117,key,item,c__5478__auto__,size__5479__auto__,b__7118,s__7116__$2,temp__5804__auto__,src,items,sorted_kids,G__7106,nid,k))
,null,null));
});})(i__7117,key,item,c__5478__auto__,size__5479__auto__,b__7118,s__7116__$2,temp__5804__auto__,src,items,sorted_kids,G__7106,nid,k))
;
return iter__5480__auto__(sorted_kids);
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null));
})());

var G__7273 = (i__7117 + (1));
i__7117 = G__7273;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7118),valoric$workbench$render_node_$_iter__7115(cljs.core.chunk_rest(s__7116__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7118),null);
}
} else {
var item = cljs.core.first(s__7116__$2);
return cljs.core.cons((function (){var key = valoric.kernel.item_key(item);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"bd-b","bd-b",1666121602),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"pb2","pb2",1844578532),new cljs.core.Keyword(null,"mb1","mb1",476361811),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),(function (){var iter__5480__auto__ = ((function (key,item,s__7116__$2,temp__5804__auto__,src,items,sorted_kids,G__7106,nid,k){
return (function valoric$workbench$render_node_$_iter__7115_$_iter__7123(s__7124){
return (new cljs.core.LazySeq(null,(function (){
var s__7124__$1 = s__7124;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__7124__$1);
if(temp__5804__auto____$1){
var s__7124__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__7124__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7124__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7126 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7125 = (0);
while(true){
if((i__7125 < size__5479__auto__)){
var kid = cljs.core._nth(c__5478__auto__,i__7125);
cljs.core.chunk_append(b__7126,(function (){var scoped_kid = valoric.workbench.scope_item(kid,key);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})());

var G__7274 = (i__7125 + (1));
i__7125 = G__7274;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7126),valoric$workbench$render_node_$_iter__7115_$_iter__7123(cljs.core.chunk_rest(s__7124__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7126),null);
}
} else {
var kid = cljs.core.first(s__7124__$2);
return cljs.core.cons((function (){var scoped_kid = valoric.workbench.scope_item(kid,key);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})(),valoric$workbench$render_node_$_iter__7115_$_iter__7123(cljs.core.rest(s__7124__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(key,item,s__7116__$2,temp__5804__auto__,src,items,sorted_kids,G__7106,nid,k))
;
return iter__5480__auto__(sorted_kids);
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null));
})(),valoric$workbench$render_node_$_iter__7115(cljs.core.rest(s__7116__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.get.cljs$core$IFn$_invoke$arity$3(items,"items",cljs.core.PersistentVector.EMPTY));
})()], null);

break;
case "screen":
var at = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"at");
var cur_screen = valoric.kernel.cell_val(rt,at);
var kids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids");
var only = cljs.core.some((function (p1__7105_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__7105_SHARP_,"id"),cur_screen)){
return p1__7105_SHARP_;
} else {
return null;
}
}),kids);
if(cljs.core.truth_(only)){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,only], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-ink-30","c-ink-30",-1912048992)], 0))], null),"Router screen inactive"], null);
}

break;
case "img":
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"src");
var alt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"alt");
var radius = valoric.workbench.style_radius(node,"radius");
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"img","img",1442687358),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"src","src",-1651076051),src,new cljs.core.Keyword(null,"alt","alt",-3214426),alt,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),radius], 0))], null)], null);

break;
default:
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),["Unknown node kind: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)].join('')], null);

}
});
valoric.workbench.phase_color = (function valoric$workbench$phase_color(phase){
var G__7127 = phase;
var G__7127__$1 = (((G__7127 instanceof cljs.core.Keyword))?G__7127.fqn:null);
switch (G__7127__$1) {
case "ready":
return new cljs.core.Keyword(null,"c-alive","c-alive",1969950268);

break;
case "busy":
return new cljs.core.Keyword(null,"c-golem","c-golem",1827484980);

break;
case "refusal":
return new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153);

break;
default:
return new cljs.core.Keyword(null,"c-muted","c-muted",-368516836);

}
});
valoric.workbench.id_prefix = (function valoric$workbench$id_prefix(id){
if(cljs.core.truth_(id)){
var s = cljs.core.str.cljs$core$IFn$_invoke$arity$1(id);
return cljs.core.subs.cljs$core$IFn$_invoke$arity$3(s,(0),(function (){var x__5090__auto__ = (8);
var y__5091__auto__ = ((s).length);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})());
} else {
return null;
}
});
valoric.workbench.panel = (function valoric$workbench$panel(title,children){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"inspector-panel",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),title], null),children], null);
});
valoric.workbench.doc_selector_panel = (function valoric$workbench$doc_selector_panel(){
var curr = new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var evs = new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"1 \u00B7 creation document",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"creation-document",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Creation document",new cljs.core.Keyword(null,"value","value",305978217),curr,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("doc","select","doc/select",1147802007),e.target.value);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$doc_selector_panel_$_iter__7128(s__7129){
return (new cljs.core.LazySeq(null,(function (){
var s__7129__$1 = s__7129;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7129__$1);
if(temp__5804__auto__){
var s__7129__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7129__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7129__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7131 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7130 = (0);
while(true){
if((i__7130 < size__5479__auto__)){
var n = cljs.core._nth(c__5478__auto__,i__7130);
cljs.core.chunk_append(b__7131,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),n], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),".edn"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),n], null)));

var G__7276 = (i__7130 + (1));
i__7130 = G__7276;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7131),valoric$workbench$doc_selector_panel_$_iter__7128(cljs.core.chunk_rest(s__7129__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7131),null);
}
} else {
var n = cljs.core.first(s__7129__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),n], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),".edn"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),n], null)),valoric$workbench$doc_selector_panel_$_iter__7128(cljs.core.rest(s__7129__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.keys(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))));
})()], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"mt2","mt2",262528889)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("history","undo","history/undo",1549980230),null);
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"undo"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("history","reset","history/reset",-477962294),null);
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"reset"], null)], null)], null)], null);
});
valoric.workbench.cell_inspector_panel = (function valoric$workbench$cell_inspector_panel(){
var rt = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"2 \u00B7 state cells",(cljs.core.truth_(rt)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$cell_inspector_panel_$_iter__7132(s__7133){
return (new cljs.core.LazySeq(null,(function (){
var s__7133__$1 = s__7133;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7133__$1);
if(temp__5804__auto__){
var s__7133__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7133__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7133__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7135 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7134 = (0);
while(true){
if((i__7134 < size__5479__auto__)){
var vec__7136 = cljs.core._nth(c__5478__auto__,i__7134);
var cid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7136,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7136,(1),null);
cljs.core.chunk_append(b__7135,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057),new cljs.core.Keyword(null,"ta-r","ta-r",-1980106876)], 0))], null),((cljs.core.map_QMARK_(val))?valoric.kernel.to_json_str(val):cljs.core.str.cljs$core$IFn$_invoke$arity$1(val))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cid], null)));

var G__7277 = (i__7134 + (1));
i__7134 = G__7277;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7135),valoric$workbench$cell_inspector_panel_$_iter__7132(cljs.core.chunk_rest(s__7133__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7135),null);
}
} else {
var vec__7139 = cljs.core.first(s__7133__$2);
var cid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7139,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7139,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057),new cljs.core.Keyword(null,"ta-r","ta-r",-1980106876)], 0))], null),((cljs.core.map_QMARK_(val))?valoric.kernel.to_json_str(val):cljs.core.str.cljs$core$IFn$_invoke$arity$1(val))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cid], null)),valoric$workbench$cell_inspector_panel_$_iter__7132(cljs.core.rest(s__7133__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt));
})()], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"no cells loaded"], null))], null);
});
valoric.workbench.log_timeline_panel = (function valoric$workbench$log_timeline_panel(){
var logs = new cljs.core.Keyword(null,"logs","logs",1068148008).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"3 \u00B7 audit log",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$log_timeline_panel_$_iter__7142(s__7143){
return (new cljs.core.LazySeq(null,(function (){
var s__7143__$1 = s__7143;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7143__$1);
if(temp__5804__auto__){
var s__7143__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7143__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7143__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7145 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7144 = (0);
while(true){
if((i__7144 < size__5479__auto__)){
var vec__7146 = cljs.core._nth(c__5478__auto__,i__7144);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7146,(0),null);
var log_line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7146,(1),null);
cljs.core.chunk_append(b__7145,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pb1","pb1",1197495143)], 0))], null),["\u2192 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(log_line)].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)));

var G__7278 = (i__7144 + (1));
i__7144 = G__7278;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7145),valoric$workbench$log_timeline_panel_$_iter__7142(cljs.core.chunk_rest(s__7143__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7145),null);
}
} else {
var vec__7149 = cljs.core.first(s__7143__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7149,(0),null);
var log_line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7149,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pb1","pb1",1197495143)], 0))], null),["\u2192 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(log_line)].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)),valoric$workbench$log_timeline_panel_$_iter__7142(cljs.core.rest(s__7143__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.reverse(logs)));
})()], null)], null);
});
valoric.workbench.tokens_palette_panel = (function valoric$workbench$tokens_palette_panel(){
var tks = valoric.ds.tokens();
var colors = cljs.core.select_keys(tks,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, ["blue","amber","green","red","ink","paper"], null));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"4 \u00B7 tone palette",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"grid","grid",402978600),new cljs.core.Keyword(null,"g-cols-2","g-cols-2",-1632739309),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),cljs.core.doall.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function valoric$workbench$tokens_palette_panel_$_iter__7152(s__7153){
return (new cljs.core.LazySeq(null,(function (){
var s__7153__$1 = s__7153;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7153__$1);
if(temp__5804__auto__){
var s__7153__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7153__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7153__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7155 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7154 = (0);
while(true){
if((i__7154 < size__5479__auto__)){
var vec__7156 = cljs.core._nth(c__5478__auto__,i__7154);
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7156,(0),null);
var step_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7156,(1),null);
cljs.core.chunk_append(b__7155,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),ramp], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"wrap","wrap",851669987),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(function (){var iter__5480__auto__ = ((function (i__7154,vec__7156,ramp,step_map,c__5478__auto__,size__5479__auto__,b__7155,s__7153__$2,temp__5804__auto__,tks,colors){
return (function valoric$workbench$tokens_palette_panel_$_iter__7152_$_iter__7159(s__7160){
return (new cljs.core.LazySeq(null,((function (i__7154,vec__7156,ramp,step_map,c__5478__auto__,size__5479__auto__,b__7155,s__7153__$2,temp__5804__auto__,tks,colors){
return (function (){
var s__7160__$1 = s__7160;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__7160__$1);
if(temp__5804__auto____$1){
var s__7160__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__7160__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__7160__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__7162 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__7161 = (0);
while(true){
if((i__7161 < size__5479__auto____$1)){
var vec__7163 = cljs.core._nth(c__5478__auto____$1,i__7161);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7163,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7163,(1),null);
cljs.core.chunk_append(b__7162,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [["bg-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),"w-24","h-24","br-s"], null)))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)));

var G__7279 = (i__7161 + (1));
i__7161 = G__7279;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7162),valoric$workbench$tokens_palette_panel_$_iter__7152_$_iter__7159(cljs.core.chunk_rest(s__7160__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7162),null);
}
} else {
var vec__7166 = cljs.core.first(s__7160__$2);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7166,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7166,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [["bg-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),"w-24","h-24","br-s"], null)))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)),valoric$workbench$tokens_palette_panel_$_iter__7152_$_iter__7159(cljs.core.rest(s__7160__$2)));
}
} else {
return null;
}
break;
}
});})(i__7154,vec__7156,ramp,step_map,c__5478__auto__,size__5479__auto__,b__7155,s__7153__$2,temp__5804__auto__,tks,colors))
,null,null));
});})(i__7154,vec__7156,ramp,step_map,c__5478__auto__,size__5479__auto__,b__7155,s__7153__$2,temp__5804__auto__,tks,colors))
;
return iter__5480__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.key,step_map));
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ramp], null)));

var G__7280 = (i__7154 + (1));
i__7154 = G__7280;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7155),valoric$workbench$tokens_palette_panel_$_iter__7152(cljs.core.chunk_rest(s__7153__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7155),null);
}
} else {
var vec__7169 = cljs.core.first(s__7153__$2);
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7169,(0),null);
var step_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7169,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),ramp], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"wrap","wrap",851669987),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(function (){var iter__5480__auto__ = ((function (vec__7169,ramp,step_map,s__7153__$2,temp__5804__auto__,tks,colors){
return (function valoric$workbench$tokens_palette_panel_$_iter__7152_$_iter__7172(s__7173){
return (new cljs.core.LazySeq(null,(function (){
var s__7173__$1 = s__7173;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__7173__$1);
if(temp__5804__auto____$1){
var s__7173__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__7173__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7173__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7175 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7174 = (0);
while(true){
if((i__7174 < size__5479__auto__)){
var vec__7176 = cljs.core._nth(c__5478__auto__,i__7174);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7176,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7176,(1),null);
cljs.core.chunk_append(b__7175,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [["bg-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),"w-24","h-24","br-s"], null)))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)));

var G__7281 = (i__7174 + (1));
i__7174 = G__7281;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7175),valoric$workbench$tokens_palette_panel_$_iter__7152_$_iter__7172(cljs.core.chunk_rest(s__7173__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7175),null);
}
} else {
var vec__7179 = cljs.core.first(s__7173__$2);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7179,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7179,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [["bg-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),"w-24","h-24","br-s"], null)))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)),valoric$workbench$tokens_palette_panel_$_iter__7152_$_iter__7172(cljs.core.rest(s__7173__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(vec__7169,ramp,step_map,s__7153__$2,temp__5804__auto__,tks,colors))
;
return iter__5480__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.key,step_map));
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ramp], null)),valoric$workbench$tokens_palette_panel_$_iter__7152(cljs.core.rest(s__7153__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(colors);
})())], null)], null);
});
valoric.workbench.view_json_panel = (function valoric$workbench$view_json_panel(){
var rt = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"5 \u00B7 serialized view",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"c-secondary","c-secondary",498847927),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(cljs.core.truth_(rt)?(function (){var view_json = valoric.kernel.render_view(rt);
var parsed = JSON.parse(view_json);
return JSON.stringify(parsed,null,(2));
})():"no view serializable")], null)], null);
});
valoric.workbench.chat_message = (function valoric$workbench$chat_message(event){

var inner = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(event);
var op = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(inner);
var prompt = new cljs.core.Keyword(null,"prompt","prompt",-78109487).cljs$core$IFn$_invoke$arity$1(inner);
var trace = new cljs.core.Keyword(null,"trace","trace",-1082747415).cljs$core$IFn$_invoke$arity$1(inner);
var reason = new cljs.core.Keyword(null,"reason","reason",-2070751759).cljs$core$IFn$_invoke$arity$1(inner);
var G__7182 = op;
var G__7182__$1 = (((G__7182 instanceof cljs.core.Keyword))?G__7182.fqn:null);
switch (G__7182__$1) {
case "golem-accept":
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mb2","mb2",176785602)], 0))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980)], 0))], null),"\u25C6"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),((cljs.core.seq(prompt))?cljs.core.subs.cljs$core$IFn$_invoke$arity$3(prompt,(0),(function (){var x__5090__auto__ = (80);
var y__5091__auto__ = cljs.core.count(prompt);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})()):"no prompt")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),"accepted"], null)], null),((cljs.core.seq(trace))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"pl3","pl3",-1175570136)], 0))], null),["(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(trace))," repair",(((cljs.core.count(trace) > (1)))?"s":""),")"].join('')], null):null)], null);

break;
case "golem-refuse":
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-refusal-soft","bg-refusal-soft",-1966085852),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mb2","mb2",176785602)], 0))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153)], 0))], null),"\u25C6"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),((cljs.core.seq(prompt))?cljs.core.subs.cljs$core$IFn$_invoke$arity$3(prompt,(0),(function (){var x__5090__auto__ = (80);
var y__5091__auto__ = cljs.core.count(prompt);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})()):"no prompt")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),"refused"], null)], null),(cljs.core.truth_(reason)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153),new cljs.core.Keyword(null,"pl3","pl3",-1175570136)], 0))], null),["reason: ",cljs.core.name(reason)].join('')], null):null)], null);

break;
default:
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mb2","mb2",176785602)], 0))], null),["unknown event: ",cljs.core.name(op)].join('')], null);

}
});
valoric.workbench.chat_input = (function valoric$workbench$chat_input(){

return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"golem-prompt",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"b-ink-20","b-ink-20",-1198633947)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),"Describe the next change"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"id","id",-1388402092),"prompt-input",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Prompt to create",new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"prompt","prompt",-78109487).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"e.g. a gallery of images in a grid",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("prompt","input","prompt/input",-346848739),e.target.value);
}),new cljs.core.Keyword(null,"on-key-down","on-key-down",-1374733765),(function (e){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(e.key,"Enter")){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("prompt","submit","prompt/submit",867592327),new cljs.core.Keyword(null,"prompt","prompt",-78109487).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)));
} else {
return null;
}
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"b-ink-20","b-ink-20",-1198633947)], 0))], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("prompt","submit","prompt/submit",867592327),new cljs.core.Keyword(null,"prompt","prompt",-78109487).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"ph3","ph3",733520318),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-golem-soft","bg-golem-soft",-1949886710),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295)], 0))], null),"Propose"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("prompt","input","prompt/input",-346848739),"");
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),"Clear"], null)], null)], null);
});
valoric.workbench.chat_panel = (function valoric$workbench$chat_panel(){

var golem_events = cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__7183_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"golem","golem",-632829622),new cljs.core.Keyword(null,"who","who",-235935040).cljs$core$IFn$_invoke$arity$1(p1__7183_SHARP_));
}),new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)));
var credits = valoric.workbench.current_credits();
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"inspector-panel",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"h-100%","h-100%",-973837158)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pb2","pb2",1844578532),new cljs.core.Keyword(null,"bb","bb",75940837),new cljs.core.Keyword(null,"b-ink-20","b-ink-20",-1198633947)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),"6 \u00B7 agent"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"bg-golem-soft","bg-golem-soft",-1949886710),new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(credits)," credits"].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"pv2","pv2",540822099)], 0))], null),((cljs.core.seq(golem_events))?(function (){var iter__5480__auto__ = (function valoric$workbench$chat_panel_$_iter__7184(s__7185){
return (new cljs.core.LazySeq(null,(function (){
var s__7185__$1 = s__7185;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7185__$1);
if(temp__5804__auto__){
var s__7185__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7185__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7185__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7187 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7186 = (0);
while(true){
if((i__7186 < size__5479__auto__)){
var event = cljs.core._nth(c__5478__auto__,i__7186);
cljs.core.chunk_append(b__7187,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.chat_message,event], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(event)], null)));

var G__7283 = (i__7186 + (1));
i__7186 = G__7283;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7187),valoric$workbench$chat_panel_$_iter__7184(cljs.core.chunk_rest(s__7185__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7187),null);
}
} else {
var event = cljs.core.first(s__7185__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.chat_message,event], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(event)], null)),valoric$workbench$chat_panel_$_iter__7184(cljs.core.rest(s__7185__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.reverse(golem_events));
})():new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"tc","tc",1771278567)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"fw7","fw7",2117201714),new cljs.core.Keyword(null,"mb2","mb2",176785602)], 0))], null),"\u25C6"], null),"No proposals yet.",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"br","br",934104792)], null),"Describe a change and press Propose."], null))], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.chat_input], null)], null);
});
valoric.workbench.brownfield_panel = (function valoric$workbench$brownfield_panel(){

var html_text = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("");
var status = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null);
return (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"inspector-panel",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"h-100%","h-100%",-973837158)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pb2","pb2",1844578532),new cljs.core.Keyword(null,"bb","bb",75940837),new cljs.core.Keyword(null,"b-ink-20","b-ink-20",-1198633947)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),"7 \u00B7 import"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"brownfield"], null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"Paste HTML below to import an existing page into the IR."], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(html_text),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"<div><h1>Hello</h1><p>World</p></div>",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
return cljs.core.reset_BANG_(html_text,e.target.value);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"h-120","h-120",1269725420),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"b-ink-20","b-ink-20",-1198633947),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
if(cljs.core.seq(clojure.string.trim(cljs.core.deref(html_text)))){
var ir = valoric.generate.html__GT_ir(cljs.core.deref(html_text));
if(cljs.core.truth_(ir)){
var import_name = ["imported-",cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__7188_SHARP_){
return clojure.string.starts_with_QMARK_(cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__7188_SHARP_),"imported-");
}),cljs.core.keys(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db))))) + (1)))].join('');
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"doc-map","doc-map",1079722851),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),import_name,ir));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086),import_name);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY);

valoric.workbench.project_BANG_();

return cljs.core.reset_BANG_(status,["Imported as ",import_name,".edn"].join(''));
} else {
return cljs.core.reset_BANG_(status,"Could not parse HTML \u2014 the v0 importer handles simple structures");
}
} else {
return cljs.core.reset_BANG_(status,"Paste HTML first");
}
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-golem-soft","bg-golem-soft",-1949886710),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),"Import HTML"], null),(cljs.core.truth_(cljs.core.deref(status))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),cljs.core.deref(status)], null):null)], null)], null);
});
});
valoric.workbench.diff_panel = (function valoric$workbench$diff_panel(){

var doc_a_name = new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var doc_b_name = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.first(cljs.core.keys(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))));
return (function (){
var doc_a = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),doc_a_name);
var doc_b = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),cljs.core.deref(doc_b_name));
var diff_result = (cljs.core.truth_((function (){var and__5000__auto__ = doc_a;
if(cljs.core.truth_(and__5000__auto__)){
return doc_b;
} else {
return and__5000__auto__;
}
})())?valoric.generate.diff_docs(doc_a,doc_b):null);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"inspector-panel",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"h-100%","h-100%",-973837158)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pb2","pb2",1844578532),new cljs.core.Keyword(null,"bb","bb",75940837),new cljs.core.Keyword(null,"b-ink-20","b-ink-20",-1198633947)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),"8 - diff"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"structural"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),doc_a_name,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),doc_a_name], null),doc_a_name], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.deref(doc_b_name),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
return cljs.core.reset_BANG_(doc_b_name,e.target.value);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$diff_panel_$_iter__7189(s__7190){
return (new cljs.core.LazySeq(null,(function (){
var s__7190__$1 = s__7190;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7190__$1);
if(temp__5804__auto__){
var s__7190__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7190__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7190__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7192 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7191 = (0);
while(true){
if((i__7191 < size__5479__auto__)){
var n = cljs.core._nth(c__5478__auto__,i__7191);
cljs.core.chunk_append(b__7192,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),n], null),n], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),n], null)));

var G__7284 = (i__7191 + (1));
i__7191 = G__7284;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7192),valoric$workbench$diff_panel_$_iter__7189(cljs.core.chunk_rest(s__7190__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7192),null);
}
} else {
var n = cljs.core.first(s__7190__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),n], null),n], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),n], null)),valoric$workbench$diff_panel_$_iter__7189(cljs.core.rest(s__7190__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.keys(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db))));
})()], null)], null),(cljs.core.truth_(diff_result)?(function (){var changes = new cljs.core.Keyword(null,"changes","changes",1492088).cljs$core$IFn$_invoke$arity$1(diff_result);
if(cljs.core.seq(changes)){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"pb2","pb2",1844578532)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(changes))," change(s)"].join('')], null),(function (){var iter__5480__auto__ = (function valoric$workbench$diff_panel_$_iter__7193(s__7194){
return (new cljs.core.LazySeq(null,(function (){
var s__7194__$1 = s__7194;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7194__$1);
if(temp__5804__auto__){
var s__7194__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7194__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7194__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7196 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7195 = (0);
while(true){
if((i__7195 < size__5479__auto__)){
var vec__7197 = cljs.core._nth(c__5478__auto__,i__7195);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7197,(0),null);
var change = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7197,(1),null);
cljs.core.chunk_append(b__7196,cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(change)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),["- ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"before","before",-1633692388).cljs$core$IFn$_invoke$arity$1(change)], 0))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),["+ ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"after","after",594996914).cljs$core$IFn$_invoke$arity$1(change)], 0))].join('')], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)));

var G__7285 = (i__7195 + (1));
i__7195 = G__7285;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7196),valoric$workbench$diff_panel_$_iter__7193(cljs.core.chunk_rest(s__7194__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7196),null);
}
} else {
var vec__7200 = cljs.core.first(s__7194__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7200,(0),null);
var change = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7200,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(change)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),["- ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"before","before",-1633692388).cljs$core$IFn$_invoke$arity$1(change)], 0))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),["+ ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"after","after",594996914).cljs$core$IFn$_invoke$arity$1(change)], 0))].join('')], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)),valoric$workbench$diff_panel_$_iter__7193(cljs.core.rest(s__7194__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.take.cljs$core$IFn$_invoke$arity$2((20),changes)));
})()], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"pa2","pa2",-1911703705)], 0))], null),"No changes - docs are identical"], null);
}
})():new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"pa2","pa2",-1911703705)], 0))], null),"Select two docs to compare"], null))], null)], null);
});
});
valoric.workbench.logic_view_projection = (function valoric$workbench$logic_view_projection(){
var rt = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var doc_name = new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),doc_name);
var cells = cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"cells");
var edges = cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"edges");
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"gap-4","gap-4",-1518530203),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pb3","pb3",-1880512317)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),new cljs.core.Keyword(null,"fw7","fw7",2117201714),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"logic graph"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cells))," cells, ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges))," reactive edges"].join('')], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"grid","grid",402978600),new cljs.core.Keyword(null,"g-cols-2","g-cols-2",-1632739309),new cljs.core.Keyword(null,"gap-4","gap-4",-1518530203),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"pa4","pa4",-182681318)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"State Cells"], null),(function (){var iter__5480__auto__ = (function valoric$workbench$logic_view_projection_$_iter__7203(s__7204){
return (new cljs.core.LazySeq(null,(function (){
var s__7204__$1 = s__7204;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7204__$1);
if(temp__5804__auto__){
var s__7204__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7204__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7204__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7206 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7205 = (0);
while(true){
if((i__7205 < size__5479__auto__)){
var c = cljs.core._nth(c__5478__auto__,i__7205);
cljs.core.chunk_append(b__7206,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179)], 0))], null),[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),["(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"ty")),")"].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),(function (){var curr_val = (cljs.core.truth_(rt)?valoric.kernel.cell_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id")):null);
if((curr_val == null)){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"init")], 0));
} else {
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([curr_val], 0));
}
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id")], null)));

var G__7286 = (i__7205 + (1));
i__7205 = G__7286;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7206),valoric$workbench$logic_view_projection_$_iter__7203(cljs.core.chunk_rest(s__7204__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7206),null);
}
} else {
var c = cljs.core.first(s__7204__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179)], 0))], null),[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),["(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"ty")),")"].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),(function (){var curr_val = (cljs.core.truth_(rt)?valoric.kernel.cell_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id")):null);
if((curr_val == null)){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"init")], 0));
} else {
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([curr_val], 0));
}
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id")], null)),valoric$workbench$logic_view_projection_$_iter__7203(cljs.core.rest(s__7204__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cells);
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges))," reactive edges"].join('')], null)], null)], null);
});
valoric.workbench.code_view_projection = (function valoric$workbench$code_view_projection(){
var doc_name = new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),doc_name);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pb3","pb3",-1880512317)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),new cljs.core.Keyword(null,"fw7","fw7",2117201714),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"edn source"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn \u2014 SPEC 01 shape valid"].join('')], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__7207_7287 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__7208_7288 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__7209_7289 = true;
var _STAR_print_fn_STAR__temp_val__7210_7290 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__7209_7289);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__7210_7290);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(doc);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__7208_7288);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__7207_7287);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})()], null)], null);
});
valoric.workbench.canvas_container = (function valoric$workbench$canvas_container(){
var rt = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var doc_name = new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var phase = new cljs.core.Keyword(null,"phase","phase",575722892).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var refusal = new cljs.core.Keyword(null,"refusal","refusal",-44985842).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var evs = new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var mode = new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var frame = new cljs.core.Keyword(null,"device-frame","device-frame",1722682544).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var last_id = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(cljs.core.peek(evs));
var phase_cls = valoric.workbench.phase_color(phase);
var fsize = valoric.ds.frame_size(frame);
var fw = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fsize,"w");
var fh = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fsize,"h");
var frame_w_cls = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["w-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fw)].join(''));
var frame_h_cls = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["h-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fh)].join(''));
var G__7211 = mode;
var G__7211__$1 = (((G__7211 instanceof cljs.core.Keyword))?G__7211.fqn:null);
switch (G__7211__$1) {
case "logic":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.logic_view_projection], null);

break;
case "code":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.code_view_projection], null);

break;
default:
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"creation-stage",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pb3","pb3",-1880512317)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"fw7","fw7",2117201714),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"stage"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))].join('')], null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa1","pa1",571879155)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$canvas_container_$_iter__7212(s__7213){
return (new cljs.core.LazySeq(null,(function (){
var s__7213__$1 = s__7213;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7213__$1);
if(temp__5804__auto__){
var s__7213__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7213__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7213__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7215 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7214 = (0);
while(true){
if((i__7214 < size__5479__auto__)){
var vec__7216 = cljs.core._nth(c__5478__auto__,i__7214);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7216,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7216,(1),null);
cljs.core.chunk_append(b__7215,(function (){var fw__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.frame_size(k),"w");
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.name(k)," viewport"].join(''),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__7214,fw__$1,vec__7216,k,label,c__5478__auto__,size__5479__auto__,b__7215,s__7213__$2,temp__5804__auto__,G__7211,G__7211__$1,rt,doc_name,phase,refusal,evs,mode,frame,last_id,phase_cls,fsize,fw,fh,frame_w_cls,frame_h_cls){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("frame","select","frame/select",1106851268),k);
});})(i__7214,fw__$1,vec__7216,k,label,c__5478__auto__,size__5479__auto__,b__7215,s__7213__$2,temp__5804__auto__,G__7211,G__7211__$1,rt,doc_name,phase,refusal,evs,mode,frame,last_id,phase_cls,fsize,fw,fh,frame_w_cls,frame_h_cls))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(frame,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(frame,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(label)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fw__$1),"px"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
})());

var G__7292 = (i__7214 + (1));
i__7214 = G__7292;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7215),valoric$workbench$canvas_container_$_iter__7212(cljs.core.chunk_rest(s__7213__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7215),null);
}
} else {
var vec__7219 = cljs.core.first(s__7213__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7219,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7219,(1),null);
return cljs.core.cons((function (){var fw__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.frame_size(k),"w");
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.name(k)," viewport"].join(''),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (fw__$1,vec__7219,k,label,s__7213__$2,temp__5804__auto__,G__7211,G__7211__$1,rt,doc_name,phase,refusal,evs,mode,frame,last_id,phase_cls,fsize,fw,fh,frame_w_cls,frame_h_cls){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("frame","select","frame/select",1106851268),k);
});})(fw__$1,vec__7219,k,label,s__7213__$2,temp__5804__auto__,G__7211,G__7211__$1,rt,doc_name,phase,refusal,evs,mode,frame,last_id,phase_cls,fsize,fw,fh,frame_w_cls,frame_h_cls))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(frame,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(frame,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(label)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fw__$1),"px"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
})(),valoric$workbench$canvas_container_$_iter__7212(cljs.core.rest(s__7213__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"desktop","desktop",1494219798),"desktop"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tablet","tablet",-318585919),"tablet"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"phone","phone",-763596057),"phone"], null)], null));
})()], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),phase_cls,new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),"\u25CF"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),phase_cls,new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),(function (){var G__7222 = phase;
var G__7222__$1 = (((G__7222 instanceof cljs.core.Keyword))?G__7222.fqn:null);
switch (G__7222__$1) {
case "boot":
return "booting";

break;
case "busy":
return "working";

break;
case "ready":
return "ready";

break;
case "refusal":
return "refused";

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__7222__$1)].join('')));

}
})()], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),["rev ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(evs)),(cljs.core.truth_(last_id)?[" \u00B7 ",cljs.core.name(new cljs.core.Keyword(null,"who","who",-235935040).cljs$core$IFn$_invoke$arity$1(cljs.core.peek(evs)))," \u00B7 ",valoric.workbench.id_prefix(last_id),"\u2026"].join(''):null)].join('')], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("history","undo","history/undo",1549980230),null);
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"undo"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("history","reset","history/reset",-477962294),null);
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"reset"], null)], null)], null)], null),(cljs.core.truth_((function (){var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(phase,new cljs.core.Keyword(null,"refusal","refusal",-44985842));
if(and__5000__auto__){
return refusal;
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-refusal-soft","bg-refusal-soft",-1966085852),new cljs.core.Keyword(null,"pa3","pa3",-1534192851)], 0))], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153)], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"strong","strong",269529000),"refused"], null)," \u2014 ",new cljs.core.Keyword(null,"msg","msg",-1386103444).cljs$core$IFn$_invoke$arity$1(refusal),(cljs.core.truth_(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(refusal))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153)], 0))], null),[" at ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(refusal))].join('')], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("refusal","dismiss","refusal/dismiss",1489726821),null);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153),new cljs.core.Keyword(null,"bg-refusal-soft","bg-refusal-soft",-1966085852),new cljs.core.Keyword(null,"bd-0","bd-0",-2053919049)], 0))], null),"dismiss"], null)], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-start","justify-start",-1744087115),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"device-frame",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),frame_w_cls,frame_h_cls,new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"br-m","br-m",-580174820),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"elev-3","elev-3",-1053604947)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"ph3","ph3",733520318),new cljs.core.Keyword(null,"pv2","pv2",540822099),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"br-m","br-m",-580174820)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),phase_cls], 0))], null),"\u25CF"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),[cljs.core.name(frame)," frame \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fw),"\u00D7",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fh),"px"].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn"].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(phase,new cljs.core.Keyword(null,"busy","busy",-328286801)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"loading ledger\u2026"], null):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(phase,new cljs.core.Keyword(null,"boot","boot",2007860585)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"booting\u2026"], null):(cljs.core.truth_(rt)?((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"design","design",1241338903)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.canvas2d.browser.seat,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"frame","frame",-1711082588),fsize,new cljs.core.Keyword(null,"theme","theme",-1247880880),new cljs.core.Keyword(null,"theme","theme",-1247880880).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"camera","camera",-1190348585),new cljs.core.Keyword(null,"camera","camera",-1190348585).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"rt","rt",623480692),rt,new cljs.core.Keyword(null,"dispatch!","dispatch!",-1927281664),valoric.workbench.dispatch_BANG_,new cljs.core.Keyword(null,"on-size","on-size",1708786715),(function (s){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"stage-size","stage-size",-523454748),s);
})], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"bg-paper-0","bg-paper-0",-1048757965),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764)], 0))], null),(function (){var root = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,valoric.workbench.db,rt,root], null);
})()], null)):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"initializing canvas\u2026"], null)
)))], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"timeline-strip",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"h-24","h-24",1449032937),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"timeline / history"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-secondary","c-secondary",498847927)], 0))], null),["revision ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(evs))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))].join('')], null)], null)], null);

}
});
valoric.workbench.rail_button = (function valoric$workbench$rail_button(glyph,title,tab_key){
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"active-tab","active-tab",1102432568).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),tab_key);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("tab","select","tab/select",1147718700),tab_key);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-24","w-24",-2011177920),new cljs.core.Keyword(null,"h-24","h-24",1449032937),new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-center","justify-center",-1320200398),((active_QMARK_)?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((active_QMARK_)?new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204):new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752))], 0))], null),glyph], null);
});
valoric.workbench.rail_icon = (function valoric$workbench$rail_icon(glyph,title,active_QMARK_,on_click){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"aria-label","aria-label",455891514),title,new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"h-24","h-24",1449032937),new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),(cljs.core.truth_(active_QMARK_)?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),(cljs.core.truth_(active_QMARK_)?new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204):new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752))], 0))], null),valoric.workbench.icon(glyph)], null);
});
valoric.workbench.rail = (function valoric$workbench$rail(){
var current = new cljs.core.Keyword(null,"rail","rail",1727572171).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var pan = new cljs.core.Keyword(null,"panels","panels",801034044).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav","nav",719540477),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"perspective-rail",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Perspectives",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"pv3","pv3",1685506462),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"w-64","w-64",-606418130),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"br","br",934104792),new cljs.core.Keyword(null,"b-ink-20","b-ink-20",-1198633947)], 0))], null),valoric.workbench.rail_icon(new cljs.core.Keyword(null,"select","select",1147833503),"Select",cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current,new cljs.core.Keyword(null,"select","select",1147833503)),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"rail","rail",1727572171),new cljs.core.Keyword(null,"select","select",1147833503));
})),valoric.workbench.rail_icon(new cljs.core.Keyword(null,"frame","frame",-1711082588),"Frames",cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current,new cljs.core.Keyword(null,"frame","frame",-1711082588)),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"rail","rail",1727572171),new cljs.core.Keyword(null,"frame","frame",-1711082588));
})),valoric.workbench.rail_icon(new cljs.core.Keyword(null,"pages","pages",-285406513),"Pages",cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current,new cljs.core.Keyword(null,"pages","pages",-285406513)),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"rail","rail",1727572171),new cljs.core.Keyword(null,"pages","pages",-285406513));
})),valoric.workbench.rail_icon(new cljs.core.Keyword(null,"search","search",1564939822),"Search",cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current,new cljs.core.Keyword(null,"search","search",1564939822)),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"rail","rail",1727572171),new cljs.core.Keyword(null,"search","search",1564939822));
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"mh-hair","mh-hair",686122314),new cljs.core.Keyword(null,"mv1","mv1",-1231362551)], 0))], null)], null),valoric.workbench.rail_icon(new cljs.core.Keyword(null,"add","add",235287739),"New",cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current,new cljs.core.Keyword(null,"add","add",235287739)),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("prompt","submit","prompt/submit",867592327),"create a new todo app");
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295)], 0))], null)], null),valoric.workbench.rail_icon(new cljs.core.Keyword(null,"settings","settings",1556144875),"Settings",cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current,new cljs.core.Keyword(null,"settings","settings",1556144875)),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"rail","rail",1727572171),new cljs.core.Keyword(null,"settings","settings",1556144875));
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"mh-hair","mh-hair",686122314),new cljs.core.Keyword(null,"mv1","mv1",-1231362551)], 0))], null)], null),valoric.workbench.rail_icon(new cljs.core.Keyword(null,"golem","golem",-632829622),"Chat",cljs.core.get.cljs$core$IFn$_invoke$arity$2(pan,new cljs.core.Keyword(null,"chat","chat",-518268339)),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("tab","select","tab/select",1147718700),new cljs.core.Keyword(null,"chat","chat",-518268339));
}))], null);
});
valoric.workbench.inspector_tabs = (function valoric$workbench$inspector_tabs(){
var curr_tab = new cljs.core.Keyword(null,"active-tab","active-tab",1102432568).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"layers-panel",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Layers and palette",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"pv2","pv2",540822099),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$inspector_tabs_$_iter__7223(s__7224){
return (new cljs.core.LazySeq(null,(function (){
var s__7224__$1 = s__7224;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7224__$1);
if(temp__5804__auto__){
var s__7224__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7224__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7224__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7226 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7225 = (0);
while(true){
if((i__7225 < size__5479__auto__)){
var vec__7227 = cljs.core._nth(c__5478__auto__,i__7225);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7227,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7227,(1),null);
cljs.core.chunk_append(b__7226,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__7225,vec__7227,k,label,c__5478__auto__,size__5479__auto__,b__7226,s__7224__$2,temp__5804__auto__,curr_tab){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("tab","select","tab/select",1147718700),k);
});})(i__7225,vec__7227,k,label,c__5478__auto__,size__5479__auto__,b__7226,s__7224__$2,temp__5804__auto__,curr_tab))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(curr_tab,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(curr_tab,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null)));

var G__7294 = (i__7225 + (1));
i__7225 = G__7294;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7226),valoric$workbench$inspector_tabs_$_iter__7223(cljs.core.chunk_rest(s__7224__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7226),null);
}
} else {
var vec__7230 = cljs.core.first(s__7224__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7230,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7230,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (vec__7230,k,label,s__7224__$2,temp__5804__auto__,curr_tab){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("tab","select","tab/select",1147718700),k);
});})(vec__7230,k,label,s__7224__$2,temp__5804__auto__,curr_tab))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(curr_tab,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(curr_tab,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null)),valoric$workbench$inspector_tabs_$_iter__7223(cljs.core.rest(s__7224__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"doc","doc",1913296891),"Layers"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"cells","cells",-985166822),"Inspector"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"logs","logs",1068148008),"Timeline"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tokens","tokens",-818939304),"Palette"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"json","json",1279968570),"IR"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"chat","chat",-518268339),"Chat"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"brownfield","brownfield",1691184751),"Import"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"diff","diff",2135942783),"Diff"], null)], null));
})()], null);
});
valoric.workbench.app_header = (function valoric$workbench$app_header(){
var parity_ok_QMARK_ = new cljs.core.Keyword(null,"parity-ok?","parity-ok?",-1431828688).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var theme = new cljs.core.Keyword(null,"theme","theme",-1247880880).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var mode = new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var zoom = ((new cljs.core.Keyword(null,"zoom","zoom",-1827487038).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"camera","camera",-1190348585).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db))) / (10)) | (0));
var credits = valoric.workbench.current_credits();
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"header","header",119441134),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"toolbar",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"h-48","h-48",1952395362),new cljs.core.Keyword(null,"ph4","ph4",-939125775),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"bb","bb",75940837),new cljs.core.Keyword(null,"b-ink-20","b-ink-20",-1198633947)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-4","gap-4",-1518530203)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-28","w-28",1051246420),new cljs.core.Keyword(null,"h-28","h-28",420752396),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"bg-golem-soft","bg-golem-soft",-1949886710),new cljs.core.Keyword(null,"flx","flx",1299714942),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-center","justify-center",-1320200398)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"fw9","fw9",1797034828),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980)], 0))], null),"V"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"fw7","fw7",2117201714),new cljs.core.Keyword(null,"tr-tight","tr-tight",-1812270288)], 0))], null),"valoric"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"ml3","ml3",-196885122)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$app_header_$_iter__7233(s__7234){
return (new cljs.core.LazySeq(null,(function (){
var s__7234__$1 = s__7234;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7234__$1);
if(temp__5804__auto__){
var s__7234__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7234__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7234__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7236 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7235 = (0);
while(true){
if((i__7235 < size__5479__auto__)){
var vec__7237 = cljs.core._nth(c__5478__auto__,i__7235);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7237,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7237,(1),null);
var icon = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7237,(2),null);
cljs.core.chunk_append(b__7236,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),label,new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__7235,vec__7237,k,label,icon,c__5478__auto__,size__5479__auto__,b__7236,s__7234__$2,temp__5804__auto__,parity_ok_QMARK_,theme,mode,zoom,credits){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),k);
});})(i__7235,vec__7237,k,label,icon,c__5478__auto__,size__5479__auto__,b__7236,s__7234__$2,temp__5804__auto__,parity_ok_QMARK_,theme,mode,zoom,credits))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,k))?new cljs.core.Keyword(null,"shadow-sm","shadow-sm",-1082957796):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),(icon.cljs$core$IFn$_invoke$arity$1 ? icon.cljs$core$IFn$_invoke$arity$1(icon) : icon.call(null,icon)),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null)));

var G__7295 = (i__7235 + (1));
i__7235 = G__7295;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7236),valoric$workbench$app_header_$_iter__7233(cljs.core.chunk_rest(s__7234__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7236),null);
}
} else {
var vec__7240 = cljs.core.first(s__7234__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7240,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7240,(1),null);
var icon = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7240,(2),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),label,new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (vec__7240,k,label,icon,s__7234__$2,temp__5804__auto__,parity_ok_QMARK_,theme,mode,zoom,credits){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),k);
});})(vec__7240,k,label,icon,s__7234__$2,temp__5804__auto__,parity_ok_QMARK_,theme,mode,zoom,credits))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,k))?new cljs.core.Keyword(null,"shadow-sm","shadow-sm",-1082957796):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),(icon.cljs$core$IFn$_invoke$arity$1 ? icon.cljs$core$IFn$_invoke$arity$1(icon) : icon.call(null,icon)),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null)),valoric$workbench$app_header_$_iter__7233(cljs.core.rest(s__7234__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["design","Select",new cljs.core.Keyword(null,"select","select",1147833503)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["run","Frame",new cljs.core.Keyword(null,"frame","frame",-1711082588)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["logic","Logic",new cljs.core.Keyword(null,"shapes","shapes",1897594879)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["code","Source",new cljs.core.Keyword(null,"pages","pages",-285406513)], null)], null));
})()], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"zoom out",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("view","zoom-at","view/zoom-at",-172956878),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"factor","factor",-2103172748),0.9,new cljs.core.Keyword(null,"px","px",281329899),null,new cljs.core.Keyword(null,"py","py",1397985916),null], null));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204)], 0))], null),valoric.workbench.icon(new cljs.core.Keyword(null,"zoom-out","zoom-out",681508467))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"zoom to fit",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("view","fit","view/fit",880408420),null);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph3","ph3",733520318),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(zoom),"%"].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"zoom in",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("view","zoom-at","view/zoom-at",-172956878),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"factor","factor",-2103172748),1.1,new cljs.core.Keyword(null,"px","px",281329899),null,new cljs.core.Keyword(null,"py","py",1397985916),null], null));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204)], 0))], null),valoric.workbench.icon(new cljs.core.Keyword(null,"zoom-in","zoom-in",1242180949))], null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bg-golem-soft","bg-golem-soft",-1949886710),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph3","ph3",733520318),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),valoric.workbench.icon(new cljs.core.Keyword(null,"golem","golem",-632829622)),cljs.core.str.cljs$core$IFn$_invoke$arity$1(credits)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),(cljs.core.truth_(parity_ok_QMARK_)?new cljs.core.Keyword(null,"c-alive","c-alive",1969950268):new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153))], 0))], null),"\u25CF"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),(cljs.core.truth_(parity_ok_QMARK_)?new cljs.core.Keyword(null,"c-alive","c-alive",1969950268):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836))], 0))], null),(cljs.core.truth_(parity_ok_QMARK_)?"parity green":"parity failed")], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"toggle theme",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("theme","toggle","theme/toggle",1382973879),null);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-secondary","c-secondary",498847927),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),valoric.workbench.icon(new cljs.core.Keyword(null,"eye","eye",-1788770007))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Share",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph3","ph3",733520318),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-golem-soft","bg-golem-soft",-1949886710),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),valoric.workbench.icon(new cljs.core.Keyword(null,"share","share",-589433933)),"Share"], null)], null)], null);
});
valoric.workbench.test_mode_QMARK_ = (function valoric$workbench$test_mode_QMARK_(){
var params = (new URLSearchParams(window.location.search));
return params.has("test");
});
valoric.workbench.harness_count = (function valoric$workbench$harness_count(){
var params = (new URLSearchParams(window.location.search));
var v = params.get("harness");
if(cljs.core.truth_(v)){
return parseInt(v,(10));
} else {
return null;
}
});
/**
 * The HarnessEdit port (SPEC 03 §4): ?harness=N runs N scripted edits in
 *   headless Chromium, timed from committing input to the frame that
 *   submitted the result; the p95 lands in :harness (chrome) and the console.
 */
valoric.workbench.start_harness_if_requested_BANG_ = (function valoric$workbench$start_harness_if_requested_BANG_(){
var temp__5804__auto__ = valoric.workbench.harness_count();
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phase","phase",575722892).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"ready","ready",1086465795))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phase","phase",575722892).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"refusal","refusal",-44985842))))){
valoric.workbench.mode_select_action(new cljs.core.Keyword(null,"design","design",1241338903));

(valoric.workbench.benchmark_edits_BANG_.cljs$core$IFn$_invoke$arity$1 ? valoric.workbench.benchmark_edits_BANG_.cljs$core$IFn$_invoke$arity$1(n) : valoric.workbench.benchmark_edits_BANG_.call(null,n)).then((function (res){
var ok = (function (){var and__5000__auto__ = new cljs.core.Keyword(null,"p95","p95",-1078985474).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(and__5000__auto__)){
return (new cljs.core.Keyword(null,"p95","p95",-1078985474).cljs$core$IFn$_invoke$arity$1(res) <= (100));
} else {
return and__5000__auto__;
}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"harness","harness",840147399),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(res,new cljs.core.Keyword(null,"ok","ok",967785236),ok));

return console.log(["HARNESS n=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"n","n",562130025).cljs$core$IFn$_invoke$arity$1(res))," p95=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"p95","p95",-1078985474).cljs$core$IFn$_invoke$arity$1(res)),"ms"," max=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"max","max",61366548).cljs$core$IFn$_invoke$arity$1(res)),"ms",(cljs.core.truth_(ok)?" \u2713 \u2264100ms":" \u2717 OVER 100ms")].join(''));
}));

return setTimeout(valoric.workbench.start_harness_if_requested_BANG_,(100));
} else {
return null;
}
} else {
return null;
}
});
/**
 * Run the HarnessEdit-shaped direct-manipulation probe. Each sample starts
 *   at dispatch and ends at the next submitted browser frame.
 */
valoric.workbench.benchmark_edits_BANG_ = (function valoric$workbench$benchmark_edits_BANG_(n){
return (new Promise((function (resolve,_reject){
var samples = [];
var tick = (function valoric$workbench$benchmark_edits_BANG__$_tick(i){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(i,n)){
var xs = cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.vec(samples));
var G__7244 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"n","n",562130025),n,new cljs.core.Keyword(null,"p95","p95",-1078985474),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(xs,(function (){var x__5090__auto__ = (n - (1));
var y__5091__auto__ = ((0.95 * n) | (0));
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})()),new cljs.core.Keyword(null,"max","max",61366548),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,samples)], null);
return (resolve.cljs$core$IFn$_invoke$arity$1 ? resolve.cljs$core$IFn$_invoke$arity$1(G__7244) : resolve.call(null,G__7244));
} else {
var started = performance.now();
valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("edit","text","edit/text",-1785355167),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"new",new cljs.core.Keyword(null,"text","text",-1790561697),["edit-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i)].join('')], null));

return requestAnimationFrame((function (){
samples.push((performance.now() - started));

return valoric$workbench$benchmark_edits_BANG__$_tick((i + (1)));
}));
}
});
return tick((0));
})));
});
valoric.workbench.run_e2e_test = (function valoric$workbench$run_e2e_test(){
var logs_atom = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["E2E: Starting integration test..."], null));
var status_atom = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("RUNNING");
valoric.store.idb.db_open("valoric-workbench","ledgers").then((function (idb_db){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(logs_atom,cljs.core.conj,"E2E: DB opened.");

return valoric.store.idb.db_put(idb_db,"ledgers","tracker",cljs.core.PersistentVector.EMPTY).then((function (){
return idb_db;
}));
})).then((function (idb_db){
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),"tracker");
var _ = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(logs_atom,cljs.core.conj,["E2E: doc type=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.type(doc))," keys=",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.keys(doc)], 0))].join(''));
var ___$1 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(logs_atom,cljs.core.conj,["E2E: doc cells=",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"cells")], 0))].join(''));
var rt1 = valoric.kernel.init(doc);
var res_edit = valoric.kernel.edit(rt1,"new","Go jogging");
if(cljs.core.not(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res_edit))){
throw (new Error("Edit failed"));
} else {
var rt2 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res_edit);
var res_press = valoric.kernel.press(rt2,"add");
if(cljs.core.not(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res_press))){
throw (new Error("Press failed"));
} else {
var rt3 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res_press);
var events = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"e1",new cljs.core.Keyword(null,"kind","kind",-717265803),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"ts","ts",1617209904),(1),new cljs.core.Keyword(null,"who","who",-235935040),new cljs.core.Keyword(null,"human","human",-772334390),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"edit","edit",-1641834166),new cljs.core.Keyword(null,"id","id",-1388402092),"new",new cljs.core.Keyword(null,"text","text",-1790561697),"Go jogging"], null)], null),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"e2",new cljs.core.Keyword(null,"kind","kind",-717265803),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"ts","ts",1617209904),(2),new cljs.core.Keyword(null,"who","who",-235935040),new cljs.core.Keyword(null,"human","human",-772334390),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"press","press",-1963096513),new cljs.core.Keyword(null,"id","id",-1388402092),"add"], null)], null)], null);
return valoric.store.idb.db_put(idb_db,"ledgers","tracker",events).then((function (){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(logs_atom,cljs.core.conj,"E2E: Saved events.");

return valoric.store.idb.db_get(idb_db,"ledgers","tracker");
})).then((function (loaded_events){
var rt_folded = valoric.kernel.eval_doc(doc,valoric.workbench.kernel_events(loaded_events),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt3),new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt_folded))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(logs_atom,cljs.core.conj,"E2E: Verified state identical after reload fold.");

return cljs.core.reset_BANG_(status_atom,"PASSED");
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(logs_atom,cljs.core.conj,"E2E: Error: state mismatch");

return cljs.core.reset_BANG_(status_atom,"FAILED");
}
}));
}
}
})).catch((function (err){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(logs_atom,cljs.core.conj,["E2E: Error: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(err.message)," data: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.ex_data(err)], 0))].join(''));

return cljs.core.reset_BANG_(status_atom,"FAILED");
}));

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"logs","logs",1068148008),logs_atom,new cljs.core.Keyword(null,"status","status",-1997798413),status_atom], null);
});
valoric.workbench.e2e_test_panel = (function valoric$workbench$e2e_test_panel(test_state){
var status = cljs.core.deref(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(test_state));
var logs = cljs.core.deref(new cljs.core.Keyword(null,"logs","logs",1068148008).cljs$core$IFn$_invoke$arity$1(test_state));
var color = (function (){var G__7245 = status;
switch (G__7245) {
case "PASSED":
return new cljs.core.Keyword(null,"c-alive","c-alive",1969950268);

break;
case "FAILED":
return new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153);

break;
default:
return new cljs.core.Keyword(null,"c-golem","c-golem",1827484980);

}
})();
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"e2e-panel",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"E2E integration test: ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"e2e-status",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),color], 0))], null),status], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"mt2","mt2",262528889)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$e2e_test_panel_$_iter__7246(s__7247){
return (new cljs.core.LazySeq(null,(function (){
var s__7247__$1 = s__7247;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__7247__$1);
if(temp__5804__auto__){
var s__7247__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__7247__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__7247__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__7249 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__7248 = (0);
while(true){
if((i__7248 < size__5479__auto__)){
var vec__7250 = cljs.core._nth(c__5478__auto__,i__7248);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7250,(0),null);
var log = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7250,(1),null);
cljs.core.chunk_append(b__7249,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),log], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)));

var G__7297 = (i__7248 + (1));
i__7248 = G__7297;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__7249),valoric$workbench$e2e_test_panel_$_iter__7246(cljs.core.chunk_rest(s__7247__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__7249),null);
}
} else {
var vec__7253 = cljs.core.first(s__7247__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7253,(0),null);
var log = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7253,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),log], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)),valoric$workbench$e2e_test_panel_$_iter__7246(cljs.core.rest(s__7247__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,logs));
})()], null)], null);
});
valoric.workbench.harness_panel = (function valoric$workbench$harness_panel(h){
var running_QMARK_ = (new cljs.core.Keyword(null,"p95","p95",-1078985474).cljs$core$IFn$_invoke$arity$1(h) == null);
var ok = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(h);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"harness-panel",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"HarnessEdit p95: ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"harness-status",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),(cljs.core.truth_((function (){var or__5002__auto__ = running_QMARK_;
if(or__5002__auto__){
return or__5002__auto__;
} else {
return ok;
}
})())?new cljs.core.Keyword(null,"c-alive","c-alive",1969950268):new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153))], 0))], null),((running_QMARK_)?"running\u2026":(cljs.core.truth_(ok)?"\u2264100ms \u2713":">100ms \u2717"
))], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),[(cljs.core.truth_(new cljs.core.Keyword(null,"n","n",562130025).cljs$core$IFn$_invoke$arity$1(h))?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"n","n",562130025).cljs$core$IFn$_invoke$arity$1(h))," scripted edits \u00B7 "].join(''):null),"p95 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"p95","p95",-1078985474).cljs$core$IFn$_invoke$arity$1(h)),"ms \u00B7 max ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"max","max",61366548).cljs$core$IFn$_invoke$arity$1(h)),"ms"].join('')], null)], null);
});
valoric.workbench.main_view = (function valoric$workbench$main_view(){
var theme = new cljs.core.Keyword(null,"theme","theme",-1247880880).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var tab = new cljs.core.Keyword(null,"active-tab","active-tab",1102432568).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-theme","data-theme",-79324966),cljs.core.name(theme),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"h-100vh","h-100vh",1090648158),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(cljs.core.truth_(valoric.workbench.test_mode_QMARK_())?(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"e2e","e2e",-982626680).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
if(cljs.core.truth_(temp__5804__auto__)){
var test_state = temp__5804__auto__;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa3","pa3",-1534192851)], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.e2e_test_panel,test_state], null)], null);
} else {
return null;
}
})():null),(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"harness","harness",840147399).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
if(cljs.core.truth_(temp__5804__auto__)){
var h = temp__5804__auto__;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa3","pa3",-1534192851)], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.harness_panel,h], null)], null);
} else {
return null;
}
})(),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.app_header], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.rail], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"main","main",-2117802661),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057),new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764)], 0))], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.canvas_container], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"aside","aside",1414397537),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"inspector-panel",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Inspector and context",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"w-240","w-240",1382561979),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.inspector_tabs], null),(function (){var G__7256 = tab;
var G__7256__$1 = (((G__7256 instanceof cljs.core.Keyword))?G__7256.fqn:null);
switch (G__7256__$1) {
case "doc":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.doc_selector_panel], null);

break;
case "cells":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.cell_inspector_panel], null);

break;
case "logs":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.log_timeline_panel], null);

break;
case "tokens":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.tokens_palette_panel], null);

break;
case "json":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.view_json_panel], null);

break;
case "chat":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.chat_panel], null);

break;
case "brownfield":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.brownfield_panel], null);

break;
case "diff":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.diff_panel], null);

break;
default:
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.doc_selector_panel], null);

}
})()], null)], null)], null);
});
valoric.workbench.verify_parity = (function valoric$workbench$verify_parity(){
var corp = valoric.ds.corpus();
return cljs.core.every_QMARK_((function (p__7257){
var vec__7258 = p__7257;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7258,(0),null);
var doc = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__7258,(1),null);
var rt = valoric.kernel.init(doc);
var h = valoric.kernel.get_state_hash(rt);
var exp = cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.kernel.expected_hashes,n);
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(exp,h);
}),corp);
});
valoric.workbench.init = (function valoric$workbench$init(){
var embedded = valoric.workbench.served_document();
var corpus_map = (cljs.core.truth_(embedded)?new cljs.core.PersistentArrayMap(null, 1, ["served",embedded], null):valoric.ds.corpus());
var initial_doc = (cljs.core.truth_(embedded)?"served":"tracker");
var parity_ok_QMARK_ = valoric.workbench.verify_parity();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"doc-map","doc-map",1079722851),corpus_map,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"parity-ok?","parity-ok?",-1431828688),parity_ok_QMARK_,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"boot","boot",2007860585),new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"status","status",-1997798413),((parity_ok_QMARK_)?"parity verified \u2014 booting":"parity FAILED \u2014 booting"),new cljs.core.Keyword(null,"logs","logs",1068148008),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["Initializing Valoric superapp workbench...",((parity_ok_QMARK_)?"\u2713 REPL == Node == Browser Parity verified successfully (21/21 docs)":"\u2717 WARNING: REPL == Node == Browser Parity failed! Check console.")], null)], 0));

if(cljs.core.truth_(valoric.workbench.test_mode_QMARK_())){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"e2e","e2e",-982626680),valoric.workbench.run_e2e_test());
} else {
}

valoric.workbench.start_harness_if_requested_BANG_();

reagent.dom.render.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.main_view], null),document.getElementById("app"));

(window.vwb = (function (){var obj7262 = ({"dispatch!":valoric.workbench.dispatch_BANG_,"db":valoric.workbench.db,"benchmark-edits!":valoric.workbench.benchmark_edits_BANG_,"canvas2d-render!":valoric.canvas2d.browser.render_BANG_});
return obj7262;
})());

if(cljs.core.truth_(embedded)){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086),initial_doc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"rt","rt",623480692),valoric.kernel.eval_doc(embedded,cljs.core.PersistentVector.EMPTY,null),new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"status","status",-1997798413),"served document folded \u2014 evaluator parity active"], 0));
} else {
if(cljs.core.truth_(valoric.workbench.test_mode_QMARK_())){
return null;
} else {
return valoric.store.idb.db_open("valoric-workbench","ledgers").then((function (idb_db){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"store","store",1512230022),valoric.store.idb.make_idb_store(idb_db,"ledgers"));

return valoric.workbench.load_doc_ledger(initial_doc);
})).catch((function (_){
return valoric.workbench.load_doc_ledger(initial_doc);
}));
}
}
});

//# sourceMappingURL=valoric.workbench.js.map
