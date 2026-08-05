goog.provide('valoric.workbench');
if((typeof valoric !== 'undefined') && (typeof valoric.workbench !== 'undefined') && (typeof valoric.workbench.db !== 'undefined')){
} else {
valoric.workbench.db = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086),"tracker",new cljs.core.Keyword(null,"rt","rt",623480692),null,new cljs.core.Keyword(null,"doc-map","doc-map",1079722851),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"boot","boot",2007860585),new cljs.core.Keyword(null,"refusal","refusal",-44985842),null,new cljs.core.Keyword(null,"status","status",-1997798413),"booting\u2026",new cljs.core.Keyword(null,"logs","logs",1068148008),cljs.core.PersistentVector.EMPTY], null));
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
valoric.workbench.op_for = (function valoric$workbench$op_for(cmd,evt){
var G__15359 = cmd;
var G__15359__$1 = (((G__15359 instanceof cljs.core.Keyword))?G__15359.fqn:null);
switch (G__15359__$1) {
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
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__15359__$1)].join('')));

}
});
valoric.workbench.dispatch_BANG_ = (function valoric$workbench$dispatch_BANG_(cmd,evt){
var target = valoric.workbench.op_for(cmd,evt);
var G__15360 = target;
var G__15360__$1 = (((G__15360 instanceof cljs.core.Keyword))?G__15360.fqn:null);
switch (G__15360__$1) {
case "valoric.workbench/load-ledger":
return valoric.workbench.load_doc_ledger(evt);

break;
case "valoric.workbench/undo":
return valoric.workbench.undo_action();

break;
case "valoric.workbench/reset":
return valoric.workbench.reset_action();

break;
case "valoric.workbench/dismiss":
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"ready","ready",1086465795),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"refusal","refusal",-44985842),null,new cljs.core.Keyword(null,"status","status",-1997798413),"refusal dismissed"], 0));

break;
default:
var res = (function (){var G__15361 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(target);
var G__15361__$1 = (((G__15361 instanceof cljs.core.Keyword))?G__15361.fqn:null);
switch (G__15361__$1) {
case "press":
return valoric.kernel.press(new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target));

break;
case "edit":
return valoric.kernel.edit(new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(target),new cljs.core.Keyword(null,"text","text",-1790561697).cljs$core$IFn$_invoke$arity$1(target));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__15361__$1)].join('')));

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
valoric.workbench.resolve_color = (function valoric$workbench$resolve_color(color_spec){
if(cljs.core.truth_(color_spec)){
var tks = valoric.ds.tokens();
var temp__5802__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(tks,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",color_spec], null));
if(cljs.core.truth_(temp__5802__auto__)){
var ref = temp__5802__auto__;
return (valoric.workbench.resolve_color.cljs$core$IFn$_invoke$arity$1 ? valoric.workbench.resolve_color.cljs$core$IFn$_invoke$arity$1(ref) : valoric.workbench.resolve_color.call(null,ref));
} else {
var parts = clojure.string.split.cljs$core$IFn$_invoke$arity$2(color_spec,/-/);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(parts),(2))){
var ramp = cljs.core.first(parts);
var step = cljs.core.second(parts);
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(tks,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null),color_spec);
} else {
return color_spec;
}
}
} else {
return null;
}
});
valoric.workbench.get_style_color = (function valoric$workbench$get_style_color(node,prop_name){
var st = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"style");
var color_spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,prop_name);
return valoric.workbench.resolve_color(color_spec);
});
valoric.workbench.get_style_space = (function valoric$workbench$get_style_space(node,prop_name){
var st = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"style");
var space_spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,prop_name);
if(cljs.core.truth_(space_spec)){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(valoric.ds.tokens(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",space_spec], null),(0));
} else {
return null;
}
});
valoric.workbench.get_style_radius = (function valoric$workbench$get_style_radius(node,prop_name){
var st = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"style");
var radius_spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,prop_name);
if(cljs.core.truth_(radius_spec)){
var rad = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",radius_spec], null));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(rad,(999))){
return "999px";
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(rad),"px"].join('');
}
} else {
return null;
}
});
valoric.workbench.get_style_font_size = (function valoric$workbench$get_style_font_size(node,prop_name){
var st = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"style");
var step_spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,prop_name);
if(cljs.core.truth_(step_spec)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(valoric.ds.tokens(),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale",step_spec,"s"], null),(14))),"px"].join('');
} else {
return null;
}
});
valoric.workbench.render_node = (function valoric$workbench$render_node(state_atom,rt,node){
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"id");
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k");
var G__15364 = k;
switch (G__15364) {
case "stack":
var dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"dir");
var gap = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"gap");
var bg = valoric.workbench.get_style_color(node,"bg");
var pad = valoric.workbench.get_style_space(node,"pad");
var radius = valoric.workbench.get_style_radius(node,"radius");
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(dir,"v"))?"column":"row"),new cljs.core.Keyword(null,"gap","gap",80255254),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(valoric.ds.tokens(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",gap], null),(8))),"px"].join(''),new cljs.core.Keyword(null,"background-color","background-color",570434026),(function (){var or__5002__auto__ = bg;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "transparent";
}
})(),new cljs.core.Keyword(null,"padding","padding",1660304693),(cljs.core.truth_(pad)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pad),"px"].join(''):"0"),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),(function (){var or__5002__auto__ = radius;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "0";
}
})(),new cljs.core.Keyword(null,"box-sizing","box-sizing",-1956090239),"border-box"], null)], null),(function (){var iter__5480__auto__ = (function valoric$workbench$render_node_$_iter__15365(s__15366){
return (new cljs.core.LazySeq(null,(function (){
var s__15366__$1 = s__15366;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15366__$1);
if(temp__5804__auto__){
var s__15366__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__15366__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15366__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15368 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15367 = (0);
while(true){
if((i__15367 < size__5479__auto__)){
var kid = cljs.core._nth(c__5478__auto__,i__15367);
cljs.core.chunk_append(b__15368,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)));

var G__15462 = (i__15367 + (1));
i__15367 = G__15462;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15368),valoric$workbench$render_node_$_iter__15365(cljs.core.chunk_rest(s__15366__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15368),null);
}
} else {
var kid = cljs.core.first(s__15366__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)),valoric$workbench$render_node_$_iter__15365(cljs.core.rest(s__15366__$2)));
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
var gap = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"gap");
var bg = valoric.workbench.get_style_color(node,"bg");
var pad = valoric.workbench.get_style_space(node,"pad");
var radius = valoric.workbench.get_style_radius(node,"radius");
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"display","display",242065432),"grid",new cljs.core.Keyword(null,"grid-template-columns","grid-template-columns",-594112133),["repeat(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cols),", 1fr)"].join(''),new cljs.core.Keyword(null,"gap","gap",80255254),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(valoric.ds.tokens(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",gap], null),(8))),"px"].join(''),new cljs.core.Keyword(null,"background-color","background-color",570434026),(function (){var or__5002__auto__ = bg;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "transparent";
}
})(),new cljs.core.Keyword(null,"padding","padding",1660304693),(cljs.core.truth_(pad)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pad),"px"].join(''):"0"),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),(function (){var or__5002__auto__ = radius;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "0";
}
})(),new cljs.core.Keyword(null,"box-sizing","box-sizing",-1956090239),"border-box"], null)], null),(function (){var iter__5480__auto__ = (function valoric$workbench$render_node_$_iter__15369(s__15370){
return (new cljs.core.LazySeq(null,(function (){
var s__15370__$1 = s__15370;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15370__$1);
if(temp__5804__auto__){
var s__15370__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__15370__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15370__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15372 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15371 = (0);
while(true){
if((i__15371 < size__5479__auto__)){
var kid = cljs.core._nth(c__5478__auto__,i__15371);
cljs.core.chunk_append(b__15372,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)));

var G__15463 = (i__15371 + (1));
i__15371 = G__15463;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15372),valoric$workbench$render_node_$_iter__15369(cljs.core.chunk_rest(s__15370__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15372),null);
}
} else {
var kid = cljs.core.first(s__15370__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")], null)),valoric$workbench$render_node_$_iter__15369(cljs.core.rest(s__15370__$2)));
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
var fg = valoric.workbench.get_style_color(node,"fg");
var size = valoric.workbench.get_style_font_size(node,"step");
var align = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(node,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["style","align"], null));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"margin","margin",-995903681),(0),new cljs.core.Keyword(null,"color","color",1011675173),(function (){var or__5002__auto__ = fg;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "#f1f5f9";
}
})(),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),(function (){var or__5002__auto__ = size;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "15px";
}
})(),new cljs.core.Keyword(null,"text-align","text-align",1786091845),(function (){var or__5002__auto__ = align;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "left";
}
})(),new cljs.core.Keyword(null,"line-height","line-height",1870784992),"1.4"], null)], null),content], null);

break;
case "button":
var label = valoric.kernel.slot_val(rt,nid,"label");
var bg = valoric.workbench.get_style_color(node,"bg");
var fg = valoric.workbench.get_style_color(node,"fg");
var radius = valoric.workbench.get_style_radius(node,"radius");
var size = valoric.workbench.get_style_font_size(node,"step");
var pad = valoric.workbench.get_style_space(node,"pad");
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("run","press","run/press",-1963208266),nid);
}),new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"box-shadow","box-shadow",1600206755),new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),new cljs.core.Keyword(null,"transition","transition",765692007),new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),new cljs.core.Keyword(null,"background-color","background-color",570434026),new cljs.core.Keyword(null,"cursor","cursor",1011937484),new cljs.core.Keyword(null,"padding","padding",1660304693),new cljs.core.Keyword(null,"border","border",1444987323),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),new cljs.core.Keyword(null,"font-family","font-family",-667419874)],["0 1px 3px rgba(0,0,0,0.12)",(function (){var or__5002__auto__ = fg;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "#ffffff";
}
})(),(function (){var or__5002__auto__ = size;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "14px";
}
})(),"all 0.15s ease","600",(function (){var or__5002__auto__ = bg;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "#3b82f6";
}
})(),"pointer",(cljs.core.truth_(pad)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pad),"px"].join(''):"8px 16px"),"none",(function (){var or__5002__auto__ = radius;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "4px";
}
})(),"inherit"])], null),label], null);

break;
case "input":
var cell = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"cell");
var val = valoric.kernel.cell_val(rt,cell);
var bg = valoric.workbench.get_style_color(node,"bg");
var fg = valoric.workbench.get_style_color(node,"fg");
var radius = valoric.workbench.get_style_radius(node,"radius");
var pad = valoric.workbench.get_style_space(node,"pad");
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"type","type",1174270348),"text",new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5002__auto__ = val;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"placeholder"),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("edit","text","edit/text",-1785355167),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"text","text",-1790561697),e.target.value], null));
}),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"padding","padding",1660304693),(cljs.core.truth_(pad)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pad),"px"].join(''):"8px 12px"),new cljs.core.Keyword(null,"background-color","background-color",570434026),(function (){var or__5002__auto__ = bg;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "#1e293b";
}
})(),new cljs.core.Keyword(null,"color","color",1011675173),(function (){var or__5002__auto__ = fg;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "#f1f5f9";
}
})(),new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #475569",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),(function (){var or__5002__auto__ = radius;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "4px";
}
})(),new cljs.core.Keyword(null,"font-family","font-family",-667419874),"inherit",new cljs.core.Keyword(null,"width","width",-384071477),"100%",new cljs.core.Keyword(null,"box-sizing","box-sizing",-1956090239),"border-box"], null)], null)], null);

break;
case "each":
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"src");
var items = valoric.kernel.cell_val(rt,src);
var sorted_kids = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__15362_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__15362_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"kids"));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column",new cljs.core.Keyword(null,"gap","gap",80255254),"12px",new cljs.core.Keyword(null,"width","width",-384071477),"100%"], null)], null),(function (){var iter__5480__auto__ = (function valoric$workbench$render_node_$_iter__15373(s__15374){
return (new cljs.core.LazySeq(null,(function (){
var s__15374__$1 = s__15374;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15374__$1);
if(temp__5804__auto__){
var s__15374__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__15374__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15374__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15376 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15375 = (0);
while(true){
if((i__15375 < size__5479__auto__)){
var item = cljs.core._nth(c__5478__auto__,i__15375);
cljs.core.chunk_append(b__15376,(function (){var key = valoric.kernel.item_key(item);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column",new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"1px solid #334155",new cljs.core.Keyword(null,"padding-bottom","padding-bottom",-1899795591),"8px",new cljs.core.Keyword(null,"margin-bottom","margin-bottom",388334941),"4px"], null)], null),(function (){var iter__5480__auto__ = ((function (i__15375,key,item,c__5478__auto__,size__5479__auto__,b__15376,s__15374__$2,temp__5804__auto__,src,items,sorted_kids,G__15364,nid,k){
return (function valoric$workbench$render_node_$_iter__15373_$_iter__15377(s__15378){
return (new cljs.core.LazySeq(null,((function (i__15375,key,item,c__5478__auto__,size__5479__auto__,b__15376,s__15374__$2,temp__5804__auto__,src,items,sorted_kids,G__15364,nid,k){
return (function (){
var s__15378__$1 = s__15378;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15378__$1);
if(temp__5804__auto____$1){
var s__15378__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15378__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__15378__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__15380 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__15379 = (0);
while(true){
if((i__15379 < size__5479__auto____$1)){
var kid = cljs.core._nth(c__5478__auto____$1,i__15379);
cljs.core.chunk_append(b__15380,(function (){var scoped_kid = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(kid,"id",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")),"__",cljs.core.str.cljs$core$IFn$_invoke$arity$1(key)].join(''));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})());

var G__15464 = (i__15379 + (1));
i__15379 = G__15464;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15380),valoric$workbench$render_node_$_iter__15373_$_iter__15377(cljs.core.chunk_rest(s__15378__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15380),null);
}
} else {
var kid = cljs.core.first(s__15378__$2);
return cljs.core.cons((function (){var scoped_kid = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(kid,"id",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")),"__",cljs.core.str.cljs$core$IFn$_invoke$arity$1(key)].join(''));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})(),valoric$workbench$render_node_$_iter__15373_$_iter__15377(cljs.core.rest(s__15378__$2)));
}
} else {
return null;
}
break;
}
});})(i__15375,key,item,c__5478__auto__,size__5479__auto__,b__15376,s__15374__$2,temp__5804__auto__,src,items,sorted_kids,G__15364,nid,k))
,null,null));
});})(i__15375,key,item,c__5478__auto__,size__5479__auto__,b__15376,s__15374__$2,temp__5804__auto__,src,items,sorted_kids,G__15364,nid,k))
;
return iter__5480__auto__(sorted_kids);
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null));
})());

var G__15465 = (i__15375 + (1));
i__15375 = G__15465;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15376),valoric$workbench$render_node_$_iter__15373(cljs.core.chunk_rest(s__15374__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15376),null);
}
} else {
var item = cljs.core.first(s__15374__$2);
return cljs.core.cons((function (){var key = valoric.kernel.item_key(item);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column",new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"1px solid #334155",new cljs.core.Keyword(null,"padding-bottom","padding-bottom",-1899795591),"8px",new cljs.core.Keyword(null,"margin-bottom","margin-bottom",388334941),"4px"], null)], null),(function (){var iter__5480__auto__ = ((function (key,item,s__15374__$2,temp__5804__auto__,src,items,sorted_kids,G__15364,nid,k){
return (function valoric$workbench$render_node_$_iter__15373_$_iter__15381(s__15382){
return (new cljs.core.LazySeq(null,(function (){
var s__15382__$1 = s__15382;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15382__$1);
if(temp__5804__auto____$1){
var s__15382__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15382__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15382__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15384 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15383 = (0);
while(true){
if((i__15383 < size__5479__auto__)){
var kid = cljs.core._nth(c__5478__auto__,i__15383);
cljs.core.chunk_append(b__15384,(function (){var scoped_kid = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(kid,"id",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")),"__",cljs.core.str.cljs$core$IFn$_invoke$arity$1(key)].join(''));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})());

var G__15466 = (i__15383 + (1));
i__15383 = G__15466;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15384),valoric$workbench$render_node_$_iter__15373_$_iter__15381(cljs.core.chunk_rest(s__15382__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15384),null);
}
} else {
var kid = cljs.core.first(s__15382__$2);
return cljs.core.cons((function (){var scoped_kid = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(kid,"id",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(kid,"id")),"__",cljs.core.str.cljs$core$IFn$_invoke$arity$1(key)].join(''));
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,scoped_kid], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(scoped_kid,"id")], null));
})(),valoric$workbench$render_node_$_iter__15373_$_iter__15381(cljs.core.rest(s__15382__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(key,item,s__15374__$2,temp__5804__auto__,src,items,sorted_kids,G__15364,nid,k))
;
return iter__5480__auto__(sorted_kids);
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null));
})(),valoric$workbench$render_node_$_iter__15373(cljs.core.rest(s__15374__$2)));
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
var only = cljs.core.some((function (p1__15363_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__15363_SHARP_,"id"),cur_screen)){
return p1__15363_SHARP_;
} else {
return null;
}
}),kids);
if(cljs.core.truth_(only)){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,state_atom,rt,only], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"color","color",1011675173),"#64748b",new cljs.core.Keyword(null,"font-style","font-style",-773672352),"italic"], null)], null),"Router screen inactive"], null);
}

break;
case "img":
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"src");
var alt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"alt");
var radius = valoric.workbench.get_style_radius(node,"radius");
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"img","img",1442687358),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),nid,new cljs.core.Keyword(null,"src","src",-1651076051),src,new cljs.core.Keyword(null,"alt","alt",-3214426),alt,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"max-width","max-width",-1939924051),"100%",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),(function (){var or__5002__auto__ = radius;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "4px";
}
})(),new cljs.core.Keyword(null,"object-fit","object-fit",-429593694),"cover"], null)], null)], null);

break;
default:
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),["Unknown node kind: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k)].join('')], null);

}
});
valoric.workbench.doc_selector_panel = (function valoric$workbench$doc_selector_panel(){
var curr = new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var docs = valoric.ds.corpus();
var evs = new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"background","background",-863952629),"#1e293b",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"8px",new cljs.core.Keyword(null,"padding","padding",1660304693),"16px",new cljs.core.Keyword(null,"margin-bottom","margin-bottom",388334941),"16px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #334155"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"margin","margin",-995903681),"0 0 12px 0",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"16px",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"600",new cljs.core.Keyword(null,"color","color",1011675173),"#f8fafc"], null)], null),"1. Active Creation"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"value","value",305978217),curr,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("doc","select","doc/select",1147802007),e.target.value);
}),new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),new cljs.core.Keyword(null,"width","width",-384071477),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"cursor","cursor",1011937484),new cljs.core.Keyword(null,"padding","padding",1660304693),new cljs.core.Keyword(null,"border","border",1444987323),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),new cljs.core.Keyword(null,"font-family","font-family",-667419874)],["#f1f5f9","14px","100%","#0f172a","pointer","10px","1px solid #475569","4px","inherit"])], null),(function (){var iter__5480__auto__ = (function valoric$workbench$doc_selector_panel_$_iter__15385(s__15386){
return (new cljs.core.LazySeq(null,(function (){
var s__15386__$1 = s__15386;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15386__$1);
if(temp__5804__auto__){
var s__15386__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__15386__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15386__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15388 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15387 = (0);
while(true){
if((i__15387 < size__5479__auto__)){
var n = cljs.core._nth(c__5478__auto__,i__15387);
cljs.core.chunk_append(b__15388,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),n], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),".edn"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),n], null)));

var G__15467 = (i__15387 + (1));
i__15387 = G__15467;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15388),valoric$workbench$doc_selector_panel_$_iter__15385(cljs.core.chunk_rest(s__15386__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15388),null);
}
} else {
var n = cljs.core.first(s__15386__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),n], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(n),".edn"].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),n], null)),valoric$workbench$doc_selector_panel_$_iter__15385(cljs.core.rest(s__15386__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.keys(new cljs.core.Keyword(null,"doc-map","doc-map",1079722851).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))));
})()], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"gap","gap",80255254),"8px",new cljs.core.Keyword(null,"margin-top","margin-top",392161226),"10px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("history","undo","history/undo",1549980230),null);
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"cursor","cursor",1011937484),new cljs.core.Keyword(null,"flex","flex",-1425124628),new cljs.core.Keyword(null,"padding","padding",1660304693),new cljs.core.Keyword(null,"border","border",1444987323),new cljs.core.Keyword(null,"border-radius","border-radius",419594011)],[((cljs.core.empty_QMARK_(evs))?"#64748b":"#f1f5f9"),"12px","600",((cljs.core.empty_QMARK_(evs))?"#1e293b":"#334155"),((cljs.core.empty_QMARK_(evs))?"default":"pointer"),"1","8px","1px solid #475569","4px"])], null),"Undo"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("history","reset","history/reset",-477962294),null);
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.empty_QMARK_(evs),new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"cursor","cursor",1011937484),new cljs.core.Keyword(null,"flex","flex",-1425124628),new cljs.core.Keyword(null,"padding","padding",1660304693),new cljs.core.Keyword(null,"border","border",1444987323),new cljs.core.Keyword(null,"border-radius","border-radius",419594011)],[((cljs.core.empty_QMARK_(evs))?"#64748b":"#f1f5f9"),"12px","600",((cljs.core.empty_QMARK_(evs))?"#1e293b":"#991b1b"),((cljs.core.empty_QMARK_(evs))?"default":"pointer"),"1","8px",((cljs.core.empty_QMARK_(evs))?"1px solid #475569":"1px solid #ef4444"),"4px"])], null),"Reset"], null)], null)], null);
});
valoric.workbench.cell_inspector_panel = (function valoric$workbench$cell_inspector_panel(){
var rt = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"background","background",-863952629),"#1e293b",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"8px",new cljs.core.Keyword(null,"padding","padding",1660304693),"16px",new cljs.core.Keyword(null,"margin-bottom","margin-bottom",388334941),"16px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #334155"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"margin","margin",-995903681),"0 0 12px 0",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"16px",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"600",new cljs.core.Keyword(null,"color","color",1011675173),"#f8fafc"], null)], null),"2. Evaluator Cells"], null),(cljs.core.truth_(rt)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column",new cljs.core.Keyword(null,"gap","gap",80255254),"8px"], null)], null),(function (){var iter__5480__auto__ = (function valoric$workbench$cell_inspector_panel_$_iter__15389(s__15390){
return (new cljs.core.LazySeq(null,(function (){
var s__15390__$1 = s__15390;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15390__$1);
if(temp__5804__auto__){
var s__15390__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__15390__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15390__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15392 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15391 = (0);
while(true){
if((i__15391 < size__5479__auto__)){
var vec__15393 = cljs.core._nth(c__5478__auto__,i__15391);
var cid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15393,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15393,(1),null);
cljs.core.chunk_append(b__15392,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),"space-between",new cljs.core.Keyword(null,"background","background",-863952629),"#0f172a",new cljs.core.Keyword(null,"padding","padding",1660304693),"8px 12px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"4px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #334155",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"14px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"color","color",1011675173),"#38bdf8",new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"500"], null)], null),cid], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"color","color",1011675173),"#a7f3d0",new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace"], null)], null),((cljs.core.map_QMARK_(val))?valoric.kernel.to_json_str(val):cljs.core.str.cljs$core$IFn$_invoke$arity$1(val))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cid], null)));

var G__15468 = (i__15391 + (1));
i__15391 = G__15468;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15392),valoric$workbench$cell_inspector_panel_$_iter__15389(cljs.core.chunk_rest(s__15390__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15392),null);
}
} else {
var vec__15396 = cljs.core.first(s__15390__$2);
var cid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15396,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15396,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),"space-between",new cljs.core.Keyword(null,"background","background",-863952629),"#0f172a",new cljs.core.Keyword(null,"padding","padding",1660304693),"8px 12px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"4px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #334155",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"14px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"color","color",1011675173),"#38bdf8",new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"500"], null)], null),cid], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"color","color",1011675173),"#a7f3d0",new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace"], null)], null),((cljs.core.map_QMARK_(val))?valoric.kernel.to_json_str(val):cljs.core.str.cljs$core$IFn$_invoke$arity$1(val))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cid], null)),valoric$workbench$cell_inspector_panel_$_iter__15389(cljs.core.rest(s__15390__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt));
})()], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"color","color",1011675173),"#64748b"], null)], null),"No cells loaded"], null))], null);
});
valoric.workbench.log_timeline_panel = (function valoric$workbench$log_timeline_panel(){
var logs = new cljs.core.Keyword(null,"logs","logs",1068148008).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"background","background",-863952629),"#1e293b",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"8px",new cljs.core.Keyword(null,"padding","padding",1660304693),"16px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #334155",new cljs.core.Keyword(null,"max-height","max-height",-612563804),"200px",new cljs.core.Keyword(null,"overflow-y","overflow-y",-1436589285),"auto"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"margin","margin",-995903681),"0 0 12px 0",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"16px",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"600",new cljs.core.Keyword(null,"color","color",1011675173),"#f8fafc"], null)], null),"3. Interaction Logs"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column",new cljs.core.Keyword(null,"gap","gap",80255254),"4px",new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"12px"], null)], null),(function (){var iter__5480__auto__ = (function valoric$workbench$log_timeline_panel_$_iter__15399(s__15400){
return (new cljs.core.LazySeq(null,(function (){
var s__15400__$1 = s__15400;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15400__$1);
if(temp__5804__auto__){
var s__15400__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__15400__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15400__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15402 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15401 = (0);
while(true){
if((i__15401 < size__5479__auto__)){
var vec__15403 = cljs.core._nth(c__5478__auto__,i__15401);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15403,(0),null);
var log_line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15403,(1),null);
cljs.core.chunk_append(b__15402,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"color","color",1011675173),"#94a3b8",new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"1px dashed #334155",new cljs.core.Keyword(null,"padding","padding",1660304693),"4px 0"], null)], null),["\u2794 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(log_line)].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)));

var G__15469 = (i__15401 + (1));
i__15401 = G__15469;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15402),valoric$workbench$log_timeline_panel_$_iter__15399(cljs.core.chunk_rest(s__15400__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15402),null);
}
} else {
var vec__15406 = cljs.core.first(s__15400__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15406,(0),null);
var log_line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15406,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"color","color",1011675173),"#94a3b8",new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"1px dashed #334155",new cljs.core.Keyword(null,"padding","padding",1660304693),"4px 0"], null)], null),["\u2794 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(log_line)].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)),valoric$workbench$log_timeline_panel_$_iter__15399(cljs.core.rest(s__15400__$2)));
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
var colors = cljs.core.get.cljs$core$IFn$_invoke$arity$2(tks,"color");
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"background","background",-863952629),"#1e293b",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"8px",new cljs.core.Keyword(null,"padding","padding",1660304693),"16px",new cljs.core.Keyword(null,"margin-top","margin-top",392161226),"16px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #334155"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"margin","margin",-995903681),"0 0 12px 0",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"16px",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"600",new cljs.core.Keyword(null,"color","color",1011675173),"#f8fafc"], null)], null),"4. Token System Palette"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"grid",new cljs.core.Keyword(null,"grid-template-columns","grid-template-columns",-594112133),"repeat(2, 1fr)",new cljs.core.Keyword(null,"gap","gap",80255254),"12px"], null)], null),(function (){var iter__5480__auto__ = (function valoric$workbench$tokens_palette_panel_$_iter__15409(s__15410){
return (new cljs.core.LazySeq(null,(function (){
var s__15410__$1 = s__15410;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15410__$1);
if(temp__5804__auto__){
var s__15410__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__15410__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15410__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15412 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15411 = (0);
while(true){
if((i__15411 < size__5479__auto__)){
var vec__15413 = cljs.core._nth(c__5478__auto__,i__15411);
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15413,(0),null);
var step_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15413,(1),null);
cljs.core.chunk_append(b__15412,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"background","background",-863952629),"#0f172a",new cljs.core.Keyword(null,"padding","padding",1660304693),"8px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"4px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #334155"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"color","color",1011675173),"#f8fafc",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"600",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"12px",new cljs.core.Keyword(null,"text-transform","text-transform",1685000676),"uppercase"], null)], null),ramp], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-wrap","flex-wrap",455413707),"wrap",new cljs.core.Keyword(null,"gap","gap",80255254),"4px",new cljs.core.Keyword(null,"margin-top","margin-top",392161226),"6px"], null)], null),(function (){var iter__5480__auto__ = ((function (i__15411,vec__15413,ramp,step_map,c__5478__auto__,size__5479__auto__,b__15412,s__15410__$2,temp__5804__auto__,tks,colors){
return (function valoric$workbench$tokens_palette_panel_$_iter__15409_$_iter__15416(s__15417){
return (new cljs.core.LazySeq(null,((function (i__15411,vec__15413,ramp,step_map,c__5478__auto__,size__5479__auto__,b__15412,s__15410__$2,temp__5804__auto__,tks,colors){
return (function (){
var s__15417__$1 = s__15417;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15417__$1);
if(temp__5804__auto____$1){
var s__15417__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15417__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__15417__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__15419 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__15418 = (0);
while(true){
if((i__15418 < size__5479__auto____$1)){
var vec__15420 = cljs.core._nth(c__5478__auto____$1,i__15418);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15420,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15420,(1),null);
cljs.core.chunk_append(b__15419,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"background","background",-863952629),hex,new cljs.core.Keyword(null,"width","width",-384071477),"20px",new cljs.core.Keyword(null,"height","height",1025178622),"20px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"2px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #475569",new cljs.core.Keyword(null,"cursor","cursor",1011937484),"help"], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)));

var G__15470 = (i__15418 + (1));
i__15418 = G__15470;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15419),valoric$workbench$tokens_palette_panel_$_iter__15409_$_iter__15416(cljs.core.chunk_rest(s__15417__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15419),null);
}
} else {
var vec__15423 = cljs.core.first(s__15417__$2);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15423,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15423,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"background","background",-863952629),hex,new cljs.core.Keyword(null,"width","width",-384071477),"20px",new cljs.core.Keyword(null,"height","height",1025178622),"20px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"2px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #475569",new cljs.core.Keyword(null,"cursor","cursor",1011937484),"help"], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)),valoric$workbench$tokens_palette_panel_$_iter__15409_$_iter__15416(cljs.core.rest(s__15417__$2)));
}
} else {
return null;
}
break;
}
});})(i__15411,vec__15413,ramp,step_map,c__5478__auto__,size__5479__auto__,b__15412,s__15410__$2,temp__5804__auto__,tks,colors))
,null,null));
});})(i__15411,vec__15413,ramp,step_map,c__5478__auto__,size__5479__auto__,b__15412,s__15410__$2,temp__5804__auto__,tks,colors))
;
return iter__5480__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.key,step_map));
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ramp], null)));

var G__15471 = (i__15411 + (1));
i__15411 = G__15471;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15412),valoric$workbench$tokens_palette_panel_$_iter__15409(cljs.core.chunk_rest(s__15410__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15412),null);
}
} else {
var vec__15426 = cljs.core.first(s__15410__$2);
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15426,(0),null);
var step_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15426,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"background","background",-863952629),"#0f172a",new cljs.core.Keyword(null,"padding","padding",1660304693),"8px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"4px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #334155"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"color","color",1011675173),"#f8fafc",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"600",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"12px",new cljs.core.Keyword(null,"text-transform","text-transform",1685000676),"uppercase"], null)], null),ramp], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-wrap","flex-wrap",455413707),"wrap",new cljs.core.Keyword(null,"gap","gap",80255254),"4px",new cljs.core.Keyword(null,"margin-top","margin-top",392161226),"6px"], null)], null),(function (){var iter__5480__auto__ = ((function (vec__15426,ramp,step_map,s__15410__$2,temp__5804__auto__,tks,colors){
return (function valoric$workbench$tokens_palette_panel_$_iter__15409_$_iter__15429(s__15430){
return (new cljs.core.LazySeq(null,(function (){
var s__15430__$1 = s__15430;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__15430__$1);
if(temp__5804__auto____$1){
var s__15430__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__15430__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15430__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15432 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15431 = (0);
while(true){
if((i__15431 < size__5479__auto__)){
var vec__15433 = cljs.core._nth(c__5478__auto__,i__15431);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15433,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15433,(1),null);
cljs.core.chunk_append(b__15432,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"background","background",-863952629),hex,new cljs.core.Keyword(null,"width","width",-384071477),"20px",new cljs.core.Keyword(null,"height","height",1025178622),"20px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"2px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #475569",new cljs.core.Keyword(null,"cursor","cursor",1011937484),"help"], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)));

var G__15472 = (i__15431 + (1));
i__15431 = G__15472;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15432),valoric$workbench$tokens_palette_panel_$_iter__15409_$_iter__15429(cljs.core.chunk_rest(s__15430__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15432),null);
}
} else {
var vec__15436 = cljs.core.first(s__15430__$2);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15436,(0),null);
var hex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15436,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(hex)].join(''),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"background","background",-863952629),hex,new cljs.core.Keyword(null,"width","width",-384071477),"20px",new cljs.core.Keyword(null,"height","height",1025178622),"20px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"2px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #475569",new cljs.core.Keyword(null,"cursor","cursor",1011937484),"help"], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),step], null)),valoric$workbench$tokens_palette_panel_$_iter__15409_$_iter__15429(cljs.core.rest(s__15430__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(vec__15426,ramp,step_map,s__15410__$2,temp__5804__auto__,tks,colors))
;
return iter__5480__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.key,step_map));
})()], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),ramp], null)),valoric$workbench$tokens_palette_panel_$_iter__15409(cljs.core.rest(s__15410__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(colors);
})()], null)], null);
});
valoric.workbench.view_json_panel = (function valoric$workbench$view_json_panel(){
var rt = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"background","background",-863952629),"#1e293b",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"8px",new cljs.core.Keyword(null,"padding","padding",1660304693),"16px",new cljs.core.Keyword(null,"margin-top","margin-top",392161226),"16px",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #334155"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"margin","margin",-995903681),"0 0 12px 0",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"16px",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"600",new cljs.core.Keyword(null,"color","color",1011675173),"#f8fafc"], null)], null),"5. Serialized View (D77 Frame)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre","pre",2118456869),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"white-space","white-space",-707351930),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"padding","padding",1660304693),new cljs.core.Keyword(null,"overflow-x","overflow-x",-26547754),new cljs.core.Keyword(null,"border","border",1444987323),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),new cljs.core.Keyword(null,"margin","margin",-995903681)],["#cbd5e1","pre-wrap","11px","#0f172a","12px","auto","1px solid #334155","4px",(0)])], null),(cljs.core.truth_(rt)?(function (){var view_json = valoric.kernel.render_view(rt);
var parsed = JSON.parse(view_json);
return JSON.stringify(parsed,null,(2));
})():"No view serializable")], null)], null);
});
valoric.workbench.phase_color = (function valoric$workbench$phase_color(phase){
var G__15439 = phase;
var G__15439__$1 = (((G__15439 instanceof cljs.core.Keyword))?G__15439.fqn:null);
switch (G__15439__$1) {
case "ready":
return "#10b981";

break;
case "busy":
return "#38bdf8";

break;
case "refusal":
return "#f59e0b";

break;
default:
return "#f59e0b";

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
valoric.workbench.canvas_container = (function valoric$workbench$canvas_container(){
var rt = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var doc_name = new cljs.core.Keyword(null,"selected-doc","selected-doc",-814499086).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var phase = new cljs.core.Keyword(null,"phase","phase",575722892).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var refusal = new cljs.core.Keyword(null,"refusal","refusal",-44985842).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var evs = new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
var last_id = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(cljs.core.peek(evs));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"box-shadow","box-shadow",1600206755),new cljs.core.Keyword(null,"min-height","min-height",398480837),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"flex","flex",-1425124628),new cljs.core.Keyword(null,"padding","padding",1660304693),new cljs.core.Keyword(null,"display","display",242065432),new cljs.core.Keyword(null,"border","border",1444987323),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438)],["inset 0 2px 8px rgba(0,0,0,0.5)","500px","#090d16","1","24px","flex","1px solid #334155","12px","column"])], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),"space-between",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"1px solid #1e293b",new cljs.core.Keyword(null,"padding-bottom","padding-bottom",-1899795591),"12px",new cljs.core.Keyword(null,"margin-bottom","margin-bottom",388334941),"20px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"margin","margin",-995903681),(0),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"20px",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"700",new cljs.core.Keyword(null,"color","color",1011675173),"#ffffff"], null)], null),"Interactive Canvas"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"color","color",1011675173),"#64748b",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"12px"], null)], null),["Rendering creation: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(doc_name),".edn \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db)))].join('')], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"gap","gap",80255254),"12px"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"gap","gap",80255254),"8px"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"width","width",-384071477),"8px",new cljs.core.Keyword(null,"height","height",1025178622),"8px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"50%",new cljs.core.Keyword(null,"background-color","background-color",570434026),valoric.workbench.phase_color(phase)], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"color","color",1011675173),valoric.workbench.phase_color(phase),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"12px",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"600",new cljs.core.Keyword(null,"text-transform","text-transform",1685000676),"uppercase"], null)], null),(function (){var G__15440 = phase;
var G__15440__$1 = (((G__15440 instanceof cljs.core.Keyword))?G__15440.fqn:null);
switch (G__15440__$1) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__15440__$1)].join('')));

}
})()], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"11px",new cljs.core.Keyword(null,"color","color",1011675173),"#64748b"], null)], null),["ledger rev ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(evs)),(cljs.core.truth_(last_id)?[" \u00B7 ",cljs.core.name(new cljs.core.Keyword(null,"who","who",-235935040).cljs$core$IFn$_invoke$arity$1(cljs.core.peek(evs)))," \u00B7 ",valoric.workbench.id_prefix(last_id),"\u2026"].join(''):null)].join('')], null)], null),(cljs.core.truth_((function (){var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(phase,new cljs.core.Keyword(null,"refusal","refusal",-44985842));
if(and__5000__auto__){
return refusal;
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"margin-top","margin-top",392161226),"12px",new cljs.core.Keyword(null,"background","background",-863952629),"rgba(245,158,11,0.12)",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #f59e0b",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"6px",new cljs.core.Keyword(null,"padding","padding",1660304693),"10px 14px",new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),"space-between",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center"], null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"13px",new cljs.core.Keyword(null,"color","color",1011675173),"#fbbf24"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"strong","strong",269529000),"Refused"], null)," \u2014 ",new cljs.core.Keyword(null,"msg","msg",-1386103444).cljs$core$IFn$_invoke$arity$1(refusal),(cljs.core.truth_(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(refusal))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace",new cljs.core.Keyword(null,"color","color",1011675173),"#f59e0b"], null)], null),[" at ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(refusal))].join('')], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return valoric.workbench.dispatch_BANG_(new cljs.core.Keyword("refusal","dismiss","refusal/dismiss",1489726821),null);
}),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"background","background",-863952629),"transparent",new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #f59e0b",new cljs.core.Keyword(null,"color","color",1011675173),"#fbbf24",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"4px",new cljs.core.Keyword(null,"padding","padding",1660304693),"4px 10px",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"12px",new cljs.core.Keyword(null,"cursor","cursor",1011937484),"pointer"], null)], null),"Dismiss"], null)], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"align-items","align-items",-267946462),new cljs.core.Keyword(null,"box-shadow","box-shadow",1600206755),new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"flex","flex",-1425124628),new cljs.core.Keyword(null,"padding","padding",1660304693),new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),new cljs.core.Keyword(null,"display","display",242065432),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438)],["center","0 4px 12px rgba(0,0,0,0.25)",(function (){var or__5002__auto__ = valoric.workbench.resolve_color("ink-100");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "#000000";
}
})(),(function (){var or__5002__auto__ = valoric.workbench.resolve_color("paper-0");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "#ffffff";
}
})(),"1","24px","center","flex","8px","column"])], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(phase,new cljs.core.Keyword(null,"busy","busy",-328286801)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"color","color",1011675173),"#64748b",new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace"], null)], null),"loading ledger\u2026"], null):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(phase,new cljs.core.Keyword(null,"boot","boot",2007860585)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"color","color",1011675173),"#64748b",new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace"], null)], null),"booting\u2026"], null):(cljs.core.truth_(rt)?(function (){var root = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.render_node,valoric.workbench.db,rt,root], null);
})():new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"color","color",1011675173),"#64748b"], null)], null),"Initializing canvas..."], null)
)))], null)], null);
});
valoric.workbench.test_mode_QMARK_ = (function valoric$workbench$test_mode_QMARK_(){
var params = (new URLSearchParams(window.location.search));
return params.has("test");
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
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(logs_atom,cljs.core.conj,"E2E: Cleared database.");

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
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"e2e-panel",new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"background","background",-863952629),"#0f172a",new cljs.core.Keyword(null,"border","border",1444987323),["2px solid ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__15442 = status;
switch (G__15442) {
case "PASSED":
return "#10b981";

break;
case "FAILED":
return "#ef4444";

break;
default:
return "#f59e0b";

}
})())].join(''),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"8px",new cljs.core.Keyword(null,"padding","padding",1660304693),"16px",new cljs.core.Keyword(null,"margin-bottom","margin-bottom",388334941),"24px"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"margin","margin",-995903681),"0 0 8px 0",new cljs.core.Keyword(null,"color","color",1011675173),"#f8fafc",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"18px"], null)], null),"E2E Integration Test: ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),"e2e-status",new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"color","color",1011675173),(function (){var G__15443 = status;
switch (G__15443) {
case "PASSED":
return "#10b981";

break;
case "FAILED":
return "#ef4444";

break;
default:
return "#f59e0b";

}
})()], null)], null),status], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace",new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"13px",new cljs.core.Keyword(null,"color","color",1011675173),"#94a3b8",new cljs.core.Keyword(null,"max-height","max-height",-612563804),"150px",new cljs.core.Keyword(null,"overflow-y","overflow-y",-1436589285),"auto"], null)], null),(function (){var iter__5480__auto__ = (function valoric$workbench$e2e_test_panel_$_iter__15444(s__15445){
return (new cljs.core.LazySeq(null,(function (){
var s__15445__$1 = s__15445;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__15445__$1);
if(temp__5804__auto__){
var s__15445__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__15445__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__15445__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__15447 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__15446 = (0);
while(true){
if((i__15446 < size__5479__auto__)){
var vec__15448 = cljs.core._nth(c__5478__auto__,i__15446);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15448,(0),null);
var log = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15448,(1),null);
cljs.core.chunk_append(b__15447,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),log], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)));

var G__15477 = (i__15446 + (1));
i__15446 = G__15477;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__15447),valoric$workbench$e2e_test_panel_$_iter__15444(cljs.core.chunk_rest(s__15445__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__15447),null);
}
} else {
var vec__15451 = cljs.core.first(s__15445__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15451,(0),null);
var log = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15451,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),log], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),idx], null)),valoric$workbench$e2e_test_panel_$_iter__15444(cljs.core.rest(s__15445__$2)));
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
valoric.workbench.main_view = (function valoric$workbench$main_view(){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"max-width","max-width",-1939924051),"1400px",new cljs.core.Keyword(null,"margin","margin",-995903681),"0 auto",new cljs.core.Keyword(null,"padding","padding",1660304693),"24px"], null)], null),(cljs.core.truth_(valoric.workbench.test_mode_QMARK_())?(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"e2e","e2e",-982626680).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
if(cljs.core.truth_(temp__5804__auto__)){
var test_state = temp__5804__auto__;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.e2e_test_panel,test_state], null);
} else {
return null;
}
})():null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"header","header",119441134),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),"space-between",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"1px solid #1e293b",new cljs.core.Keyword(null,"padding-bottom","padding-bottom",-1899795591),"16px",new cljs.core.Keyword(null,"margin-bottom","margin-bottom",388334941),"24px"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"gap","gap",80255254),"12px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"align-items","align-items",-267946462),new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),new cljs.core.Keyword(null,"width","width",-384071477),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),new cljs.core.Keyword(null,"display","display",242065432),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),new cljs.core.Keyword(null,"height","height",1025178622)],["center","#ffffff","18px","800","32px","linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)","center","flex","8px","32px"])], null),"V"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"margin","margin",-995903681),(0),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"24px",new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"700",new cljs.core.Keyword(null,"letter-spacing","letter-spacing",-948993767),"-0.03em",new cljs.core.Keyword(null,"background","background",-863952629),"linear-gradient(to right, #ffffff, #94a3b8)",new cljs.core.Keyword(null,"-webkit-background-clip","-webkit-background-clip",1468069291),"text",new cljs.core.Keyword(null,"-webkit-text-fill-color","-webkit-text-fill-color",-2105513392),"transparent"], null)], null),"Valoric Lisp Workbench"], null)], null),(function (){var parity_ok_QMARK_ = new cljs.core.Keyword(null,"parity-ok?","parity-ok?",-1431828688).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(valoric.workbench.db));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"gap","gap",80255254),"6px"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"width","width",-384071477),"6px",new cljs.core.Keyword(null,"height","height",1025178622),"6px",new cljs.core.Keyword(null,"border-radius","border-radius",419594011),"50%",new cljs.core.Keyword(null,"background-color","background-color",570434026),(cljs.core.truth_(parity_ok_QMARK_)?"#10b981":"#ef4444")], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"color","color",1011675173),(cljs.core.truth_(parity_ok_QMARK_)?"#10b981":"#ef4444"),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),"13px",new cljs.core.Keyword(null,"font-family","font-family",-667419874),"monospace"], null)], null),(cljs.core.truth_(parity_ok_QMARK_)?"repl == node == browser parity: green":"repl == node == browser parity: failed")], null)], null);
})()], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"gap","gap",80255254),"24px",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"flex-start"], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),"340px",new cljs.core.Keyword(null,"flex-shrink","flex-shrink",1481146383),"0"], null)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.doc_selector_panel], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.cell_inspector_panel], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.log_timeline_panel], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"flex","flex",-1425124628),"1",new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column"], null)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.canvas_container], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"gap","gap",80255254),"24px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"flex","flex",-1425124628),"1"], null)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.tokens_palette_panel], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"flex","flex",-1425124628),"1.5"], null)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.view_json_panel], null)], null)], null)], null)], null)], null);
});
valoric.workbench.verify_parity = (function valoric$workbench$verify_parity(){
var corp = valoric.ds.corpus();
return cljs.core.every_QMARK_((function (p__15454){
var vec__15455 = p__15454;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15455,(0),null);
var doc = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15455,(1),null);
var rt = valoric.kernel.init(doc);
var h = valoric.kernel.get_state_hash(rt);
var exp = cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.kernel.expected_hashes,n);
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(exp,h);
}),corp);
});
valoric.workbench.init = (function valoric$workbench$init(){
var corpus_map = valoric.ds.corpus();
var initial_doc = "tracker";
var parity_ok_QMARK_ = valoric.workbench.verify_parity();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"doc-map","doc-map",1079722851),corpus_map,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"parity-ok?","parity-ok?",-1431828688),parity_ok_QMARK_,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"boot","boot",2007860585),new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"status","status",-1997798413),((parity_ok_QMARK_)?"parity verified \u2014 booting":"parity FAILED \u2014 booting"),new cljs.core.Keyword(null,"logs","logs",1068148008),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["Initializing Valoric workbench...",((parity_ok_QMARK_)?"\u2713 REPL == Node == Browser Parity verified successfully (21/21 docs)":"\u2717 WARNING: REPL == Node == Browser Parity failed! Check console.")], null)], 0));

if(cljs.core.truth_(valoric.workbench.test_mode_QMARK_())){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(valoric.workbench.db,cljs.core.assoc,new cljs.core.Keyword(null,"e2e","e2e",-982626680),valoric.workbench.run_e2e_test());
} else {
}

reagent.dom.render.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.workbench.main_view], null),document.getElementById("app"));

(window.vwb = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"dispatch!","dispatch!",-1927281664),valoric.workbench.dispatch_BANG_,new cljs.core.Keyword(null,"db","db",993250759),valoric.workbench.db], null));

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
});

//# sourceMappingURL=valoric.workbench.js.map
