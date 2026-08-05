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
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(acc),cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18756 = c;
switch (G__18756) {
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
return ["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.escape_json_str(k)),"\":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18758 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(val,orig_key);
return (valoric.kernel.to_json_str.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.to_json_str.cljs$core$IFn$_invoke$arity$1(G__18758) : valoric.kernel.to_json_str.call(null,G__18758));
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
var G__18761 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t");
switch (G__18761) {
case "list":
var G__18762 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"of");
var G__18763 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"of");
return (valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2(G__18762,G__18763) : valoric.kernel.eq_ty.call(null,G__18762,G__18763));

break;
case "rec":
var fa = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18759_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18759_SHARP_,"name");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"fields"));
var fb = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18760_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18760_SHARP_,"name");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"fields"));
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(fa),cljs.core.count(fb))) && (cljs.core.every_QMARK_(cljs.core.true_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (x,y){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"name"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"name"));
if(and__5000__auto____$1){
var G__18764 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"ty");
var G__18765 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"ty");
return (valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2(G__18764,G__18765) : valoric.kernel.eq_ty.call(null,G__18764,G__18765));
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
var G__18767 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t");
switch (G__18767) {
case "list":
return new cljs.core.PersistentArrayMap(null, 2, ["t","list","of",cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of")], null);

break;
case "rec":
return new cljs.core.PersistentArrayMap(null, 2, ["t","rec","fields",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (f){
return new cljs.core.PersistentArrayMap(null, 2, ["name",cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),"ty",(function (){var G__18768 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v");
return (valoric.kernel.ty_of_val.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.ty_of_val.cljs$core$IFn$_invoke$arity$1(G__18768) : valoric.kernel.ty_of_val.call(null,G__18768));
})()], null);
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18766_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18766_SHARP_,"k");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields")))], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18767)].join('')));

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

return new cljs.core.PersistentArrayMap(null, 2, ["k",cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"name"),"v",(function (){var G__18769 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"ty");
return (valoric.kernel.zero.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.zero.cljs$core$IFn$_invoke$arity$1(G__18769) : valoric.kernel.zero.call(null,G__18769));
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
var G__18770 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fa,k);
var G__18771 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fb,k);
return (valoric.kernel.eq_val.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_val.cljs$core$IFn$_invoke$arity$2(G__18770,G__18771) : valoric.kernel.eq_val.call(null,G__18770,G__18771));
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
var G__19081 = (i + (1));
var G__19082 = next_n;
i = G__19081;
n = G__19082;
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
var G__18772 = f;
switch (G__18772) {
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
throw (new Error(["No matching clause: ",G__18772].join('')));

}
} else {
var fn_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"fn");
var G__18773 = fn_name;
switch (G__18773) {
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
if(cljs.core.contains_QMARK_(x,"lit")){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"lit");
} else {
if(cljs.core.contains_QMARK_(x,"cell")){
var G__18774 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"cell");
return (cell_lookup.cljs$core$IFn$_invoke$arity$1 ? cell_lookup.cljs$core$IFn$_invoke$arity$1(G__18774) : cell_lookup.call(null,G__18774));
} else {
if(cljs.core.contains_QMARK_(x,"field")){
var G__18775 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"field");
return (field_lookup.cljs$core$IFn$_invoke$arity$1 ? field_lookup.cljs$core$IFn$_invoke$arity$1(G__18775) : field_lookup.call(null,G__18775));
} else {
if(cljs.core.contains_QMARK_(x,"op")){
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"op");
var l = (function (){var G__18776 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
var G__18777 = cell_lookup;
var G__18778 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__18776,G__18777,G__18778) : valoric.kernel.eval_expr.call(null,G__18776,G__18777,G__18778));
})();
var r = (function (){var G__18779 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
var G__18780 = cell_lookup;
var G__18781 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__18779,G__18780,G__18781) : valoric.kernel.eval_expr.call(null,G__18779,G__18780,G__18781));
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
var to_val = (function (){var G__18782 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"to");
var G__18783 = cell_lookup;
var G__18784 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__18782,G__18783,G__18784) : valoric.kernel.eval_expr.call(null,G__18782,G__18783,G__18784));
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
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__18785 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18785) : valoric.kernel.expr_cells.call(null,G__18785));
})(),(function (){var G__18786 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18786) : valoric.kernel.expr_cells.call(null,G__18786));
})());
} else {
if(cljs.core.contains_QMARK_(x,"fn")){
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"fn");
if(((cljs.core.map_QMARK_(f)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"fn"),"filter")))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__18787 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18787) : valoric.kernel.expr_cells.call(null,G__18787));
})(),(function (){var G__18788 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"to");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18788) : valoric.kernel.expr_cells.call(null,G__18788));
})());
} else {
var G__18789 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18789) : valoric.kernel.expr_cells.call(null,G__18789));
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
var deg = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__18790_SHARP_){
return cljs.core.contains_QMARK_(derived_from,p1__18790_SHARP_);
}),srcs));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,cid,deg);
}),cljs.core.PersistentArrayMap.EMPTY,cljs.core.keys(derived_from));
var queue = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__18791_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((0),cljs.core.get.cljs$core$IFn$_invoke$arity$2(in_degree,p1__18791_SHARP_));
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
var vec__18799 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (queue__$1,order,in_deg,cid,next_queue,in_degree,queue){
return (function (p__18802,other){
var vec__18803 = p__18802;
var q = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18803,(0),null);
var idg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18803,(1),null);
var srcs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(derived_sources,other);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([cid]),srcs))){
var deg = (cljs.core.get.cljs$core$IFn$_invoke$arity$2(idg,other) - (1));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(deg,(0)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(q,other):q),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(idg,other,deg)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [q,idg], null);
}
});})(queue__$1,order,in_deg,cid,next_queue,in_degree,queue))
,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [next_queue,in_deg], null),cljs.core.keys(derived_from));
var next_queue_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18799,(0),null);
var next_in_deg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18799,(1),null);
var G__19093 = next_queue_SINGLEQUOTE_;
var G__19094 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(order,cid);
var G__19095 = next_in_deg;
queue__$1 = G__19093;
order = G__19094;
in_deg = G__19095;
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
var seq__18806 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(kids)));
var chunk__18807 = null;
var count__18808 = (0);
var i__18809 = (0);
while(true){
if((i__18809 < count__18808)){
var i = chunk__18807.cljs$core$IIndexed$_nth$arity$2(null,i__18809);
var G__18820_19097 = kinds;
var G__18821_19098 = paths;
var G__18822_19099 = slots;
var G__18823_19100 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(kids,i);
var G__18824_19101 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
(valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5(G__18820_19097,G__18821_19098,G__18822_19099,G__18823_19100,G__18824_19101) : valoric.kernel.seed.call(null,G__18820_19097,G__18821_19098,G__18822_19099,G__18823_19100,G__18824_19101));


var G__19102 = seq__18806;
var G__19103 = chunk__18807;
var G__19104 = count__18808;
var G__19105 = (i__18809 + (1));
seq__18806 = G__19102;
chunk__18807 = G__19103;
count__18808 = G__19104;
i__18809 = G__19105;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18806);
if(temp__5804__auto__){
var seq__18806__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18806__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18806__$1);
var G__19106 = cljs.core.chunk_rest(seq__18806__$1);
var G__19107 = c__5525__auto__;
var G__19108 = cljs.core.count(c__5525__auto__);
var G__19109 = (0);
seq__18806 = G__19106;
chunk__18807 = G__19107;
count__18808 = G__19108;
i__18809 = G__19109;
continue;
} else {
var i = cljs.core.first(seq__18806__$1);
var G__18825_19110 = kinds;
var G__18826_19111 = paths;
var G__18827_19112 = slots;
var G__18828_19113 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(kids,i);
var G__18829_19114 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
(valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5(G__18825_19110,G__18826_19111,G__18827_19112,G__18828_19113,G__18829_19114) : valoric.kernel.seed.call(null,G__18825_19110,G__18826_19111,G__18827_19112,G__18828_19113,G__18829_19114));


var G__19115 = cljs.core.next(seq__18806__$1);
var G__19116 = null;
var G__19117 = (0);
var G__19118 = (0);
seq__18806 = G__19115;
chunk__18807 = G__19116;
count__18808 = G__19117;
i__18809 = G__19118;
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
var seq__18830_19119 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__18831_19120 = null;
var count__18832_19121 = (0);
var i__18833_19122 = (0);
while(true){
if((i__18833_19122 < count__18832_19121)){
var i_19123 = chunk__18831_19120.cljs$core$IIndexed$_nth$arity$2(null,i__18833_19122);
if(cljs.core.contains_QMARK_(due,i_19123)){
var e_19124 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_19123);
var src_19125 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19124,"src");
if(((typeof src_19125 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_19125,".")))))){
var val_19126 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(state),src_19125);
var slot_val_19127 = valoric.kernel.apply_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19124,"fn"),val_19126);
var seat_id_19128 = valoric.kernel.seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19124,"dst"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19124,"slot"));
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

slots.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(slots.cljs$core$IDeref$_deref$arity$1(null),seat_id_19128,slot_val_19127));
} else {
}
} else {
}


var G__19129 = seq__18830_19119;
var G__19130 = chunk__18831_19120;
var G__19131 = count__18832_19121;
var G__19132 = (i__18833_19122 + (1));
seq__18830_19119 = G__19129;
chunk__18831_19120 = G__19130;
count__18832_19121 = G__19131;
i__18833_19122 = G__19132;
continue;
} else {
var temp__5804__auto___19133 = cljs.core.seq(seq__18830_19119);
if(temp__5804__auto___19133){
var seq__18830_19134__$1 = temp__5804__auto___19133;
if(cljs.core.chunked_seq_QMARK_(seq__18830_19134__$1)){
var c__5525__auto___19135 = cljs.core.chunk_first(seq__18830_19134__$1);
var G__19136 = cljs.core.chunk_rest(seq__18830_19134__$1);
var G__19137 = c__5525__auto___19135;
var G__19138 = cljs.core.count(c__5525__auto___19135);
var G__19139 = (0);
seq__18830_19119 = G__19136;
chunk__18831_19120 = G__19137;
count__18832_19121 = G__19138;
i__18833_19122 = G__19139;
continue;
} else {
var i_19140 = cljs.core.first(seq__18830_19134__$1);
if(cljs.core.contains_QMARK_(due,i_19140)){
var e_19141 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_19140);
var src_19142 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19141,"src");
if(((typeof src_19142 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_19142,".")))))){
var val_19143 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(state),src_19142);
var slot_val_19144 = valoric.kernel.apply_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19141,"fn"),val_19143);
var seat_id_19145 = valoric.kernel.seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19141,"dst"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19141,"slot"));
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

slots.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(slots.cljs$core$IDeref$_deref$arity$1(null),seat_id_19145,slot_val_19144));
} else {
}
} else {
}


var G__19146 = cljs.core.next(seq__18830_19134__$1);
var G__19147 = null;
var G__19148 = (0);
var G__19149 = (0);
seq__18830_19119 = G__19146;
chunk__18831_19120 = G__19147;
count__18832_19121 = G__19148;
i__18833_19122 = G__19149;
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
var seq__18834_19150 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"cells"));
var chunk__18835_19151 = null;
var count__18836_19152 = (0);
var i__18837_19153 = (0);
while(true){
if((i__18837_19153 < count__18836_19152)){
var c_19154 = chunk__18835_19151.cljs$core$IIndexed$_nth$arity$2(null,i__18837_19153);
var cid_19155 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19154,"id");
var cty_19156 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19154,"ty");
cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_19155,cty_19156));

var temp__5802__auto___19157 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19154,"from");
if(cljs.core.truth_(temp__5802__auto___19157)){
var from_19158 = temp__5802__auto___19157;
derived_from.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_from.cljs$core$IDeref$_deref$arity$1(null),cid_19155,from_19158));

var srcs_19159 = valoric.kernel.expr_cells(from_19158);
derived_sources.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_sources.cljs$core$IDeref$_deref$arity$1(null),cid_19155,srcs_19159));

cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19155,valoric.kernel.zero(cty_19156)));

var seq__18846_19160 = cljs.core.seq(srcs_19159);
var chunk__18847_19161 = null;
var count__18848_19162 = (0);
var i__18849_19163 = (0);
while(true){
if((i__18849_19163 < count__18848_19162)){
var src_19164 = chunk__18847_19161.cljs$core$IIndexed$_nth$arity$2(null,i__18849_19163);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_19164,((function (seq__18846_19160,chunk__18847_19161,count__18848_19162,i__18849_19163,seq__18834_19150,chunk__18835_19151,count__18836_19152,i__18837_19153,src_19164,srcs_19159,from_19158,temp__5802__auto___19157,cid_19155,cty_19156,c_19154,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_19155);
});})(seq__18846_19160,chunk__18847_19161,count__18848_19162,i__18849_19163,seq__18834_19150,chunk__18835_19151,count__18836_19152,i__18837_19153,src_19164,srcs_19159,from_19158,temp__5802__auto___19157,cid_19155,cty_19156,c_19154,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__19165 = seq__18846_19160;
var G__19166 = chunk__18847_19161;
var G__19167 = count__18848_19162;
var G__19168 = (i__18849_19163 + (1));
seq__18846_19160 = G__19165;
chunk__18847_19161 = G__19166;
count__18848_19162 = G__19167;
i__18849_19163 = G__19168;
continue;
} else {
var temp__5804__auto___19169 = cljs.core.seq(seq__18846_19160);
if(temp__5804__auto___19169){
var seq__18846_19170__$1 = temp__5804__auto___19169;
if(cljs.core.chunked_seq_QMARK_(seq__18846_19170__$1)){
var c__5525__auto___19171 = cljs.core.chunk_first(seq__18846_19170__$1);
var G__19172 = cljs.core.chunk_rest(seq__18846_19170__$1);
var G__19173 = c__5525__auto___19171;
var G__19174 = cljs.core.count(c__5525__auto___19171);
var G__19175 = (0);
seq__18846_19160 = G__19172;
chunk__18847_19161 = G__19173;
count__18848_19162 = G__19174;
i__18849_19163 = G__19175;
continue;
} else {
var src_19176 = cljs.core.first(seq__18846_19170__$1);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_19176,((function (seq__18846_19160,chunk__18847_19161,count__18848_19162,i__18849_19163,seq__18834_19150,chunk__18835_19151,count__18836_19152,i__18837_19153,src_19176,seq__18846_19170__$1,temp__5804__auto___19169,srcs_19159,from_19158,temp__5802__auto___19157,cid_19155,cty_19156,c_19154,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_19155);
});})(seq__18846_19160,chunk__18847_19161,count__18848_19162,i__18849_19163,seq__18834_19150,chunk__18835_19151,count__18836_19152,i__18837_19153,src_19176,seq__18846_19170__$1,temp__5804__auto___19169,srcs_19159,from_19158,temp__5802__auto___19157,cid_19155,cty_19156,c_19154,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__19177 = cljs.core.next(seq__18846_19170__$1);
var G__19178 = null;
var G__19179 = (0);
var G__19180 = (0);
seq__18846_19160 = G__19177;
chunk__18847_19161 = G__19178;
count__18848_19162 = G__19179;
i__18849_19163 = G__19180;
continue;
}
} else {
}
}
break;
}
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19155,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19154,"init")));
}


var G__19181 = seq__18834_19150;
var G__19182 = chunk__18835_19151;
var G__19183 = count__18836_19152;
var G__19184 = (i__18837_19153 + (1));
seq__18834_19150 = G__19181;
chunk__18835_19151 = G__19182;
count__18836_19152 = G__19183;
i__18837_19153 = G__19184;
continue;
} else {
var temp__5804__auto___19185 = cljs.core.seq(seq__18834_19150);
if(temp__5804__auto___19185){
var seq__18834_19186__$1 = temp__5804__auto___19185;
if(cljs.core.chunked_seq_QMARK_(seq__18834_19186__$1)){
var c__5525__auto___19187 = cljs.core.chunk_first(seq__18834_19186__$1);
var G__19188 = cljs.core.chunk_rest(seq__18834_19186__$1);
var G__19189 = c__5525__auto___19187;
var G__19190 = cljs.core.count(c__5525__auto___19187);
var G__19191 = (0);
seq__18834_19150 = G__19188;
chunk__18835_19151 = G__19189;
count__18836_19152 = G__19190;
i__18837_19153 = G__19191;
continue;
} else {
var c_19192 = cljs.core.first(seq__18834_19186__$1);
var cid_19193 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19192,"id");
var cty_19194 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19192,"ty");
cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_19193,cty_19194));

var temp__5802__auto___19195 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19192,"from");
if(cljs.core.truth_(temp__5802__auto___19195)){
var from_19196 = temp__5802__auto___19195;
derived_from.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_from.cljs$core$IDeref$_deref$arity$1(null),cid_19193,from_19196));

var srcs_19197 = valoric.kernel.expr_cells(from_19196);
derived_sources.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_sources.cljs$core$IDeref$_deref$arity$1(null),cid_19193,srcs_19197));

cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19193,valoric.kernel.zero(cty_19194)));

var seq__18850_19198 = cljs.core.seq(srcs_19197);
var chunk__18851_19199 = null;
var count__18852_19200 = (0);
var i__18853_19201 = (0);
while(true){
if((i__18853_19201 < count__18852_19200)){
var src_19202 = chunk__18851_19199.cljs$core$IIndexed$_nth$arity$2(null,i__18853_19201);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_19202,((function (seq__18850_19198,chunk__18851_19199,count__18852_19200,i__18853_19201,seq__18834_19150,chunk__18835_19151,count__18836_19152,i__18837_19153,src_19202,srcs_19197,from_19196,temp__5802__auto___19195,cid_19193,cty_19194,c_19192,seq__18834_19186__$1,temp__5804__auto___19185,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_19193);
});})(seq__18850_19198,chunk__18851_19199,count__18852_19200,i__18853_19201,seq__18834_19150,chunk__18835_19151,count__18836_19152,i__18837_19153,src_19202,srcs_19197,from_19196,temp__5802__auto___19195,cid_19193,cty_19194,c_19192,seq__18834_19186__$1,temp__5804__auto___19185,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__19203 = seq__18850_19198;
var G__19204 = chunk__18851_19199;
var G__19205 = count__18852_19200;
var G__19206 = (i__18853_19201 + (1));
seq__18850_19198 = G__19203;
chunk__18851_19199 = G__19204;
count__18852_19200 = G__19205;
i__18853_19201 = G__19206;
continue;
} else {
var temp__5804__auto___19207__$1 = cljs.core.seq(seq__18850_19198);
if(temp__5804__auto___19207__$1){
var seq__18850_19208__$1 = temp__5804__auto___19207__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18850_19208__$1)){
var c__5525__auto___19209 = cljs.core.chunk_first(seq__18850_19208__$1);
var G__19210 = cljs.core.chunk_rest(seq__18850_19208__$1);
var G__19211 = c__5525__auto___19209;
var G__19212 = cljs.core.count(c__5525__auto___19209);
var G__19213 = (0);
seq__18850_19198 = G__19210;
chunk__18851_19199 = G__19211;
count__18852_19200 = G__19212;
i__18853_19201 = G__19213;
continue;
} else {
var src_19214 = cljs.core.first(seq__18850_19208__$1);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_19214,((function (seq__18850_19198,chunk__18851_19199,count__18852_19200,i__18853_19201,seq__18834_19150,chunk__18835_19151,count__18836_19152,i__18837_19153,src_19214,seq__18850_19208__$1,temp__5804__auto___19207__$1,srcs_19197,from_19196,temp__5802__auto___19195,cid_19193,cty_19194,c_19192,seq__18834_19186__$1,temp__5804__auto___19185,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_19193);
});})(seq__18850_19198,chunk__18851_19199,count__18852_19200,i__18853_19201,seq__18834_19150,chunk__18835_19151,count__18836_19152,i__18837_19153,src_19214,seq__18850_19208__$1,temp__5804__auto___19207__$1,srcs_19197,from_19196,temp__5802__auto___19195,cid_19193,cty_19194,c_19192,seq__18834_19186__$1,temp__5804__auto___19185,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__19215 = cljs.core.next(seq__18850_19208__$1);
var G__19216 = null;
var G__19217 = (0);
var G__19218 = (0);
seq__18850_19198 = G__19215;
chunk__18851_19199 = G__19216;
count__18852_19200 = G__19217;
i__18853_19201 = G__19218;
continue;
}
} else {
}
}
break;
}
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19193,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19192,"init")));
}


var G__19219 = cljs.core.next(seq__18834_19186__$1);
var G__19220 = null;
var G__19221 = (0);
var G__19222 = (0);
seq__18834_19150 = G__19219;
chunk__18835_19151 = G__19220;
count__18836_19152 = G__19221;
i__18837_19153 = G__19222;
continue;
}
} else {
}
}
break;
}

var derived_order = valoric.kernel.topo_order(cljs.core.deref(derived_from),cljs.core.deref(derived_sources));
var _ = (function (){var seq__18854 = cljs.core.seq(derived_order);
var chunk__18855 = null;
var count__18856 = (0);
var i__18857 = (0);
while(true){
if((i__18857 < count__18856)){
var cid = chunk__18855.cljs$core$IIndexed$_nth$arity$2(null,i__18857);
var from_19223 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(derived_from),cid);
var val_19224 = valoric.kernel.eval_expr(from_19223,((function (seq__18854,chunk__18855,count__18856,i__18857,from_19223,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__18854,chunk__18855,count__18856,i__18857,from_19223,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
,((function (seq__18854,chunk__18855,count__18856,i__18857,from_19223,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__18854,chunk__18855,count__18856,i__18857,from_19223,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
);
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid,val_19224));


var G__19225 = seq__18854;
var G__19226 = chunk__18855;
var G__19227 = count__18856;
var G__19228 = (i__18857 + (1));
seq__18854 = G__19225;
chunk__18855 = G__19226;
count__18856 = G__19227;
i__18857 = G__19228;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18854);
if(temp__5804__auto__){
var seq__18854__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18854__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18854__$1);
var G__19229 = cljs.core.chunk_rest(seq__18854__$1);
var G__19230 = c__5525__auto__;
var G__19231 = cljs.core.count(c__5525__auto__);
var G__19232 = (0);
seq__18854 = G__19229;
chunk__18855 = G__19230;
count__18856 = G__19231;
i__18857 = G__19232;
continue;
} else {
var cid = cljs.core.first(seq__18854__$1);
var from_19233 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(derived_from),cid);
var val_19234 = valoric.kernel.eval_expr(from_19233,((function (seq__18854,chunk__18855,count__18856,i__18857,from_19233,cid,seq__18854__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__18854,chunk__18855,count__18856,i__18857,from_19233,cid,seq__18854__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
,((function (seq__18854,chunk__18855,count__18856,i__18857,from_19233,cid,seq__18854__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__18854,chunk__18855,count__18856,i__18857,from_19233,cid,seq__18854__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
);
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid,val_19234));


var G__19235 = cljs.core.next(seq__18854__$1);
var G__19236 = null;
var G__19237 = (0);
var G__19238 = (0);
seq__18854 = G__19235;
chunk__18855 = G__19236;
count__18856 = G__19237;
i__18857 = G__19238;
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
var ___$2 = (function (){var seq__18858 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__18859 = null;
var count__18860 = (0);
var i__18861 = (0);
while(true){
if((i__18861 < count__18860)){
var i = chunk__18859.cljs$core$IIndexed$_nth$arity$2(null,i__18861);
var e_19239 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i);
var src_19240 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19239,"src");
if(((typeof src_19240 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_19240,".")))))){
by_cell.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(by_cell.cljs$core$IDeref$_deref$arity$1(null),src_19240,((function (seq__18858,chunk__18859,count__18860,i__18861,e_19239,src_19240,i,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),i);
});})(seq__18858,chunk__18859,count__18860,i__18861,e_19239,src_19240,i,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));
} else {
}


var G__19241 = seq__18858;
var G__19242 = chunk__18859;
var G__19243 = count__18860;
var G__19244 = (i__18861 + (1));
seq__18858 = G__19241;
chunk__18859 = G__19242;
count__18860 = G__19243;
i__18861 = G__19244;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18858);
if(temp__5804__auto__){
var seq__18858__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18858__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18858__$1);
var G__19245 = cljs.core.chunk_rest(seq__18858__$1);
var G__19246 = c__5525__auto__;
var G__19247 = cljs.core.count(c__5525__auto__);
var G__19248 = (0);
seq__18858 = G__19245;
chunk__18859 = G__19246;
count__18860 = G__19247;
i__18861 = G__19248;
continue;
} else {
var i = cljs.core.first(seq__18858__$1);
var e_19249 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i);
var src_19250 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19249,"src");
if(((typeof src_19250 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_19250,".")))))){
by_cell.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(by_cell.cljs$core$IDeref$_deref$arity$1(null),src_19250,((function (seq__18858,chunk__18859,count__18860,i__18861,e_19249,src_19250,i,seq__18858__$1,temp__5804__auto__,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),i);
});})(seq__18858,chunk__18859,count__18860,i__18861,e_19249,src_19250,i,seq__18858__$1,temp__5804__auto__,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));
} else {
}


var G__19251 = cljs.core.next(seq__18858__$1);
var G__19252 = null;
var G__19253 = (0);
var G__19254 = (0);
seq__18858 = G__19251;
chunk__18859 = G__19252;
count__18860 = G__19253;
i__18861 = G__19254;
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
var seq__18863_19257 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(writes)));
var chunk__18864_19258 = null;
var count__18865_19259 = (0);
var i__18866_19260 = (0);
while(true){
if((i__18866_19260 < count__18865_19259)){
var i_19261 = chunk__18864_19258.cljs$core$IIndexed$_nth$arity$2(null,i__18866_19260);
var w_19262 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(writes,i_19261);
var cid_19263 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19262,"cell");
var val_19264 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19262,"val");
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_19263)))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19261),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19263),"\""].join('')], null)));
} else {
var held_19265 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_19263);
var vty_19266 = valoric.kernel.ty_of_val(val_19264);
if(cljs.core.not(valoric.kernel.eq_ty(vty_19266,held_19265))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19261),"].val"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19263),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(held_19265)),", the write holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(vty_19266))].join('')], null)));
} else {
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_19263)){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19261),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19263),"\" is derived, only its sources may be written"].join('')], null)));
} else {

}
}

}


var G__19268 = seq__18863_19257;
var G__19269 = chunk__18864_19258;
var G__19270 = count__18865_19259;
var G__19271 = (i__18866_19260 + (1));
seq__18863_19257 = G__19268;
chunk__18864_19258 = G__19269;
count__18865_19259 = G__19270;
i__18866_19260 = G__19271;
continue;
} else {
var temp__5804__auto___19272 = cljs.core.seq(seq__18863_19257);
if(temp__5804__auto___19272){
var seq__18863_19273__$1 = temp__5804__auto___19272;
if(cljs.core.chunked_seq_QMARK_(seq__18863_19273__$1)){
var c__5525__auto___19274 = cljs.core.chunk_first(seq__18863_19273__$1);
var G__19275 = cljs.core.chunk_rest(seq__18863_19273__$1);
var G__19276 = c__5525__auto___19274;
var G__19277 = cljs.core.count(c__5525__auto___19274);
var G__19278 = (0);
seq__18863_19257 = G__19275;
chunk__18864_19258 = G__19276;
count__18865_19259 = G__19277;
i__18866_19260 = G__19278;
continue;
} else {
var i_19279 = cljs.core.first(seq__18863_19273__$1);
var w_19280 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(writes,i_19279);
var cid_19281 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19280,"cell");
var val_19282 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19280,"val");
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_19281)))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19279),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19281),"\""].join('')], null)));
} else {
var held_19283 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_19281);
var vty_19284 = valoric.kernel.ty_of_val(val_19282);
if(cljs.core.not(valoric.kernel.eq_ty(vty_19284,held_19283))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19279),"].val"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19281),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(held_19283)),", the write holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(vty_19284))].join('')], null)));
} else {
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_19281)){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19279),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19281),"\" is derived, only its sources may be written"].join('')], null)));
} else {

}
}

}


var G__19289 = cljs.core.next(seq__18863_19273__$1);
var G__19290 = null;
var G__19291 = (0);
var G__19292 = (0);
seq__18863_19257 = G__19289;
chunk__18864_19258 = G__19290;
count__18865_19259 = G__19291;
i__18866_19260 = G__19292;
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
var seq__18867_19293 = cljs.core.seq(writes);
var chunk__18868_19294 = null;
var count__18869_19295 = (0);
var i__18870_19296 = (0);
while(true){
if((i__18870_19296 < count__18869_19295)){
var w_19297 = chunk__18868_19294.cljs$core$IIndexed$_nth$arity$2(null,i__18870_19296);
var cid_19298 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19297,"cell");
var val_19299 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19297,"val");
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19298,val_19299));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_19298,true));

var temp__5804__auto___19300 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_19298);
if(cljs.core.truth_(temp__5804__auto___19300)){
var fed_19301 = temp__5804__auto___19300;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_19301));
} else {
}


var G__19302 = seq__18867_19293;
var G__19303 = chunk__18868_19294;
var G__19304 = count__18869_19295;
var G__19305 = (i__18870_19296 + (1));
seq__18867_19293 = G__19302;
chunk__18868_19294 = G__19303;
count__18869_19295 = G__19304;
i__18870_19296 = G__19305;
continue;
} else {
var temp__5804__auto___19306 = cljs.core.seq(seq__18867_19293);
if(temp__5804__auto___19306){
var seq__18867_19307__$1 = temp__5804__auto___19306;
if(cljs.core.chunked_seq_QMARK_(seq__18867_19307__$1)){
var c__5525__auto___19308 = cljs.core.chunk_first(seq__18867_19307__$1);
var G__19309 = cljs.core.chunk_rest(seq__18867_19307__$1);
var G__19310 = c__5525__auto___19308;
var G__19311 = cljs.core.count(c__5525__auto___19308);
var G__19312 = (0);
seq__18867_19293 = G__19309;
chunk__18868_19294 = G__19310;
count__18869_19295 = G__19311;
i__18870_19296 = G__19312;
continue;
} else {
var w_19313 = cljs.core.first(seq__18867_19307__$1);
var cid_19314 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19313,"cell");
var val_19315 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19313,"val");
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19314,val_19315));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_19314,true));

var temp__5804__auto___19316__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_19314);
if(cljs.core.truth_(temp__5804__auto___19316__$1)){
var fed_19317 = temp__5804__auto___19316__$1;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_19317));
} else {
}


var G__19318 = cljs.core.next(seq__18867_19307__$1);
var G__19319 = null;
var G__19320 = (0);
var G__19321 = (0);
seq__18867_19293 = G__19318;
chunk__18868_19294 = G__19319;
count__18869_19295 = G__19320;
i__18870_19296 = G__19321;
continue;
}
} else {
}
}
break;
}

var seq__18871_19322 = cljs.core.seq(new cljs.core.Keyword(null,"derived-order","derived-order",936805789).cljs$core$IFn$_invoke$arity$1(rt));
var chunk__18872_19323 = null;
var count__18873_19324 = (0);
var i__18874_19325 = (0);
while(true){
if((i__18874_19325 < count__18873_19324)){
var cid_19326 = chunk__18872_19323.cljs$core$IIndexed$_nth$arity$2(null,i__18874_19325);
var srcs_19331 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-sources","derived-sources",-1824299857).cljs$core$IFn$_invoke$arity$1(rt),cid_19326);
var dirty_19332 = cljs.core.some(((function (seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,srcs_19331,cid_19326,cells,changed,touched,errors){
return (function (p1__18862_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.deref(changed),p1__18862_SHARP_);
});})(seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,srcs_19331,cid_19326,cells,changed,touched,errors))
,srcs_19331);
if(cljs.core.truth_(dirty_19332)){
var before_19333 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),cid_19326);
var after_19334 = valoric.kernel.eval_expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_19326),((function (seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,before_19333,srcs_19331,dirty_19332,cid_19326,cells,changed,touched,errors){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,before_19333,srcs_19331,dirty_19332,cid_19326,cells,changed,touched,errors))
,((function (seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,before_19333,srcs_19331,dirty_19332,cid_19326,cells,changed,touched,errors){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,before_19333,srcs_19331,dirty_19332,cid_19326,cells,changed,touched,errors))
);
if(valoric.kernel.eq_val(before_19333,after_19334)){
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19326,after_19334));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_19326,true));

var temp__5804__auto___19335 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_19326);
if(cljs.core.truth_(temp__5804__auto___19335)){
var fed_19336 = temp__5804__auto___19335;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_19336));
} else {
}
}
} else {
}


var G__19337 = seq__18871_19322;
var G__19338 = chunk__18872_19323;
var G__19339 = count__18873_19324;
var G__19340 = (i__18874_19325 + (1));
seq__18871_19322 = G__19337;
chunk__18872_19323 = G__19338;
count__18873_19324 = G__19339;
i__18874_19325 = G__19340;
continue;
} else {
var temp__5804__auto___19341 = cljs.core.seq(seq__18871_19322);
if(temp__5804__auto___19341){
var seq__18871_19342__$1 = temp__5804__auto___19341;
if(cljs.core.chunked_seq_QMARK_(seq__18871_19342__$1)){
var c__5525__auto___19343 = cljs.core.chunk_first(seq__18871_19342__$1);
var G__19344 = cljs.core.chunk_rest(seq__18871_19342__$1);
var G__19345 = c__5525__auto___19343;
var G__19346 = cljs.core.count(c__5525__auto___19343);
var G__19347 = (0);
seq__18871_19322 = G__19344;
chunk__18872_19323 = G__19345;
count__18873_19324 = G__19346;
i__18874_19325 = G__19347;
continue;
} else {
var cid_19348 = cljs.core.first(seq__18871_19342__$1);
var srcs_19349 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-sources","derived-sources",-1824299857).cljs$core$IFn$_invoke$arity$1(rt),cid_19348);
var dirty_19350 = cljs.core.some(((function (seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,srcs_19349,cid_19348,seq__18871_19342__$1,temp__5804__auto___19341,cells,changed,touched,errors){
return (function (p1__18862_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.deref(changed),p1__18862_SHARP_);
});})(seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,srcs_19349,cid_19348,seq__18871_19342__$1,temp__5804__auto___19341,cells,changed,touched,errors))
,srcs_19349);
if(cljs.core.truth_(dirty_19350)){
var before_19351 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),cid_19348);
var after_19352 = valoric.kernel.eval_expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_19348),((function (seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,before_19351,srcs_19349,dirty_19350,cid_19348,seq__18871_19342__$1,temp__5804__auto___19341,cells,changed,touched,errors){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,before_19351,srcs_19349,dirty_19350,cid_19348,seq__18871_19342__$1,temp__5804__auto___19341,cells,changed,touched,errors))
,((function (seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,before_19351,srcs_19349,dirty_19350,cid_19348,seq__18871_19342__$1,temp__5804__auto___19341,cells,changed,touched,errors){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__18871_19322,chunk__18872_19323,count__18873_19324,i__18874_19325,before_19351,srcs_19349,dirty_19350,cid_19348,seq__18871_19342__$1,temp__5804__auto___19341,cells,changed,touched,errors))
);
if(valoric.kernel.eq_val(before_19351,after_19352)){
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19348,after_19352));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_19348,true));

var temp__5804__auto___19353__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_19348);
if(cljs.core.truth_(temp__5804__auto___19353__$1)){
var fed_19354 = temp__5804__auto___19353__$1;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_19354));
} else {
}
}
} else {
}


var G__19355 = cljs.core.next(seq__18871_19342__$1);
var G__19356 = null;
var G__19357 = (0);
var G__19358 = (0);
seq__18871_19322 = G__19355;
chunk__18872_19323 = G__19356;
count__18873_19324 = G__19357;
i__18874_19325 = G__19358;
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
return cljs.core.some((function (p1__18875_SHARP_){
return (valoric.kernel.find_node.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.find_node.cljs$core$IFn$_invoke$arity$2(p1__18875_SHARP_,target_id) : valoric.kernel.find_node.call(null,p1__18875_SHARP_,target_id));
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
var item = (function (){var G__18876 = list_val;
var G__18877 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v",row], null)], null);
return (valoric.kernel.resolve_path.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.resolve_path.cljs$core$IFn$_invoke$arity$2(G__18876,G__18877) : valoric.kernel.resolve_path.call(null,G__18876,G__18877));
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
var G__18878 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(step,"k");
switch (G__18878) {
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
var target_idx = cljs.core.some((function (p__18879){
var vec__18880 = p__18879;
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18880,(0),null);
var f = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18880,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),sv)){
return idx;
} else {
return null;
}
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,fields));
if(cljs.core.truth_(target_idx)){
var sub = (function (){var G__18883 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fields,target_idx),"v");
var G__18884 = rest_steps;
var G__18885 = to;
return (valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3(G__18883,G__18884,G__18885) : valoric.kernel.patch_in.call(null,G__18883,G__18884,G__18885));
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
var target_idx = cljs.core.some((function (p__18886){
var vec__18887 = p__18886;
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18887,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18887,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(item),sv)){
return idx;
} else {
return null;
}
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,items));
if(cljs.core.truth_(target_idx)){
var sub = (function (){var G__18890 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,target_idx);
var G__18891 = rest_steps;
var G__18892 = to;
return (valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3(G__18890,G__18891,G__18892) : valoric.kernel.patch_in.call(null,G__18890,G__18891,G__18892));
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
var G__18893 = act_type;
switch (G__18893) {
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
var _ = (function (){var seq__18894 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"));
var chunk__18895 = null;
var count__18896 = (0);
var i__18897 = (0);
while(true){
if((i__18897 < count__18896)){
var f = chunk__18895.cljs$core$IIndexed$_nth$arity$2(null,i__18897);
var fname_19373 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name");
var fval_19374 = valoric.kernel.op_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"from"),list_cell,row);
new_fields.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_fields.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["k",fname_19373,"v",fval_19374], null)));


var G__19375 = seq__18894;
var G__19376 = chunk__18895;
var G__19377 = count__18896;
var G__19378 = (i__18897 + (1));
seq__18894 = G__19375;
chunk__18895 = G__19376;
count__18896 = G__19377;
i__18897 = G__19378;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18894);
if(temp__5804__auto__){
var seq__18894__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18894__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18894__$1);
var G__19379 = cljs.core.chunk_rest(seq__18894__$1);
var G__19380 = c__5525__auto__;
var G__19381 = cljs.core.count(c__5525__auto__);
var G__19382 = (0);
seq__18894 = G__19379;
chunk__18895 = G__19380;
count__18896 = G__19381;
i__18897 = G__19382;
continue;
} else {
var f = cljs.core.first(seq__18894__$1);
var fname_19383 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name");
var fval_19384 = valoric.kernel.op_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"from"),list_cell,row);
new_fields.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_fields.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["k",fname_19383,"v",fval_19384], null)));


var G__19385 = cljs.core.next(seq__18894__$1);
var G__19386 = null;
var G__19387 = (0);
var G__19388 = (0);
seq__18894 = G__19385;
chunk__18895 = G__19386;
count__18896 = G__19387;
i__18897 = G__19388;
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
var seq__18898_19389 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"));
var chunk__18899_19390 = null;
var count__18900_19391 = (0);
var i__18901_19392 = (0);
while(true){
if((i__18901_19392 < count__18900_19391)){
var f_19393 = chunk__18899_19390.cljs$core$IIndexed$_nth$arity$2(null,i__18901_19392);
var from_19394 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_19393,"from");
if(cljs.core.contains_QMARK_(from_19394,"cell")){
var c_19395 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(from_19394,"cell");
var zero_val_19396 = valoric.kernel.zero(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),c_19395));
out.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["cell",c_19395,"val",zero_val_19396], null)));
} else {
}


var G__19397 = seq__18898_19389;
var G__19398 = chunk__18899_19390;
var G__19399 = count__18900_19391;
var G__19400 = (i__18901_19392 + (1));
seq__18898_19389 = G__19397;
chunk__18899_19390 = G__19398;
count__18900_19391 = G__19399;
i__18901_19392 = G__19400;
continue;
} else {
var temp__5804__auto___19401 = cljs.core.seq(seq__18898_19389);
if(temp__5804__auto___19401){
var seq__18898_19402__$1 = temp__5804__auto___19401;
if(cljs.core.chunked_seq_QMARK_(seq__18898_19402__$1)){
var c__5525__auto___19403 = cljs.core.chunk_first(seq__18898_19402__$1);
var G__19404 = cljs.core.chunk_rest(seq__18898_19402__$1);
var G__19405 = c__5525__auto___19403;
var G__19406 = cljs.core.count(c__5525__auto___19403);
var G__19407 = (0);
seq__18898_19389 = G__19404;
chunk__18899_19390 = G__19405;
count__18900_19391 = G__19406;
i__18901_19392 = G__19407;
continue;
} else {
var f_19408 = cljs.core.first(seq__18898_19402__$1);
var from_19409 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_19408,"from");
if(cljs.core.contains_QMARK_(from_19409,"cell")){
var c_19410 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(from_19409,"cell");
var zero_val_19411 = valoric.kernel.zero(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),c_19410));
out.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["cell",c_19410,"val",zero_val_19411], null)));
} else {
}


var G__19412 = cljs.core.next(seq__18898_19402__$1);
var G__19413 = null;
var G__19414 = (0);
var G__19415 = (0);
seq__18898_19389 = G__19412;
chunk__18899_19390 = G__19413;
count__18900_19391 = G__19414;
i__18901_19392 = G__19415;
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
var seq__18902_19420 = cljs.core.seq(titems);
var chunk__18903_19421 = null;
var count__18904_19422 = (0);
var i__18905_19423 = (0);
while(true){
if((i__18905_19423 < count__18904_19422)){
var v_19424 = chunk__18903_19421.cljs$core$IIndexed$_nth$arity$2(null,i__18905_19423);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(v_19424),before_val)){
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),cljs.core.deref(moving)));

res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_19424));
} else {
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_19424));
}


var G__19425 = seq__18902_19420;
var G__19426 = chunk__18903_19421;
var G__19427 = count__18904_19422;
var G__19428 = (i__18905_19423 + (1));
seq__18902_19420 = G__19425;
chunk__18903_19421 = G__19426;
count__18904_19422 = G__19427;
i__18905_19423 = G__19428;
continue;
} else {
var temp__5804__auto___19429 = cljs.core.seq(seq__18902_19420);
if(temp__5804__auto___19429){
var seq__18902_19430__$1 = temp__5804__auto___19429;
if(cljs.core.chunked_seq_QMARK_(seq__18902_19430__$1)){
var c__5525__auto___19431 = cljs.core.chunk_first(seq__18902_19430__$1);
var G__19432 = cljs.core.chunk_rest(seq__18902_19430__$1);
var G__19433 = c__5525__auto___19431;
var G__19434 = cljs.core.count(c__5525__auto___19431);
var G__19435 = (0);
seq__18902_19420 = G__19432;
chunk__18903_19421 = G__19433;
count__18904_19422 = G__19434;
i__18905_19423 = G__19435;
continue;
} else {
var v_19436 = cljs.core.first(seq__18902_19430__$1);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(v_19436),before_val)){
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),cljs.core.deref(moving)));

res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_19436));
} else {
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_19436));
}


var G__19437 = cljs.core.next(seq__18902_19430__$1);
var G__19438 = null;
var G__19439 = (0);
var G__19440 = (0);
seq__18902_19420 = G__19437;
chunk__18903_19421 = G__19438;
count__18904_19422 = G__19439;
i__18905_19423 = G__19440;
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18893)].join('')));

}
});
valoric.kernel.press = (function valoric$kernel$press(rt,id){
try{var vec__18907 = valoric.kernel.parse_press_id(new cljs.core.Keyword(null,"kinds","kinds",-294501889).cljs$core$IFn$_invoke$arity$1(rt),id);
var nid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18907,(0),null);
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18907,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"paths","paths",-1807389588).cljs$core$IFn$_invoke$arity$1(rt),nid),new cljs.core.Keyword(null,"msg","msg",-1386103444),["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18911 = k;
switch (G__18911) {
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
}catch (e18906){var e = e18906;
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"paths","paths",-1807389588).cljs$core$IFn$_invoke$arity$1(rt),id),new cljs.core.Keyword(null,"msg","msg",-1386103444),["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18913 = k;
switch (G__18913) {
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
var G__18915 = op;
var G__18915__$1 = (((G__18915 instanceof cljs.core.Keyword))?G__18915.fqn:null);
switch (G__18915__$1) {
case "press":
var res = valoric.kernel.press(rt,id);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
var G__19461 = cljs.core.rest(evts);
var G__19462 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res);
evts = G__19461;
rt = G__19462;
continue;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("eval refused",new cljs.core.Keyword(null,"refusal","refusal",-44985842).cljs$core$IFn$_invoke$arity$1(res));
}

break;
case "edit":
var res = valoric.kernel.edit(rt,id,text);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
var G__19463 = cljs.core.rest(evts);
var G__19464 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res);
evts = G__19463;
rt = G__19464;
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
var G__19468 = cljs.core.rest(evts);
var G__19469 = next_rt;
evts = G__19468;
rt = G__19469;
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
var G__18918 = k;
switch (G__18918) {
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
return new cljs.core.PersistentArrayMap(null, 3, ["dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"dir"),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"gap"),"kids",(function (){var G__18919 = rt;
var G__18920 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var G__18921 = txt_map;
var G__18922 = item;
return (valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4(G__18919,G__18920,G__18921,G__18922) : valoric.kernel.fold_kids.call(null,G__18919,G__18920,G__18921,G__18922));
})()], null);

break;
case "grid":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
return new cljs.core.PersistentArrayMap(null, 3, ["cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"cols"),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"gap"),"kids",(function (){var G__18923 = rt;
var G__18924 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var G__18925 = txt_map;
var G__18926 = item;
return (valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4(G__18923,G__18924,G__18925,G__18926) : valoric.kernel.fold_kids.call(null,G__18923,G__18924,G__18925,G__18926));
})()], null);

break;
case "each":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"src");
var list_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$3(list_val,"items",cljs.core.PersistentVector.EMPTY);
var tmpl = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18916_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18916_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var rows = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__18927_19488 = cljs.core.seq(items);
var chunk__18928_19489 = null;
var count__18929_19490 = (0);
var i__18930_19491 = (0);
while(true){
if((i__18930_19491 < count__18929_19490)){
var item_19492__$1 = chunk__18928_19489.cljs$core$IIndexed$_nth$arity$2(null,i__18930_19491);
var seq__18979_19493 = cljs.core.seq(tmpl);
var chunk__18980_19494 = null;
var count__18981_19495 = (0);
var i__18982_19496 = (0);
while(true){
if((i__18982_19496 < count__18981_19495)){
var e_19500 = chunk__18980_19494.cljs$core$IIndexed$_nth$arity$2(null,i__18982_19496);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__18993 = rt;
var G__18994 = e_19500;
var G__18995 = txt_map;
var G__18996 = item_19492__$1;
var G__18997 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__18993,G__18994,G__18995,G__18996,G__18997) : valoric.kernel.fold_kid.call(null,G__18993,G__18994,G__18995,G__18996,G__18997));
})()));


var G__19505 = seq__18979_19493;
var G__19506 = chunk__18980_19494;
var G__19507 = count__18981_19495;
var G__19508 = (i__18982_19496 + (1));
seq__18979_19493 = G__19505;
chunk__18980_19494 = G__19506;
count__18981_19495 = G__19507;
i__18982_19496 = G__19508;
continue;
} else {
var temp__5804__auto___19509 = cljs.core.seq(seq__18979_19493);
if(temp__5804__auto___19509){
var seq__18979_19510__$1 = temp__5804__auto___19509;
if(cljs.core.chunked_seq_QMARK_(seq__18979_19510__$1)){
var c__5525__auto___19511 = cljs.core.chunk_first(seq__18979_19510__$1);
var G__19512 = cljs.core.chunk_rest(seq__18979_19510__$1);
var G__19513 = c__5525__auto___19511;
var G__19514 = cljs.core.count(c__5525__auto___19511);
var G__19515 = (0);
seq__18979_19493 = G__19512;
chunk__18980_19494 = G__19513;
count__18981_19495 = G__19514;
i__18982_19496 = G__19515;
continue;
} else {
var e_19516 = cljs.core.first(seq__18979_19510__$1);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__18998 = rt;
var G__18999 = e_19516;
var G__19000 = txt_map;
var G__19001 = item_19492__$1;
var G__19002 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__18998,G__18999,G__19000,G__19001,G__19002) : valoric.kernel.fold_kid.call(null,G__18998,G__18999,G__19000,G__19001,G__19002));
})()));


var G__19517 = cljs.core.next(seq__18979_19510__$1);
var G__19518 = null;
var G__19519 = (0);
var G__19520 = (0);
seq__18979_19493 = G__19517;
chunk__18980_19494 = G__19518;
count__18981_19495 = G__19519;
i__18982_19496 = G__19520;
continue;
}
} else {
}
}
break;
}


var G__19521 = seq__18927_19488;
var G__19522 = chunk__18928_19489;
var G__19523 = count__18929_19490;
var G__19524 = (i__18930_19491 + (1));
seq__18927_19488 = G__19521;
chunk__18928_19489 = G__19522;
count__18929_19490 = G__19523;
i__18930_19491 = G__19524;
continue;
} else {
var temp__5804__auto___19525 = cljs.core.seq(seq__18927_19488);
if(temp__5804__auto___19525){
var seq__18927_19529__$1 = temp__5804__auto___19525;
if(cljs.core.chunked_seq_QMARK_(seq__18927_19529__$1)){
var c__5525__auto___19530 = cljs.core.chunk_first(seq__18927_19529__$1);
var G__19531 = cljs.core.chunk_rest(seq__18927_19529__$1);
var G__19532 = c__5525__auto___19530;
var G__19533 = cljs.core.count(c__5525__auto___19530);
var G__19534 = (0);
seq__18927_19488 = G__19531;
chunk__18928_19489 = G__19532;
count__18929_19490 = G__19533;
i__18930_19491 = G__19534;
continue;
} else {
var item_19535__$1 = cljs.core.first(seq__18927_19529__$1);
var seq__19003_19536 = cljs.core.seq(tmpl);
var chunk__19004_19537 = null;
var count__19005_19538 = (0);
var i__19006_19539 = (0);
while(true){
if((i__19006_19539 < count__19005_19538)){
var e_19540 = chunk__19004_19537.cljs$core$IIndexed$_nth$arity$2(null,i__19006_19539);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__19017 = rt;
var G__19018 = e_19540;
var G__19019 = txt_map;
var G__19020 = item_19535__$1;
var G__19021 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__19017,G__19018,G__19019,G__19020,G__19021) : valoric.kernel.fold_kid.call(null,G__19017,G__19018,G__19019,G__19020,G__19021));
})()));


var G__19544 = seq__19003_19536;
var G__19545 = chunk__19004_19537;
var G__19546 = count__19005_19538;
var G__19547 = (i__19006_19539 + (1));
seq__19003_19536 = G__19544;
chunk__19004_19537 = G__19545;
count__19005_19538 = G__19546;
i__19006_19539 = G__19547;
continue;
} else {
var temp__5804__auto___19548__$1 = cljs.core.seq(seq__19003_19536);
if(temp__5804__auto___19548__$1){
var seq__19003_19549__$1 = temp__5804__auto___19548__$1;
if(cljs.core.chunked_seq_QMARK_(seq__19003_19549__$1)){
var c__5525__auto___19550 = cljs.core.chunk_first(seq__19003_19549__$1);
var G__19551 = cljs.core.chunk_rest(seq__19003_19549__$1);
var G__19552 = c__5525__auto___19550;
var G__19553 = cljs.core.count(c__5525__auto___19550);
var G__19554 = (0);
seq__19003_19536 = G__19551;
chunk__19004_19537 = G__19552;
count__19005_19538 = G__19553;
i__19006_19539 = G__19554;
continue;
} else {
var e_19555 = cljs.core.first(seq__19003_19549__$1);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__19022 = rt;
var G__19023 = e_19555;
var G__19024 = txt_map;
var G__19025 = item_19535__$1;
var G__19026 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__19022,G__19023,G__19024,G__19025,G__19026) : valoric.kernel.fold_kid.call(null,G__19022,G__19023,G__19024,G__19025,G__19026));
})()));


var G__19556 = cljs.core.next(seq__19003_19549__$1);
var G__19557 = null;
var G__19558 = (0);
var G__19559 = (0);
seq__19003_19536 = G__19556;
chunk__19004_19537 = G__19557;
count__19005_19538 = G__19558;
i__19006_19539 = G__19559;
continue;
}
} else {
}
}
break;
}


var G__19560 = cljs.core.next(seq__18927_19529__$1);
var G__19561 = null;
var G__19562 = (0);
var G__19563 = (0);
seq__18927_19488 = G__19560;
chunk__18928_19489 = G__19561;
count__18929_19490 = G__19562;
i__18930_19491 = G__19563;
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
var only = cljs.core.some((function (p1__18917_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18917_SHARP_,"id"),cur_screen)){
return p1__18917_SHARP_;
} else {
return null;
}
}),kids);
return new cljs.core.PersistentArrayMap(null, 2, ["at",at,"kids",(cljs.core.truth_(only)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(rt,only,txt_map,item,(0)) : valoric.kernel.fold_kid.call(null,rt,only,txt_map,item,(0)))], null):cljs.core.PersistentVector.EMPTY)], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18918)].join('')));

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
var sorted = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__19027_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__19027_SHARP_,"pos");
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
var G__19032_19564 = k;
switch (G__19032_19564) {
case "stack":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"dir")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__19028_SHARP_){
return (valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,p1__19028_SHARP_,item) : valoric.kernel.child_view.call(null,rt,p1__19028_SHARP_,item));
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids"))));

break;
case "grid":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"cols")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__19029_SHARP_){
return (valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,p1__19029_SHARP_,item) : valoric.kernel.child_view.call(null,rt,p1__19029_SHARP_,item));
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
var src_19566 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"src");
var items_19567 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src_19566),"items",cljs.core.PersistentVector.EMPTY);
var sorted_kids_19568 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__19030_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__19030_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids"));
var kids_views_19569 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__19033_19570 = cljs.core.seq(items_19567);
var chunk__19034_19571 = null;
var count__19035_19572 = (0);
var i__19036_19573 = (0);
while(true){
if((i__19036_19573 < count__19035_19572)){
var it_19574 = chunk__19034_19571.cljs$core$IIndexed$_nth$arity$2(null,i__19036_19573);
var seq__19045_19575 = cljs.core.seq(sorted_kids_19568);
var chunk__19046_19576 = null;
var count__19047_19577 = (0);
var i__19048_19578 = (0);
while(true){
if((i__19048_19578 < count__19047_19577)){
var kid_19579 = chunk__19046_19576.cljs$core$IIndexed$_nth$arity$2(null,i__19048_19578);
kids_views_19569.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19569.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_19579,it_19574) : valoric.kernel.child_view.call(null,rt,kid_19579,it_19574))));


var G__19580 = seq__19045_19575;
var G__19581 = chunk__19046_19576;
var G__19582 = count__19047_19577;
var G__19583 = (i__19048_19578 + (1));
seq__19045_19575 = G__19580;
chunk__19046_19576 = G__19581;
count__19047_19577 = G__19582;
i__19048_19578 = G__19583;
continue;
} else {
var temp__5804__auto___19584 = cljs.core.seq(seq__19045_19575);
if(temp__5804__auto___19584){
var seq__19045_19585__$1 = temp__5804__auto___19584;
if(cljs.core.chunked_seq_QMARK_(seq__19045_19585__$1)){
var c__5525__auto___19586 = cljs.core.chunk_first(seq__19045_19585__$1);
var G__19587 = cljs.core.chunk_rest(seq__19045_19585__$1);
var G__19588 = c__5525__auto___19586;
var G__19589 = cljs.core.count(c__5525__auto___19586);
var G__19590 = (0);
seq__19045_19575 = G__19587;
chunk__19046_19576 = G__19588;
count__19047_19577 = G__19589;
i__19048_19578 = G__19590;
continue;
} else {
var kid_19591 = cljs.core.first(seq__19045_19585__$1);
kids_views_19569.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19569.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_19591,it_19574) : valoric.kernel.child_view.call(null,rt,kid_19591,it_19574))));


var G__19592 = cljs.core.next(seq__19045_19585__$1);
var G__19593 = null;
var G__19594 = (0);
var G__19595 = (0);
seq__19045_19575 = G__19592;
chunk__19046_19576 = G__19593;
count__19047_19577 = G__19594;
i__19048_19578 = G__19595;
continue;
}
} else {
}
}
break;
}


var G__19596 = seq__19033_19570;
var G__19597 = chunk__19034_19571;
var G__19598 = count__19035_19572;
var G__19599 = (i__19036_19573 + (1));
seq__19033_19570 = G__19596;
chunk__19034_19571 = G__19597;
count__19035_19572 = G__19598;
i__19036_19573 = G__19599;
continue;
} else {
var temp__5804__auto___19600 = cljs.core.seq(seq__19033_19570);
if(temp__5804__auto___19600){
var seq__19033_19601__$1 = temp__5804__auto___19600;
if(cljs.core.chunked_seq_QMARK_(seq__19033_19601__$1)){
var c__5525__auto___19602 = cljs.core.chunk_first(seq__19033_19601__$1);
var G__19603 = cljs.core.chunk_rest(seq__19033_19601__$1);
var G__19604 = c__5525__auto___19602;
var G__19605 = cljs.core.count(c__5525__auto___19602);
var G__19606 = (0);
seq__19033_19570 = G__19603;
chunk__19034_19571 = G__19604;
count__19035_19572 = G__19605;
i__19036_19573 = G__19606;
continue;
} else {
var it_19607 = cljs.core.first(seq__19033_19601__$1);
var seq__19049_19608 = cljs.core.seq(sorted_kids_19568);
var chunk__19050_19609 = null;
var count__19051_19610 = (0);
var i__19052_19611 = (0);
while(true){
if((i__19052_19611 < count__19051_19610)){
var kid_19612 = chunk__19050_19609.cljs$core$IIndexed$_nth$arity$2(null,i__19052_19611);
kids_views_19569.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19569.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_19612,it_19607) : valoric.kernel.child_view.call(null,rt,kid_19612,it_19607))));


var G__19613 = seq__19049_19608;
var G__19614 = chunk__19050_19609;
var G__19615 = count__19051_19610;
var G__19616 = (i__19052_19611 + (1));
seq__19049_19608 = G__19613;
chunk__19050_19609 = G__19614;
count__19051_19610 = G__19615;
i__19052_19611 = G__19616;
continue;
} else {
var temp__5804__auto___19617__$1 = cljs.core.seq(seq__19049_19608);
if(temp__5804__auto___19617__$1){
var seq__19049_19618__$1 = temp__5804__auto___19617__$1;
if(cljs.core.chunked_seq_QMARK_(seq__19049_19618__$1)){
var c__5525__auto___19619 = cljs.core.chunk_first(seq__19049_19618__$1);
var G__19620 = cljs.core.chunk_rest(seq__19049_19618__$1);
var G__19621 = c__5525__auto___19619;
var G__19622 = cljs.core.count(c__5525__auto___19619);
var G__19623 = (0);
seq__19049_19608 = G__19620;
chunk__19050_19609 = G__19621;
count__19051_19610 = G__19622;
i__19052_19611 = G__19623;
continue;
} else {
var kid_19624 = cljs.core.first(seq__19049_19618__$1);
kids_views_19569.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19569.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_19624,it_19607) : valoric.kernel.child_view.call(null,rt,kid_19624,it_19607))));


var G__19625 = cljs.core.next(seq__19049_19618__$1);
var G__19626 = null;
var G__19627 = (0);
var G__19628 = (0);
seq__19049_19608 = G__19625;
chunk__19050_19609 = G__19626;
count__19051_19610 = G__19627;
i__19052_19611 = G__19628;
continue;
}
} else {
}
}
break;
}


var G__19629 = cljs.core.next(seq__19033_19601__$1);
var G__19630 = null;
var G__19631 = (0);
var G__19632 = (0);
seq__19033_19570 = G__19629;
chunk__19034_19571 = G__19630;
count__19035_19572 = G__19631;
i__19036_19573 = G__19632;
continue;
}
} else {
}
}
break;
}

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",src_19566));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.deref(kids_views_19569)));

break;
case "screen":
var at_19633 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"at");
var cur_screen_19634 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),at_19633,"");
var kids_19635 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids");
var only_19636 = cljs.core.some((function (p1__19031_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__19031_SHARP_,"id"),cur_screen_19634)){
return p1__19031_SHARP_;
} else {
return null;
}
}),kids_19635);
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"at",at_19633));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",(cljs.core.truth_(only_19636)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,only_19636,item) : valoric.kernel.child_view.call(null,rt,only_19636,item))], null):cljs.core.PersistentVector.EMPTY)));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__19032_19564)].join('')));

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
var G__19057_19637 = k;
switch (G__19057_19637) {
case "stack":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"dir")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__19053_SHARP_){
return valoric.kernel.child_view(rt,p1__19053_SHARP_,null);
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids"))));

break;
case "grid":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"cols")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__19054_SHARP_){
return valoric.kernel.child_view(rt,p1__19054_SHARP_,null);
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
var src_19646 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"src");
var items_19647 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src_19646),"items",cljs.core.PersistentVector.EMPTY);
var sorted_kids_19648 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__19055_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__19055_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids"));
var kids_views_19649 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__19058_19650 = cljs.core.seq(items_19647);
var chunk__19059_19651 = null;
var count__19060_19652 = (0);
var i__19061_19653 = (0);
while(true){
if((i__19061_19653 < count__19060_19652)){
var it_19654 = chunk__19059_19651.cljs$core$IIndexed$_nth$arity$2(null,i__19061_19653);
var seq__19070_19655 = cljs.core.seq(sorted_kids_19648);
var chunk__19071_19656 = null;
var count__19072_19657 = (0);
var i__19073_19658 = (0);
while(true){
if((i__19073_19658 < count__19072_19657)){
var kid_19659 = chunk__19071_19656.cljs$core$IIndexed$_nth$arity$2(null,i__19073_19658);
kids_views_19649.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19649.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_19659,it_19654)));


var G__19663 = seq__19070_19655;
var G__19664 = chunk__19071_19656;
var G__19665 = count__19072_19657;
var G__19666 = (i__19073_19658 + (1));
seq__19070_19655 = G__19663;
chunk__19071_19656 = G__19664;
count__19072_19657 = G__19665;
i__19073_19658 = G__19666;
continue;
} else {
var temp__5804__auto___19667 = cljs.core.seq(seq__19070_19655);
if(temp__5804__auto___19667){
var seq__19070_19668__$1 = temp__5804__auto___19667;
if(cljs.core.chunked_seq_QMARK_(seq__19070_19668__$1)){
var c__5525__auto___19669 = cljs.core.chunk_first(seq__19070_19668__$1);
var G__19670 = cljs.core.chunk_rest(seq__19070_19668__$1);
var G__19671 = c__5525__auto___19669;
var G__19672 = cljs.core.count(c__5525__auto___19669);
var G__19673 = (0);
seq__19070_19655 = G__19670;
chunk__19071_19656 = G__19671;
count__19072_19657 = G__19672;
i__19073_19658 = G__19673;
continue;
} else {
var kid_19674 = cljs.core.first(seq__19070_19668__$1);
kids_views_19649.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19649.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_19674,it_19654)));


var G__19675 = cljs.core.next(seq__19070_19668__$1);
var G__19676 = null;
var G__19677 = (0);
var G__19678 = (0);
seq__19070_19655 = G__19675;
chunk__19071_19656 = G__19676;
count__19072_19657 = G__19677;
i__19073_19658 = G__19678;
continue;
}
} else {
}
}
break;
}


var G__19682 = seq__19058_19650;
var G__19683 = chunk__19059_19651;
var G__19684 = count__19060_19652;
var G__19685 = (i__19061_19653 + (1));
seq__19058_19650 = G__19682;
chunk__19059_19651 = G__19683;
count__19060_19652 = G__19684;
i__19061_19653 = G__19685;
continue;
} else {
var temp__5804__auto___19686 = cljs.core.seq(seq__19058_19650);
if(temp__5804__auto___19686){
var seq__19058_19687__$1 = temp__5804__auto___19686;
if(cljs.core.chunked_seq_QMARK_(seq__19058_19687__$1)){
var c__5525__auto___19688 = cljs.core.chunk_first(seq__19058_19687__$1);
var G__19689 = cljs.core.chunk_rest(seq__19058_19687__$1);
var G__19690 = c__5525__auto___19688;
var G__19691 = cljs.core.count(c__5525__auto___19688);
var G__19692 = (0);
seq__19058_19650 = G__19689;
chunk__19059_19651 = G__19690;
count__19060_19652 = G__19691;
i__19061_19653 = G__19692;
continue;
} else {
var it_19693 = cljs.core.first(seq__19058_19687__$1);
var seq__19074_19694 = cljs.core.seq(sorted_kids_19648);
var chunk__19075_19695 = null;
var count__19076_19696 = (0);
var i__19077_19697 = (0);
while(true){
if((i__19077_19697 < count__19076_19696)){
var kid_19698 = chunk__19075_19695.cljs$core$IIndexed$_nth$arity$2(null,i__19077_19697);
kids_views_19649.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19649.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_19698,it_19693)));


var G__19699 = seq__19074_19694;
var G__19700 = chunk__19075_19695;
var G__19701 = count__19076_19696;
var G__19702 = (i__19077_19697 + (1));
seq__19074_19694 = G__19699;
chunk__19075_19695 = G__19700;
count__19076_19696 = G__19701;
i__19077_19697 = G__19702;
continue;
} else {
var temp__5804__auto___19703__$1 = cljs.core.seq(seq__19074_19694);
if(temp__5804__auto___19703__$1){
var seq__19074_19704__$1 = temp__5804__auto___19703__$1;
if(cljs.core.chunked_seq_QMARK_(seq__19074_19704__$1)){
var c__5525__auto___19705 = cljs.core.chunk_first(seq__19074_19704__$1);
var G__19706 = cljs.core.chunk_rest(seq__19074_19704__$1);
var G__19707 = c__5525__auto___19705;
var G__19708 = cljs.core.count(c__5525__auto___19705);
var G__19709 = (0);
seq__19074_19694 = G__19706;
chunk__19075_19695 = G__19707;
count__19076_19696 = G__19708;
i__19077_19697 = G__19709;
continue;
} else {
var kid_19710 = cljs.core.first(seq__19074_19704__$1);
kids_views_19649.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19649.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_19710,it_19693)));


var G__19711 = cljs.core.next(seq__19074_19704__$1);
var G__19712 = null;
var G__19713 = (0);
var G__19714 = (0);
seq__19074_19694 = G__19711;
chunk__19075_19695 = G__19712;
count__19076_19696 = G__19713;
i__19077_19697 = G__19714;
continue;
}
} else {
}
}
break;
}


var G__19715 = cljs.core.next(seq__19058_19687__$1);
var G__19716 = null;
var G__19717 = (0);
var G__19718 = (0);
seq__19058_19650 = G__19715;
chunk__19059_19651 = G__19716;
count__19060_19652 = G__19717;
i__19061_19653 = G__19718;
continue;
}
} else {
}
}
break;
}

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",src_19646));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.deref(kids_views_19649)));

break;
case "screen":
var at_19719 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"at");
var cur_screen_19720 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),at_19719,"");
var kids_19721 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids");
var only_19722 = cljs.core.some((function (p1__19056_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__19056_SHARP_,"id"),cur_screen_19720)){
return p1__19056_SHARP_;
} else {
return null;
}
}),kids_19721);
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"at",at_19719));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",(cljs.core.truth_(only_19722)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.kernel.child_view(rt,only_19722,null)], null):cljs.core.PersistentVector.EMPTY)));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__19057_19637)].join('')));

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
var G__19723 = (i + (1));
var G__19724 = (((acc * (31)) + c) & (1073741823));
i = G__19723;
acc = G__19724;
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
