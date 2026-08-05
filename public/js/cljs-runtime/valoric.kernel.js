goog.provide('valoric.kernel');
valoric.kernel.ir_version = (1);
valoric.kernel.node_kinds = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 9, [new cljs.core.Keyword(null,"each","each",940016129),null,new cljs.core.Keyword(null,"txt","txt",626843688),null,new cljs.core.Keyword(null,"grid","grid",402978600),null,new cljs.core.Keyword(null,"col","col",-1959363084),null,new cljs.core.Keyword(null,"input","input",556931961),null,new cljs.core.Keyword(null,"btn","btn",1978294651),null,new cljs.core.Keyword(null,"screens","screens",-1375990980),null,new cljs.core.Keyword(null,"img","img",1442687358),null,new cljs.core.Keyword(null,"row","row",-570139521),null], null), null);
valoric.kernel.action_data = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"hide","hide",-596913169),null,new cljs.core.Keyword(null,"set","set",304602554),null,new cljs.core.Keyword(null,"nav","nav",719540477),null,new cljs.core.Keyword(null,"goto","goto",80149757),null,new cljs.core.Keyword(null,"press","press",-1963096513),null,new cljs.core.Keyword(null,"show","show",-576705889),null], null), null);
valoric.kernel.types = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"int","int",-1741416922),null,new cljs.core.Keyword(null,"float","float",-1732389368),null,new cljs.core.Keyword(null,"str","str",1089608819),null,new cljs.core.Keyword(null,"bool","bool",1444635321),null], null), null);
valoric.kernel.prop_names = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 19, [new cljs.core.Keyword(null,"motion","motion",36831425),null,new cljs.core.Keyword(null,"align","align",1964212802),null,new cljs.core.Keyword(null,"stroke","stroke",1741823555),null,new cljs.core.Keyword(null,"wrap","wrap",851669987),null,new cljs.core.Keyword(null,"color","color",1011675173),null,new cljs.core.Keyword(null,"justify","justify",-722524056),null,new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"pos","pos",-864607220),null,new cljs.core.Keyword(null,"radius","radius",-2073122258),null,new cljs.core.Keyword(null,"measure","measure",-1857519826),null,new cljs.core.Keyword(null,"font","font",-1506159249),null,new cljs.core.Keyword(null,"hide","hide",-596913169),null,new cljs.core.Keyword(null,"pad","pad",-36734541),null,new cljs.core.Keyword(null,"weight","weight",-1262796205),null,new cljs.core.Keyword(null,"h","h",1109658740),null,new cljs.core.Keyword(null,"gap","gap",80255254),null,new cljs.core.Keyword(null,"shadow","shadow",873231803),null,new cljs.core.Keyword(null,"bg","bg",-206688421),null,new cljs.core.Keyword(null,"track","track",195787487),null], null), null);
valoric.kernel.INT_MAX = (2147483647);
valoric.kernel.INT_MIN = (-2147483648);






























valoric.kernel.clamp = (function valoric$kernel$clamp(n){
if((n >= valoric.kernel.INT_MAX)){
return valoric.kernel.INT_MAX;
} else {
if((n <= valoric.kernel.INT_MIN)){
return valoric.kernel.INT_MIN;
} else {
return cljs.core.long$(n);

}
}
});
valoric.kernel.escape_json_str = (function valoric$kernel$escape_json_str(s){
var res = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,c){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(acc),cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__12741 = c;
switch (G__12741) {
case "\"":
return "\\\"";

break;
case "\\":
return "\\\\";

break;
case "\n":
return "\\n";

break;
case "\r":
return "\\r";

break;
case "\t":
return "\\t";

break;
default:
return c;

}
})())].join('');
}),"",s);
return res;
});
valoric.kernel.to_json_str = (function valoric$kernel$to_json_str(val){
if((val == null)){
return "null";
} else {
if(typeof val === 'string'){
return ["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.escape_json_str(val)),"\""].join('');
} else {
if(cljs.core.integer_QMARK_(val)){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(val);
} else {
if(typeof val === 'number'){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(val);
} else {
if(cljs.core.boolean_QMARK_(val)){
if(val){
return "true";
} else {
return "false";
}
} else {
if(cljs.core.map_QMARK_(val)){
var sorted_keys = cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (k){
if((k instanceof cljs.core.Keyword)){
return cljs.core.name(k);
} else {
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(k);
}
}),cljs.core.keys(val)));
var pairs = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (k){
var orig_key = ((cljs.core.contains_QMARK_(val,k))?k:cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(k));
return ["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.escape_json_str(k)),"\":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__12743 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(val,orig_key);
return (valoric.kernel.to_json_str.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.to_json_str.cljs$core$IFn$_invoke$arity$1(G__12743) : valoric.kernel.to_json_str.call(null,G__12743));
})())].join('');
}),sorted_keys);
return ["{",clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",pairs),"}"].join('');
} else {
if(cljs.core.coll_QMARK_(val)){
return ["[",clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",cljs.core.map.cljs$core$IFn$_invoke$arity$2(valoric.kernel.to_json_str,val)),"]"].join('');
} else {
return "null";

}
}
}
}
}
}
}
});
valoric.kernel.refuse = (function valoric$kernel$refuse(path,msg){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("refusal",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null));
});
valoric.kernel.ty_name = (function valoric$kernel$ty_name(t){
if(cljs.core.map_QMARK_(t)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"t");
} else {
return t;
}
});
valoric.kernel.eq_ty = (function valoric$kernel$eq_ty(a,b){
if(((typeof a === 'string') && (typeof b === 'string'))){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b);
} else {
if(((cljs.core.map_QMARK_(a)) && (((cljs.core.map_QMARK_(b)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"t"))))))){
var G__12746 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t");
switch (G__12746) {
case "list":
var G__12747 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"of");
var G__12748 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"of");
return (valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2(G__12747,G__12748) : valoric.kernel.eq_ty.call(null,G__12747,G__12748));

break;
case "rec":
var fa = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__12744_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__12744_SHARP_,"name");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"fields"));
var fb = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__12745_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__12745_SHARP_,"name");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"fields"));
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(fa),cljs.core.count(fb))) && (cljs.core.every_QMARK_(cljs.core.true_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (x,y){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"name"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"name"));
if(and__5000__auto____$1){
var G__12749 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"ty");
var G__12750 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"ty");
return (valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2(G__12749,G__12750) : valoric.kernel.eq_ty.call(null,G__12749,G__12750));
} else {
return and__5000__auto____$1;
}
}),fa,fb))));

break;
default:
return false;

}
} else {
return false;

}
}
});
valoric.kernel.ty_of_val = (function valoric$kernel$ty_of_val(v){
if(cljs.core.integer_QMARK_(v)){
return "int";
} else {
if(typeof v === 'string'){
return "str";
} else {
if(cljs.core.boolean_QMARK_(v)){
return "bool";
} else {
if(cljs.core.map_QMARK_(v)){
var G__12752 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t");
switch (G__12752) {
case "list":
return new cljs.core.PersistentArrayMap(null, 2, ["t","list","of",cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of")], null);

break;
case "rec":
return new cljs.core.PersistentArrayMap(null, 2, ["t","rec","fields",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (f){
return new cljs.core.PersistentArrayMap(null, 2, ["name",cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),"ty",(function (){var G__12753 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v");
return (valoric.kernel.ty_of_val.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.ty_of_val.cljs$core$IFn$_invoke$arity$1(G__12753) : valoric.kernel.ty_of_val.call(null,G__12753));
})()], null);
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__12751_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__12751_SHARP_,"k");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields")))], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__12752)].join('')));

}
} else {
return null;
}
}
}
}
});
valoric.kernel.item_key = (function valoric$kernel$item_key(v){
if(((cljs.core.map_QMARK_(v)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t"),"rec")))){
return cljs.core.some((function (f){
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),"key")) && (typeof cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v") === 'string'))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v");
} else {
return null;
}
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields"));
} else {
return null;
}
});
valoric.kernel.zero = (function valoric$kernel$zero(t){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(t,"int")){
return (0);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(t,"str")){
return "";
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(t,"bool")){
return false;
} else {
if(((cljs.core.map_QMARK_(t)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"t"),"list")))){
return new cljs.core.PersistentArrayMap(null, 3, ["t","list","of",cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"of"),"items",cljs.core.PersistentVector.EMPTY], null);
} else {
if(((cljs.core.map_QMARK_(t)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"t"),"rec")))){
return new cljs.core.PersistentArrayMap(null, 2, ["t","rec","fields",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (fd){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["FD:",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fd], 0)),"TY:",cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"ty")], 0));

return new cljs.core.PersistentArrayMap(null, 2, ["k",cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"name"),"v",(function (){var G__12754 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"ty");
return (valoric.kernel.zero.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.zero.cljs$core$IFn$_invoke$arity$1(G__12754) : valoric.kernel.zero.call(null,G__12754));
})()], null);
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"fields"))], null);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("unknown type in zero",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"t","t",-1397832519),t], null));

}
}
}
}
}
});
valoric.kernel.eq_val = (function valoric$kernel$eq_val(a,b){
if(((cljs.core.integer_QMARK_(a)) && (cljs.core.integer_QMARK_(b)))){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b);
} else {
if(((typeof a === 'string') && (typeof b === 'string'))){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b);
} else {
if(((cljs.core.boolean_QMARK_(a)) && (cljs.core.boolean_QMARK_(b)))){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b);
} else {
if(((cljs.core.map_QMARK_(a)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t"),"list")) && (((cljs.core.map_QMARK_(b)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"t"),"list")))))))){
var items_a = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"items");
var items_b = cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"items");
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(items_a),cljs.core.count(items_b))) && (cljs.core.every_QMARK_(cljs.core.true_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$3(valoric.kernel.eq_val,items_a,items_b))));
} else {
if(((cljs.core.map_QMARK_(a)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t"),"rec")) && (((cljs.core.map_QMARK_(b)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"t"),"rec")))))))){
var fa = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (f){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v")], null);
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"fields")));
var fb = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (f){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v")], null);
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"fields")));
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.keys(fa)),cljs.core.set(cljs.core.keys(fb)))) && (cljs.core.every_QMARK_((function (k){
var G__12755 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fa,k);
var G__12756 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fb,k);
return (valoric.kernel.eq_val.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_val.cljs$core$IFn$_invoke$arity$2(G__12755,G__12756) : valoric.kernel.eq_val.call(null,G__12755,G__12756));
}),cljs.core.keys(fa))));
} else {
return false;

}
}
}
}
}
});
valoric.kernel.field_of = (function valoric$kernel$field_of(v,name){
if(((cljs.core.map_QMARK_(v)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t"),"rec")))){
return cljs.core.some((function (f){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),name)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v");
} else {
return null;
}
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields"));
} else {
return null;
}
});
valoric.kernel.val_rank = (function valoric$kernel$val_rank(v){
if((v == null)){
return (0);
} else {
if(cljs.core.boolean_QMARK_(v)){
return (1);
} else {
if(cljs.core.integer_QMARK_(v)){
return (2);
} else {
if(typeof v === 'string'){
return (3);
} else {
if(((cljs.core.map_QMARK_(v)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t"),"list")))){
return (4);
} else {
if(((cljs.core.map_QMARK_(v)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t"),"rec")))){
return (5);
} else {
return (6);

}
}
}
}
}
}
});
valoric.kernel.cmp_val = (function valoric$kernel$cmp_val(a,b){
var ra = valoric.kernel.val_rank(a);
var rb = valoric.kernel.val_rank(b);
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ra,rb)))){
if((ra < rb)){
return (-1);
} else {
return (1);
}
} else {
if(cljs.core.boolean_QMARK_(a)){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b)){
return (0);
} else {
if(a){
return (1);
} else {
return (-1);
}
}
} else {
if(cljs.core.integer_QMARK_(a)){
return cljs.core.compare(a,b);
} else {
if(typeof a === 'string'){
return cljs.core.compare(a,b);
} else {
return (0);

}
}
}
}
});
valoric.kernel.sort_items = (function valoric$kernel$sort_items(items,field,dir){
var seats = cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,item){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"idx","idx",1053688473),idx,new cljs.core.Keyword(null,"v","v",21465059),item], null);
}),items);
var cmp = (function (a,b){
var va = valoric.kernel.field_of(new cljs.core.Keyword(null,"v","v",21465059).cljs$core$IFn$_invoke$arity$1(a),field);
var vb = valoric.kernel.field_of(new cljs.core.Keyword(null,"v","v",21465059).cljs$core$IFn$_invoke$arity$1(b),field);
var c = valoric.kernel.cmp_val(va,vb);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(c,(0))){
return cljs.core.compare(new cljs.core.Keyword(null,"idx","idx",1053688473).cljs$core$IFn$_invoke$arity$1(a),new cljs.core.Keyword(null,"idx","idx",1053688473).cljs$core$IFn$_invoke$arity$1(b));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(dir,"up")){
return c;
} else {
return (- c);
}
}
});
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"v","v",21465059),cljs.core.sort.cljs$core$IFn$_invoke$arity$2(cmp,seats));
});
valoric.kernel.read_int = (function valoric$kernel$read_int(s){
if((((s == null)) || (cljs.core.empty_QMARK_(s)))){
return (0);
} else {
var neg = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(s,(0)),"-");
var start = ((neg)?(1):(0));
if((start >= cljs.core.count(s))){
return (0);
} else {
var i = start;
var n = 0.0;
while(true){
if((i < cljs.core.count(s))){
var c = s.charCodeAt(i);
if((((c < (48))) || ((c > (57))))){
return (0);
} else {
var next_n = (((n < 4.294967296E9))?((n * (10)) + (c - (48))):n);
var G__13075 = (i + (1));
var G__13076 = next_n;
i = G__13075;
n = G__13076;
continue;
}
} else {
return valoric.kernel.clamp(((neg)?(- n):n));
}
break;
}
}
}
});
valoric.kernel.bin = (function valoric$kernel$bin(op,l,r){
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,"+")) && (((typeof l === 'string') && (typeof r === 'string'))))){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(l),cljs.core.str.cljs$core$IFn$_invoke$arity$1(r)].join('');
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,"+")) && (((cljs.core.integer_QMARK_(l)) && (cljs.core.integer_QMARK_(r)))))){
return valoric.kernel.clamp((l + r));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,"-")) && (((cljs.core.integer_QMARK_(l)) && (cljs.core.integer_QMARK_(r)))))){
return valoric.kernel.clamp((l - r));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,"*")) && (((cljs.core.integer_QMARK_(l)) && (cljs.core.integer_QMARK_(r)))))){
return valoric.kernel.clamp((l * r));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,"/")) && (((cljs.core.integer_QMARK_(l)) && (cljs.core.integer_QMARK_(r)))))){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(r,(0))){
return (0);
} else {
return valoric.kernel.clamp(cljs.core.quot(l,r));
}
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,"%")) && (((cljs.core.integer_QMARK_(l)) && (cljs.core.integer_QMARK_(r)))))){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(r,(0))){
return (0);
} else {
return valoric.kernel.clamp(cljs.core.rem(l,r));
}
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("unknown op or bad types",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),op,new cljs.core.Keyword(null,"l","l",1395893423),l,new cljs.core.Keyword(null,"r","r",-471384190),r], null));

}
}
}
}
}
}
});
valoric.kernel.apply_fn = (function valoric$kernel$apply_fn(f,v){
if(typeof f === 'string'){
var G__12757 = f;
switch (G__12757) {
case "id-str":
return v;

break;
case "upper":
return v.toUpperCase();

break;
case "show-int":
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(v);

break;
case "show-bool":
if(cljs.core.truth_(v)){
return "true";
} else {
return "false";
}

break;
case "read-int":
return valoric.kernel.read_int(v);

break;
case "count":
return cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"items"));

break;
default:
throw (new Error(["No matching clause: ",G__12757].join('')));

}
} else {
var fn_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"fn");
var G__12758 = fn_name;
switch (G__12758) {
case "sort":
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"field");
var dir = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"dir");
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"items");
var el = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of");
return new cljs.core.PersistentArrayMap(null, 3, ["t","list","of",el,"items",valoric.kernel.sort_items(items,field,dir)], null);

break;
case "project":
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"field");
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"items");
var el = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of");
var field_type = cljs.core.some((function (fd){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"name"),field)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"ty");
} else {
return null;
}
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(el,"fields"));
return new cljs.core.PersistentArrayMap(null, 3, ["t","list","of",field_type,"items",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (item){
var got = valoric.kernel.field_of(item,field);
if((got == null)){
return valoric.kernel.zero(field_type);
} else {
return got;
}
}),items)], null);

break;
case "filter":
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("filter is evaluated in eval-expr",cljs.core.PersistentArrayMap.EMPTY);

break;
default:
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("unknown function",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"f","f",-1597136552),f], null));

}
}
});
valoric.kernel.eval_expr = (function valoric$kernel$eval_expr(x,cell_lookup,field_lookup){
if((!(cljs.core.map_QMARK_(x)))){
return x;
} else {
if(cljs.core.contains_QMARK_(x,"lit")){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"lit");
} else {
if(cljs.core.contains_QMARK_(x,"cell")){
var G__12759 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"cell");
return (cell_lookup.cljs$core$IFn$_invoke$arity$1 ? cell_lookup.cljs$core$IFn$_invoke$arity$1(G__12759) : cell_lookup.call(null,G__12759));
} else {
if(cljs.core.contains_QMARK_(x,"field")){
var G__12760 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"field");
return (field_lookup.cljs$core$IFn$_invoke$arity$1 ? field_lookup.cljs$core$IFn$_invoke$arity$1(G__12760) : field_lookup.call(null,G__12760));
} else {
if(cljs.core.contains_QMARK_(x,"op")){
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"op");
var l = (function (){var G__12761 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
var G__12762 = cell_lookup;
var G__12763 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__12761,G__12762,G__12763) : valoric.kernel.eval_expr.call(null,G__12761,G__12762,G__12763));
})();
var r = (function (){var G__12764 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
var G__12765 = cell_lookup;
var G__12766 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__12764,G__12765,G__12766) : valoric.kernel.eval_expr.call(null,G__12764,G__12765,G__12766));
})();
return valoric.kernel.bin(op,l,r);
} else {
if(cljs.core.contains_QMARK_(x,"fn")){
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"fn");
var of_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
if(((cljs.core.map_QMARK_(f)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"fn"),"filter")))){
var src_val = (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(of_expr,cell_lookup,field_lookup) : valoric.kernel.eval_expr.call(null,of_expr,cell_lookup,field_lookup));
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(src_val,"items");
var el = cljs.core.get.cljs$core$IFn$_invoke$arity$2(src_val,"of");
var field_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"field");
var to_val = (function (){var G__12767 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"to");
var G__12768 = cell_lookup;
var G__12769 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__12767,G__12768,G__12769) : valoric.kernel.eval_expr.call(null,G__12767,G__12768,G__12769));
})();
var filtered_items = cljs.core.filterv((function (item){
var got = valoric.kernel.field_of(item,field_name);
return (((!((got == null)))) && (valoric.kernel.eq_val(got,to_val)));
}),items);
return new cljs.core.PersistentArrayMap(null, 3, ["t","list","of",el,"items",filtered_items], null);
} else {
var of_val = (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(of_expr,cell_lookup,field_lookup) : valoric.kernel.eval_expr.call(null,of_expr,cell_lookup,field_lookup));
return valoric.kernel.apply_fn(f,of_val);
}
} else {
return null;
}
}
}
}
}
}
});
valoric.kernel.expr_cells = (function valoric$kernel$expr_cells(x){
if(cljs.core.contains_QMARK_(x,"lit")){
return cljs.core.PersistentVector.EMPTY;
} else {
if(cljs.core.contains_QMARK_(x,"field")){
return cljs.core.PersistentVector.EMPTY;
} else {
if(cljs.core.contains_QMARK_(x,"cell")){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"cell")], null);
} else {
if(cljs.core.contains_QMARK_(x,"op")){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__12770 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12770) : valoric.kernel.expr_cells.call(null,G__12770));
})(),(function (){var G__12771 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12771) : valoric.kernel.expr_cells.call(null,G__12771));
})());
} else {
if(cljs.core.contains_QMARK_(x,"fn")){
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"fn");
if(((cljs.core.map_QMARK_(f)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"fn"),"filter")))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__12772 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12772) : valoric.kernel.expr_cells.call(null,G__12772));
})(),(function (){var G__12773 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"to");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12773) : valoric.kernel.expr_cells.call(null,G__12773));
})());
} else {
var G__12774 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12774) : valoric.kernel.expr_cells.call(null,G__12774));
}
} else {
return null;
}
}
}
}
}
});
valoric.kernel.topo_order = (function valoric$kernel$topo_order(derived_from,derived_sources){
var in_degree = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,cid){
var srcs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(derived_sources,cid);
var deg = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__12775_SHARP_){
return cljs.core.contains_QMARK_(derived_from,p1__12775_SHARP_);
}),srcs));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,cid,deg);
}),cljs.core.PersistentArrayMap.EMPTY,cljs.core.keys(derived_from));
var queue = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__12776_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((0),cljs.core.get.cljs$core$IFn$_invoke$arity$2(in_degree,p1__12776_SHARP_));
}),cljs.core.keys(derived_from)));
var queue__$1 = queue;
var order = cljs.core.PersistentVector.EMPTY;
var in_deg = in_degree;
while(true){
if(cljs.core.empty_QMARK_(queue__$1)){
return order;
} else {
var cid = cljs.core.first(queue__$1);
var next_queue = cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(queue__$1,(1));
var vec__12784 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (queue__$1,order,in_deg,cid,next_queue,in_degree,queue){
return (function (p__12787,other){
var vec__12788 = p__12787;
var q = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12788,(0),null);
var idg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12788,(1),null);
var srcs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(derived_sources,other);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([cid]),srcs))){
var deg = (cljs.core.get.cljs$core$IFn$_invoke$arity$2(idg,other) - (1));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(deg,(0)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(q,other):q),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(idg,other,deg)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [q,idg], null);
}
});})(queue__$1,order,in_deg,cid,next_queue,in_degree,queue))
,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [next_queue,in_deg], null),cljs.core.keys(derived_from));
var next_queue_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12784,(0),null);
var next_in_deg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12784,(1),null);
var G__13079 = next_queue_SINGLEQUOTE_;
var G__13080 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(order,cid);
var G__13081 = next_in_deg;
queue__$1 = G__13079;
order = G__13080;
in_deg = G__13081;
continue;
}
break;
}
});
valoric.kernel.seat = (function valoric$kernel$seat(node_id,slot){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(node_id),"\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(slot)].join('');
});
valoric.kernel.seed = (function valoric$kernel$seed(kinds,paths,slots,n,path_str){
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"id");
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"k");
cljs.core._vreset_BANG_(kinds,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core._deref(kinds),nid,k));

cljs.core._vreset_BANG_(paths,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core._deref(paths),nid,path_str));

if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([k]),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["stack","each","grid","screen"], null)))){
var kids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var seq__12791 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(kids)));
var chunk__12792 = null;
var count__12793 = (0);
var i__12794 = (0);
while(true){
if((i__12794 < count__12793)){
var i = chunk__12792.cljs$core$IIndexed$_nth$arity$2(null,i__12794);
var G__12805_13082 = kinds;
var G__12806_13083 = paths;
var G__12807_13084 = slots;
var G__12808_13085 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(kids,i);
var G__12809_13086 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
(valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5(G__12805_13082,G__12806_13083,G__12807_13084,G__12808_13085,G__12809_13086) : valoric.kernel.seed.call(null,G__12805_13082,G__12806_13083,G__12807_13084,G__12808_13085,G__12809_13086));


var G__13087 = seq__12791;
var G__13088 = chunk__12792;
var G__13089 = count__12793;
var G__13090 = (i__12794 + (1));
seq__12791 = G__13087;
chunk__12792 = G__13088;
count__12793 = G__13089;
i__12794 = G__13090;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12791);
if(temp__5804__auto__){
var seq__12791__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12791__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__12791__$1);
var G__13092 = cljs.core.chunk_rest(seq__12791__$1);
var G__13093 = c__5525__auto__;
var G__13094 = cljs.core.count(c__5525__auto__);
var G__13095 = (0);
seq__12791 = G__13092;
chunk__12792 = G__13093;
count__12793 = G__13094;
i__12794 = G__13095;
continue;
} else {
var i = cljs.core.first(seq__12791__$1);
var G__12810_13096 = kinds;
var G__12811_13097 = paths;
var G__12812_13098 = slots;
var G__12813_13099 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(kids,i);
var G__12814_13100 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
(valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5(G__12810_13096,G__12811_13097,G__12812_13098,G__12813_13099,G__12814_13100) : valoric.kernel.seed.call(null,G__12810_13096,G__12811_13097,G__12812_13098,G__12813_13099,G__12814_13100));


var G__13101 = cljs.core.next(seq__12791__$1);
var G__13102 = null;
var G__13103 = (0);
var G__13104 = (0);
seq__12791 = G__13101;
chunk__12792 = G__13102;
count__12793 = G__13103;
i__12794 = G__13104;
continue;
}
} else {
return null;
}
}
break;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"text")){
return cljs.core._vreset_BANG_(slots,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core._deref(slots),valoric.kernel.seat(nid,"text"),cljs.core.get.cljs$core$IFn$_invoke$arity$3(n,"content","")));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"button")){
return cljs.core._vreset_BANG_(slots,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core._deref(slots),valoric.kernel.seat(nid,"label"),cljs.core.get.cljs$core$IFn$_invoke$arity$3(n,"label","")));
} else {
return null;

}
}
}
});
valoric.kernel.run_edges = (function valoric$kernel$run_edges(state,touched){
var due = cljs.core.set(touched);
var edges = new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(state);
var slots = cljs.core.volatile_BANG_(new cljs.core.Keyword(null,"slots","slots",276818598).cljs$core$IFn$_invoke$arity$1(state));
var evals = cljs.core.volatile_BANG_(new cljs.core.Keyword(null,"evals","evals",-1296313267).cljs$core$IFn$_invoke$arity$1(state));
var budget = new cljs.core.Keyword(null,"budget","budget",-405386281).cljs$core$IFn$_invoke$arity$1(state);
var seq__12815_13105 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__12816_13106 = null;
var count__12817_13107 = (0);
var i__12818_13108 = (0);
while(true){
if((i__12818_13108 < count__12817_13107)){
var i_13109 = chunk__12816_13106.cljs$core$IIndexed$_nth$arity$2(null,i__12818_13108);
if(cljs.core.contains_QMARK_(due,i_13109)){
var e_13111 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_13109);
var src_13112 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13111,"src");
if(((typeof src_13112 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_13112,".")))))){
var val_13113 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(state),src_13112);
var slot_val_13114 = valoric.kernel.apply_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13111,"fn"),val_13113);
var seat_id_13115 = valoric.kernel.seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13111,"dst"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13111,"slot"));
evals.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,(evals.cljs$core$IDeref$_deref$arity$1(null) + (1)));

if(cljs.core.truth_((function (){var and__5000__auto__ = budget;
if(cljs.core.truth_(and__5000__auto__)){
return (cljs.core.deref(evals) > budget);
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.refuse("eval","step budget exhausted");
} else {
}

slots.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(slots.cljs$core$IDeref$_deref$arity$1(null),seat_id_13115,slot_val_13114));
} else {
}
} else {
}


var G__13117 = seq__12815_13105;
var G__13118 = chunk__12816_13106;
var G__13119 = count__12817_13107;
var G__13120 = (i__12818_13108 + (1));
seq__12815_13105 = G__13117;
chunk__12816_13106 = G__13118;
count__12817_13107 = G__13119;
i__12818_13108 = G__13120;
continue;
} else {
var temp__5804__auto___13121 = cljs.core.seq(seq__12815_13105);
if(temp__5804__auto___13121){
var seq__12815_13122__$1 = temp__5804__auto___13121;
if(cljs.core.chunked_seq_QMARK_(seq__12815_13122__$1)){
var c__5525__auto___13123 = cljs.core.chunk_first(seq__12815_13122__$1);
var G__13124 = cljs.core.chunk_rest(seq__12815_13122__$1);
var G__13125 = c__5525__auto___13123;
var G__13126 = cljs.core.count(c__5525__auto___13123);
var G__13127 = (0);
seq__12815_13105 = G__13124;
chunk__12816_13106 = G__13125;
count__12817_13107 = G__13126;
i__12818_13108 = G__13127;
continue;
} else {
var i_13128 = cljs.core.first(seq__12815_13122__$1);
if(cljs.core.contains_QMARK_(due,i_13128)){
var e_13129 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_13128);
var src_13130 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13129,"src");
if(((typeof src_13130 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_13130,".")))))){
var val_13131 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(state),src_13130);
var slot_val_13132 = valoric.kernel.apply_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13129,"fn"),val_13131);
var seat_id_13133 = valoric.kernel.seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13129,"dst"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13129,"slot"));
evals.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,(evals.cljs$core$IDeref$_deref$arity$1(null) + (1)));

if(cljs.core.truth_((function (){var and__5000__auto__ = budget;
if(cljs.core.truth_(and__5000__auto__)){
return (cljs.core.deref(evals) > budget);
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.refuse("eval","step budget exhausted");
} else {
}

slots.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(slots.cljs$core$IDeref$_deref$arity$1(null),seat_id_13133,slot_val_13132));
} else {
}
} else {
}


var G__13134 = cljs.core.next(seq__12815_13122__$1);
var G__13135 = null;
var G__13136 = (0);
var G__13137 = (0);
seq__12815_13105 = G__13134;
chunk__12816_13106 = G__13135;
count__12817_13107 = G__13136;
i__12818_13108 = G__13137;
continue;
}
} else {
}
}
break;
}

return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(state,new cljs.core.Keyword(null,"slots","slots",276818598),cljs.core.deref(slots),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"evals","evals",-1296313267),cljs.core.deref(evals)], 0));
});
valoric.kernel.init = (function valoric$kernel$init(doc){
var cell_ty = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var cells = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var derived_from = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var derived_sources = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var derived_by_src = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var seq__12819_13138 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"cells"));
var chunk__12820_13139 = null;
var count__12821_13140 = (0);
var i__12822_13141 = (0);
while(true){
if((i__12822_13141 < count__12821_13140)){
var c_13142 = chunk__12820_13139.cljs$core$IIndexed$_nth$arity$2(null,i__12822_13141);
var cid_13143 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_13142,"id");
var cty_13144 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_13142,"ty");
cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_13143,cty_13144));

var temp__5802__auto___13145 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_13142,"from");
if(cljs.core.truth_(temp__5802__auto___13145)){
var from_13146 = temp__5802__auto___13145;
derived_from.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_from.cljs$core$IDeref$_deref$arity$1(null),cid_13143,from_13146));

var srcs_13147 = valoric.kernel.expr_cells(from_13146);
derived_sources.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_sources.cljs$core$IDeref$_deref$arity$1(null),cid_13143,srcs_13147));

cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_13143,valoric.kernel.zero(cty_13144)));

var seq__12831_13148 = cljs.core.seq(srcs_13147);
var chunk__12832_13149 = null;
var count__12833_13150 = (0);
var i__12834_13151 = (0);
while(true){
if((i__12834_13151 < count__12833_13150)){
var src_13152 = chunk__12832_13149.cljs$core$IIndexed$_nth$arity$2(null,i__12834_13151);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_13152,((function (seq__12831_13148,chunk__12832_13149,count__12833_13150,i__12834_13151,seq__12819_13138,chunk__12820_13139,count__12821_13140,i__12822_13141,src_13152,srcs_13147,from_13146,temp__5802__auto___13145,cid_13143,cty_13144,c_13142,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_13143);
});})(seq__12831_13148,chunk__12832_13149,count__12833_13150,i__12834_13151,seq__12819_13138,chunk__12820_13139,count__12821_13140,i__12822_13141,src_13152,srcs_13147,from_13146,temp__5802__auto___13145,cid_13143,cty_13144,c_13142,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__13153 = seq__12831_13148;
var G__13154 = chunk__12832_13149;
var G__13155 = count__12833_13150;
var G__13156 = (i__12834_13151 + (1));
seq__12831_13148 = G__13153;
chunk__12832_13149 = G__13154;
count__12833_13150 = G__13155;
i__12834_13151 = G__13156;
continue;
} else {
var temp__5804__auto___13157 = cljs.core.seq(seq__12831_13148);
if(temp__5804__auto___13157){
var seq__12831_13158__$1 = temp__5804__auto___13157;
if(cljs.core.chunked_seq_QMARK_(seq__12831_13158__$1)){
var c__5525__auto___13159 = cljs.core.chunk_first(seq__12831_13158__$1);
var G__13160 = cljs.core.chunk_rest(seq__12831_13158__$1);
var G__13161 = c__5525__auto___13159;
var G__13162 = cljs.core.count(c__5525__auto___13159);
var G__13163 = (0);
seq__12831_13148 = G__13160;
chunk__12832_13149 = G__13161;
count__12833_13150 = G__13162;
i__12834_13151 = G__13163;
continue;
} else {
var src_13164 = cljs.core.first(seq__12831_13158__$1);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_13164,((function (seq__12831_13148,chunk__12832_13149,count__12833_13150,i__12834_13151,seq__12819_13138,chunk__12820_13139,count__12821_13140,i__12822_13141,src_13164,seq__12831_13158__$1,temp__5804__auto___13157,srcs_13147,from_13146,temp__5802__auto___13145,cid_13143,cty_13144,c_13142,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_13143);
});})(seq__12831_13148,chunk__12832_13149,count__12833_13150,i__12834_13151,seq__12819_13138,chunk__12820_13139,count__12821_13140,i__12822_13141,src_13164,seq__12831_13158__$1,temp__5804__auto___13157,srcs_13147,from_13146,temp__5802__auto___13145,cid_13143,cty_13144,c_13142,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__13165 = cljs.core.next(seq__12831_13158__$1);
var G__13166 = null;
var G__13167 = (0);
var G__13168 = (0);
seq__12831_13148 = G__13165;
chunk__12832_13149 = G__13166;
count__12833_13150 = G__13167;
i__12834_13151 = G__13168;
continue;
}
} else {
}
}
break;
}
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_13143,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_13142,"init")));
}


var G__13169 = seq__12819_13138;
var G__13170 = chunk__12820_13139;
var G__13171 = count__12821_13140;
var G__13172 = (i__12822_13141 + (1));
seq__12819_13138 = G__13169;
chunk__12820_13139 = G__13170;
count__12821_13140 = G__13171;
i__12822_13141 = G__13172;
continue;
} else {
var temp__5804__auto___13173 = cljs.core.seq(seq__12819_13138);
if(temp__5804__auto___13173){
var seq__12819_13174__$1 = temp__5804__auto___13173;
if(cljs.core.chunked_seq_QMARK_(seq__12819_13174__$1)){
var c__5525__auto___13175 = cljs.core.chunk_first(seq__12819_13174__$1);
var G__13176 = cljs.core.chunk_rest(seq__12819_13174__$1);
var G__13177 = c__5525__auto___13175;
var G__13178 = cljs.core.count(c__5525__auto___13175);
var G__13179 = (0);
seq__12819_13138 = G__13176;
chunk__12820_13139 = G__13177;
count__12821_13140 = G__13178;
i__12822_13141 = G__13179;
continue;
} else {
var c_13180 = cljs.core.first(seq__12819_13174__$1);
var cid_13181 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_13180,"id");
var cty_13182 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_13180,"ty");
cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_13181,cty_13182));

var temp__5802__auto___13183 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_13180,"from");
if(cljs.core.truth_(temp__5802__auto___13183)){
var from_13184 = temp__5802__auto___13183;
derived_from.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_from.cljs$core$IDeref$_deref$arity$1(null),cid_13181,from_13184));

var srcs_13185 = valoric.kernel.expr_cells(from_13184);
derived_sources.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_sources.cljs$core$IDeref$_deref$arity$1(null),cid_13181,srcs_13185));

cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_13181,valoric.kernel.zero(cty_13182)));

var seq__12835_13186 = cljs.core.seq(srcs_13185);
var chunk__12836_13187 = null;
var count__12837_13188 = (0);
var i__12838_13189 = (0);
while(true){
if((i__12838_13189 < count__12837_13188)){
var src_13190 = chunk__12836_13187.cljs$core$IIndexed$_nth$arity$2(null,i__12838_13189);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_13190,((function (seq__12835_13186,chunk__12836_13187,count__12837_13188,i__12838_13189,seq__12819_13138,chunk__12820_13139,count__12821_13140,i__12822_13141,src_13190,srcs_13185,from_13184,temp__5802__auto___13183,cid_13181,cty_13182,c_13180,seq__12819_13174__$1,temp__5804__auto___13173,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_13181);
});})(seq__12835_13186,chunk__12836_13187,count__12837_13188,i__12838_13189,seq__12819_13138,chunk__12820_13139,count__12821_13140,i__12822_13141,src_13190,srcs_13185,from_13184,temp__5802__auto___13183,cid_13181,cty_13182,c_13180,seq__12819_13174__$1,temp__5804__auto___13173,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__13191 = seq__12835_13186;
var G__13192 = chunk__12836_13187;
var G__13193 = count__12837_13188;
var G__13194 = (i__12838_13189 + (1));
seq__12835_13186 = G__13191;
chunk__12836_13187 = G__13192;
count__12837_13188 = G__13193;
i__12838_13189 = G__13194;
continue;
} else {
var temp__5804__auto___13195__$1 = cljs.core.seq(seq__12835_13186);
if(temp__5804__auto___13195__$1){
var seq__12835_13196__$1 = temp__5804__auto___13195__$1;
if(cljs.core.chunked_seq_QMARK_(seq__12835_13196__$1)){
var c__5525__auto___13197 = cljs.core.chunk_first(seq__12835_13196__$1);
var G__13198 = cljs.core.chunk_rest(seq__12835_13196__$1);
var G__13199 = c__5525__auto___13197;
var G__13200 = cljs.core.count(c__5525__auto___13197);
var G__13201 = (0);
seq__12835_13186 = G__13198;
chunk__12836_13187 = G__13199;
count__12837_13188 = G__13200;
i__12838_13189 = G__13201;
continue;
} else {
var src_13202 = cljs.core.first(seq__12835_13196__$1);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_13202,((function (seq__12835_13186,chunk__12836_13187,count__12837_13188,i__12838_13189,seq__12819_13138,chunk__12820_13139,count__12821_13140,i__12822_13141,src_13202,seq__12835_13196__$1,temp__5804__auto___13195__$1,srcs_13185,from_13184,temp__5802__auto___13183,cid_13181,cty_13182,c_13180,seq__12819_13174__$1,temp__5804__auto___13173,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_13181);
});})(seq__12835_13186,chunk__12836_13187,count__12837_13188,i__12838_13189,seq__12819_13138,chunk__12820_13139,count__12821_13140,i__12822_13141,src_13202,seq__12835_13196__$1,temp__5804__auto___13195__$1,srcs_13185,from_13184,temp__5802__auto___13183,cid_13181,cty_13182,c_13180,seq__12819_13174__$1,temp__5804__auto___13173,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__13203 = cljs.core.next(seq__12835_13196__$1);
var G__13204 = null;
var G__13205 = (0);
var G__13206 = (0);
seq__12835_13186 = G__13203;
chunk__12836_13187 = G__13204;
count__12837_13188 = G__13205;
i__12838_13189 = G__13206;
continue;
}
} else {
}
}
break;
}
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_13181,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_13180,"init")));
}


var G__13207 = cljs.core.next(seq__12819_13174__$1);
var G__13208 = null;
var G__13209 = (0);
var G__13210 = (0);
seq__12819_13138 = G__13207;
chunk__12820_13139 = G__13208;
count__12821_13140 = G__13209;
i__12822_13141 = G__13210;
continue;
}
} else {
}
}
break;
}

var derived_order = valoric.kernel.topo_order(cljs.core.deref(derived_from),cljs.core.deref(derived_sources));
var _ = (function (){var seq__12839 = cljs.core.seq(derived_order);
var chunk__12840 = null;
var count__12841 = (0);
var i__12842 = (0);
while(true){
if((i__12842 < count__12841)){
var cid = chunk__12840.cljs$core$IIndexed$_nth$arity$2(null,i__12842);
var from_13211 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(derived_from),cid);
var val_13212 = valoric.kernel.eval_expr(from_13211,((function (seq__12839,chunk__12840,count__12841,i__12842,from_13211,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__12839,chunk__12840,count__12841,i__12842,from_13211,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
,((function (seq__12839,chunk__12840,count__12841,i__12842,from_13211,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__12839,chunk__12840,count__12841,i__12842,from_13211,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
);
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid,val_13212));


var G__13213 = seq__12839;
var G__13214 = chunk__12840;
var G__13215 = count__12841;
var G__13216 = (i__12842 + (1));
seq__12839 = G__13213;
chunk__12840 = G__13214;
count__12841 = G__13215;
i__12842 = G__13216;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12839);
if(temp__5804__auto__){
var seq__12839__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12839__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__12839__$1);
var G__13217 = cljs.core.chunk_rest(seq__12839__$1);
var G__13218 = c__5525__auto__;
var G__13219 = cljs.core.count(c__5525__auto__);
var G__13220 = (0);
seq__12839 = G__13217;
chunk__12840 = G__13218;
count__12841 = G__13219;
i__12842 = G__13220;
continue;
} else {
var cid = cljs.core.first(seq__12839__$1);
var from_13221 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(derived_from),cid);
var val_13222 = valoric.kernel.eval_expr(from_13221,((function (seq__12839,chunk__12840,count__12841,i__12842,from_13221,cid,seq__12839__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__12839,chunk__12840,count__12841,i__12842,from_13221,cid,seq__12839__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
,((function (seq__12839,chunk__12840,count__12841,i__12842,from_13221,cid,seq__12839__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__12839,chunk__12840,count__12841,i__12842,from_13221,cid,seq__12839__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
);
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid,val_13222));


var G__13224 = cljs.core.next(seq__12839__$1);
var G__13225 = null;
var G__13226 = (0);
var G__13227 = (0);
seq__12839 = G__13224;
chunk__12840 = G__13225;
count__12841 = G__13226;
i__12842 = G__13227;
continue;
}
} else {
return null;
}
}
break;
}
})();
var kinds = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var paths = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var slots = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var ___$1 = valoric.kernel.seed(kinds,paths,slots,cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),"root");
var edges = cljs.core.get.cljs$core$IFn$_invoke$arity$3(doc,"edges",cljs.core.PersistentVector.EMPTY);
var by_cell = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var ___$2 = (function (){var seq__12843 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__12844 = null;
var count__12845 = (0);
var i__12846 = (0);
while(true){
if((i__12846 < count__12845)){
var i = chunk__12844.cljs$core$IIndexed$_nth$arity$2(null,i__12846);
var e_13229 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i);
var src_13230 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13229,"src");
if(((typeof src_13230 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_13230,".")))))){
by_cell.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(by_cell.cljs$core$IDeref$_deref$arity$1(null),src_13230,((function (seq__12843,chunk__12844,count__12845,i__12846,e_13229,src_13230,i,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),i);
});})(seq__12843,chunk__12844,count__12845,i__12846,e_13229,src_13230,i,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));
} else {
}


var G__13232 = seq__12843;
var G__13233 = chunk__12844;
var G__13234 = count__12845;
var G__13235 = (i__12846 + (1));
seq__12843 = G__13232;
chunk__12844 = G__13233;
count__12845 = G__13234;
i__12846 = G__13235;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12843);
if(temp__5804__auto__){
var seq__12843__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12843__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__12843__$1);
var G__13236 = cljs.core.chunk_rest(seq__12843__$1);
var G__13237 = c__5525__auto__;
var G__13238 = cljs.core.count(c__5525__auto__);
var G__13239 = (0);
seq__12843 = G__13236;
chunk__12844 = G__13237;
count__12845 = G__13238;
i__12846 = G__13239;
continue;
} else {
var i = cljs.core.first(seq__12843__$1);
var e_13240 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i);
var src_13241 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_13240,"src");
if(((typeof src_13241 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_13241,".")))))){
by_cell.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(by_cell.cljs$core$IDeref$_deref$arity$1(null),src_13241,((function (seq__12843,chunk__12844,count__12845,i__12846,e_13240,src_13241,i,seq__12843__$1,temp__5804__auto__,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),i);
});})(seq__12843,chunk__12844,count__12845,i__12846,e_13240,src_13241,i,seq__12843__$1,temp__5804__auto__,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));
} else {
}


var G__13242 = cljs.core.next(seq__12843__$1);
var G__13243 = null;
var G__13244 = (0);
var G__13245 = (0);
seq__12843 = G__13242;
chunk__12844 = G__13243;
count__12845 = G__13244;
i__12846 = G__13245;
continue;
}
} else {
return null;
}
}
break;
}
})();
var rt = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"derived-from","derived-from",699836258),new cljs.core.Keyword(null,"slots","slots",276818598),new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241),new cljs.core.Keyword(null,"paths","paths",-1807389588),new cljs.core.Keyword(null,"by-cell","by-cell",-296811700),new cljs.core.Keyword(null,"evals","evals",-1296313267),new cljs.core.Keyword(null,"derived-sources","derived-sources",-1824299857),new cljs.core.Keyword(null,"derived-by-src","derived-by-src",1262106290),new cljs.core.Keyword(null,"app","app",-560961707),new cljs.core.Keyword(null,"budget","budget",-405386281),new cljs.core.Keyword(null,"cells","cells",-985166822),new cljs.core.Keyword(null,"derived-order","derived-order",936805789),new cljs.core.Keyword(null,"edges","edges",-694791395),new cljs.core.Keyword(null,"kinds","kinds",-294501889)],[cljs.core.deref(derived_from),cljs.core.deref(slots),cljs.core.deref(cell_ty),cljs.core.deref(paths),cljs.core.deref(by_cell),(0),cljs.core.deref(derived_sources),cljs.core.deref(derived_by_src),doc,null,cljs.core.deref(cells),derived_order,edges,cljs.core.deref(kinds)]);
return valoric.kernel.run_edges(rt,cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
});
valoric.kernel.cell_val = (function valoric$kernel$cell_val(rt,cid){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),cid);
});
valoric.kernel.slot_val = (function valoric$kernel$slot_val(rt,nid,slot){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"slots","slots",276818598).cljs$core$IFn$_invoke$arity$1(rt),valoric.kernel.seat(nid,slot));
});
valoric.kernel.pulse = (function valoric$kernel$pulse(rt,writes){
var errors = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__12848_13250 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(writes)));
var chunk__12849_13251 = null;
var count__12850_13252 = (0);
var i__12851_13253 = (0);
while(true){
if((i__12851_13253 < count__12850_13252)){
var i_13254 = chunk__12849_13251.cljs$core$IIndexed$_nth$arity$2(null,i__12851_13253);
var w_13255 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(writes,i_13254);
var cid_13256 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_13255,"cell");
var val_13257 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_13255,"val");
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_13256)))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_13254),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_13256),"\""].join('')], null)));
} else {
var held_13258 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_13256);
var vty_13259 = valoric.kernel.ty_of_val(val_13257);
if(cljs.core.not(valoric.kernel.eq_ty(vty_13259,held_13258))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_13254),"].val"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_13256),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(held_13258)),", the write holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(vty_13259))].join('')], null)));
} else {
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_13256)){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_13254),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_13256),"\" is derived, only its sources may be written"].join('')], null)));
} else {

}
}

}


var G__13260 = seq__12848_13250;
var G__13261 = chunk__12849_13251;
var G__13262 = count__12850_13252;
var G__13263 = (i__12851_13253 + (1));
seq__12848_13250 = G__13260;
chunk__12849_13251 = G__13261;
count__12850_13252 = G__13262;
i__12851_13253 = G__13263;
continue;
} else {
var temp__5804__auto___13264 = cljs.core.seq(seq__12848_13250);
if(temp__5804__auto___13264){
var seq__12848_13265__$1 = temp__5804__auto___13264;
if(cljs.core.chunked_seq_QMARK_(seq__12848_13265__$1)){
var c__5525__auto___13266 = cljs.core.chunk_first(seq__12848_13265__$1);
var G__13267 = cljs.core.chunk_rest(seq__12848_13265__$1);
var G__13268 = c__5525__auto___13266;
var G__13269 = cljs.core.count(c__5525__auto___13266);
var G__13270 = (0);
seq__12848_13250 = G__13267;
chunk__12849_13251 = G__13268;
count__12850_13252 = G__13269;
i__12851_13253 = G__13270;
continue;
} else {
var i_13271 = cljs.core.first(seq__12848_13265__$1);
var w_13272 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(writes,i_13271);
var cid_13273 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_13272,"cell");
var val_13274 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_13272,"val");
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_13273)))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_13271),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_13273),"\""].join('')], null)));
} else {
var held_13275 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_13273);
var vty_13276 = valoric.kernel.ty_of_val(val_13274);
if(cljs.core.not(valoric.kernel.eq_ty(vty_13276,held_13275))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_13271),"].val"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_13273),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(held_13275)),", the write holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(vty_13276))].join('')], null)));
} else {
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_13273)){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_13271),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_13273),"\" is derived, only its sources may be written"].join('')], null)));
} else {

}
}

}


var G__13281 = cljs.core.next(seq__12848_13265__$1);
var G__13282 = null;
var G__13283 = (0);
var G__13284 = (0);
seq__12848_13250 = G__13281;
chunk__12849_13251 = G__13282;
count__12850_13252 = G__13283;
i__12851_13253 = G__13284;
continue;
}
} else {
}
}
break;
}

if(cljs.core.seq(cljs.core.deref(errors))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),cljs.core.first(cljs.core.deref(errors))], null);
} else {
var cells = cljs.core.volatile_BANG_(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt));
var changed = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var touched = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__12852_13285 = cljs.core.seq(writes);
var chunk__12853_13286 = null;
var count__12854_13287 = (0);
var i__12855_13288 = (0);
while(true){
if((i__12855_13288 < count__12854_13287)){
var w_13289 = chunk__12853_13286.cljs$core$IIndexed$_nth$arity$2(null,i__12855_13288);
var cid_13290 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_13289,"cell");
var val_13291 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_13289,"val");
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_13290,val_13291));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_13290,true));

var temp__5804__auto___13292 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_13290);
if(cljs.core.truth_(temp__5804__auto___13292)){
var fed_13293 = temp__5804__auto___13292;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_13293));
} else {
}


var G__13294 = seq__12852_13285;
var G__13295 = chunk__12853_13286;
var G__13296 = count__12854_13287;
var G__13297 = (i__12855_13288 + (1));
seq__12852_13285 = G__13294;
chunk__12853_13286 = G__13295;
count__12854_13287 = G__13296;
i__12855_13288 = G__13297;
continue;
} else {
var temp__5804__auto___13298 = cljs.core.seq(seq__12852_13285);
if(temp__5804__auto___13298){
var seq__12852_13299__$1 = temp__5804__auto___13298;
if(cljs.core.chunked_seq_QMARK_(seq__12852_13299__$1)){
var c__5525__auto___13300 = cljs.core.chunk_first(seq__12852_13299__$1);
var G__13301 = cljs.core.chunk_rest(seq__12852_13299__$1);
var G__13302 = c__5525__auto___13300;
var G__13303 = cljs.core.count(c__5525__auto___13300);
var G__13304 = (0);
seq__12852_13285 = G__13301;
chunk__12853_13286 = G__13302;
count__12854_13287 = G__13303;
i__12855_13288 = G__13304;
continue;
} else {
var w_13305 = cljs.core.first(seq__12852_13299__$1);
var cid_13306 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_13305,"cell");
var val_13307 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_13305,"val");
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_13306,val_13307));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_13306,true));

var temp__5804__auto___13308__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_13306);
if(cljs.core.truth_(temp__5804__auto___13308__$1)){
var fed_13309 = temp__5804__auto___13308__$1;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_13309));
} else {
}


var G__13310 = cljs.core.next(seq__12852_13299__$1);
var G__13311 = null;
var G__13312 = (0);
var G__13313 = (0);
seq__12852_13285 = G__13310;
chunk__12853_13286 = G__13311;
count__12854_13287 = G__13312;
i__12855_13288 = G__13313;
continue;
}
} else {
}
}
break;
}

var seq__12856_13314 = cljs.core.seq(new cljs.core.Keyword(null,"derived-order","derived-order",936805789).cljs$core$IFn$_invoke$arity$1(rt));
var chunk__12857_13315 = null;
var count__12858_13316 = (0);
var i__12859_13317 = (0);
while(true){
if((i__12859_13317 < count__12858_13316)){
var cid_13318 = chunk__12857_13315.cljs$core$IIndexed$_nth$arity$2(null,i__12859_13317);
var srcs_13319 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-sources","derived-sources",-1824299857).cljs$core$IFn$_invoke$arity$1(rt),cid_13318);
var dirty_13320 = cljs.core.some(((function (seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,srcs_13319,cid_13318,cells,changed,touched,errors){
return (function (p1__12847_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.deref(changed),p1__12847_SHARP_);
});})(seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,srcs_13319,cid_13318,cells,changed,touched,errors))
,srcs_13319);
if(cljs.core.truth_(dirty_13320)){
var before_13321 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),cid_13318);
var after_13322 = valoric.kernel.eval_expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_13318),((function (seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,before_13321,srcs_13319,dirty_13320,cid_13318,cells,changed,touched,errors){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,before_13321,srcs_13319,dirty_13320,cid_13318,cells,changed,touched,errors))
,((function (seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,before_13321,srcs_13319,dirty_13320,cid_13318,cells,changed,touched,errors){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,before_13321,srcs_13319,dirty_13320,cid_13318,cells,changed,touched,errors))
);
if(valoric.kernel.eq_val(before_13321,after_13322)){
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_13318,after_13322));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_13318,true));

var temp__5804__auto___13323 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_13318);
if(cljs.core.truth_(temp__5804__auto___13323)){
var fed_13324 = temp__5804__auto___13323;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_13324));
} else {
}
}
} else {
}


var G__13325 = seq__12856_13314;
var G__13326 = chunk__12857_13315;
var G__13327 = count__12858_13316;
var G__13328 = (i__12859_13317 + (1));
seq__12856_13314 = G__13325;
chunk__12857_13315 = G__13326;
count__12858_13316 = G__13327;
i__12859_13317 = G__13328;
continue;
} else {
var temp__5804__auto___13329 = cljs.core.seq(seq__12856_13314);
if(temp__5804__auto___13329){
var seq__12856_13330__$1 = temp__5804__auto___13329;
if(cljs.core.chunked_seq_QMARK_(seq__12856_13330__$1)){
var c__5525__auto___13331 = cljs.core.chunk_first(seq__12856_13330__$1);
var G__13332 = cljs.core.chunk_rest(seq__12856_13330__$1);
var G__13333 = c__5525__auto___13331;
var G__13334 = cljs.core.count(c__5525__auto___13331);
var G__13335 = (0);
seq__12856_13314 = G__13332;
chunk__12857_13315 = G__13333;
count__12858_13316 = G__13334;
i__12859_13317 = G__13335;
continue;
} else {
var cid_13336 = cljs.core.first(seq__12856_13330__$1);
var srcs_13337 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-sources","derived-sources",-1824299857).cljs$core$IFn$_invoke$arity$1(rt),cid_13336);
var dirty_13338 = cljs.core.some(((function (seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,srcs_13337,cid_13336,seq__12856_13330__$1,temp__5804__auto___13329,cells,changed,touched,errors){
return (function (p1__12847_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.deref(changed),p1__12847_SHARP_);
});})(seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,srcs_13337,cid_13336,seq__12856_13330__$1,temp__5804__auto___13329,cells,changed,touched,errors))
,srcs_13337);
if(cljs.core.truth_(dirty_13338)){
var before_13339 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),cid_13336);
var after_13340 = valoric.kernel.eval_expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_13336),((function (seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,before_13339,srcs_13337,dirty_13338,cid_13336,seq__12856_13330__$1,temp__5804__auto___13329,cells,changed,touched,errors){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,before_13339,srcs_13337,dirty_13338,cid_13336,seq__12856_13330__$1,temp__5804__auto___13329,cells,changed,touched,errors))
,((function (seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,before_13339,srcs_13337,dirty_13338,cid_13336,seq__12856_13330__$1,temp__5804__auto___13329,cells,changed,touched,errors){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__12856_13314,chunk__12857_13315,count__12858_13316,i__12859_13317,before_13339,srcs_13337,dirty_13338,cid_13336,seq__12856_13330__$1,temp__5804__auto___13329,cells,changed,touched,errors))
);
if(valoric.kernel.eq_val(before_13339,after_13340)){
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_13336,after_13340));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_13336,true));

var temp__5804__auto___13341__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_13336);
if(cljs.core.truth_(temp__5804__auto___13341__$1)){
var fed_13342 = temp__5804__auto___13341__$1;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_13342));
} else {
}
}
} else {
}


var G__13343 = cljs.core.next(seq__12856_13330__$1);
var G__13344 = null;
var G__13345 = (0);
var G__13346 = (0);
seq__12856_13314 = G__13343;
chunk__12857_13315 = G__13344;
count__12858_13316 = G__13345;
i__12859_13317 = G__13346;
continue;
}
} else {
}
}
break;
}

var next_rt = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(rt,new cljs.core.Keyword(null,"cells","cells",-985166822),cljs.core.deref(cells));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),true,new cljs.core.Keyword(null,"rt","rt",623480692),valoric.kernel.run_edges(next_rt,cljs.core.deref(touched))], null);
}
});
valoric.kernel.parse_press_id = (function valoric$kernel$parse_press_id(kinds,nid){
if(cljs.core.contains_QMARK_(kinds,nid)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [nid,null], null);
} else {
var cut = nid.lastIndexOf("__");
if((cut > (0))){
var base = nid.substring((0),cut);
var row = nid.substring((cut + (2)));
if(cljs.core.contains_QMARK_(kinds,base)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [base,row], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [nid,null], null);
}
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [nid,null], null);
}
}
});
valoric.kernel.find_node = (function valoric$kernel$find_node(n,target_id){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"id"),target_id)){
return n;
} else {
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
if(cljs.core.truth_(temp__5804__auto__)){
var kids = temp__5804__auto__;
return cljs.core.some((function (p1__12860_SHARP_){
return (valoric.kernel.find_node.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.find_node.cljs$core$IFn$_invoke$arity$2(p1__12860_SHARP_,target_id) : valoric.kernel.find_node.call(null,p1__12860_SHARP_,target_id));
}),kids);
} else {
return null;
}
}
});
valoric.kernel.row_field = (function valoric$kernel$row_field(rt,name,list_cell,row){
if((((row == null)) || ((list_cell == null)))){
return valoric.kernel.refuse("press.act",["field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(name),"\" has no row: this press came from no repeater"].join(''));
} else {
var list_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),list_cell);
var item = (function (){var G__12861 = list_val;
var G__12862 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v",row], null)], null);
return (valoric.kernel.resolve_path.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.resolve_path.cljs$core$IFn$_invoke$arity$2(G__12861,G__12862) : valoric.kernel.resolve_path.call(null,G__12861,G__12862));
})();
if((item == null)){
return valoric.kernel.refuse("press.act",["no row keyed \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(row),"\""].join(''));
} else {
var v = valoric.kernel.field_of(item,name);
if((v == null)){
return valoric.kernel.refuse("press.act",["row \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(row),"\" carries no field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(name),"\""].join(''));
} else {
return v;
}
}
}
});
valoric.kernel.op_val = (function valoric$kernel$op_val(rt,x,list_cell,row){
return valoric.kernel.eval_expr(x,(function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),c);
}),(function (name){
return valoric.kernel.row_field(rt,name,list_cell,row);
}));
});
valoric.kernel.resolve_path = (function valoric$kernel$resolve_path(val,steps){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cur,step){
if(cljs.core.truth_(cur)){
var G__12863 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(step,"k");
switch (G__12863) {
case "field":
return valoric.kernel.field_of(cur,cljs.core.get.cljs$core$IFn$_invoke$arity$2(step,"v"));

break;
case "key":
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(step,"v");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cur,"t"),"list")){
return cljs.core.some((function (item){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(item),k)){
return item;
} else {
return null;
}
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(cur,"items"));
} else {
return null;
}

break;
default:
return null;

}
} else {
return null;
}
}),val,steps);
});
valoric.kernel.patch_in = (function valoric$kernel$patch_in(val,steps,to){
if(cljs.core.empty_QMARK_(steps)){
return to;
} else {
var step = cljs.core.first(steps);
var rest_steps = cljs.core.rest(steps);
var sk = cljs.core.get.cljs$core$IFn$_invoke$arity$2(step,"k");
var sv = cljs.core.get.cljs$core$IFn$_invoke$arity$2(step,"v");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sk,"field")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(val,"t"),"rec")))){
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(val,"fields");
var target_idx = cljs.core.some((function (p__12864){
var vec__12865 = p__12864;
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12865,(0),null);
var f = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12865,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),sv)){
return idx;
} else {
return null;
}
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,fields));
if(cljs.core.truth_(target_idx)){
var sub = (function (){var G__12868 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fields,target_idx),"v");
var G__12869 = rest_steps;
var G__12870 = to;
return (valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3(G__12868,G__12869,G__12870) : valoric.kernel.patch_in.call(null,G__12868,G__12869,G__12870));
})();
if((sub == null)){
return null;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(val,"fields",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(fields,target_idx,new cljs.core.PersistentArrayMap(null, 2, ["k",sv,"v",sub], null)));
}
} else {
return null;
}
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sk,"key")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(val,"t"),"list")))){
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(val,"items");
var target_idx = cljs.core.some((function (p__12871){
var vec__12872 = p__12871;
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12872,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12872,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(item),sv)){
return idx;
} else {
return null;
}
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,items));
if(cljs.core.truth_(target_idx)){
var sub = (function (){var G__12875 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,target_idx);
var G__12876 = rest_steps;
var G__12877 = to;
return (valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3(G__12875,G__12876,G__12877) : valoric.kernel.patch_in.call(null,G__12875,G__12876,G__12877));
})();
if((sub == null)){
return null;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(val,"items",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(items,target_idx,sub));
}
} else {
return null;
}
} else {
return null;

}
}
}
});
valoric.kernel.bind_row = (function valoric$kernel$bind_row(path,row){
var root = cljs.core.get.cljs$core$IFn$_invoke$arity$2(path,"root");
var steps = cljs.core.get.cljs$core$IFn$_invoke$arity$3(path,"steps",cljs.core.PersistentVector.EMPTY);
var bound_steps = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (s){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(s,"k"),"row")){
return new cljs.core.PersistentArrayMap(null, 2, ["k","key","v",(function (){var or__5002__auto__ = row;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})()], null);
} else {
return s;
}
}),steps);
return new cljs.core.PersistentArrayMap(null, 2, ["root",root,"steps",bound_steps], null);
});
valoric.kernel.flip = (function valoric$kernel$flip(v){
if(cljs.core.boolean_QMARK_(v)){
return (!(v));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("gate 2 admitted toggle on non-bool",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"v","v",21465059),v], null));
}
});
valoric.kernel.incr_val = (function valoric$kernel$incr_val(v){
if(cljs.core.integer_QMARK_(v)){
return valoric.kernel.clamp((v + (1)));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("gate 2 admitted incr on non-int",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"v","v",21465059),v], null));
}
});
valoric.kernel.write_action = (function valoric$kernel$write_action(rt,act,row){
var act_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"a");
var cell = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"cell");
var G__12878 = act_type;
switch (G__12878) {
case "set":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",cell,"val",cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"to")], null)], null);

break;
case "toggle":
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"path");
var p = valoric.kernel.bind_row(path,row);
var p_root = cljs.core.get.cljs$core$IFn$_invoke$arity$2(p,"root");
var p_steps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(p,"steps");
var cur = valoric.kernel.resolve_path(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),p_root),p_steps);
if((cur == null)){
return valoric.kernel.refuse("press.act.path",["toggle resolves nothing in cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p_root),"\""].join(''));
} else {
var next_val = valoric.kernel.patch_in(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),p_root),p_steps,valoric.kernel.flip(cur));
if((next_val == null)){
return valoric.kernel.refuse("press.act.path",["toggle resolves nothing in cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p_root),"\""].join(''));
} else {
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",p_root,"val",next_val], null)], null);
}
}

break;
case "incr":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",cell,"val",valoric.kernel.incr_val(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),cell))], null)], null);

break;
case "append":
var list_cell = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"list");
var seq_cell = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"seq");
var cur_list = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),list_cell);
var items = cljs.core.vec(cljs.core.get.cljs$core$IFn$_invoke$arity$3(cur_list,"items",cljs.core.PersistentVector.EMPTY));
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),seq_cell);
var list_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),list_cell);
var elem_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(list_type,"of");
var elem_zero = valoric.kernel.zero(elem_type);
var elem_fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(elem_zero,"fields");
var new_fields = cljs.core.volatile_BANG_(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v",["i",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join('')], null)], null));
var _ = (function (){var seq__12879 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"));
var chunk__12880 = null;
var count__12881 = (0);
var i__12882 = (0);
while(true){
if((i__12882 < count__12881)){
var f = chunk__12880.cljs$core$IIndexed$_nth$arity$2(null,i__12882);
var fname_13361 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name");
var fval_13362 = valoric.kernel.op_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"from"),list_cell,row);
new_fields.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_fields.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["k",fname_13361,"v",fval_13362], null)));


var G__13363 = seq__12879;
var G__13364 = chunk__12880;
var G__13365 = count__12881;
var G__13366 = (i__12882 + (1));
seq__12879 = G__13363;
chunk__12880 = G__13364;
count__12881 = G__13365;
i__12882 = G__13366;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12879);
if(temp__5804__auto__){
var seq__12879__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12879__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__12879__$1);
var G__13367 = cljs.core.chunk_rest(seq__12879__$1);
var G__13368 = c__5525__auto__;
var G__13369 = cljs.core.count(c__5525__auto__);
var G__13370 = (0);
seq__12879 = G__13367;
chunk__12880 = G__13368;
count__12881 = G__13369;
i__12882 = G__13370;
continue;
} else {
var f = cljs.core.first(seq__12879__$1);
var fname_13371 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name");
var fval_13372 = valoric.kernel.op_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"from"),list_cell,row);
new_fields.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_fields.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["k",fname_13371,"v",fval_13372], null)));


var G__13373 = cljs.core.next(seq__12879__$1);
var G__13374 = null;
var G__13375 = (0);
var G__13376 = (0);
seq__12879 = G__13373;
chunk__12880 = G__13374;
count__12881 = G__13375;
i__12882 = G__13376;
continue;
}
} else {
return null;
}
}
break;
}
})();
var new_rec = new cljs.core.PersistentArrayMap(null, 2, ["t","rec","fields",cljs.core.deref(new_fields)], null);
var updated_items = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(items,new_rec);
var out = cljs.core.volatile_BANG_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",list_cell,"val",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cur_list,"items",updated_items)], null),new cljs.core.PersistentArrayMap(null, 2, ["cell",seq_cell,"val",valoric.kernel.incr_val(n)], null)], null));
var seq__12883_13377 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"));
var chunk__12884_13378 = null;
var count__12885_13379 = (0);
var i__12886_13382 = (0);
while(true){
if((i__12886_13382 < count__12885_13379)){
var f_13385 = chunk__12884_13378.cljs$core$IIndexed$_nth$arity$2(null,i__12886_13382);
var from_13386 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_13385,"from");
if(cljs.core.contains_QMARK_(from_13386,"cell")){
var c_13387 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(from_13386,"cell");
var zero_val_13388 = valoric.kernel.zero(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),c_13387));
out.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["cell",c_13387,"val",zero_val_13388], null)));
} else {
}


var G__13389 = seq__12883_13377;
var G__13390 = chunk__12884_13378;
var G__13391 = count__12885_13379;
var G__13392 = (i__12886_13382 + (1));
seq__12883_13377 = G__13389;
chunk__12884_13378 = G__13390;
count__12885_13379 = G__13391;
i__12886_13382 = G__13392;
continue;
} else {
var temp__5804__auto___13393 = cljs.core.seq(seq__12883_13377);
if(temp__5804__auto___13393){
var seq__12883_13394__$1 = temp__5804__auto___13393;
if(cljs.core.chunked_seq_QMARK_(seq__12883_13394__$1)){
var c__5525__auto___13395 = cljs.core.chunk_first(seq__12883_13394__$1);
var G__13396 = cljs.core.chunk_rest(seq__12883_13394__$1);
var G__13397 = c__5525__auto___13395;
var G__13398 = cljs.core.count(c__5525__auto___13395);
var G__13399 = (0);
seq__12883_13377 = G__13396;
chunk__12884_13378 = G__13397;
count__12885_13379 = G__13398;
i__12886_13382 = G__13399;
continue;
} else {
var f_13400 = cljs.core.first(seq__12883_13394__$1);
var from_13401 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_13400,"from");
if(cljs.core.contains_QMARK_(from_13401,"cell")){
var c_13402 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(from_13401,"cell");
var zero_val_13403 = valoric.kernel.zero(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),c_13402));
out.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["cell",c_13402,"val",zero_val_13403], null)));
} else {
}


var G__13404 = cljs.core.next(seq__12883_13394__$1);
var G__13405 = null;
var G__13406 = (0);
var G__13407 = (0);
seq__12883_13377 = G__13404;
chunk__12884_13378 = G__13405;
count__12885_13379 = G__13406;
i__12886_13382 = G__13407;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(out);

break;
case "drop":
var list_cell = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"list");
var key_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"key");
var cur_list = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),list_cell);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cur_list,"items",cljs.core.PersistentVector.EMPTY);
var k = (function (){var kv = valoric.kernel.op_val(rt,key_expr,list_cell,row);
if(typeof kv === 'string'){
return kv;
} else {
return valoric.kernel.refuse("press.act.key",["drop names a row by key, the operand held ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(valoric.kernel.ty_of_val(kv)))].join(''));
}
})();
var kept = cljs.core.filterv((function (item){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(item),k);
}),items);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(kept),cljs.core.count(items))){
return valoric.kernel.refuse("press.act.key",["no row keyed \"",k,"\""].join(''));
} else {
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",list_cell,"val",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cur_list,"items",kept)], null)], null);
}

break;
case "patch":
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"path");
var p = valoric.kernel.bind_row(path,row);
var p_root = cljs.core.get.cljs$core$IFn$_invoke$arity$2(p,"root");
var p_steps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(p,"steps");
var to_val = valoric.kernel.op_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"to"),null,row);
var next_val = valoric.kernel.patch_in(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),p_root),p_steps,to_val);
if((next_val == null)){
return valoric.kernel.refuse("press.act.path",["patch resolves nothing in cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p_root),"\""].join(''));
} else {
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",p_root,"val",next_val], null)], null);
}

break;
case "move":
var from_cell = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"from");
var to_cell = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"to");
var key_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"key");
var before_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"before");
var fcur = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),from_cell);
var tcur = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),to_cell);
var fitems = cljs.core.get.cljs$core$IFn$_invoke$arity$3(fcur,"items",cljs.core.PersistentVector.EMPTY);
var moving = cljs.core.volatile_BANG_(null);
var kept = cljs.core.filterv((function (v){
var match = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(v),key_val);
if(match){
cljs.core.vreset_BANG_(moving,v);
} else {
}

return (!(match));
}),fitems);
var titems = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(from_cell,to_cell))?kept:cljs.core.vec(cljs.core.get.cljs$core$IFn$_invoke$arity$3(tcur,"items",cljs.core.PersistentVector.EMPTY)));
if(cljs.core.truth_(cljs.core.deref(moving))){
var updated_titems = (cljs.core.truth_(before_val)?(function (){var res = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__12887_13408 = cljs.core.seq(titems);
var chunk__12888_13409 = null;
var count__12889_13410 = (0);
var i__12890_13411 = (0);
while(true){
if((i__12890_13411 < count__12889_13410)){
var v_13412 = chunk__12888_13409.cljs$core$IIndexed$_nth$arity$2(null,i__12890_13411);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(v_13412),before_val)){
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),cljs.core.deref(moving)));

res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_13412));
} else {
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_13412));
}


var G__13417 = seq__12887_13408;
var G__13418 = chunk__12888_13409;
var G__13419 = count__12889_13410;
var G__13420 = (i__12890_13411 + (1));
seq__12887_13408 = G__13417;
chunk__12888_13409 = G__13418;
count__12889_13410 = G__13419;
i__12890_13411 = G__13420;
continue;
} else {
var temp__5804__auto___13421 = cljs.core.seq(seq__12887_13408);
if(temp__5804__auto___13421){
var seq__12887_13422__$1 = temp__5804__auto___13421;
if(cljs.core.chunked_seq_QMARK_(seq__12887_13422__$1)){
var c__5525__auto___13423 = cljs.core.chunk_first(seq__12887_13422__$1);
var G__13424 = cljs.core.chunk_rest(seq__12887_13422__$1);
var G__13425 = c__5525__auto___13423;
var G__13426 = cljs.core.count(c__5525__auto___13423);
var G__13427 = (0);
seq__12887_13408 = G__13424;
chunk__12888_13409 = G__13425;
count__12889_13410 = G__13426;
i__12890_13411 = G__13427;
continue;
} else {
var v_13428 = cljs.core.first(seq__12887_13422__$1);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(v_13428),before_val)){
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),cljs.core.deref(moving)));

res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_13428));
} else {
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_13428));
}


var G__13432 = cljs.core.next(seq__12887_13422__$1);
var G__13433 = null;
var G__13434 = (0);
var G__13435 = (0);
seq__12887_13408 = G__13432;
chunk__12888_13409 = G__13433;
count__12889_13410 = G__13434;
i__12890_13411 = G__13435;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(res);
})():cljs.core.conj.cljs$core$IFn$_invoke$arity$2(titems,cljs.core.deref(moving)));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",from_cell,"val",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(fcur,"items",kept)], null),new cljs.core.PersistentArrayMap(null, 2, ["cell",to_cell,"val",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(tcur,"items",updated_titems)], null)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",from_cell,"val",fcur], null),new cljs.core.PersistentArrayMap(null, 2, ["cell",to_cell,"val",tcur], null)], null);
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__12878)].join('')));

}
});
valoric.kernel.press = (function valoric$kernel$press(rt,id){
try{var vec__12892 = valoric.kernel.parse_press_id(new cljs.core.Keyword(null,"kinds","kinds",-294501889).cljs$core$IFn$_invoke$arity$1(rt),id);
var nid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12892,(0),null);
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12892,(1),null);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kinds","kinds",-294501889).cljs$core$IFn$_invoke$arity$1(rt),nid)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),"press.id",new cljs.core.Keyword(null,"msg","msg",-1386103444),["no node named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"\""].join('')], null)], null);
} else {
var node = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"button")){
var act = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"act");
var writes = valoric.kernel.write_action(rt,act,row);
return valoric.kernel.pulse(rt,writes);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"paths","paths",-1807389588).cljs$core$IFn$_invoke$arity$1(rt),nid),new cljs.core.Keyword(null,"msg","msg",-1386103444),["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__12896 = k;
switch (G__12896) {
case "stack":
return "a stack";

break;
case "text":
return "a text";

break;
case "button":
return "a button";

break;
case "input":
return "an input";

break;
case "each":
return "a repeater";

break;
case "img":
return "an image";

break;
case "grid":
return "a grid";

break;
case "screen":
return "a router";

break;
default:
return "a";

}
})())," node; only buttons press"].join('')], null)], null);
}
}
}catch (e12891){var e = e12891;
var data = cljs.core.ex_data(e);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"gate","gate",818072149).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"g2","g2",-479351381))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),data], null);
} else {
throw e;
}
}});
valoric.kernel.edit = (function valoric$kernel$edit(rt,id,text){
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kinds","kinds",-294501889).cljs$core$IFn$_invoke$arity$1(rt),id)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),"edit.id",new cljs.core.Keyword(null,"msg","msg",-1386103444),["no node named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"\""].join('')], null)], null);
} else {
var node = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),id);
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"k");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"input")){
var cell = cljs.core.get.cljs$core$IFn$_invoke$arity$2(node,"cell");
var writes = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",cell,"val",text], null)], null);
return valoric.kernel.pulse(rt,writes);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"paths","paths",-1807389588).cljs$core$IFn$_invoke$arity$1(rt),id),new cljs.core.Keyword(null,"msg","msg",-1386103444),["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__12898 = k;
switch (G__12898) {
case "stack":
return "a stack";

break;
case "text":
return "a text";

break;
case "button":
return "a button";

break;
case "input":
return "an input";

break;
case "each":
return "a repeater";

break;
case "img":
return "an image";

break;
case "grid":
return "a grid";

break;
case "screen":
return "a router";

break;
default:
return "a";

}
})())," node; only inputs edit"].join('')], null)], null);
}
}
});
valoric.kernel.step = (function valoric$kernel$step(rt,now){
var clock_cell = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"clock"], null));
if((clock_cell == null)){
return rt;
} else {
var res = valoric.kernel.pulse(rt,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["cell",clock_cell,"val",now], null)], null));
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
return new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("clock tick refused",new cljs.core.Keyword(null,"refusal","refusal",-44985842).cljs$core$IFn$_invoke$arity$1(res));
}
}
});
valoric.kernel.eval_doc = (function valoric$kernel$eval_doc(doc,events,budget){
var initial_rt = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(valoric.kernel.init(doc),new cljs.core.Keyword(null,"budget","budget",-405386281),budget);
var evts = events;
var rt = initial_rt;
while(true){
if(cljs.core.empty_QMARK_(evts)){
return rt;
} else {
var evt = cljs.core.first(evts);
var op_val = (function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(evt,new cljs.core.Keyword(null,"op","op",-1882987955));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(evt,"op");
}
})();
var op = (((op_val instanceof cljs.core.Keyword))?op_val:((typeof op_val === 'string')?cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(op_val):op_val
));
var id = (function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(evt,new cljs.core.Keyword(null,"id","id",-1388402092));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(evt,"id");
}
})();
var text = (function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(evt,new cljs.core.Keyword(null,"text","text",-1790561697));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(evt,"text");
}
})();
var dt = (function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(evt,new cljs.core.Keyword(null,"dt","dt",-368444759));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(evt,"dt");
}
})();
var G__12900 = op;
var G__12900__$1 = (((G__12900 instanceof cljs.core.Keyword))?G__12900.fqn:null);
switch (G__12900__$1) {
case "press":
var res = valoric.kernel.press(rt,id);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
var G__13452 = cljs.core.rest(evts);
var G__13453 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res);
evts = G__13452;
rt = G__13453;
continue;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("eval refused",new cljs.core.Keyword(null,"refusal","refusal",-44985842).cljs$core$IFn$_invoke$arity$1(res));
}

break;
case "edit":
var res = valoric.kernel.edit(rt,id,text);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
var G__13454 = cljs.core.rest(evts);
var G__13455 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res);
evts = G__13454;
rt = G__13455;
continue;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("eval refused",new cljs.core.Keyword(null,"refusal","refusal",-44985842).cljs$core$IFn$_invoke$arity$1(res));
}

break;
case "tick":
var clock_cell = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"clock"], null));
var current_now = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),clock_cell,(0));
var next_now = (current_now + dt);
var next_rt = valoric.kernel.step(rt,next_now);
var G__13460 = cljs.core.rest(evts);
var G__13461 = next_rt;
evts = G__13460;
rt = G__13461;
continue;

break;
default:
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("unknown event op",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"evt","evt",-1251566867),evt], null));

}
}
break;
}
});
valoric.kernel.field_slot = (function valoric$kernel$field_slot(rt,nid,slot,item){
if((item == null)){
return null;
} else {
return cljs.core.some((function (e){
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"dst"),nid)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"slot"),slot)))){
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"src");
if(cljs.core.map_QMARK_(src)){
var fname = cljs.core.get.cljs$core$IFn$_invoke$arity$2(src,"field");
var v = valoric.kernel.field_of(item,fname);
if((!((v == null)))){
return valoric.kernel.apply_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"fn"),v);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
}),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"edges"], null)));
}
});
valoric.kernel.said = (function valoric$kernel$said(rt,nid,slot,txt_map,item){
var temp__5802__auto__ = valoric.kernel.field_slot(rt,nid,slot,item);
if(cljs.core.truth_(temp__5802__auto__)){
var live = temp__5802__auto__;
return live;
} else {
var temp__5802__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(txt_map,nid);
if(cljs.core.truth_(temp__5802__auto____$1)){
var t = temp__5802__auto____$1;
return t;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"slots","slots",276818598).cljs$core$IFn$_invoke$arity$1(rt),valoric.kernel.seat(nid,slot),"");
}
}
});
valoric.kernel.scoped_id = (function valoric$kernel$scoped_id(id,item){
var k = valoric.kernel.field_of(item,"key");
if(typeof k === 'string'){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"__",k].join('');
} else {
return id;
}
});
valoric.kernel.fold_kind = (function valoric$kernel$fold_kind(rt,k,nid,txt_map,item){
var G__12903 = k;
switch (G__12903) {
case "text":
return new cljs.core.PersistentArrayMap(null, 1, ["content",valoric.kernel.said(rt,nid,"text",txt_map,item)], null);

break;
case "button":
return new cljs.core.PersistentArrayMap(null, 2, ["label",valoric.kernel.said(rt,nid,"label",txt_map,item),"act",cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid),"act")], null);

break;
case "input":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
return new cljs.core.PersistentArrayMap(null, 2, ["cell",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"cell"),"placeholder",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"placeholder")], null);

break;
case "img":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
return new cljs.core.PersistentArrayMap(null, 2, ["src",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"src"),"alt",((cljs.core.contains_QMARK_(txt_map,nid))?cljs.core.get.cljs$core$IFn$_invoke$arity$2(txt_map,nid):cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"alt"))], null);

break;
case "stack":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
return new cljs.core.PersistentArrayMap(null, 3, ["dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"dir"),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"gap"),"kids",(function (){var G__12904 = rt;
var G__12905 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var G__12906 = txt_map;
var G__12907 = item;
return (valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4(G__12904,G__12905,G__12906,G__12907) : valoric.kernel.fold_kids.call(null,G__12904,G__12905,G__12906,G__12907));
})()], null);

break;
case "grid":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
return new cljs.core.PersistentArrayMap(null, 3, ["cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"cols"),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"gap"),"kids",(function (){var G__12908 = rt;
var G__12909 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var G__12910 = txt_map;
var G__12911 = item;
return (valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4(G__12908,G__12909,G__12910,G__12911) : valoric.kernel.fold_kids.call(null,G__12908,G__12909,G__12910,G__12911));
})()], null);

break;
case "each":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"src");
var list_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$3(list_val,"items",cljs.core.PersistentVector.EMPTY);
var tmpl = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__12901_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__12901_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var rows = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__12912_13479 = cljs.core.seq(items);
var chunk__12913_13480 = null;
var count__12914_13481 = (0);
var i__12915_13482 = (0);
while(true){
if((i__12915_13482 < count__12914_13481)){
var item_13487__$1 = chunk__12913_13480.cljs$core$IIndexed$_nth$arity$2(null,i__12915_13482);
var seq__12964_13488 = cljs.core.seq(tmpl);
var chunk__12965_13489 = null;
var count__12966_13490 = (0);
var i__12967_13491 = (0);
while(true){
if((i__12967_13491 < count__12966_13490)){
var e_13492 = chunk__12965_13489.cljs$core$IIndexed$_nth$arity$2(null,i__12967_13491);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__12978 = rt;
var G__12979 = e_13492;
var G__12980 = txt_map;
var G__12981 = item_13487__$1;
var G__12982 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__12978,G__12979,G__12980,G__12981,G__12982) : valoric.kernel.fold_kid.call(null,G__12978,G__12979,G__12980,G__12981,G__12982));
})()));


var G__13493 = seq__12964_13488;
var G__13494 = chunk__12965_13489;
var G__13495 = count__12966_13490;
var G__13496 = (i__12967_13491 + (1));
seq__12964_13488 = G__13493;
chunk__12965_13489 = G__13494;
count__12966_13490 = G__13495;
i__12967_13491 = G__13496;
continue;
} else {
var temp__5804__auto___13497 = cljs.core.seq(seq__12964_13488);
if(temp__5804__auto___13497){
var seq__12964_13498__$1 = temp__5804__auto___13497;
if(cljs.core.chunked_seq_QMARK_(seq__12964_13498__$1)){
var c__5525__auto___13499 = cljs.core.chunk_first(seq__12964_13498__$1);
var G__13500 = cljs.core.chunk_rest(seq__12964_13498__$1);
var G__13501 = c__5525__auto___13499;
var G__13502 = cljs.core.count(c__5525__auto___13499);
var G__13503 = (0);
seq__12964_13488 = G__13500;
chunk__12965_13489 = G__13501;
count__12966_13490 = G__13502;
i__12967_13491 = G__13503;
continue;
} else {
var e_13504 = cljs.core.first(seq__12964_13498__$1);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__12983 = rt;
var G__12984 = e_13504;
var G__12985 = txt_map;
var G__12986 = item_13487__$1;
var G__12987 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__12983,G__12984,G__12985,G__12986,G__12987) : valoric.kernel.fold_kid.call(null,G__12983,G__12984,G__12985,G__12986,G__12987));
})()));


var G__13508 = cljs.core.next(seq__12964_13498__$1);
var G__13509 = null;
var G__13510 = (0);
var G__13511 = (0);
seq__12964_13488 = G__13508;
chunk__12965_13489 = G__13509;
count__12966_13490 = G__13510;
i__12967_13491 = G__13511;
continue;
}
} else {
}
}
break;
}


var G__13512 = seq__12912_13479;
var G__13513 = chunk__12913_13480;
var G__13514 = count__12914_13481;
var G__13515 = (i__12915_13482 + (1));
seq__12912_13479 = G__13512;
chunk__12913_13480 = G__13513;
count__12914_13481 = G__13514;
i__12915_13482 = G__13515;
continue;
} else {
var temp__5804__auto___13516 = cljs.core.seq(seq__12912_13479);
if(temp__5804__auto___13516){
var seq__12912_13517__$1 = temp__5804__auto___13516;
if(cljs.core.chunked_seq_QMARK_(seq__12912_13517__$1)){
var c__5525__auto___13518 = cljs.core.chunk_first(seq__12912_13517__$1);
var G__13519 = cljs.core.chunk_rest(seq__12912_13517__$1);
var G__13520 = c__5525__auto___13518;
var G__13521 = cljs.core.count(c__5525__auto___13518);
var G__13522 = (0);
seq__12912_13479 = G__13519;
chunk__12913_13480 = G__13520;
count__12914_13481 = G__13521;
i__12915_13482 = G__13522;
continue;
} else {
var item_13523__$1 = cljs.core.first(seq__12912_13517__$1);
var seq__12988_13524 = cljs.core.seq(tmpl);
var chunk__12989_13525 = null;
var count__12990_13526 = (0);
var i__12991_13527 = (0);
while(true){
if((i__12991_13527 < count__12990_13526)){
var e_13528 = chunk__12989_13525.cljs$core$IIndexed$_nth$arity$2(null,i__12991_13527);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__13002 = rt;
var G__13003 = e_13528;
var G__13004 = txt_map;
var G__13005 = item_13523__$1;
var G__13006 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__13002,G__13003,G__13004,G__13005,G__13006) : valoric.kernel.fold_kid.call(null,G__13002,G__13003,G__13004,G__13005,G__13006));
})()));


var G__13532 = seq__12988_13524;
var G__13533 = chunk__12989_13525;
var G__13534 = count__12990_13526;
var G__13535 = (i__12991_13527 + (1));
seq__12988_13524 = G__13532;
chunk__12989_13525 = G__13533;
count__12990_13526 = G__13534;
i__12991_13527 = G__13535;
continue;
} else {
var temp__5804__auto___13536__$1 = cljs.core.seq(seq__12988_13524);
if(temp__5804__auto___13536__$1){
var seq__12988_13537__$1 = temp__5804__auto___13536__$1;
if(cljs.core.chunked_seq_QMARK_(seq__12988_13537__$1)){
var c__5525__auto___13538 = cljs.core.chunk_first(seq__12988_13537__$1);
var G__13539 = cljs.core.chunk_rest(seq__12988_13537__$1);
var G__13540 = c__5525__auto___13538;
var G__13541 = cljs.core.count(c__5525__auto___13538);
var G__13542 = (0);
seq__12988_13524 = G__13539;
chunk__12989_13525 = G__13540;
count__12990_13526 = G__13541;
i__12991_13527 = G__13542;
continue;
} else {
var e_13543 = cljs.core.first(seq__12988_13537__$1);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__13007 = rt;
var G__13008 = e_13543;
var G__13009 = txt_map;
var G__13010 = item_13523__$1;
var G__13011 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__13007,G__13008,G__13009,G__13010,G__13011) : valoric.kernel.fold_kid.call(null,G__13007,G__13008,G__13009,G__13010,G__13011));
})()));


var G__13544 = cljs.core.next(seq__12988_13537__$1);
var G__13545 = null;
var G__13546 = (0);
var G__13547 = (0);
seq__12988_13524 = G__13544;
chunk__12989_13525 = G__13545;
count__12990_13526 = G__13546;
i__12991_13527 = G__13547;
continue;
}
} else {
}
}
break;
}


var G__13548 = cljs.core.next(seq__12912_13517__$1);
var G__13549 = null;
var G__13550 = (0);
var G__13551 = (0);
seq__12912_13479 = G__13548;
chunk__12913_13480 = G__13549;
count__12914_13481 = G__13550;
i__12915_13482 = G__13551;
continue;
}
} else {
}
}
break;
}

return new cljs.core.PersistentArrayMap(null, 3, ["dir","v","gap","within-group","kids",cljs.core.deref(rows)], null);

break;
case "screen":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
var at = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"at");
var cur_screen = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),at,"");
var kids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var only = cljs.core.some((function (p1__12902_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__12902_SHARP_,"id"),cur_screen)){
return p1__12902_SHARP_;
} else {
return null;
}
}),kids);
return new cljs.core.PersistentArrayMap(null, 2, ["at",at,"kids",(cljs.core.truth_(only)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(rt,only,txt_map,item,(0)) : valoric.kernel.fold_kid.call(null,rt,only,txt_map,item,(0)))], null):cljs.core.PersistentVector.EMPTY)], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__12903)].join('')));

}
});
valoric.kernel.fold_kid = (function valoric$kernel$fold_kid(rt,e,txt_map,item,at){
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"id");
var pos = cljs.core.str.cljs$core$IFn$_invoke$arity$1(at).padStart((8),"0");
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"k");
var folded_kind = valoric.kernel.fold_kind(rt,k,nid,txt_map,item);
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 3, ["id",(((item == null))?nid:valoric.kernel.scoped_id(nid,item)),"pos",pos,"k",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"each"))?"stack":k)], null),folded_kind,(function (){var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"style");
if(cljs.core.truth_(temp__5804__auto__)){
var st = temp__5804__auto__;
return new cljs.core.PersistentArrayMap(null, 1, ["style",st], null);
} else {
return null;
}
})()], 0));
});
valoric.kernel.fold_kids = (function valoric$kernel$fold_kids(rt,kids,txt_map,item){
var sorted = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__13012_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13012_SHARP_,"pos");
}),kids);
return cljs.core.vec(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (idx,kid){
return valoric.kernel.fold_kid(rt,kid,txt_map,item,idx);
}),sorted));
});
valoric.kernel.fold_app = (function valoric$kernel$fold_app(rt,txt_map){
var cells = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (c){
var cid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id");
var cty = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"ty");
return new cljs.core.PersistentArrayMap(null, 3, ["id",cid,"ty",cty,"init",cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),cid,valoric.kernel.zero(cty))], null);
}),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"cells"], null)));
var rk = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root","k"], null));
return new cljs.core.PersistentArrayMap(null, 4, ["v",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"v"], null)),"cells",cells,"edges",cljs.core.PersistentVector.EMPTY,"root",cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, ["id",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root","id"], null)),"k",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(rk,"each"))?"stack":rk)], null),valoric.kernel.fold_kind(rt,rk,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root","id"], null)),txt_map,null),(function (){var temp__5804__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root","style"], null));
if(cljs.core.truth_(temp__5804__auto__)){
var st = temp__5804__auto__;
return new cljs.core.PersistentArrayMap(null, 1, ["style",st], null);
} else {
return null;
}
})()], 0))], null);
});
valoric.kernel.said_view = (function valoric$kernel$said_view(rt,nid,slot,item){
var temp__5802__auto__ = valoric.kernel.field_slot(rt,nid,slot,item);
if(cljs.core.truth_(temp__5802__auto__)){
var live = temp__5802__auto__;
return live;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"slots","slots",276818598).cljs$core$IFn$_invoke$arity$1(rt),valoric.kernel.seat(nid,slot),"");
}
});
valoric.kernel.bound_view = (function valoric$kernel$bound_view(v){
if(typeof v === 'string'){
return v;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("gate 2 admitted an input on non-str",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"v","v",21465059),v], null));
}
});
valoric.kernel.child_view = (function valoric$kernel$child_view(rt,e,item){
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"id");
var pos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"pos");
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"k");
var m = cljs.core.volatile_BANG_(new cljs.core.PersistentArrayMap(null, 3, ["id",(((item == null))?nid:[cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"__",cljs.core.str.cljs$core$IFn$_invoke$arity$1((valoric.kernel.key_of.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.key_of.cljs$core$IFn$_invoke$arity$1(item) : valoric.kernel.key_of.call(null,item)))].join('')),"k",k,"pos",pos], null));
var G__13017_13553 = k;
switch (G__13017_13553) {
case "stack":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"dir")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__13013_SHARP_){
return (valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,p1__13013_SHARP_,item) : valoric.kernel.child_view.call(null,rt,p1__13013_SHARP_,item));
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids"))));

break;
case "grid":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"cols")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__13014_SHARP_){
return (valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,p1__13014_SHARP_,item) : valoric.kernel.child_view.call(null,rt,p1__13014_SHARP_,item));
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids"))));

break;
case "img":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"src")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"alt",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"alt")));

break;
case "text":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"content",valoric.kernel.said_view(rt,nid,"text",item)));

break;
case "button":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"label",valoric.kernel.said_view(rt,nid,"label",item)));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"act",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"act")));

break;
case "input":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cell",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"cell")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"placeholder",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"placeholder")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"value",valoric.kernel.bound_view(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"cell")))));

break;
case "each":
var src_13555 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"src");
var items_13556 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src_13555),"items",cljs.core.PersistentVector.EMPTY);
var sorted_kids_13557 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__13015_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13015_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids"));
var kids_views_13558 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__13018_13559 = cljs.core.seq(items_13556);
var chunk__13019_13560 = null;
var count__13020_13561 = (0);
var i__13021_13562 = (0);
while(true){
if((i__13021_13562 < count__13020_13561)){
var it_13563 = chunk__13019_13560.cljs$core$IIndexed$_nth$arity$2(null,i__13021_13562);
var seq__13030_13564 = cljs.core.seq(sorted_kids_13557);
var chunk__13031_13565 = null;
var count__13032_13566 = (0);
var i__13033_13567 = (0);
while(true){
if((i__13033_13567 < count__13032_13566)){
var kid_13568 = chunk__13031_13565.cljs$core$IIndexed$_nth$arity$2(null,i__13033_13567);
kids_views_13558.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_13558.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_13568,it_13563) : valoric.kernel.child_view.call(null,rt,kid_13568,it_13563))));


var G__13569 = seq__13030_13564;
var G__13570 = chunk__13031_13565;
var G__13571 = count__13032_13566;
var G__13572 = (i__13033_13567 + (1));
seq__13030_13564 = G__13569;
chunk__13031_13565 = G__13570;
count__13032_13566 = G__13571;
i__13033_13567 = G__13572;
continue;
} else {
var temp__5804__auto___13573 = cljs.core.seq(seq__13030_13564);
if(temp__5804__auto___13573){
var seq__13030_13574__$1 = temp__5804__auto___13573;
if(cljs.core.chunked_seq_QMARK_(seq__13030_13574__$1)){
var c__5525__auto___13575 = cljs.core.chunk_first(seq__13030_13574__$1);
var G__13576 = cljs.core.chunk_rest(seq__13030_13574__$1);
var G__13577 = c__5525__auto___13575;
var G__13578 = cljs.core.count(c__5525__auto___13575);
var G__13579 = (0);
seq__13030_13564 = G__13576;
chunk__13031_13565 = G__13577;
count__13032_13566 = G__13578;
i__13033_13567 = G__13579;
continue;
} else {
var kid_13580 = cljs.core.first(seq__13030_13574__$1);
kids_views_13558.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_13558.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_13580,it_13563) : valoric.kernel.child_view.call(null,rt,kid_13580,it_13563))));


var G__13581 = cljs.core.next(seq__13030_13574__$1);
var G__13582 = null;
var G__13583 = (0);
var G__13584 = (0);
seq__13030_13564 = G__13581;
chunk__13031_13565 = G__13582;
count__13032_13566 = G__13583;
i__13033_13567 = G__13584;
continue;
}
} else {
}
}
break;
}


var G__13585 = seq__13018_13559;
var G__13586 = chunk__13019_13560;
var G__13587 = count__13020_13561;
var G__13588 = (i__13021_13562 + (1));
seq__13018_13559 = G__13585;
chunk__13019_13560 = G__13586;
count__13020_13561 = G__13587;
i__13021_13562 = G__13588;
continue;
} else {
var temp__5804__auto___13589 = cljs.core.seq(seq__13018_13559);
if(temp__5804__auto___13589){
var seq__13018_13590__$1 = temp__5804__auto___13589;
if(cljs.core.chunked_seq_QMARK_(seq__13018_13590__$1)){
var c__5525__auto___13591 = cljs.core.chunk_first(seq__13018_13590__$1);
var G__13592 = cljs.core.chunk_rest(seq__13018_13590__$1);
var G__13593 = c__5525__auto___13591;
var G__13594 = cljs.core.count(c__5525__auto___13591);
var G__13595 = (0);
seq__13018_13559 = G__13592;
chunk__13019_13560 = G__13593;
count__13020_13561 = G__13594;
i__13021_13562 = G__13595;
continue;
} else {
var it_13596 = cljs.core.first(seq__13018_13590__$1);
var seq__13034_13597 = cljs.core.seq(sorted_kids_13557);
var chunk__13035_13598 = null;
var count__13036_13599 = (0);
var i__13037_13600 = (0);
while(true){
if((i__13037_13600 < count__13036_13599)){
var kid_13601 = chunk__13035_13598.cljs$core$IIndexed$_nth$arity$2(null,i__13037_13600);
kids_views_13558.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_13558.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_13601,it_13596) : valoric.kernel.child_view.call(null,rt,kid_13601,it_13596))));


var G__13602 = seq__13034_13597;
var G__13603 = chunk__13035_13598;
var G__13604 = count__13036_13599;
var G__13605 = (i__13037_13600 + (1));
seq__13034_13597 = G__13602;
chunk__13035_13598 = G__13603;
count__13036_13599 = G__13604;
i__13037_13600 = G__13605;
continue;
} else {
var temp__5804__auto___13606__$1 = cljs.core.seq(seq__13034_13597);
if(temp__5804__auto___13606__$1){
var seq__13034_13608__$1 = temp__5804__auto___13606__$1;
if(cljs.core.chunked_seq_QMARK_(seq__13034_13608__$1)){
var c__5525__auto___13609 = cljs.core.chunk_first(seq__13034_13608__$1);
var G__13610 = cljs.core.chunk_rest(seq__13034_13608__$1);
var G__13611 = c__5525__auto___13609;
var G__13612 = cljs.core.count(c__5525__auto___13609);
var G__13613 = (0);
seq__13034_13597 = G__13610;
chunk__13035_13598 = G__13611;
count__13036_13599 = G__13612;
i__13037_13600 = G__13613;
continue;
} else {
var kid_13614 = cljs.core.first(seq__13034_13608__$1);
kids_views_13558.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_13558.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_13614,it_13596) : valoric.kernel.child_view.call(null,rt,kid_13614,it_13596))));


var G__13615 = cljs.core.next(seq__13034_13608__$1);
var G__13616 = null;
var G__13617 = (0);
var G__13618 = (0);
seq__13034_13597 = G__13615;
chunk__13035_13598 = G__13616;
count__13036_13599 = G__13617;
i__13037_13600 = G__13618;
continue;
}
} else {
}
}
break;
}


var G__13619 = cljs.core.next(seq__13018_13590__$1);
var G__13620 = null;
var G__13621 = (0);
var G__13622 = (0);
seq__13018_13559 = G__13619;
chunk__13019_13560 = G__13620;
count__13020_13561 = G__13621;
i__13021_13562 = G__13622;
continue;
}
} else {
}
}
break;
}

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",src_13555));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.deref(kids_views_13558)));

break;
case "screen":
var at_13623 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"at");
var cur_screen_13624 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),at_13623,"");
var kids_13625 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids");
var only_13626 = cljs.core.some((function (p1__13016_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13016_SHARP_,"id"),cur_screen_13624)){
return p1__13016_SHARP_;
} else {
return null;
}
}),kids_13625);
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"at",at_13623));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",(cljs.core.truth_(only_13626)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,only_13626,item) : valoric.kernel.child_view.call(null,rt,only_13626,item))], null):cljs.core.PersistentVector.EMPTY)));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__13017_13553)].join('')));

}

return cljs.core.deref(m);
});
valoric.kernel.key_of = (function valoric$kernel$key_of(item){
var k = valoric.kernel.field_of(item,"key");
if(typeof k === 'string'){
return k;
} else {
return "?";
}
});
valoric.kernel.render_view = (function valoric$kernel$render_view(rt){
var root = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null));
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"id");
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"k");
var m = cljs.core.volatile_BANG_(new cljs.core.PersistentArrayMap(null, 2, ["id",nid,"k",k], null));
var G__13042_13627 = k;
switch (G__13042_13627) {
case "stack":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"dir")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__13038_SHARP_){
return valoric.kernel.child_view(rt,p1__13038_SHARP_,null);
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids"))));

break;
case "grid":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"cols")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__13039_SHARP_){
return valoric.kernel.child_view(rt,p1__13039_SHARP_,null);
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids"))));

break;
case "img":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"src")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"alt",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"alt")));

break;
case "text":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"content",valoric.kernel.said_view(rt,nid,"text",null)));

break;
case "button":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"label",valoric.kernel.said_view(rt,nid,"label",null)));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"act",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"act")));

break;
case "input":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cell",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"cell")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"placeholder",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"placeholder")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"value",valoric.kernel.bound_view(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"cell")))));

break;
case "each":
var src_13629 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"src");
var items_13630 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src_13629),"items",cljs.core.PersistentVector.EMPTY);
var sorted_kids_13631 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__13040_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13040_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids"));
var kids_views_13632 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__13043_13633 = cljs.core.seq(items_13630);
var chunk__13044_13634 = null;
var count__13045_13635 = (0);
var i__13046_13636 = (0);
while(true){
if((i__13046_13636 < count__13045_13635)){
var it_13637 = chunk__13044_13634.cljs$core$IIndexed$_nth$arity$2(null,i__13046_13636);
var seq__13055_13638 = cljs.core.seq(sorted_kids_13631);
var chunk__13056_13639 = null;
var count__13057_13640 = (0);
var i__13058_13641 = (0);
while(true){
if((i__13058_13641 < count__13057_13640)){
var kid_13642 = chunk__13056_13639.cljs$core$IIndexed$_nth$arity$2(null,i__13058_13641);
kids_views_13632.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_13632.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_13642,it_13637)));


var G__13643 = seq__13055_13638;
var G__13644 = chunk__13056_13639;
var G__13645 = count__13057_13640;
var G__13646 = (i__13058_13641 + (1));
seq__13055_13638 = G__13643;
chunk__13056_13639 = G__13644;
count__13057_13640 = G__13645;
i__13058_13641 = G__13646;
continue;
} else {
var temp__5804__auto___13647 = cljs.core.seq(seq__13055_13638);
if(temp__5804__auto___13647){
var seq__13055_13648__$1 = temp__5804__auto___13647;
if(cljs.core.chunked_seq_QMARK_(seq__13055_13648__$1)){
var c__5525__auto___13649 = cljs.core.chunk_first(seq__13055_13648__$1);
var G__13650 = cljs.core.chunk_rest(seq__13055_13648__$1);
var G__13651 = c__5525__auto___13649;
var G__13652 = cljs.core.count(c__5525__auto___13649);
var G__13653 = (0);
seq__13055_13638 = G__13650;
chunk__13056_13639 = G__13651;
count__13057_13640 = G__13652;
i__13058_13641 = G__13653;
continue;
} else {
var kid_13654 = cljs.core.first(seq__13055_13648__$1);
kids_views_13632.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_13632.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_13654,it_13637)));


var G__13655 = cljs.core.next(seq__13055_13648__$1);
var G__13656 = null;
var G__13657 = (0);
var G__13658 = (0);
seq__13055_13638 = G__13655;
chunk__13056_13639 = G__13656;
count__13057_13640 = G__13657;
i__13058_13641 = G__13658;
continue;
}
} else {
}
}
break;
}


var G__13659 = seq__13043_13633;
var G__13660 = chunk__13044_13634;
var G__13661 = count__13045_13635;
var G__13662 = (i__13046_13636 + (1));
seq__13043_13633 = G__13659;
chunk__13044_13634 = G__13660;
count__13045_13635 = G__13661;
i__13046_13636 = G__13662;
continue;
} else {
var temp__5804__auto___13663 = cljs.core.seq(seq__13043_13633);
if(temp__5804__auto___13663){
var seq__13043_13664__$1 = temp__5804__auto___13663;
if(cljs.core.chunked_seq_QMARK_(seq__13043_13664__$1)){
var c__5525__auto___13665 = cljs.core.chunk_first(seq__13043_13664__$1);
var G__13666 = cljs.core.chunk_rest(seq__13043_13664__$1);
var G__13667 = c__5525__auto___13665;
var G__13668 = cljs.core.count(c__5525__auto___13665);
var G__13669 = (0);
seq__13043_13633 = G__13666;
chunk__13044_13634 = G__13667;
count__13045_13635 = G__13668;
i__13046_13636 = G__13669;
continue;
} else {
var it_13670 = cljs.core.first(seq__13043_13664__$1);
var seq__13059_13671 = cljs.core.seq(sorted_kids_13631);
var chunk__13060_13672 = null;
var count__13061_13673 = (0);
var i__13062_13674 = (0);
while(true){
if((i__13062_13674 < count__13061_13673)){
var kid_13675 = chunk__13060_13672.cljs$core$IIndexed$_nth$arity$2(null,i__13062_13674);
kids_views_13632.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_13632.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_13675,it_13670)));


var G__13676 = seq__13059_13671;
var G__13677 = chunk__13060_13672;
var G__13678 = count__13061_13673;
var G__13679 = (i__13062_13674 + (1));
seq__13059_13671 = G__13676;
chunk__13060_13672 = G__13677;
count__13061_13673 = G__13678;
i__13062_13674 = G__13679;
continue;
} else {
var temp__5804__auto___13680__$1 = cljs.core.seq(seq__13059_13671);
if(temp__5804__auto___13680__$1){
var seq__13059_13681__$1 = temp__5804__auto___13680__$1;
if(cljs.core.chunked_seq_QMARK_(seq__13059_13681__$1)){
var c__5525__auto___13682 = cljs.core.chunk_first(seq__13059_13681__$1);
var G__13683 = cljs.core.chunk_rest(seq__13059_13681__$1);
var G__13684 = c__5525__auto___13682;
var G__13685 = cljs.core.count(c__5525__auto___13682);
var G__13686 = (0);
seq__13059_13671 = G__13683;
chunk__13060_13672 = G__13684;
count__13061_13673 = G__13685;
i__13062_13674 = G__13686;
continue;
} else {
var kid_13687 = cljs.core.first(seq__13059_13681__$1);
kids_views_13632.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_13632.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_13687,it_13670)));


var G__13688 = cljs.core.next(seq__13059_13681__$1);
var G__13689 = null;
var G__13690 = (0);
var G__13691 = (0);
seq__13059_13671 = G__13688;
chunk__13060_13672 = G__13689;
count__13061_13673 = G__13690;
i__13062_13674 = G__13691;
continue;
}
} else {
}
}
break;
}


var G__13692 = cljs.core.next(seq__13043_13664__$1);
var G__13693 = null;
var G__13694 = (0);
var G__13695 = (0);
seq__13043_13633 = G__13692;
chunk__13044_13634 = G__13693;
count__13045_13635 = G__13694;
i__13046_13636 = G__13695;
continue;
}
} else {
}
}
break;
}

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",src_13629));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.deref(kids_views_13632)));

break;
case "screen":
var at_13696 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"at");
var cur_screen_13697 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),at_13696,"");
var kids_13698 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids");
var only_13699 = cljs.core.some((function (p1__13041_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13041_SHARP_,"id"),cur_screen_13697)){
return p1__13041_SHARP_;
} else {
return null;
}
}),kids_13698);
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"at",at_13696));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",(cljs.core.truth_(only_13699)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.kernel.child_view(rt,only_13699,null)], null):cljs.core.PersistentVector.EMPTY)));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__13042_13627)].join('')));

}

return valoric.kernel.to_json_str(cljs.core.deref(m));
});
valoric.kernel.state_hash = (function valoric$kernel$state_hash(s){
var len = cljs.core.count(s);
var i = (0);
var acc = (0);
while(true){
if((i < len)){
var c = s.charCodeAt(i);
var G__13700 = (i + (1));
var G__13701 = (((acc * (31)) + c) & (1073741823));
i = G__13700;
acc = G__13701;
continue;
} else {
return acc;
}
break;
}
});
valoric.kernel.get_state_hash = (function valoric$kernel$get_state_hash(rt){
return valoric.kernel.state_hash(valoric.kernel.to_json_str(valoric.kernel.fold_app(rt,cljs.core.PersistentArrayMap.EMPTY)));
});
valoric.kernel.expected_hashes = cljs.core.PersistentHashMap.fromArrays(["studio","desk","hero","stock","brand","menu","hours","cart","queue","foot","field","split","clock","todos","gallery","tracker","board","feed","cargo","price","feat"],[(916854693),(292961580),(190980484),(121491037),(1068874117),(1027937855),(554172377),(1065361116),(366908999),(814717747),(343922787),(645705744),(240479076),(993568028),(948521415),(445655985),(731695905),(52891844),(1003131478),(967843893),(1034798921)]);

//# sourceMappingURL=valoric.kernel.js.map
