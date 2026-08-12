goog.provide('valoric.workbench');
if((typeof valoric !== 'undefined') && (typeof valoric.workbench !== 'undefined') && (typeof valoric.workbench.db !== 'undefined')){
} else {
valoric.workbench.db = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"doc-map","doc-map",1079722851),new cljs.core.Keyword(null,"stage-size","stage-size",-523454748),new cljs.core.Keyword(null,"harness","harness",840147399),new cljs.core.Keyword(null,"logs","logs",1068148008),new cljs.core.Keyword(null,"events","events",1792552201),new cljs.core.Keyword(null,"mode","mode",654403691),new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.Keyword(null,"device-frame","device-frame",1722682544),new cljs.core.Keyword(null,"theme","theme",-1247880880),new cljs.core.Keyword(null,"prompt","prompt",-78109487),new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"credits","credits",785860820),new cljs.core.Keyword(null,"rt","rt",623480692),new cljs.core.Keyword(null,"camera","camera",-1190348585),new cljs.core.Keyword(null,"active-tab","active-tab",1102432568),new cljs.core.Keyword(null,"panels","panels",801034044)],[cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(0),new cljs.core.Keyword(null,"h","h",1109658740),(0)], null),null,cljs.core.PersistentVector.EMPTY,cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"design","design",1241338903),new cljs.core.Keyword(null,"boot","boot",2007860585),null,new cljs.core.Keyword(null,"desktop","desktop",1494219798),new cljs.core.Keyword(null,"light","light",1918998747),"","tracker","booting\u2026",(25),null,valoric.camera.default_camera,new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"doc","doc",1913296891),true,new cljs.core.Keyword(null,"cells","cells",-985166822),true,new cljs.core.Keyword(null,"logs","logs",1068148008),true,new cljs.core.Keyword(null,"tokens","tokens",-818939304),true,new cljs.core.Keyword(null,"json","json",1279968570),true], null)]));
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
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.update,new cljs.core.Keyword(null,"theme","theme",-1247880880),(function (p1__36382_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p1__36382_SHARP_,new cljs.core.Keyword(null,"light","light",1918998747))){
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
valoric.workbench.served_document = (function valoric$workbench$served_document(){
var temp__5804__auto__ = document.getElementById("valoric-document");
if(cljs.core.truth_(temp__5804__auto__)){
var node = temp__5804__auto__;
try{return cljs.reader.read_string.cljs$core$IFn$_invoke$arity$1(node.textContent);
}catch (e36383){var _ = e36383;
return null;
}} else {
return null;
}
});
valoric.workbench.op_for = (function valoric$workbench$op_for(cmd,evt){
var G__36384 = cmd;
var G__36384__$1 = (((G__36384 instanceof cljs.core.Keyword))?G__36384.fqn:null);
switch (G__36384__$1) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36384__$1)].join('')));

}
});
valoric.workbench.zoom_action = (function valoric$workbench$zoom_action(evt){
var map__36385 = evt;
var map__36385__$1 = cljs.core.__destructure_map(map__36385);
var px = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36385__$1,new cljs.core.Keyword(null,"px","px",281329899));
var py = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36385__$1,new cljs.core.Keyword(null,"py","py",1397985916));
var factor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36385__$1,new cljs.core.Keyword(null,"factor","factor",-2103172748));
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
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"camera","camera",-1190348585),new cljs.core.Keyword(null,"pan","pan",-307712792)], null),(function (p__36386){
var vec__36387 = p__36386;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36387,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36387,(1),null);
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
var G__36390 = target;
var G__36390__$1 = (((G__36390 instanceof cljs.core.Keyword))?G__36390.fqn:null);
switch (G__36390__$1) {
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
return valoric.workbench.prompt_action(evt);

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
var res = (function (){var G__36391 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(target);
var G__36391__$1 = (((G__36391 instanceof cljs.core.Keyword))?G__36391.fqn:null);
switch (G__36391__$1) {
case "press":
return valoric.kernel.press(new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target));

break;
case "edit":
return valoric.kernel.edit(new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target),new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(target));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36391__$1)].join('')));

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
var G__36392 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","align"], null));
switch (G__36392) {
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
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__36393_SHARP_){
return (valoric.workbench.scope_item.cljs$core$IFn$_invoke$arity$2 ? valoric.workbench.scope_item.cljs$core$IFn$_invoke$arity$2(p1__36393_SHARP_,key) : valoric.workbench.scope_item.call(null,p1__36393_SHARP_,key));
}),kids);
}));
});
valoric.workbench.render_node = (function valoric$workbench$render_node(state_atom,rt,node){
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"id");
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k");
var G__36396 = k;
switch (G__36396) {
case "stack":
var dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"dir");
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx","flx",1299714942),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(dir,"v"))?new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821):new cljs.core.Keyword(null,"flx-row","flx-row",-619870051)),valoric.workbench.gap_class(node),valoric.workbench.style_tone(node,"bg","bg"),valoric.workbench.style_space(node,"pa","pad"),valoric.workbench.style_radius(node,"radius")], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$render_node_$_iter__36397(s__36398){
return (new cljs.core.LazySeq(null,(function (){
var s__36398__$1 = s__36398;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36398__$1);
if(temp__5804__auto__){
var s__36398__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36398__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36398__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36400 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36399 = (0);
while(true){
if((i__36399 < size__5479__auto__)){
var kid = cljs.core._nth(c__5478__auto__,i__36399);
cljs.core.chunk_append(b__36400,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)));

var G__36527 = (i__36399 + (1));
i__36399 = G__36527;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36400),valoric$workbench$render_node_$_iter__36397(cljs.core.chunk_rest(s__36398__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36400),null);
}
} else {
var kid = cljs.core.first(s__36398__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)),valoric$workbench$render_node_$_iter__36397(cljs.core.rest(s__36398__$2)));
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
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"grid","grid",402978600),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(valoric.ds.grid_class(cols)),valoric.workbench.gap_class(node),valoric.workbench.style_tone(node,"bg","bg"),valoric.workbench.style_space(node,"pa","pad"),valoric.workbench.style_radius(node,"radius")], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$render_node_$_iter__36401(s__36402){
return (new cljs.core.LazySeq(null,(function (){
var s__36402__$1 = s__36402;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36402__$1);
if(temp__5804__auto__){
var s__36402__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36402__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36402__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36404 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36403 = (0);
while(true){
if((i__36403 < size__5479__auto__)){
var kid = cljs.core._nth(c__5478__auto__,i__36403);
cljs.core.chunk_append(b__36404,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)));

var G__36528 = (i__36403 + (1));
i__36403 = G__36528;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36404),valoric$workbench$render_node_$_iter__36401(cljs.core.chunk_rest(s__36402__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36404),null);
}
} else {
var kid = cljs.core.first(s__36402__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)),valoric$workbench$render_node_$_iter__36401(cljs.core.rest(s__36402__$2)));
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
var sorted_kids = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__36394_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__36394_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids"));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$render_node_$_iter__36405(s__36406){
return (new cljs.core.LazySeq(null,(function (){
var s__36406__$1 = s__36406;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36406__$1);
if(temp__5804__auto__){
var s__36406__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36406__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36406__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36408 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36407 = (0);
while(true){
if((i__36407 < size__5479__auto__)){
var item = cljs.core._nth(c__5478__auto__,i__36407);
cljs.core.chunk_append(b__36408,(function (){var key = valoric.kernel.item_key(item);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"bd-b","bd-b",1666121602),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"pb2","pb2",1844578532),new cljs.core.Keyword(null,"mb1","mb1",476361811),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),(function (){var iter__5480__auto__ = ((function (i__36407,key,item,c__5478__auto__,size__5479__auto__,b__36408,s__36406__$2,temp__5804__auto__,src,items,sorted_kids,G__36396,nid,k){
return (function valoric$workbench$render_node_$_iter__36405_$_iter__36409(s__36410){
return (new cljs.core.LazySeq(null,((function (i__36407,key,item,c__5478__auto__,size__5479__auto__,b__36408,s__36406__$2,temp__5804__auto__,src,items,sorted_kids,G__36396,nid,k){
return (function (){
var s__36410__$1 = s__36410;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__36410__$1);
if(temp__5804__auto____$1){
var s__36410__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__36410__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__36410__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__36412 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__36411 = (0);
while(true){
if((i__36411 < size__5479__auto____$1)){
var kid = cljs.core._nth(c__5478__auto____$1,i__36411);
cljs.core.chunk_append(b__36412,(function (){var scoped_kid = valoric.workbench.scope_item(kid,key);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})());

var G__36529 = (i__36411 + (1));
i__36411 = G__36529;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36412),valoric$workbench$render_node_$_iter__36405_$_iter__36409(cljs.core.chunk_rest(s__36410__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36412),null);
}
} else {
var kid = cljs.core.first(s__36410__$2);
return cljs.core.cons((function (){var scoped_kid = valoric.workbench.scope_item(kid,key);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})(),valoric$workbench$render_node_$_iter__36405_$_iter__36409(cljs.core.rest(s__36410__$2)));
}
} else {
return null;
}
break;
}
});})(i__36407,key,item,c__5478__auto__,size__5479__auto__,b__36408,s__36406__$2,temp__5804__auto__,src,items,sorted_kids,G__36396,nid,k))
,null,null));
});})(i__36407,key,item,c__5478__auto__,size__5479__auto__,b__36408,s__36406__$2,temp__5804__auto__,src,items,sorted_kids,G__36396,nid,k))
;
return iter__5480__auto__(sorted_kids);
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null));
})());

var G__36530 = (i__36407 + (1));
i__36407 = G__36530;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36408),valoric$workbench$render_node_$_iter__36405(cljs.core.chunk_rest(s__36406__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36408),null);
}
} else {
var item = cljs.core.first(s__36406__$2);
return cljs.core.cons((function (){var key = valoric.kernel.item_key(item);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"bd-b","bd-b",1666121602),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"pb2","pb2",1844578532),new cljs.core.Keyword(null,"mb1","mb1",476361811),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),(function (){var iter__5480__auto__ = ((function (key,item,s__36406__$2,temp__5804__auto__,src,items,sorted_kids,G__36396,nid,k){
return (function valoric$workbench$render_node_$_iter__36405_$_iter__36413(s__36414){
return (new cljs.core.LazySeq(null,(function (){
var s__36414__$1 = s__36414;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__36414__$1);
if(temp__5804__auto____$1){
var s__36414__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__36414__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36414__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36416 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36415 = (0);
while(true){
if((i__36415 < size__5479__auto__)){
var kid = cljs.core._nth(c__5478__auto__,i__36415);
cljs.core.chunk_append(b__36416,(function (){var scoped_kid = valoric.workbench.scope_item(kid,key);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})());

var G__36531 = (i__36415 + (1));
i__36415 = G__36531;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36416),valoric$workbench$render_node_$_iter__36405_$_iter__36413(cljs.core.chunk_rest(s__36414__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36416),null);
}
} else {
var kid = cljs.core.first(s__36414__$2);
return cljs.core.cons((function (){var scoped_kid = valoric.workbench.scope_item(kid,key);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})(),valoric$workbench$render_node_$_iter__36405_$_iter__36413(cljs.core.rest(s__36414__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(key,item,s__36406__$2,temp__5804__auto__,src,items,sorted_kids,G__36396,nid,k))
;
return iter__5480__auto__(sorted_kids);
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null));
})(),valoric$workbench$render_node_$_iter__36405(cljs.core.rest(s__36406__$2)));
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
var only = cljs.core.some((function (p1__36395_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__36395_SHARP_,"id"),cur_screen)){
return p1__36395_SHARP_;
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
var G__36417 = phase;
var G__36417__$1 = (((G__36417 instanceof cljs.core.Keyword))?G__36417.fqn:null);
switch (G__36417__$1) {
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
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"inspector-panel",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),title], null),children], null);
});
valoric.workbench.doc_selector_panel = (function valoric$workbench$doc_selector_panel(){
var curr = new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var evs = new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"1 \u00B7 creation document",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"creation-document",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Creation document",new cljs.core.Keyword(null,"value","value",305978217),curr,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("doc","select","doc/select",1147802007),e.target.value);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$doc_selector_panel_$_iter__36418(s__36419){
return (new cljs.core.LazySeq(null,(function (){
var s__36419__$1 = s__36419;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36419__$1);
if(temp__5804__auto__){
var s__36419__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36419__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36419__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36421 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36420 = (0);
while(true){
if((i__36420 < size__5479__auto__)){
var n = cljs.core._nth(c__5478__auto__,i__36420);
cljs.core.chunk_append(b__36421,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),n], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),".edn"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),n], null)));

var G__36533 = (i__36420 + (1));
i__36420 = G__36533;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36421),valoric$workbench$doc_selector_panel_$_iter__36418(cljs.core.chunk_rest(s__36419__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36421),null);
}
} else {
var n = cljs.core.first(s__36419__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),n], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),".edn"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),n], null)),valoric$workbench$doc_selector_panel_$_iter__36418(cljs.core.rest(s__36419__$2)));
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
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339)], 0))], null),"undo"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("history","reset","history/reset",-477962294),null);
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339)], 0))], null),"reset"], null)], null)], null)], null);
});
valoric.workbench.cell_inspector_panel = (function valoric$workbench$cell_inspector_panel(){
var rt = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"2 \u00B7 state cells",(cljs.core.truth_(rt)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$cell_inspector_panel_$_iter__36422(s__36423){
return (new cljs.core.LazySeq(null,(function (){
var s__36423__$1 = s__36423;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36423__$1);
if(temp__5804__auto__){
var s__36423__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36423__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36423__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36425 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36424 = (0);
while(true){
if((i__36424 < size__5479__auto__)){
var vec__36426 = cljs.core._nth(c__5478__auto__,i__36424);
var cid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36426,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36426,(1),null);
cljs.core.chunk_append(b__36425,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057),new cljs.core.Keyword(null,"ta-r","ta-r",-1980106876)], 0))], null),((cljs.core.map_QMARK_(val))?valoric.kernel.to_json_str(val):cljs.core.str.cljs$core$IFn$_invoke$arity$1(val))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cid], null)));

var G__36534 = (i__36424 + (1));
i__36424 = G__36534;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36425),valoric$workbench$cell_inspector_panel_$_iter__36422(cljs.core.chunk_rest(s__36423__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36425),null);
}
} else {
var vec__36429 = cljs.core.first(s__36423__$2);
var cid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36429,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36429,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057),new cljs.core.Keyword(null,"ta-r","ta-r",-1980106876)], 0))], null),((cljs.core.map_QMARK_(val))?valoric.kernel.to_json_str(val):cljs.core.str.cljs$core$IFn$_invoke$arity$1(val))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cid], null)),valoric$workbench$cell_inspector_panel_$_iter__36422(cljs.core.rest(s__36423__$2)));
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
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"3 \u00B7 audit log",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$log_timeline_panel_$_iter__36432(s__36433){
return (new cljs.core.LazySeq(null,(function (){
var s__36433__$1 = s__36433;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36433__$1);
if(temp__5804__auto__){
var s__36433__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36433__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36433__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36435 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36434 = (0);
while(true){
if((i__36434 < size__5479__auto__)){
var vec__36436 = cljs.core._nth(c__5478__auto__,i__36434);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36436,(0),null);
var log_line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36436,(1),null);
cljs.core.chunk_append(b__36435,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"bd-b","bd-b",1666121602),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"pb1","pb1",1197495143)], 0))], null),["\u2192 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(log_line)].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)));

var G__36535 = (i__36434 + (1));
i__36434 = G__36535;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36435),valoric$workbench$log_timeline_panel_$_iter__36432(cljs.core.chunk_rest(s__36433__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36435),null);
}
} else {
var vec__36439 = cljs.core.first(s__36433__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36439,(0),null);
var log_line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36439,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"bd-b","bd-b",1666121602),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"pb1","pb1",1197495143)], 0))], null),["\u2192 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(log_line)].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)),valoric$workbench$log_timeline_panel_$_iter__36432(cljs.core.rest(s__36433__$2)));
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
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"4 \u00B7 tone palette",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"grid","grid",402978600),new cljs.core.Keyword(null,"g-cols-2","g-cols-2",-1632739309),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),cljs.core.doall.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function valoric$workbench$tokens_palette_panel_$_iter__36442(s__36443){
return (new cljs.core.LazySeq(null,(function (){
var s__36443__$1 = s__36443;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36443__$1);
if(temp__5804__auto__){
var s__36443__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36443__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36443__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36445 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36444 = (0);
while(true){
if((i__36444 < size__5479__auto__)){
var vec__36446 = cljs.core._nth(c__5478__auto__,i__36444);
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36446,(0),null);
var step_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36446,(1),null);
cljs.core.chunk_append(b__36445,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),ramp], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"wrap","wrap",851669987),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(function (){var iter__5480__auto__ = ((function (i__36444,vec__36446,ramp,step_map,c__5478__auto__,size__5479__auto__,b__36445,s__36443__$2,temp__5804__auto__,tks,colors){
return (function valoric$workbench$tokens_palette_panel_$_iter__36442_$_iter__36449(s__36450){
return (new cljs.core.LazySeq(null,((function (i__36444,vec__36446,ramp,step_map,c__5478__auto__,size__5479__auto__,b__36445,s__36443__$2,temp__5804__auto__,tks,colors){
return (function (){
var s__36450__$1 = s__36450;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__36450__$1);
if(temp__5804__auto____$1){
var s__36450__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__36450__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__36450__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__36452 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__36451 = (0);
while(true){
if((i__36451 < size__5479__auto____$1)){
var vec__36453 = cljs.core._nth(c__5478__auto____$1,i__36451);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36453,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36453,(1),null);
cljs.core.chunk_append(b__36452,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [["bg-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),"w-24","h-24","br-s"], null)))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)));

var G__36536 = (i__36451 + (1));
i__36451 = G__36536;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36452),valoric$workbench$tokens_palette_panel_$_iter__36442_$_iter__36449(cljs.core.chunk_rest(s__36450__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36452),null);
}
} else {
var vec__36456 = cljs.core.first(s__36450__$2);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36456,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36456,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [["bg-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),"w-24","h-24","br-s"], null)))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)),valoric$workbench$tokens_palette_panel_$_iter__36442_$_iter__36449(cljs.core.rest(s__36450__$2)));
}
} else {
return null;
}
break;
}
});})(i__36444,vec__36446,ramp,step_map,c__5478__auto__,size__5479__auto__,b__36445,s__36443__$2,temp__5804__auto__,tks,colors))
,null,null));
});})(i__36444,vec__36446,ramp,step_map,c__5478__auto__,size__5479__auto__,b__36445,s__36443__$2,temp__5804__auto__,tks,colors))
;
return iter__5480__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.key,step_map));
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ramp], null)));

var G__36537 = (i__36444 + (1));
i__36444 = G__36537;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36445),valoric$workbench$tokens_palette_panel_$_iter__36442(cljs.core.chunk_rest(s__36443__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36445),null);
}
} else {
var vec__36459 = cljs.core.first(s__36443__$2);
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36459,(0),null);
var step_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36459,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),ramp], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"wrap","wrap",851669987),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(function (){var iter__5480__auto__ = ((function (vec__36459,ramp,step_map,s__36443__$2,temp__5804__auto__,tks,colors){
return (function valoric$workbench$tokens_palette_panel_$_iter__36442_$_iter__36462(s__36463){
return (new cljs.core.LazySeq(null,(function (){
var s__36463__$1 = s__36463;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__36463__$1);
if(temp__5804__auto____$1){
var s__36463__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__36463__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36463__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36465 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36464 = (0);
while(true){
if((i__36464 < size__5479__auto__)){
var vec__36466 = cljs.core._nth(c__5478__auto__,i__36464);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36466,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36466,(1),null);
cljs.core.chunk_append(b__36465,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [["bg-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),"w-24","h-24","br-s"], null)))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)));

var G__36538 = (i__36464 + (1));
i__36464 = G__36538;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36465),valoric$workbench$tokens_palette_panel_$_iter__36442_$_iter__36462(cljs.core.chunk_rest(s__36463__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36465),null);
}
} else {
var vec__36469 = cljs.core.first(s__36463__$2);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36469,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36469,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [["bg-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),"w-24","h-24","br-s"], null)))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)),valoric$workbench$tokens_palette_panel_$_iter__36442_$_iter__36462(cljs.core.rest(s__36463__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(vec__36459,ramp,step_map,s__36443__$2,temp__5804__auto__,tks,colors))
;
return iter__5480__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.key,step_map));
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ramp], null)),valoric$workbench$tokens_palette_panel_$_iter__36442(cljs.core.rest(s__36443__$2)));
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
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.panel,"5 \u00B7 serialized view",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"c-secondary","c-secondary",498847927),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(cljs.core.truth_(rt)?(function (){var view_json = valoric.kernel.render_view(rt);
var parsed = JSON.parse(view_json);
return JSON.stringify(parsed,null,(2));
})():"no view serializable")], null)], null);
});
valoric.workbench.logic_view_projection = (function valoric$workbench$logic_view_projection(){
var rt = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var doc_name = new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),doc_name);
var cells = cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"cells");
var edges = cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"edges");
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"gap-4","gap-4",-1518530203),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"pb3","pb3",-1880512317)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),new cljs.core.Keyword(null,"fw7","fw7",2117201714),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"logic graph"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cells))," cells, ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges))," reactive edges"].join('')], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"grid","grid",402978600),new cljs.core.Keyword(null,"g-cols-2","g-cols-2",-1632739309),new cljs.core.Keyword(null,"gap-4","gap-4",-1518530203),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"br-m","br-m",-580174820),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"State Cells"], null),(function (){var iter__5480__auto__ = (function valoric$workbench$logic_view_projection_$_iter__36472(s__36473){
return (new cljs.core.LazySeq(null,(function (){
var s__36473__$1 = s__36473;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36473__$1);
if(temp__5804__auto__){
var s__36473__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36473__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36473__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36475 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36474 = (0);
while(true){
if((i__36474 < size__5479__auto__)){
var c = cljs.core._nth(c__5478__auto__,i__36474);
cljs.core.chunk_append(b__36475,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179)], 0))], null),[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),["(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"ty")),")"].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),(function (){var curr_val = (cljs.core.truth_(rt)?valoric.kernel.cell_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id")):null);
if((curr_val == null)){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"init")], 0));
} else {
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([curr_val], 0));
}
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id")], null)));

var G__36539 = (i__36474 + (1));
i__36474 = G__36539;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36475),valoric$workbench$logic_view_projection_$_iter__36472(cljs.core.chunk_rest(s__36473__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36475),null);
}
} else {
var c = cljs.core.first(s__36473__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"c-grammar","c-grammar",-1957376179)], 0))], null),[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),["(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"ty")),")"].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-alive","c-alive",1969950268),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),(function (){var curr_val = (cljs.core.truth_(rt)?valoric.kernel.cell_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id")):null);
if((curr_val == null)){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"init")], 0));
} else {
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([curr_val], 0));
}
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id")], null)),valoric$workbench$logic_view_projection_$_iter__36472(cljs.core.rest(s__36473__$2)));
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
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"pb3","pb3",-1880512317)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),new cljs.core.Keyword(null,"fw7","fw7",2117201714),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"edn source"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn \u2014 SPEC 01 shape valid"].join('')], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm1","tm1",1574977451),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"br-m","br-m",-580174820),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__36476_36540 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__36477_36541 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__36478_36542 = true;
var _STAR_print_fn_STAR__temp_val__36479_36543 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__36478_36542);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__36479_36543);

try{cljs.pprint.pprint.cljs$core$IFn$_invoke$arity$1(doc);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__36477_36541);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__36476_36540);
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
var G__36480 = mode;
var G__36480__$1 = (((G__36480 instanceof cljs.core.Keyword))?G__36480.fqn:null);
switch (G__36480__$1) {
case "logic":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.logic_view_projection], null);

break;
case "code":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.code_view_projection], null);

break;
default:
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"creation-stage",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"pb3","pb3",-1880512317)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"fw7","fw7",2117201714),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"stage"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"ellipsis","ellipsis",998505738)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))].join('')], null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$canvas_container_$_iter__36481(s__36482){
return (new cljs.core.LazySeq(null,(function (){
var s__36482__$1 = s__36482;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36482__$1);
if(temp__5804__auto__){
var s__36482__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36482__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36482__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36484 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36483 = (0);
while(true){
if((i__36483 < size__5479__auto__)){
var vec__36485 = cljs.core._nth(c__5478__auto__,i__36483);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36485,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36485,(1),null);
cljs.core.chunk_append(b__36484,(function (){var fw__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.frame_size(k),"w");
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.name(k)," viewport"].join(''),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__36483,fw__$1,vec__36485,k,label,c__5478__auto__,size__5479__auto__,b__36484,s__36482__$2,temp__5804__auto__,G__36480,G__36480__$1,rt,doc_name,phase,refusal,evs,mode,frame,last_id,phase_cls,fsize,fw,fh,frame_w_cls,frame_h_cls){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("frame","select","frame/select",1106851268),k);
});})(i__36483,fw__$1,vec__36485,k,label,c__5478__auto__,size__5479__auto__,b__36484,s__36482__$2,temp__5804__auto__,G__36480,G__36480__$1,rt,doc_name,phase,refusal,evs,mode,frame,last_id,phase_cls,fsize,fw,fh,frame_w_cls,frame_h_cls))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(frame,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(frame,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(label)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fw__$1),"px"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
})());

var G__36545 = (i__36483 + (1));
i__36483 = G__36545;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36484),valoric$workbench$canvas_container_$_iter__36481(cljs.core.chunk_rest(s__36482__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36484),null);
}
} else {
var vec__36488 = cljs.core.first(s__36482__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36488,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36488,(1),null);
return cljs.core.cons((function (){var fw__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.frame_size(k),"w");
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.name(k)," viewport"].join(''),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (fw__$1,vec__36488,k,label,s__36482__$2,temp__5804__auto__,G__36480,G__36480__$1,rt,doc_name,phase,refusal,evs,mode,frame,last_id,phase_cls,fsize,fw,fh,frame_w_cls,frame_h_cls){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("frame","select","frame/select",1106851268),k);
});})(fw__$1,vec__36488,k,label,s__36482__$2,temp__5804__auto__,G__36480,G__36480__$1,rt,doc_name,phase,refusal,evs,mode,frame,last_id,phase_cls,fsize,fw,fh,frame_w_cls,frame_h_cls))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(frame,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(frame,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(label)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fw__$1),"px"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
})(),valoric$workbench$canvas_container_$_iter__36481(cljs.core.rest(s__36482__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"desktop","desktop",1494219798),"desktop"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tablet","tablet",-318585919),"tablet"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"phone","phone",-763596057),"phone"], null)], null));
})()], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),phase_cls,new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),"\u25CF"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),phase_cls,new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),(function (){var G__36491 = phase;
var G__36491__$1 = (((G__36491 instanceof cljs.core.Keyword))?G__36491.fqn:null);
switch (G__36491__$1) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36491__$1)].join('')));

}
})()], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),["rev ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(evs)),(cljs.core.truth_(last_id)?[" \u00B7 ",cljs.core.name(new cljs.core.Keyword(null,"who","who",-235935040).cljs$core$IFn$_invoke$arity$1(cljs.core.peek(evs)))," \u00B7 ",valoric.workbench.id_prefix(last_id),"\u2026"].join(''):null)].join('')], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("history","undo","history/undo",1549980230),null);
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339)], 0))], null),"undo"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("history","reset","history/reset",-477962294),null);
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339)], 0))], null),"reset"], null)], null)], null)], null),(cljs.core.truth_((function (){var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(phase,new cljs.core.Keyword(null,"refusal","refusal",-44985842));
if(and__5000__auto__){
return refusal;
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-refusal-soft","bg-refusal-soft",-1966085852),new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"br-s","br-s",-1048535675)], 0))], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153)], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"strong","strong",269529000),"refused"], null)," \u2014 ",new cljs.core.Keyword(null,"msg","msg",-1386103444).cljs$core$IFn$_invoke$arity$1(refusal),(cljs.core.truth_(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(refusal))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153)], 0))], null),[" at ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(refusal))].join('')], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("refusal","dismiss","refusal/dismiss",1489726821),null);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153),new cljs.core.Keyword(null,"bg-refusal-soft","bg-refusal-soft",-1966085852),new cljs.core.Keyword(null,"bd-0","bd-0",-2053919049),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373)], 0))], null),"dismiss"], null)], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-start","justify-start",-1744087115),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"br-m","br-m",-580174820),new cljs.core.Keyword(null,"hl","hl",-1116803597)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"device-frame",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),frame_w_cls,frame_h_cls,new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"br-m","br-m",-580174820),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"elev-3","elev-3",-1053604947)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"ph3","ph3",733520318),new cljs.core.Keyword(null,"pv2","pv2",540822099),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"br-m","br-m",-580174820)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),phase_cls], 0))], null),"\u25CF"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),[cljs.core.name(frame)," frame \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fw),"\u00D7",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fh),"px"].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn"].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(phase,new cljs.core.Keyword(null,"busy","busy",-328286801)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"loading ledger\u2026"], null):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(phase,new cljs.core.Keyword(null,"boot","boot",2007860585)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"booting\u2026"], null):(cljs.core.truth_(rt)?((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"design","design",1241338903)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.canvas2d.browser.seat,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"frame","frame",-1711082588),fsize,new cljs.core.Keyword(null,"theme","theme",-1247880880),new cljs.core.Keyword(null,"theme","theme",-1247880880).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"camera","camera",-1190348585),new cljs.core.Keyword(null,"camera","camera",-1190348585).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"rt","rt",623480692),rt,new cljs.core.Keyword(null,"dispatch!","dispatch!",-1927281664),valoric.workbench.dispatch_BANG_,new cljs.core.Keyword(null,"on-size","on-size",1708786715),(function (s){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"stage-size","stage-size",-523454748),s);
})], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"bg-paper-0","bg-paper-0",-1048757965),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"pa4","pa4",-182681318),new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764)], 0))], null),(function (){var root = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,valoric.workbench.db,rt,root], null);
})()], null)):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"initializing canvas\u2026"], null)
)))], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"golem-prompt",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),"prompt"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"prompt-input",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Prompt to create",new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"prompt","prompt",-78109487).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"Describe the next change",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("prompt","input","prompt/input",-346848739),e.target.value);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"t1","t1",24972444)], 0))], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("prompt","submit","prompt/submit",867592327),new cljs.core.Keyword(null,"prompt","prompt",-78109487).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"ph3","ph3",733520318),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-golem-soft","bg-golem-soft",-1949886710),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339)], 0))], null),"Propose"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"timeline-strip",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"h-24","h-24",1449032937),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"timeline / history"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-secondary","c-secondary",498847927)], 0))], null),["revision ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(evs))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))].join('')], null)], null)], null);

}
});
valoric.workbench.rail_button = (function valoric$workbench$rail_button(glyph,title,tab_key){
var active_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"active-tab","active-tab",1102432568).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),tab_key);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("tab","select","tab/select",1147718700),tab_key);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-24","w-24",-2011177920),new cljs.core.Keyword(null,"h-24","h-24",1449032937),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-center","justify-center",-1320200398),((active_QMARK_)?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((active_QMARK_)?new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204):new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752))], 0))], null),glyph], null);
});
valoric.workbench.rail = (function valoric$workbench$rail(){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav","nav",719540477),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"perspective-rail",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Perspectives",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"pv3","pv3",1685506462),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788),new cljs.core.Keyword(null,"w-56","w-56",-524730250),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Design",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Design",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),new cljs.core.Keyword(null,"design","design",1241338903));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"design","design",1241338903)))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"design","design",1241338903)))?new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204):new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752))], 0))], null),"Design"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Logic",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Logic",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),new cljs.core.Keyword(null,"logic","logic",564698810));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"logic","logic",564698810)))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"logic","logic",564698810)))?new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204):new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752))], 0))], null),"Logic"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Motion",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Motion",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),new cljs.core.Keyword(null,"motion","motion",36831425));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"motion","motion",36831425)))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"motion","motion",36831425)))?new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204):new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752))], 0))], null),"Motion"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Publish",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Publish",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),new cljs.core.Keyword(null,"publish","publish",-1178026850));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"w-100%","w-100%",167892797),new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"t1","t1",24972444),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"publish","publish",-1178026850)))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"publish","publish",-1178026850)))?new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204):new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752))], 0))], null),"Publish"], null)], null);
});
valoric.workbench.inspector_tabs = (function valoric$workbench$inspector_tabs(){
var curr_tab = new cljs.core.Keyword(null,"active-tab","active-tab",1102432568).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"layers-panel",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Layers and palette",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"pv2","pv2",540822099),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$inspector_tabs_$_iter__36492(s__36493){
return (new cljs.core.LazySeq(null,(function (){
var s__36493__$1 = s__36493;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36493__$1);
if(temp__5804__auto__){
var s__36493__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36493__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36493__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36495 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36494 = (0);
while(true){
if((i__36494 < size__5479__auto__)){
var vec__36496 = cljs.core._nth(c__5478__auto__,i__36494);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36496,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36496,(1),null);
cljs.core.chunk_append(b__36495,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__36494,vec__36496,k,label,c__5478__auto__,size__5479__auto__,b__36495,s__36493__$2,temp__5804__auto__,curr_tab){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("tab","select","tab/select",1147718700),k);
});})(i__36494,vec__36496,k,label,c__5478__auto__,size__5479__auto__,b__36495,s__36493__$2,temp__5804__auto__,curr_tab))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(curr_tab,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(curr_tab,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null)));

var G__36547 = (i__36494 + (1));
i__36494 = G__36547;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36495),valoric$workbench$inspector_tabs_$_iter__36492(cljs.core.chunk_rest(s__36493__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36495),null);
}
} else {
var vec__36499 = cljs.core.first(s__36493__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36499,(0),null);
var label = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36499,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (vec__36499,k,label,s__36493__$2,temp__5804__auto__,curr_tab){
return (function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("tab","select","tab/select",1147718700),k);
});})(vec__36499,k,label,s__36493__$2,temp__5804__auto__,curr_tab))
,new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bdz","bdz",833010796),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(curr_tab,k))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(curr_tab,k))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null)),valoric$workbench$inspector_tabs_$_iter__36492(cljs.core.rest(s__36493__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"doc","doc",1913296891),"Layers"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"cells","cells",-985166822),"Inspector"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"logs","logs",1068148008),"Timeline"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tokens","tokens",-818939304),"Palette"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"json","json",1279968570),"IR"], null)], null));
})()], null);
});
valoric.workbench.app_header = (function valoric$workbench$app_header(){
var parity_ok_QMARK_ = new cljs.core.Keyword(null,"parity-ok?","parity-ok?",-1431828688).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var theme = new cljs.core.Keyword(null,"theme","theme",-1247880880).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var mode = new cljs.core.Keyword(null,"mode","mode",654403691).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var credits = new cljs.core.Keyword(null,"credits","credits",785860820).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"header","header",119441134),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"toolbar",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"justify-between","justify-between",1651302654),new cljs.core.Keyword(null,"h-40","h-40",29623162),new cljs.core.Keyword(null,"ph3","ph3",733520318),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"m-fast","m-fast",307938587),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"fw9","fw9",1797034828),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339)], 0))], null),"V"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t2","t2",-748855222),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799),new cljs.core.Keyword(null,"fw7","fw7",2117201714),new cljs.core.Keyword(null,"tr-tight","tr-tight",-1812270288)], 0))], null),"valoric"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)], 0))], null),"superapp workbench"], null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"ml3","ml3",-196885122)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),new cljs.core.Keyword(null,"design","design",1241338903));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"pointer","pointer",85071187),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"design","design",1241338903)))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"design","design",1241338903)))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),"Design"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),new cljs.core.Keyword(null,"run","run",-1821166653));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"pointer","pointer",85071187),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"run","run",-1821166653)))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"run","run",-1821166653)))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),"Run"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),new cljs.core.Keyword(null,"logic","logic",564698810));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"pointer","pointer",85071187),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"logic","logic",564698810)))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"logic","logic",564698810)))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),"Logic"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("mode","select","mode/select",1150830074),new cljs.core.Keyword(null,"code","code",1586293142));
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489),new cljs.core.Keyword(null,"pointer","pointer",85071187),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"code","code",1586293142)))?new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799):new cljs.core.Keyword(null,"c-muted","c-muted",-368516836)),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"code","code",1586293142)))?new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752):new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204))], 0))], null),"Code"], null)], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-3","gap-3",-729691063)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"bg-golem-soft","bg-golem-soft",-1949886710),new cljs.core.Keyword(null,"c-golem","c-golem",1827484980),new cljs.core.Keyword(null,"pa1","pa1",571879155),new cljs.core.Keyword(null,"ph2","ph2",1270025797),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"fw6","fw6",179650489)], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(credits)," credits"].join('')], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"items-center","items-center",2056701063),new cljs.core.Keyword(null,"gap-2","gap-2",1450641788)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),(cljs.core.truth_(parity_ok_QMARK_)?new cljs.core.Keyword(null,"c-alive","c-alive",1969950268):new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153))], 0))], null),"\u25CF"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"tm2","tm2",770608027),(cljs.core.truth_(parity_ok_QMARK_)?new cljs.core.Keyword(null,"c-alive","c-alive",1969950268):new cljs.core.Keyword(null,"c-refusal","c-refusal",-1731496153))], 0))], null),(cljs.core.truth_(parity_ok_QMARK_)?"repl == node == browser \u00B7 green":"parity failed")], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"toggle theme",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("theme","toggle","theme/toggle",1382973879),null);
}),new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa2","pa2",-1911703705),new cljs.core.Keyword(null,"br-s","br-s",-1048535675),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"pointer","pointer",85071187),new cljs.core.Keyword(null,"bg-desk","bg-desk",580139204),new cljs.core.Keyword(null,"c-secondary","c-secondary",498847927),new cljs.core.Keyword(null,"sk-hair","sk-hair",498937373),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339),new cljs.core.Keyword(null,"tr-wide","tr-wide",-1703011609)], 0))], null),cljs.core.str.cljs$core$IFn$_invoke$arity$1(theme)], null)], null)], null);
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
var G__36503 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"n","n",562130025),n,new cljs.core.Keyword(null,"p95","p95",-1078985474),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(xs,(function (){var x__5090__auto__ = (n - (1));
var y__5091__auto__ = ((0.95 * n) | (0));
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})()),new cljs.core.Keyword(null,"max","max",61366548),cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,samples)], null);
return (resolve.cljs$core$IFn$_invoke$arity$1 ? resolve.cljs$core$IFn$_invoke$arity$1(G__36503) : resolve.call(null,G__36503));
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
var color = (function (){var G__36504 = status;
switch (G__36504) {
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
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"e2e-panel",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"br-m","br-m",-580174820),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"sk-thin","sk-thin",-2050821819),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"E2E integration test: ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"e2e-status",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),color], 0))], null),status], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"gap-1","gap-1",2062300152),new cljs.core.Keyword(null,"tm2","tm2",770608027),new cljs.core.Keyword(null,"c-muted","c-muted",-368516836),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"mt2","mt2",262528889)], 0))], null),(function (){var iter__5480__auto__ = (function valoric$workbench$e2e_test_panel_$_iter__36505(s__36506){
return (new cljs.core.LazySeq(null,(function (){
var s__36506__$1 = s__36506;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__36506__$1);
if(temp__5804__auto__){
var s__36506__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__36506__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__36506__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__36508 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__36507 = (0);
while(true){
if((i__36507 < size__5479__auto__)){
var vec__36509 = cljs.core._nth(c__5478__auto__,i__36507);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36509,(0),null);
var log = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36509,(1),null);
cljs.core.chunk_append(b__36508,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),log], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)));

var G__36549 = (i__36507 + (1));
i__36507 = G__36549;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__36508),valoric$workbench$e2e_test_panel_$_iter__36505(cljs.core.chunk_rest(s__36506__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__36508),null);
}
} else {
var vec__36512 = cljs.core.first(s__36506__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36512,(0),null);
var log = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36512,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),log], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)),valoric$workbench$e2e_test_panel_$_iter__36505(cljs.core.rest(s__36506__$2)));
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
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"harness-panel",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pa3","pa3",-1534192851),new cljs.core.Keyword(null,"br-m","br-m",-580174820),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"sk-thin","sk-thin",-2050821819),new cljs.core.Keyword(null,"b-ink-30","b-ink-30",-1842429339)], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),new cljs.core.Keyword(null,"c-primary","c-primary",-1860628799)], 0))], null),"HarnessEdit p95: ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"harness-status",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"t3","t3",1521917656),(cljs.core.truth_((function (){var or__5002__auto__ = running_QMARK_;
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
})(),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.app_header], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-row","flx-row",-619870051),new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"mn-h-0","mn-h-0",-1185394035),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.rail], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"main","main",-2117802661),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flex-1","flex-1",1002509295),new cljs.core.Keyword(null,"mn-w-0","mn-w-0",875618057),new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764)], 0))], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.canvas_container], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"aside","aside",1414397537),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"data-face","data-face",-20022024),"inspector-panel",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"Inspector and context",new cljs.core.Keyword(null,"class","class",-2030961996),valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"flx-col","flx-col",-2147264821),new cljs.core.Keyword(null,"w-240","w-240",1382561979),new cljs.core.Keyword(null,"bg-raised","bg-raised",-422225752),new cljs.core.Keyword(null,"hl","hl",-1116803597),new cljs.core.Keyword(null,"ov-auto","ov-auto",-2067499764),new cljs.core.Keyword(null,"bdz","bdz",833010796)], 0))], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.inspector_tabs], null),(function (){var G__36515 = tab;
var G__36515__$1 = (((G__36515 instanceof cljs.core.Keyword))?G__36515.fqn:null);
switch (G__36515__$1) {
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
default:
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.doc_selector_panel], null);

}
})()], null)], null)], null);
});
valoric.workbench.verify_parity = (function valoric$workbench$verify_parity(){
var corp = valoric.ds.corpus();
return cljs.core.every_QMARK_((function (p__36516){
var vec__36517 = p__36516;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36517,(0),null);
var doc = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36517,(1),null);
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

(window.vwb = (function (){var obj36521 = ({"dispatch!":valoric.workbench.dispatch_BANG_,"db":valoric.workbench.db,"benchmark-edits!":valoric.workbench.benchmark_edits_BANG_,"canvas2d-render!":valoric.canvas2d.browser.render_BANG_});
return obj36521;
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
