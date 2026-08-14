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
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(acc),cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__11873 = c;
switch (G__11873) {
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
return ["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.escape_json_str(k)),"\":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__11881 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(val,orig_key);
return (valoric.kernel.to_json_str.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.to_json_str.cljs$core$IFn$_invoke$arity$1(G__11881) : valoric.kernel.to_json_str.call(null,G__11881));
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
var G__11913 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t");
switch (G__11913) {
case "list":
var G__11914 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"of");
var G__11915 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"of");
return (valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2(G__11914,G__11915) : valoric.kernel.eq_ty.call(null,G__11914,G__11915));

break;
case "rec":
var fa = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__11906_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__11906_SHARP_,"name");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"fields"));
var fb = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__11908_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__11908_SHARP_,"name");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"fields"));
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(fa),cljs.core.count(fb))) && (cljs.core.every_QMARK_(cljs.core.true_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (x,y){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"name"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"name"));
if(and__5000__auto____$1){
var G__11916 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"ty");
var G__11917 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"ty");
return (valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2(G__11916,G__11917) : valoric.kernel.eq_ty.call(null,G__11916,G__11917));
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
var G__11920 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t");
switch (G__11920) {
case "list":
return new cljs.core.PersistentArrayMap(null, 2, ["t","list","of",cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of")], null);

break;
case "rec":
return new cljs.core.PersistentArrayMap(null, 2, ["t","rec","fields",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (f){
return new cljs.core.PersistentArrayMap(null, 2, ["name",cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),"ty",(function (){var G__11921 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v");
return (valoric.kernel.ty_of_val.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.ty_of_val.cljs$core$IFn$_invoke$arity$1(G__11921) : valoric.kernel.ty_of_val.call(null,G__11921));
})()], null);
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__11919_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__11919_SHARP_,"k");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields")))], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__11920)].join('')));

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
return new cljs.core.PersistentArrayMap(null, 2, ["k",cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"name"),"v",(function (){var G__11946 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"ty");
return (valoric.kernel.zero.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.zero.cljs$core$IFn$_invoke$arity$1(G__11946) : valoric.kernel.zero.call(null,G__11946));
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
var G__11953 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fa,k);
var G__11954 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fb,k);
return (valoric.kernel.eq_val.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_val.cljs$core$IFn$_invoke$arity$2(G__11953,G__11954) : valoric.kernel.eq_val.call(null,G__11953,G__11954));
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
return cljs.core.first(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (f){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),name)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v");
} else {
return null;
}
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields")));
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
var G__14089 = (i + (1));
var G__14090 = next_n;
i = G__14089;
n = G__14090;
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
var G__11998 = f;
switch (G__11998) {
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
throw (new Error(["No matching clause: ",G__11998].join('')));

}
} else {
var fn_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"fn");
var G__11999 = fn_name;
switch (G__11999) {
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
var G__12006 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"cell");
return (cell_lookup.cljs$core$IFn$_invoke$arity$1 ? cell_lookup.cljs$core$IFn$_invoke$arity$1(G__12006) : cell_lookup.call(null,G__12006));
} else {
if(cljs.core.contains_QMARK_(x,"field")){
var G__12007 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"field");
return (field_lookup.cljs$core$IFn$_invoke$arity$1 ? field_lookup.cljs$core$IFn$_invoke$arity$1(G__12007) : field_lookup.call(null,G__12007));
} else {
if(cljs.core.contains_QMARK_(x,"op")){
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"op");
var l = (function (){var G__12008 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
var G__12009 = cell_lookup;
var G__12010 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__12008,G__12009,G__12010) : valoric.kernel.eval_expr.call(null,G__12008,G__12009,G__12010));
})();
var r = (function (){var G__12011 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
var G__12012 = cell_lookup;
var G__12013 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__12011,G__12012,G__12013) : valoric.kernel.eval_expr.call(null,G__12011,G__12012,G__12013));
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
var to_val = (function (){var G__12015 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"to");
var G__12016 = cell_lookup;
var G__12017 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__12015,G__12016,G__12017) : valoric.kernel.eval_expr.call(null,G__12015,G__12016,G__12017));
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
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__12022 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12022) : valoric.kernel.expr_cells.call(null,G__12022));
})(),(function (){var G__12023 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12023) : valoric.kernel.expr_cells.call(null,G__12023));
})());
} else {
if(cljs.core.contains_QMARK_(x,"fn")){
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"fn");
if(((cljs.core.map_QMARK_(f)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"fn"),"filter")))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__12024 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12024) : valoric.kernel.expr_cells.call(null,G__12024));
})(),(function (){var G__12025 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"to");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12025) : valoric.kernel.expr_cells.call(null,G__12025));
})());
} else {
var G__12028 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__12028) : valoric.kernel.expr_cells.call(null,G__12028));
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
var deg = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__12031_SHARP_){
return cljs.core.contains_QMARK_(derived_from,p1__12031_SHARP_);
}),srcs));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,cid,deg);
}),cljs.core.PersistentArrayMap.EMPTY,cljs.core.keys(derived_from));
var queue = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__12032_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((0),cljs.core.get.cljs$core$IFn$_invoke$arity$2(in_degree,p1__12032_SHARP_));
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
var vec__12054 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (queue__$1,order,in_deg,cid,next_queue,in_degree,queue){
return (function (p__12057,other){
var vec__12058 = p__12057;
var q = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12058,(0),null);
var idg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12058,(1),null);
var srcs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(derived_sources,other);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([cid]),srcs))){
var deg = (cljs.core.get.cljs$core$IFn$_invoke$arity$2(idg,other) - (1));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(deg,(0)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(q,other):q),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(idg,other,deg)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [q,idg], null);
}
});})(queue__$1,order,in_deg,cid,next_queue,in_degree,queue))
,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [next_queue,in_deg], null),cljs.core.keys(derived_from));
var next_queue_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12054,(0),null);
var next_in_deg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12054,(1),null);
var G__14111 = next_queue_SINGLEQUOTE_;
var G__14112 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(order,cid);
var G__14113 = next_in_deg;
queue__$1 = G__14111;
order = G__14112;
in_deg = G__14113;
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
var seq__12080 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(kids)));
var chunk__12081 = null;
var count__12082 = (0);
var i__12083 = (0);
while(true){
if((i__12083 < count__12082)){
var i = chunk__12081.cljs$core$IIndexed$_nth$arity$2(null,i__12083);
var G__12107_14117 = kinds;
var G__12108_14118 = paths;
var G__12109_14119 = slots;
var G__12110_14120 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(kids,i);
var G__12111_14121 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
(valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5(G__12107_14117,G__12108_14118,G__12109_14119,G__12110_14120,G__12111_14121) : valoric.kernel.seed.call(null,G__12107_14117,G__12108_14118,G__12109_14119,G__12110_14120,G__12111_14121));


var G__14122 = seq__12080;
var G__14123 = chunk__12081;
var G__14124 = count__12082;
var G__14125 = (i__12083 + (1));
seq__12080 = G__14122;
chunk__12081 = G__14123;
count__12082 = G__14124;
i__12083 = G__14125;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12080);
if(temp__5804__auto__){
var seq__12080__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12080__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__12080__$1);
var G__14126 = cljs.core.chunk_rest(seq__12080__$1);
var G__14127 = c__5525__auto__;
var G__14128 = cljs.core.count(c__5525__auto__);
var G__14129 = (0);
seq__12080 = G__14126;
chunk__12081 = G__14127;
count__12082 = G__14128;
i__12083 = G__14129;
continue;
} else {
var i = cljs.core.first(seq__12080__$1);
var G__12115_14130 = kinds;
var G__12116_14131 = paths;
var G__12117_14132 = slots;
var G__12118_14133 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(kids,i);
var G__12119_14134 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
(valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5(G__12115_14130,G__12116_14131,G__12117_14132,G__12118_14133,G__12119_14134) : valoric.kernel.seed.call(null,G__12115_14130,G__12116_14131,G__12117_14132,G__12118_14133,G__12119_14134));


var G__14139 = cljs.core.next(seq__12080__$1);
var G__14140 = null;
var G__14141 = (0);
var G__14142 = (0);
seq__12080 = G__14139;
chunk__12081 = G__14140;
count__12082 = G__14141;
i__12083 = G__14142;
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
var seq__12122_14145 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__12123_14146 = null;
var count__12124_14147 = (0);
var i__12125_14148 = (0);
while(true){
if((i__12125_14148 < count__12124_14147)){
var i_14149 = chunk__12123_14146.cljs$core$IIndexed$_nth$arity$2(null,i__12125_14148);
if(cljs.core.contains_QMARK_(due,i_14149)){
var e_14151 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_14149);
var src_14152 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14151,"src");
if(((typeof src_14152 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_14152,".")))))){
var val_14153 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(state),src_14152);
var slot_val_14154 = valoric.kernel.apply_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14151,"fn"),val_14153);
var seat_id_14155 = valoric.kernel.seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14151,"dst"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14151,"slot"));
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

slots.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(slots.cljs$core$IDeref$_deref$arity$1(null),seat_id_14155,slot_val_14154));
} else {
}
} else {
}


var G__14158 = seq__12122_14145;
var G__14159 = chunk__12123_14146;
var G__14160 = count__12124_14147;
var G__14161 = (i__12125_14148 + (1));
seq__12122_14145 = G__14158;
chunk__12123_14146 = G__14159;
count__12124_14147 = G__14160;
i__12125_14148 = G__14161;
continue;
} else {
var temp__5804__auto___14162 = cljs.core.seq(seq__12122_14145);
if(temp__5804__auto___14162){
var seq__12122_14163__$1 = temp__5804__auto___14162;
if(cljs.core.chunked_seq_QMARK_(seq__12122_14163__$1)){
var c__5525__auto___14164 = cljs.core.chunk_first(seq__12122_14163__$1);
var G__14165 = cljs.core.chunk_rest(seq__12122_14163__$1);
var G__14166 = c__5525__auto___14164;
var G__14167 = cljs.core.count(c__5525__auto___14164);
var G__14168 = (0);
seq__12122_14145 = G__14165;
chunk__12123_14146 = G__14166;
count__12124_14147 = G__14167;
i__12125_14148 = G__14168;
continue;
} else {
var i_14169 = cljs.core.first(seq__12122_14163__$1);
if(cljs.core.contains_QMARK_(due,i_14169)){
var e_14170 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_14169);
var src_14171 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14170,"src");
if(((typeof src_14171 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_14171,".")))))){
var val_14172 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(state),src_14171);
var slot_val_14173 = valoric.kernel.apply_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14170,"fn"),val_14172);
var seat_id_14174 = valoric.kernel.seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14170,"dst"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14170,"slot"));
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

slots.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(slots.cljs$core$IDeref$_deref$arity$1(null),seat_id_14174,slot_val_14173));
} else {
}
} else {
}


var G__14175 = cljs.core.next(seq__12122_14163__$1);
var G__14176 = null;
var G__14177 = (0);
var G__14178 = (0);
seq__12122_14145 = G__14175;
chunk__12123_14146 = G__14176;
count__12124_14147 = G__14177;
i__12125_14148 = G__14178;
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
var seq__12212_14179 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"cells"));
var chunk__12213_14180 = null;
var count__12214_14181 = (0);
var i__12215_14182 = (0);
while(true){
if((i__12215_14182 < count__12214_14181)){
var c_14183 = chunk__12213_14180.cljs$core$IIndexed$_nth$arity$2(null,i__12215_14182);
var cid_14184 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_14183,"id");
var cty_14185 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_14183,"ty");
cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_14184,cty_14185));

var temp__5802__auto___14186 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_14183,"from");
if(cljs.core.truth_(temp__5802__auto___14186)){
var from_14187 = temp__5802__auto___14186;
derived_from.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_from.cljs$core$IDeref$_deref$arity$1(null),cid_14184,from_14187));

var srcs_14188 = valoric.kernel.expr_cells(from_14187);
derived_sources.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_sources.cljs$core$IDeref$_deref$arity$1(null),cid_14184,srcs_14188));

cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_14184,valoric.kernel.zero(cty_14185)));

var seq__12519_14189 = cljs.core.seq(srcs_14188);
var chunk__12520_14190 = null;
var count__12521_14191 = (0);
var i__12522_14192 = (0);
while(true){
if((i__12522_14192 < count__12521_14191)){
var src_14193 = chunk__12520_14190.cljs$core$IIndexed$_nth$arity$2(null,i__12522_14192);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_14193,((function (seq__12519_14189,chunk__12520_14190,count__12521_14191,i__12522_14192,seq__12212_14179,chunk__12213_14180,count__12214_14181,i__12215_14182,src_14193,srcs_14188,from_14187,temp__5802__auto___14186,cid_14184,cty_14185,c_14183,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_14184);
});})(seq__12519_14189,chunk__12520_14190,count__12521_14191,i__12522_14192,seq__12212_14179,chunk__12213_14180,count__12214_14181,i__12215_14182,src_14193,srcs_14188,from_14187,temp__5802__auto___14186,cid_14184,cty_14185,c_14183,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__14195 = seq__12519_14189;
var G__14196 = chunk__12520_14190;
var G__14197 = count__12521_14191;
var G__14198 = (i__12522_14192 + (1));
seq__12519_14189 = G__14195;
chunk__12520_14190 = G__14196;
count__12521_14191 = G__14197;
i__12522_14192 = G__14198;
continue;
} else {
var temp__5804__auto___14199 = cljs.core.seq(seq__12519_14189);
if(temp__5804__auto___14199){
var seq__12519_14200__$1 = temp__5804__auto___14199;
if(cljs.core.chunked_seq_QMARK_(seq__12519_14200__$1)){
var c__5525__auto___14201 = cljs.core.chunk_first(seq__12519_14200__$1);
var G__14202 = cljs.core.chunk_rest(seq__12519_14200__$1);
var G__14203 = c__5525__auto___14201;
var G__14204 = cljs.core.count(c__5525__auto___14201);
var G__14205 = (0);
seq__12519_14189 = G__14202;
chunk__12520_14190 = G__14203;
count__12521_14191 = G__14204;
i__12522_14192 = G__14205;
continue;
} else {
var src_14206 = cljs.core.first(seq__12519_14200__$1);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_14206,((function (seq__12519_14189,chunk__12520_14190,count__12521_14191,i__12522_14192,seq__12212_14179,chunk__12213_14180,count__12214_14181,i__12215_14182,src_14206,seq__12519_14200__$1,temp__5804__auto___14199,srcs_14188,from_14187,temp__5802__auto___14186,cid_14184,cty_14185,c_14183,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_14184);
});})(seq__12519_14189,chunk__12520_14190,count__12521_14191,i__12522_14192,seq__12212_14179,chunk__12213_14180,count__12214_14181,i__12215_14182,src_14206,seq__12519_14200__$1,temp__5804__auto___14199,srcs_14188,from_14187,temp__5802__auto___14186,cid_14184,cty_14185,c_14183,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__14207 = cljs.core.next(seq__12519_14200__$1);
var G__14208 = null;
var G__14209 = (0);
var G__14210 = (0);
seq__12519_14189 = G__14207;
chunk__12520_14190 = G__14208;
count__12521_14191 = G__14209;
i__12522_14192 = G__14210;
continue;
}
} else {
}
}
break;
}
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_14184,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_14183,"init")));
}


var G__14211 = seq__12212_14179;
var G__14212 = chunk__12213_14180;
var G__14213 = count__12214_14181;
var G__14214 = (i__12215_14182 + (1));
seq__12212_14179 = G__14211;
chunk__12213_14180 = G__14212;
count__12214_14181 = G__14213;
i__12215_14182 = G__14214;
continue;
} else {
var temp__5804__auto___14215 = cljs.core.seq(seq__12212_14179);
if(temp__5804__auto___14215){
var seq__12212_14216__$1 = temp__5804__auto___14215;
if(cljs.core.chunked_seq_QMARK_(seq__12212_14216__$1)){
var c__5525__auto___14217 = cljs.core.chunk_first(seq__12212_14216__$1);
var G__14218 = cljs.core.chunk_rest(seq__12212_14216__$1);
var G__14219 = c__5525__auto___14217;
var G__14220 = cljs.core.count(c__5525__auto___14217);
var G__14221 = (0);
seq__12212_14179 = G__14218;
chunk__12213_14180 = G__14219;
count__12214_14181 = G__14220;
i__12215_14182 = G__14221;
continue;
} else {
var c_14222 = cljs.core.first(seq__12212_14216__$1);
var cid_14223 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_14222,"id");
var cty_14224 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_14222,"ty");
cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_14223,cty_14224));

var temp__5802__auto___14225 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_14222,"from");
if(cljs.core.truth_(temp__5802__auto___14225)){
var from_14226 = temp__5802__auto___14225;
derived_from.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_from.cljs$core$IDeref$_deref$arity$1(null),cid_14223,from_14226));

var srcs_14227 = valoric.kernel.expr_cells(from_14226);
derived_sources.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_sources.cljs$core$IDeref$_deref$arity$1(null),cid_14223,srcs_14227));

cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_14223,valoric.kernel.zero(cty_14224)));

var seq__12573_14228 = cljs.core.seq(srcs_14227);
var chunk__12574_14229 = null;
var count__12575_14230 = (0);
var i__12576_14231 = (0);
while(true){
if((i__12576_14231 < count__12575_14230)){
var src_14232 = chunk__12574_14229.cljs$core$IIndexed$_nth$arity$2(null,i__12576_14231);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_14232,((function (seq__12573_14228,chunk__12574_14229,count__12575_14230,i__12576_14231,seq__12212_14179,chunk__12213_14180,count__12214_14181,i__12215_14182,src_14232,srcs_14227,from_14226,temp__5802__auto___14225,cid_14223,cty_14224,c_14222,seq__12212_14216__$1,temp__5804__auto___14215,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_14223);
});})(seq__12573_14228,chunk__12574_14229,count__12575_14230,i__12576_14231,seq__12212_14179,chunk__12213_14180,count__12214_14181,i__12215_14182,src_14232,srcs_14227,from_14226,temp__5802__auto___14225,cid_14223,cty_14224,c_14222,seq__12212_14216__$1,temp__5804__auto___14215,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__14233 = seq__12573_14228;
var G__14234 = chunk__12574_14229;
var G__14235 = count__12575_14230;
var G__14236 = (i__12576_14231 + (1));
seq__12573_14228 = G__14233;
chunk__12574_14229 = G__14234;
count__12575_14230 = G__14235;
i__12576_14231 = G__14236;
continue;
} else {
var temp__5804__auto___14237__$1 = cljs.core.seq(seq__12573_14228);
if(temp__5804__auto___14237__$1){
var seq__12573_14238__$1 = temp__5804__auto___14237__$1;
if(cljs.core.chunked_seq_QMARK_(seq__12573_14238__$1)){
var c__5525__auto___14239 = cljs.core.chunk_first(seq__12573_14238__$1);
var G__14240 = cljs.core.chunk_rest(seq__12573_14238__$1);
var G__14241 = c__5525__auto___14239;
var G__14242 = cljs.core.count(c__5525__auto___14239);
var G__14243 = (0);
seq__12573_14228 = G__14240;
chunk__12574_14229 = G__14241;
count__12575_14230 = G__14242;
i__12576_14231 = G__14243;
continue;
} else {
var src_14244 = cljs.core.first(seq__12573_14238__$1);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_14244,((function (seq__12573_14228,chunk__12574_14229,count__12575_14230,i__12576_14231,seq__12212_14179,chunk__12213_14180,count__12214_14181,i__12215_14182,src_14244,seq__12573_14238__$1,temp__5804__auto___14237__$1,srcs_14227,from_14226,temp__5802__auto___14225,cid_14223,cty_14224,c_14222,seq__12212_14216__$1,temp__5804__auto___14215,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_14223);
});})(seq__12573_14228,chunk__12574_14229,count__12575_14230,i__12576_14231,seq__12212_14179,chunk__12213_14180,count__12214_14181,i__12215_14182,src_14244,seq__12573_14238__$1,temp__5804__auto___14237__$1,srcs_14227,from_14226,temp__5802__auto___14225,cid_14223,cty_14224,c_14222,seq__12212_14216__$1,temp__5804__auto___14215,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__14245 = cljs.core.next(seq__12573_14238__$1);
var G__14246 = null;
var G__14247 = (0);
var G__14248 = (0);
seq__12573_14228 = G__14245;
chunk__12574_14229 = G__14246;
count__12575_14230 = G__14247;
i__12576_14231 = G__14248;
continue;
}
} else {
}
}
break;
}
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_14223,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_14222,"init")));
}


var G__14249 = cljs.core.next(seq__12212_14216__$1);
var G__14250 = null;
var G__14251 = (0);
var G__14252 = (0);
seq__12212_14179 = G__14249;
chunk__12213_14180 = G__14250;
count__12214_14181 = G__14251;
i__12215_14182 = G__14252;
continue;
}
} else {
}
}
break;
}

var derived_order = valoric.kernel.topo_order(cljs.core.deref(derived_from),cljs.core.deref(derived_sources));
var _ = (function (){var seq__12618 = cljs.core.seq(derived_order);
var chunk__12619 = null;
var count__12620 = (0);
var i__12621 = (0);
while(true){
if((i__12621 < count__12620)){
var cid = chunk__12619.cljs$core$IIndexed$_nth$arity$2(null,i__12621);
var from_14263 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(derived_from),cid);
var val_14264 = valoric.kernel.eval_expr(from_14263,((function (seq__12618,chunk__12619,count__12620,i__12621,from_14263,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__12618,chunk__12619,count__12620,i__12621,from_14263,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
,((function (seq__12618,chunk__12619,count__12620,i__12621,from_14263,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__12618,chunk__12619,count__12620,i__12621,from_14263,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
);
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid,val_14264));


var G__14266 = seq__12618;
var G__14267 = chunk__12619;
var G__14268 = count__12620;
var G__14269 = (i__12621 + (1));
seq__12618 = G__14266;
chunk__12619 = G__14267;
count__12620 = G__14268;
i__12621 = G__14269;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12618);
if(temp__5804__auto__){
var seq__12618__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12618__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__12618__$1);
var G__14278 = cljs.core.chunk_rest(seq__12618__$1);
var G__14279 = c__5525__auto__;
var G__14280 = cljs.core.count(c__5525__auto__);
var G__14281 = (0);
seq__12618 = G__14278;
chunk__12619 = G__14279;
count__12620 = G__14280;
i__12621 = G__14281;
continue;
} else {
var cid = cljs.core.first(seq__12618__$1);
var from_14282 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(derived_from),cid);
var val_14283 = valoric.kernel.eval_expr(from_14282,((function (seq__12618,chunk__12619,count__12620,i__12621,from_14282,cid,seq__12618__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__12618,chunk__12619,count__12620,i__12621,from_14282,cid,seq__12618__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
,((function (seq__12618,chunk__12619,count__12620,i__12621,from_14282,cid,seq__12618__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__12618,chunk__12619,count__12620,i__12621,from_14282,cid,seq__12618__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
);
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid,val_14283));


var G__14285 = cljs.core.next(seq__12618__$1);
var G__14286 = null;
var G__14287 = (0);
var G__14288 = (0);
seq__12618 = G__14285;
chunk__12619 = G__14286;
count__12620 = G__14287;
i__12621 = G__14288;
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
var ___$2 = (function (){var seq__12658 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__12659 = null;
var count__12660 = (0);
var i__12661 = (0);
while(true){
if((i__12661 < count__12660)){
var i = chunk__12659.cljs$core$IIndexed$_nth$arity$2(null,i__12661);
var e_14300 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i);
var src_14301 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14300,"src");
if(((typeof src_14301 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_14301,".")))))){
by_cell.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(by_cell.cljs$core$IDeref$_deref$arity$1(null),src_14301,((function (seq__12658,chunk__12659,count__12660,i__12661,e_14300,src_14301,i,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),i);
});})(seq__12658,chunk__12659,count__12660,i__12661,e_14300,src_14301,i,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));
} else {
}


var G__14306 = seq__12658;
var G__14307 = chunk__12659;
var G__14308 = count__12660;
var G__14309 = (i__12661 + (1));
seq__12658 = G__14306;
chunk__12659 = G__14307;
count__12660 = G__14308;
i__12661 = G__14309;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12658);
if(temp__5804__auto__){
var seq__12658__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12658__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__12658__$1);
var G__14313 = cljs.core.chunk_rest(seq__12658__$1);
var G__14314 = c__5525__auto__;
var G__14315 = cljs.core.count(c__5525__auto__);
var G__14316 = (0);
seq__12658 = G__14313;
chunk__12659 = G__14314;
count__12660 = G__14315;
i__12661 = G__14316;
continue;
} else {
var i = cljs.core.first(seq__12658__$1);
var e_14317 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i);
var src_14318 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_14317,"src");
if(((typeof src_14318 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_14318,".")))))){
by_cell.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(by_cell.cljs$core$IDeref$_deref$arity$1(null),src_14318,((function (seq__12658,chunk__12659,count__12660,i__12661,e_14317,src_14318,i,seq__12658__$1,temp__5804__auto__,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),i);
});})(seq__12658,chunk__12659,count__12660,i__12661,e_14317,src_14318,i,seq__12658__$1,temp__5804__auto__,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));
} else {
}


var G__14319 = cljs.core.next(seq__12658__$1);
var G__14320 = null;
var G__14321 = (0);
var G__14322 = (0);
seq__12658 = G__14319;
chunk__12659 = G__14320;
count__12660 = G__14321;
i__12661 = G__14322;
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
var seq__12718_14332 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(writes)));
var chunk__12719_14333 = null;
var count__12720_14334 = (0);
var i__12721_14335 = (0);
while(true){
if((i__12721_14335 < count__12720_14334)){
var i_14336 = chunk__12719_14333.cljs$core$IIndexed$_nth$arity$2(null,i__12721_14335);
var w_14337 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(writes,i_14336);
var cid_14338 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_14337,"cell");
var val_14339 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_14337,"val");
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_14338)))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_14336),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_14338),"\""].join('')], null)));
} else {
var held_14344 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_14338);
var vty_14345 = valoric.kernel.ty_of_val(val_14339);
if(cljs.core.not(valoric.kernel.eq_ty(vty_14345,held_14344))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_14336),"].val"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_14338),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(held_14344)),", the write holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(vty_14345))].join('')], null)));
} else {
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_14338)){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_14336),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_14338),"\" is derived, only its sources may be written"].join('')], null)));
} else {

}
}

}


var G__14346 = seq__12718_14332;
var G__14347 = chunk__12719_14333;
var G__14348 = count__12720_14334;
var G__14349 = (i__12721_14335 + (1));
seq__12718_14332 = G__14346;
chunk__12719_14333 = G__14347;
count__12720_14334 = G__14348;
i__12721_14335 = G__14349;
continue;
} else {
var temp__5804__auto___14350 = cljs.core.seq(seq__12718_14332);
if(temp__5804__auto___14350){
var seq__12718_14351__$1 = temp__5804__auto___14350;
if(cljs.core.chunked_seq_QMARK_(seq__12718_14351__$1)){
var c__5525__auto___14352 = cljs.core.chunk_first(seq__12718_14351__$1);
var G__14353 = cljs.core.chunk_rest(seq__12718_14351__$1);
var G__14354 = c__5525__auto___14352;
var G__14355 = cljs.core.count(c__5525__auto___14352);
var G__14356 = (0);
seq__12718_14332 = G__14353;
chunk__12719_14333 = G__14354;
count__12720_14334 = G__14355;
i__12721_14335 = G__14356;
continue;
} else {
var i_14357 = cljs.core.first(seq__12718_14351__$1);
var w_14358 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(writes,i_14357);
var cid_14359 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_14358,"cell");
var val_14360 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_14358,"val");
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_14359)))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_14357),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_14359),"\""].join('')], null)));
} else {
var held_14361 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_14359);
var vty_14362 = valoric.kernel.ty_of_val(val_14360);
if(cljs.core.not(valoric.kernel.eq_ty(vty_14362,held_14361))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_14357),"].val"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_14359),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(held_14361)),", the write holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(vty_14362))].join('')], null)));
} else {
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_14359)){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_14357),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_14359),"\" is derived, only its sources may be written"].join('')], null)));
} else {

}
}

}


var G__14363 = cljs.core.next(seq__12718_14351__$1);
var G__14364 = null;
var G__14365 = (0);
var G__14366 = (0);
seq__12718_14332 = G__14363;
chunk__12719_14333 = G__14364;
count__12720_14334 = G__14365;
i__12721_14335 = G__14366;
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
var seq__12776_14367 = cljs.core.seq(writes);
var chunk__12777_14368 = null;
var count__12778_14369 = (0);
var i__12779_14370 = (0);
while(true){
if((i__12779_14370 < count__12778_14369)){
var w_14371 = chunk__12777_14368.cljs$core$IIndexed$_nth$arity$2(null,i__12779_14370);
var cid_14372 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_14371,"cell");
var val_14373 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_14371,"val");
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_14372,val_14373));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_14372,true));

var temp__5804__auto___14374 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_14372);
if(cljs.core.truth_(temp__5804__auto___14374)){
var fed_14375 = temp__5804__auto___14374;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_14375));
} else {
}


var G__14376 = seq__12776_14367;
var G__14377 = chunk__12777_14368;
var G__14378 = count__12778_14369;
var G__14379 = (i__12779_14370 + (1));
seq__12776_14367 = G__14376;
chunk__12777_14368 = G__14377;
count__12778_14369 = G__14378;
i__12779_14370 = G__14379;
continue;
} else {
var temp__5804__auto___14380 = cljs.core.seq(seq__12776_14367);
if(temp__5804__auto___14380){
var seq__12776_14381__$1 = temp__5804__auto___14380;
if(cljs.core.chunked_seq_QMARK_(seq__12776_14381__$1)){
var c__5525__auto___14382 = cljs.core.chunk_first(seq__12776_14381__$1);
var G__14383 = cljs.core.chunk_rest(seq__12776_14381__$1);
var G__14384 = c__5525__auto___14382;
var G__14385 = cljs.core.count(c__5525__auto___14382);
var G__14386 = (0);
seq__12776_14367 = G__14383;
chunk__12777_14368 = G__14384;
count__12778_14369 = G__14385;
i__12779_14370 = G__14386;
continue;
} else {
var w_14387 = cljs.core.first(seq__12776_14381__$1);
var cid_14388 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_14387,"cell");
var val_14389 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_14387,"val");
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_14388,val_14389));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_14388,true));

var temp__5804__auto___14390__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_14388);
if(cljs.core.truth_(temp__5804__auto___14390__$1)){
var fed_14391 = temp__5804__auto___14390__$1;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_14391));
} else {
}


var G__14392 = cljs.core.next(seq__12776_14381__$1);
var G__14393 = null;
var G__14394 = (0);
var G__14395 = (0);
seq__12776_14367 = G__14392;
chunk__12777_14368 = G__14393;
count__12778_14369 = G__14394;
i__12779_14370 = G__14395;
continue;
}
} else {
}
}
break;
}

var seq__12842_14396 = cljs.core.seq(new cljs.core.Keyword(null,"derived-order","derived-order",936805789).cljs$core$IFn$_invoke$arity$1(rt));
var chunk__12843_14397 = null;
var count__12844_14398 = (0);
var i__12845_14399 = (0);
while(true){
if((i__12845_14399 < count__12844_14398)){
var cid_14400 = chunk__12843_14397.cljs$core$IIndexed$_nth$arity$2(null,i__12845_14399);
var srcs_14401 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-sources","derived-sources",-1824299857).cljs$core$IFn$_invoke$arity$1(rt),cid_14400);
var dirty_14402 = cljs.core.some(((function (seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,srcs_14401,cid_14400,cells,changed,touched,errors){
return (function (p1__12711_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.deref(changed),p1__12711_SHARP_);
});})(seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,srcs_14401,cid_14400,cells,changed,touched,errors))
,srcs_14401);
if(cljs.core.truth_(dirty_14402)){
var before_14403 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),cid_14400);
var after_14404 = valoric.kernel.eval_expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_14400),((function (seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,before_14403,srcs_14401,dirty_14402,cid_14400,cells,changed,touched,errors){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,before_14403,srcs_14401,dirty_14402,cid_14400,cells,changed,touched,errors))
,((function (seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,before_14403,srcs_14401,dirty_14402,cid_14400,cells,changed,touched,errors){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,before_14403,srcs_14401,dirty_14402,cid_14400,cells,changed,touched,errors))
);
if(valoric.kernel.eq_val(before_14403,after_14404)){
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_14400,after_14404));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_14400,true));

var temp__5804__auto___14407 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_14400);
if(cljs.core.truth_(temp__5804__auto___14407)){
var fed_14408 = temp__5804__auto___14407;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_14408));
} else {
}
}
} else {
}


var G__14409 = seq__12842_14396;
var G__14410 = chunk__12843_14397;
var G__14411 = count__12844_14398;
var G__14412 = (i__12845_14399 + (1));
seq__12842_14396 = G__14409;
chunk__12843_14397 = G__14410;
count__12844_14398 = G__14411;
i__12845_14399 = G__14412;
continue;
} else {
var temp__5804__auto___14413 = cljs.core.seq(seq__12842_14396);
if(temp__5804__auto___14413){
var seq__12842_14414__$1 = temp__5804__auto___14413;
if(cljs.core.chunked_seq_QMARK_(seq__12842_14414__$1)){
var c__5525__auto___14415 = cljs.core.chunk_first(seq__12842_14414__$1);
var G__14416 = cljs.core.chunk_rest(seq__12842_14414__$1);
var G__14417 = c__5525__auto___14415;
var G__14418 = cljs.core.count(c__5525__auto___14415);
var G__14419 = (0);
seq__12842_14396 = G__14416;
chunk__12843_14397 = G__14417;
count__12844_14398 = G__14418;
i__12845_14399 = G__14419;
continue;
} else {
var cid_14420 = cljs.core.first(seq__12842_14414__$1);
var srcs_14421 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-sources","derived-sources",-1824299857).cljs$core$IFn$_invoke$arity$1(rt),cid_14420);
var dirty_14422 = cljs.core.some(((function (seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,srcs_14421,cid_14420,seq__12842_14414__$1,temp__5804__auto___14413,cells,changed,touched,errors){
return (function (p1__12711_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.deref(changed),p1__12711_SHARP_);
});})(seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,srcs_14421,cid_14420,seq__12842_14414__$1,temp__5804__auto___14413,cells,changed,touched,errors))
,srcs_14421);
if(cljs.core.truth_(dirty_14422)){
var before_14423 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),cid_14420);
var after_14424 = valoric.kernel.eval_expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_14420),((function (seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,before_14423,srcs_14421,dirty_14422,cid_14420,seq__12842_14414__$1,temp__5804__auto___14413,cells,changed,touched,errors){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,before_14423,srcs_14421,dirty_14422,cid_14420,seq__12842_14414__$1,temp__5804__auto___14413,cells,changed,touched,errors))
,((function (seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,before_14423,srcs_14421,dirty_14422,cid_14420,seq__12842_14414__$1,temp__5804__auto___14413,cells,changed,touched,errors){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__12842_14396,chunk__12843_14397,count__12844_14398,i__12845_14399,before_14423,srcs_14421,dirty_14422,cid_14420,seq__12842_14414__$1,temp__5804__auto___14413,cells,changed,touched,errors))
);
if(valoric.kernel.eq_val(before_14423,after_14424)){
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_14420,after_14424));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_14420,true));

var temp__5804__auto___14425__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_14420);
if(cljs.core.truth_(temp__5804__auto___14425__$1)){
var fed_14426 = temp__5804__auto___14425__$1;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_14426));
} else {
}
}
} else {
}


var G__14427 = cljs.core.next(seq__12842_14414__$1);
var G__14428 = null;
var G__14429 = (0);
var G__14430 = (0);
seq__12842_14396 = G__14427;
chunk__12843_14397 = G__14428;
count__12844_14398 = G__14429;
i__12845_14399 = G__14430;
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
return cljs.core.some((function (p1__12901_SHARP_){
return (valoric.kernel.find_node.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.find_node.cljs$core$IFn$_invoke$arity$2(p1__12901_SHARP_,target_id) : valoric.kernel.find_node.call(null,p1__12901_SHARP_,target_id));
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
var item = (function (){var G__12914 = list_val;
var G__12915 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v",row], null)], null);
return (valoric.kernel.resolve_path.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.resolve_path.cljs$core$IFn$_invoke$arity$2(G__12914,G__12915) : valoric.kernel.resolve_path.call(null,G__12914,G__12915));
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
var G__12920 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(step,"k");
switch (G__12920) {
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
var target_idx = cljs.core.some((function (p__12925){
var vec__12926 = p__12925;
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12926,(0),null);
var f = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12926,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),sv)){
return idx;
} else {
return null;
}
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,fields));
if(cljs.core.truth_(target_idx)){
var sub = (function (){var G__12930 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fields,target_idx),"v");
var G__12931 = rest_steps;
var G__12932 = to;
return (valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3(G__12930,G__12931,G__12932) : valoric.kernel.patch_in.call(null,G__12930,G__12931,G__12932));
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
var target_idx = cljs.core.some((function (p__12933){
var vec__12934 = p__12933;
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12934,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12934,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(item),sv)){
return idx;
} else {
return null;
}
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,items));
if(cljs.core.truth_(target_idx)){
var sub = (function (){var G__12937 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,target_idx);
var G__12938 = rest_steps;
var G__12939 = to;
return (valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3(G__12937,G__12938,G__12939) : valoric.kernel.patch_in.call(null,G__12937,G__12938,G__12939));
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
valoric.kernel.put_field = (function valoric$kernel$put_field(fs,f){
var idx = cljs.core.first(cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (i,x){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"k"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"))){
return i;
} else {
return null;
}
}),fs));
if((idx == null)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(fs,f);
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(fs,idx,f);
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
var G__12954 = act_type;
switch (G__12954) {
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
var new_fields = cljs.core.volatile_BANG_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.kernel.zero(elem_type),"fields"));
var _ = new_fields.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,valoric.kernel.put_field(new_fields.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v",["i",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join('')], null)));
var ___$1 = (function (){var seq__12971 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"));
var chunk__12972 = null;
var count__12973 = (0);
var i__12974 = (0);
while(true){
if((i__12974 < count__12973)){
var f = chunk__12972.cljs$core$IIndexed$_nth$arity$2(null,i__12974);
var fname_14437 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name");
var fval_14438 = valoric.kernel.op_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"from"),list_cell,row);
new_fields.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,valoric.kernel.put_field(new_fields.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["k",fname_14437,"v",fval_14438], null)));


var G__14440 = seq__12971;
var G__14441 = chunk__12972;
var G__14442 = count__12973;
var G__14443 = (i__12974 + (1));
seq__12971 = G__14440;
chunk__12972 = G__14441;
count__12973 = G__14442;
i__12974 = G__14443;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__12971);
if(temp__5804__auto__){
var seq__12971__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12971__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__12971__$1);
var G__14444 = cljs.core.chunk_rest(seq__12971__$1);
var G__14445 = c__5525__auto__;
var G__14446 = cljs.core.count(c__5525__auto__);
var G__14447 = (0);
seq__12971 = G__14444;
chunk__12972 = G__14445;
count__12973 = G__14446;
i__12974 = G__14447;
continue;
} else {
var f = cljs.core.first(seq__12971__$1);
var fname_14448 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name");
var fval_14449 = valoric.kernel.op_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"from"),list_cell,row);
new_fields.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,valoric.kernel.put_field(new_fields.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["k",fname_14448,"v",fval_14449], null)));


var G__14450 = cljs.core.next(seq__12971__$1);
var G__14451 = null;
var G__14452 = (0);
var G__14453 = (0);
seq__12971 = G__14450;
chunk__12972 = G__14451;
count__12973 = G__14452;
i__12974 = G__14453;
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
var seq__13021_14455 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"));
var chunk__13022_14456 = null;
var count__13023_14457 = (0);
var i__13024_14458 = (0);
while(true){
if((i__13024_14458 < count__13023_14457)){
var f_14459 = chunk__13022_14456.cljs$core$IIndexed$_nth$arity$2(null,i__13024_14458);
var from_14460 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_14459,"from");
if(cljs.core.contains_QMARK_(from_14460,"cell")){
var c_14461 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(from_14460,"cell");
var zero_val_14462 = valoric.kernel.zero(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),c_14461));
out.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["cell",c_14461,"val",zero_val_14462], null)));
} else {
}


var G__14463 = seq__13021_14455;
var G__14464 = chunk__13022_14456;
var G__14465 = count__13023_14457;
var G__14466 = (i__13024_14458 + (1));
seq__13021_14455 = G__14463;
chunk__13022_14456 = G__14464;
count__13023_14457 = G__14465;
i__13024_14458 = G__14466;
continue;
} else {
var temp__5804__auto___14467 = cljs.core.seq(seq__13021_14455);
if(temp__5804__auto___14467){
var seq__13021_14468__$1 = temp__5804__auto___14467;
if(cljs.core.chunked_seq_QMARK_(seq__13021_14468__$1)){
var c__5525__auto___14469 = cljs.core.chunk_first(seq__13021_14468__$1);
var G__14470 = cljs.core.chunk_rest(seq__13021_14468__$1);
var G__14471 = c__5525__auto___14469;
var G__14472 = cljs.core.count(c__5525__auto___14469);
var G__14473 = (0);
seq__13021_14455 = G__14470;
chunk__13022_14456 = G__14471;
count__13023_14457 = G__14472;
i__13024_14458 = G__14473;
continue;
} else {
var f_14474 = cljs.core.first(seq__13021_14468__$1);
var from_14475 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_14474,"from");
if(cljs.core.contains_QMARK_(from_14475,"cell")){
var c_14476 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(from_14475,"cell");
var zero_val_14477 = valoric.kernel.zero(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),c_14476));
out.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["cell",c_14476,"val",zero_val_14477], null)));
} else {
}


var G__14478 = cljs.core.next(seq__13021_14468__$1);
var G__14479 = null;
var G__14480 = (0);
var G__14481 = (0);
seq__13021_14455 = G__14478;
chunk__13022_14456 = G__14479;
count__13023_14457 = G__14480;
i__13024_14458 = G__14481;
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
var seq__13038_14482 = cljs.core.seq(titems);
var chunk__13039_14483 = null;
var count__13040_14484 = (0);
var i__13041_14485 = (0);
while(true){
if((i__13041_14485 < count__13040_14484)){
var v_14487 = chunk__13039_14483.cljs$core$IIndexed$_nth$arity$2(null,i__13041_14485);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(v_14487),before_val)){
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),cljs.core.deref(moving)));

res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_14487));
} else {
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_14487));
}


var G__14491 = seq__13038_14482;
var G__14492 = chunk__13039_14483;
var G__14493 = count__13040_14484;
var G__14494 = (i__13041_14485 + (1));
seq__13038_14482 = G__14491;
chunk__13039_14483 = G__14492;
count__13040_14484 = G__14493;
i__13041_14485 = G__14494;
continue;
} else {
var temp__5804__auto___14495 = cljs.core.seq(seq__13038_14482);
if(temp__5804__auto___14495){
var seq__13038_14496__$1 = temp__5804__auto___14495;
if(cljs.core.chunked_seq_QMARK_(seq__13038_14496__$1)){
var c__5525__auto___14497 = cljs.core.chunk_first(seq__13038_14496__$1);
var G__14498 = cljs.core.chunk_rest(seq__13038_14496__$1);
var G__14499 = c__5525__auto___14497;
var G__14500 = cljs.core.count(c__5525__auto___14497);
var G__14501 = (0);
seq__13038_14482 = G__14498;
chunk__13039_14483 = G__14499;
count__13040_14484 = G__14500;
i__13041_14485 = G__14501;
continue;
} else {
var v_14502 = cljs.core.first(seq__13038_14496__$1);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(v_14502),before_val)){
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),cljs.core.deref(moving)));

res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_14502));
} else {
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_14502));
}


var G__14503 = cljs.core.next(seq__13038_14496__$1);
var G__14504 = null;
var G__14505 = (0);
var G__14506 = (0);
seq__13038_14482 = G__14503;
chunk__13039_14483 = G__14504;
count__13040_14484 = G__14505;
i__13041_14485 = G__14506;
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__12954)].join('')));

}
});
valoric.kernel.press = (function valoric$kernel$press(rt,id){
try{var vec__13079 = valoric.kernel.parse_press_id(new cljs.core.Keyword(null,"kinds","kinds",-294501889).cljs$core$IFn$_invoke$arity$1(rt),id);
var nid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13079,(0),null);
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13079,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"paths","paths",-1807389588).cljs$core$IFn$_invoke$arity$1(rt),nid),new cljs.core.Keyword(null,"msg","msg",-1386103444),["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__13090 = k;
switch (G__13090) {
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
}catch (e13071){var e = e13071;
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"paths","paths",-1807389588).cljs$core$IFn$_invoke$arity$1(rt),id),new cljs.core.Keyword(null,"msg","msg",-1386103444),["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__13099 = k;
switch (G__13099) {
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
var G__13135 = op;
var G__13135__$1 = (((G__13135 instanceof cljs.core.Keyword))?G__13135.fqn:null);
switch (G__13135__$1) {
case "press":
var res = valoric.kernel.press(rt,id);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
var G__14512 = cljs.core.rest(evts);
var G__14513 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res);
evts = G__14512;
rt = G__14513;
continue;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("eval refused",new cljs.core.Keyword(null,"refusal","refusal",-44985842).cljs$core$IFn$_invoke$arity$1(res));
}

break;
case "edit":
var res = valoric.kernel.edit(rt,id,text);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
var G__14514 = cljs.core.rest(evts);
var G__14515 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res);
evts = G__14514;
rt = G__14515;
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
var G__14516 = cljs.core.rest(evts);
var G__14517 = next_rt;
evts = G__14516;
rt = G__14517;
continue;

break;
case "golem-propose":
case "golem-accept":
case "golem-refuse":
var G__14518 = cljs.core.rest(evts);
var G__14519 = rt;
evts = G__14518;
rt = G__14519;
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
return cljs.core.first(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (e){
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
}),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"edges"], null))));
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
var G__13154 = k;
switch (G__13154) {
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
return new cljs.core.PersistentArrayMap(null, 3, ["dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"dir"),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"gap"),"kids",(function (){var G__13157 = rt;
var G__13158 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var G__13159 = txt_map;
var G__13160 = item;
return (valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4(G__13157,G__13158,G__13159,G__13160) : valoric.kernel.fold_kids.call(null,G__13157,G__13158,G__13159,G__13160));
})()], null);

break;
case "grid":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
return new cljs.core.PersistentArrayMap(null, 3, ["cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"cols"),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"gap"),"kids",(function (){var G__13161 = rt;
var G__13162 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var G__13163 = txt_map;
var G__13164 = item;
return (valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4(G__13161,G__13162,G__13163,G__13164) : valoric.kernel.fold_kids.call(null,G__13161,G__13162,G__13163,G__13164));
})()], null);

break;
case "each":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"src");
var list_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$3(list_val,"items",cljs.core.PersistentVector.EMPTY);
var tmpl = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__13152_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13152_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var rows = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__13169_14523 = cljs.core.seq(items);
var chunk__13170_14524 = null;
var count__13171_14525 = (0);
var i__13172_14526 = (0);
while(true){
if((i__13172_14526 < count__13171_14525)){
var item_14527__$1 = chunk__13170_14524.cljs$core$IIndexed$_nth$arity$2(null,i__13172_14526);
var seq__13244_14528 = cljs.core.seq(tmpl);
var chunk__13245_14529 = null;
var count__13246_14530 = (0);
var i__13247_14531 = (0);
while(true){
if((i__13247_14531 < count__13246_14530)){
var e_14532 = chunk__13245_14529.cljs$core$IIndexed$_nth$arity$2(null,i__13247_14531);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__13258 = rt;
var G__13259 = e_14532;
var G__13260 = txt_map;
var G__13261 = item_14527__$1;
var G__13262 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__13258,G__13259,G__13260,G__13261,G__13262) : valoric.kernel.fold_kid.call(null,G__13258,G__13259,G__13260,G__13261,G__13262));
})()));


var G__14533 = seq__13244_14528;
var G__14534 = chunk__13245_14529;
var G__14535 = count__13246_14530;
var G__14536 = (i__13247_14531 + (1));
seq__13244_14528 = G__14533;
chunk__13245_14529 = G__14534;
count__13246_14530 = G__14535;
i__13247_14531 = G__14536;
continue;
} else {
var temp__5804__auto___14537 = cljs.core.seq(seq__13244_14528);
if(temp__5804__auto___14537){
var seq__13244_14538__$1 = temp__5804__auto___14537;
if(cljs.core.chunked_seq_QMARK_(seq__13244_14538__$1)){
var c__5525__auto___14539 = cljs.core.chunk_first(seq__13244_14538__$1);
var G__14540 = cljs.core.chunk_rest(seq__13244_14538__$1);
var G__14541 = c__5525__auto___14539;
var G__14542 = cljs.core.count(c__5525__auto___14539);
var G__14543 = (0);
seq__13244_14528 = G__14540;
chunk__13245_14529 = G__14541;
count__13246_14530 = G__14542;
i__13247_14531 = G__14543;
continue;
} else {
var e_14544 = cljs.core.first(seq__13244_14538__$1);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__13263 = rt;
var G__13264 = e_14544;
var G__13265 = txt_map;
var G__13266 = item_14527__$1;
var G__13267 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__13263,G__13264,G__13265,G__13266,G__13267) : valoric.kernel.fold_kid.call(null,G__13263,G__13264,G__13265,G__13266,G__13267));
})()));


var G__14545 = cljs.core.next(seq__13244_14538__$1);
var G__14546 = null;
var G__14547 = (0);
var G__14548 = (0);
seq__13244_14528 = G__14545;
chunk__13245_14529 = G__14546;
count__13246_14530 = G__14547;
i__13247_14531 = G__14548;
continue;
}
} else {
}
}
break;
}


var G__14549 = seq__13169_14523;
var G__14550 = chunk__13170_14524;
var G__14551 = count__13171_14525;
var G__14552 = (i__13172_14526 + (1));
seq__13169_14523 = G__14549;
chunk__13170_14524 = G__14550;
count__13171_14525 = G__14551;
i__13172_14526 = G__14552;
continue;
} else {
var temp__5804__auto___14553 = cljs.core.seq(seq__13169_14523);
if(temp__5804__auto___14553){
var seq__13169_14554__$1 = temp__5804__auto___14553;
if(cljs.core.chunked_seq_QMARK_(seq__13169_14554__$1)){
var c__5525__auto___14555 = cljs.core.chunk_first(seq__13169_14554__$1);
var G__14556 = cljs.core.chunk_rest(seq__13169_14554__$1);
var G__14557 = c__5525__auto___14555;
var G__14558 = cljs.core.count(c__5525__auto___14555);
var G__14559 = (0);
seq__13169_14523 = G__14556;
chunk__13170_14524 = G__14557;
count__13171_14525 = G__14558;
i__13172_14526 = G__14559;
continue;
} else {
var item_14560__$1 = cljs.core.first(seq__13169_14554__$1);
var seq__13269_14561 = cljs.core.seq(tmpl);
var chunk__13270_14562 = null;
var count__13271_14563 = (0);
var i__13272_14564 = (0);
while(true){
if((i__13272_14564 < count__13271_14563)){
var e_14565 = chunk__13270_14562.cljs$core$IIndexed$_nth$arity$2(null,i__13272_14564);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__13290 = rt;
var G__13291 = e_14565;
var G__13292 = txt_map;
var G__13293 = item_14560__$1;
var G__13294 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__13290,G__13291,G__13292,G__13293,G__13294) : valoric.kernel.fold_kid.call(null,G__13290,G__13291,G__13292,G__13293,G__13294));
})()));


var G__14566 = seq__13269_14561;
var G__14567 = chunk__13270_14562;
var G__14568 = count__13271_14563;
var G__14569 = (i__13272_14564 + (1));
seq__13269_14561 = G__14566;
chunk__13270_14562 = G__14567;
count__13271_14563 = G__14568;
i__13272_14564 = G__14569;
continue;
} else {
var temp__5804__auto___14570__$1 = cljs.core.seq(seq__13269_14561);
if(temp__5804__auto___14570__$1){
var seq__13269_14571__$1 = temp__5804__auto___14570__$1;
if(cljs.core.chunked_seq_QMARK_(seq__13269_14571__$1)){
var c__5525__auto___14572 = cljs.core.chunk_first(seq__13269_14571__$1);
var G__14573 = cljs.core.chunk_rest(seq__13269_14571__$1);
var G__14574 = c__5525__auto___14572;
var G__14575 = cljs.core.count(c__5525__auto___14572);
var G__14576 = (0);
seq__13269_14561 = G__14573;
chunk__13270_14562 = G__14574;
count__13271_14563 = G__14575;
i__13272_14564 = G__14576;
continue;
} else {
var e_14577 = cljs.core.first(seq__13269_14571__$1);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__13295 = rt;
var G__13296 = e_14577;
var G__13297 = txt_map;
var G__13298 = item_14560__$1;
var G__13299 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__13295,G__13296,G__13297,G__13298,G__13299) : valoric.kernel.fold_kid.call(null,G__13295,G__13296,G__13297,G__13298,G__13299));
})()));


var G__14579 = cljs.core.next(seq__13269_14571__$1);
var G__14580 = null;
var G__14581 = (0);
var G__14582 = (0);
seq__13269_14561 = G__14579;
chunk__13270_14562 = G__14580;
count__13271_14563 = G__14581;
i__13272_14564 = G__14582;
continue;
}
} else {
}
}
break;
}


var G__14583 = cljs.core.next(seq__13169_14554__$1);
var G__14584 = null;
var G__14585 = (0);
var G__14586 = (0);
seq__13169_14523 = G__14583;
chunk__13170_14524 = G__14584;
count__13171_14525 = G__14585;
i__13172_14526 = G__14586;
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
var only = cljs.core.some((function (p1__13153_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13153_SHARP_,"id"),cur_screen)){
return p1__13153_SHARP_;
} else {
return null;
}
}),kids);
return new cljs.core.PersistentArrayMap(null, 2, ["at",at,"kids",(cljs.core.truth_(only)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(rt,only,txt_map,item,(0)) : valoric.kernel.fold_kid.call(null,rt,only,txt_map,item,(0)))], null):cljs.core.PersistentVector.EMPTY)], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__13154)].join('')));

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
var sorted = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__13303_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13303_SHARP_,"pos");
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
var temp__5804__auto___14593 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"style");
if(cljs.core.truth_(temp__5804__auto___14593)){
var st_14594 = temp__5804__auto___14593;
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"style",st_14594));
} else {
}

var G__13760_14595 = k;
switch (G__13760_14595) {
case "stack":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"dir")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__13366_SHARP_){
return (valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,p1__13366_SHARP_,item) : valoric.kernel.child_view.call(null,rt,p1__13366_SHARP_,item));
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids"))));

break;
case "grid":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"cols")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__13389_SHARP_){
return (valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,p1__13389_SHARP_,item) : valoric.kernel.child_view.call(null,rt,p1__13389_SHARP_,item));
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
var src_14601 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"src");
var items_14602 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src_14601),"items",cljs.core.PersistentVector.EMPTY);
var sorted_kids_14603 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__13390_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13390_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids"));
var kids_views_14604 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__13812_14605 = cljs.core.seq(items_14602);
var chunk__13813_14606 = null;
var count__13814_14607 = (0);
var i__13815_14608 = (0);
while(true){
if((i__13815_14608 < count__13814_14607)){
var it_14609 = chunk__13813_14606.cljs$core$IIndexed$_nth$arity$2(null,i__13815_14608);
var seq__13931_14610 = cljs.core.seq(sorted_kids_14603);
var chunk__13932_14611 = null;
var count__13933_14612 = (0);
var i__13934_14613 = (0);
while(true){
if((i__13934_14613 < count__13933_14612)){
var kid_14614 = chunk__13932_14611.cljs$core$IIndexed$_nth$arity$2(null,i__13934_14613);
kids_views_14604.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_14604.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_14614,it_14609) : valoric.kernel.child_view.call(null,rt,kid_14614,it_14609))));


var G__14615 = seq__13931_14610;
var G__14616 = chunk__13932_14611;
var G__14617 = count__13933_14612;
var G__14618 = (i__13934_14613 + (1));
seq__13931_14610 = G__14615;
chunk__13932_14611 = G__14616;
count__13933_14612 = G__14617;
i__13934_14613 = G__14618;
continue;
} else {
var temp__5804__auto___14619 = cljs.core.seq(seq__13931_14610);
if(temp__5804__auto___14619){
var seq__13931_14620__$1 = temp__5804__auto___14619;
if(cljs.core.chunked_seq_QMARK_(seq__13931_14620__$1)){
var c__5525__auto___14621 = cljs.core.chunk_first(seq__13931_14620__$1);
var G__14622 = cljs.core.chunk_rest(seq__13931_14620__$1);
var G__14623 = c__5525__auto___14621;
var G__14624 = cljs.core.count(c__5525__auto___14621);
var G__14625 = (0);
seq__13931_14610 = G__14622;
chunk__13932_14611 = G__14623;
count__13933_14612 = G__14624;
i__13934_14613 = G__14625;
continue;
} else {
var kid_14626 = cljs.core.first(seq__13931_14620__$1);
kids_views_14604.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_14604.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_14626,it_14609) : valoric.kernel.child_view.call(null,rt,kid_14626,it_14609))));


var G__14627 = cljs.core.next(seq__13931_14620__$1);
var G__14628 = null;
var G__14629 = (0);
var G__14630 = (0);
seq__13931_14610 = G__14627;
chunk__13932_14611 = G__14628;
count__13933_14612 = G__14629;
i__13934_14613 = G__14630;
continue;
}
} else {
}
}
break;
}


var G__14631 = seq__13812_14605;
var G__14632 = chunk__13813_14606;
var G__14633 = count__13814_14607;
var G__14634 = (i__13815_14608 + (1));
seq__13812_14605 = G__14631;
chunk__13813_14606 = G__14632;
count__13814_14607 = G__14633;
i__13815_14608 = G__14634;
continue;
} else {
var temp__5804__auto___14635 = cljs.core.seq(seq__13812_14605);
if(temp__5804__auto___14635){
var seq__13812_14636__$1 = temp__5804__auto___14635;
if(cljs.core.chunked_seq_QMARK_(seq__13812_14636__$1)){
var c__5525__auto___14637 = cljs.core.chunk_first(seq__13812_14636__$1);
var G__14638 = cljs.core.chunk_rest(seq__13812_14636__$1);
var G__14639 = c__5525__auto___14637;
var G__14640 = cljs.core.count(c__5525__auto___14637);
var G__14641 = (0);
seq__13812_14605 = G__14638;
chunk__13813_14606 = G__14639;
count__13814_14607 = G__14640;
i__13815_14608 = G__14641;
continue;
} else {
var it_14642 = cljs.core.first(seq__13812_14636__$1);
var seq__13949_14643 = cljs.core.seq(sorted_kids_14603);
var chunk__13950_14644 = null;
var count__13951_14645 = (0);
var i__13952_14646 = (0);
while(true){
if((i__13952_14646 < count__13951_14645)){
var kid_14647 = chunk__13950_14644.cljs$core$IIndexed$_nth$arity$2(null,i__13952_14646);
kids_views_14604.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_14604.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_14647,it_14642) : valoric.kernel.child_view.call(null,rt,kid_14647,it_14642))));


var G__14648 = seq__13949_14643;
var G__14649 = chunk__13950_14644;
var G__14650 = count__13951_14645;
var G__14651 = (i__13952_14646 + (1));
seq__13949_14643 = G__14648;
chunk__13950_14644 = G__14649;
count__13951_14645 = G__14650;
i__13952_14646 = G__14651;
continue;
} else {
var temp__5804__auto___14652__$1 = cljs.core.seq(seq__13949_14643);
if(temp__5804__auto___14652__$1){
var seq__13949_14653__$1 = temp__5804__auto___14652__$1;
if(cljs.core.chunked_seq_QMARK_(seq__13949_14653__$1)){
var c__5525__auto___14658 = cljs.core.chunk_first(seq__13949_14653__$1);
var G__14659 = cljs.core.chunk_rest(seq__13949_14653__$1);
var G__14660 = c__5525__auto___14658;
var G__14661 = cljs.core.count(c__5525__auto___14658);
var G__14662 = (0);
seq__13949_14643 = G__14659;
chunk__13950_14644 = G__14660;
count__13951_14645 = G__14661;
i__13952_14646 = G__14662;
continue;
} else {
var kid_14663 = cljs.core.first(seq__13949_14653__$1);
kids_views_14604.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_14604.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_14663,it_14642) : valoric.kernel.child_view.call(null,rt,kid_14663,it_14642))));


var G__14664 = cljs.core.next(seq__13949_14653__$1);
var G__14665 = null;
var G__14666 = (0);
var G__14667 = (0);
seq__13949_14643 = G__14664;
chunk__13950_14644 = G__14665;
count__13951_14645 = G__14666;
i__13952_14646 = G__14667;
continue;
}
} else {
}
}
break;
}


var G__14668 = cljs.core.next(seq__13812_14636__$1);
var G__14669 = null;
var G__14670 = (0);
var G__14671 = (0);
seq__13812_14605 = G__14668;
chunk__13813_14606 = G__14669;
count__13814_14607 = G__14670;
i__13815_14608 = G__14671;
continue;
}
} else {
}
}
break;
}

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",src_14601));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.deref(kids_views_14604)));

break;
case "screen":
var at_14672 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"at");
var cur_screen_14673 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),at_14672,"");
var kids_14674 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids");
var only_14675 = cljs.core.some((function (p1__13391_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13391_SHARP_,"id"),cur_screen_14673)){
return p1__13391_SHARP_;
} else {
return null;
}
}),kids_14674);
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"at",at_14672));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",(cljs.core.truth_(only_14675)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,only_14675,item) : valoric.kernel.child_view.call(null,rt,only_14675,item))], null):cljs.core.PersistentVector.EMPTY)));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__13760_14595)].join('')));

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
var temp__5804__auto___14680 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"style");
if(cljs.core.truth_(temp__5804__auto___14680)){
var st_14681 = temp__5804__auto___14680;
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"style",st_14681));
} else {
}

var G__14008_14682 = k;
switch (G__14008_14682) {
case "stack":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"dir")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__13987_SHARP_){
return valoric.kernel.child_view(rt,p1__13987_SHARP_,null);
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids"))));

break;
case "grid":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"cols")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__13988_SHARP_){
return valoric.kernel.child_view(rt,p1__13988_SHARP_,null);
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
var src_14688 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"src");
var items_14689 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src_14688),"items",cljs.core.PersistentVector.EMPTY);
var sorted_kids_14690 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__13993_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13993_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids"));
var kids_views_14691 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__14032_14692 = cljs.core.seq(items_14689);
var chunk__14033_14693 = null;
var count__14034_14694 = (0);
var i__14035_14695 = (0);
while(true){
if((i__14035_14695 < count__14034_14694)){
var it_14696 = chunk__14033_14693.cljs$core$IIndexed$_nth$arity$2(null,i__14035_14695);
var seq__14063_14697 = cljs.core.seq(sorted_kids_14690);
var chunk__14064_14698 = null;
var count__14065_14699 = (0);
var i__14066_14700 = (0);
while(true){
if((i__14066_14700 < count__14065_14699)){
var kid_14701 = chunk__14064_14698.cljs$core$IIndexed$_nth$arity$2(null,i__14066_14700);
kids_views_14691.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_14691.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_14701,it_14696)));


var G__14702 = seq__14063_14697;
var G__14703 = chunk__14064_14698;
var G__14704 = count__14065_14699;
var G__14705 = (i__14066_14700 + (1));
seq__14063_14697 = G__14702;
chunk__14064_14698 = G__14703;
count__14065_14699 = G__14704;
i__14066_14700 = G__14705;
continue;
} else {
var temp__5804__auto___14706 = cljs.core.seq(seq__14063_14697);
if(temp__5804__auto___14706){
var seq__14063_14707__$1 = temp__5804__auto___14706;
if(cljs.core.chunked_seq_QMARK_(seq__14063_14707__$1)){
var c__5525__auto___14708 = cljs.core.chunk_first(seq__14063_14707__$1);
var G__14709 = cljs.core.chunk_rest(seq__14063_14707__$1);
var G__14710 = c__5525__auto___14708;
var G__14711 = cljs.core.count(c__5525__auto___14708);
var G__14712 = (0);
seq__14063_14697 = G__14709;
chunk__14064_14698 = G__14710;
count__14065_14699 = G__14711;
i__14066_14700 = G__14712;
continue;
} else {
var kid_14713 = cljs.core.first(seq__14063_14707__$1);
kids_views_14691.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_14691.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_14713,it_14696)));


var G__14714 = cljs.core.next(seq__14063_14707__$1);
var G__14715 = null;
var G__14716 = (0);
var G__14717 = (0);
seq__14063_14697 = G__14714;
chunk__14064_14698 = G__14715;
count__14065_14699 = G__14716;
i__14066_14700 = G__14717;
continue;
}
} else {
}
}
break;
}


var G__14718 = seq__14032_14692;
var G__14719 = chunk__14033_14693;
var G__14720 = count__14034_14694;
var G__14721 = (i__14035_14695 + (1));
seq__14032_14692 = G__14718;
chunk__14033_14693 = G__14719;
count__14034_14694 = G__14720;
i__14035_14695 = G__14721;
continue;
} else {
var temp__5804__auto___14722 = cljs.core.seq(seq__14032_14692);
if(temp__5804__auto___14722){
var seq__14032_14723__$1 = temp__5804__auto___14722;
if(cljs.core.chunked_seq_QMARK_(seq__14032_14723__$1)){
var c__5525__auto___14724 = cljs.core.chunk_first(seq__14032_14723__$1);
var G__14725 = cljs.core.chunk_rest(seq__14032_14723__$1);
var G__14726 = c__5525__auto___14724;
var G__14727 = cljs.core.count(c__5525__auto___14724);
var G__14728 = (0);
seq__14032_14692 = G__14725;
chunk__14033_14693 = G__14726;
count__14034_14694 = G__14727;
i__14035_14695 = G__14728;
continue;
} else {
var it_14729 = cljs.core.first(seq__14032_14723__$1);
var seq__14067_14730 = cljs.core.seq(sorted_kids_14690);
var chunk__14068_14731 = null;
var count__14069_14732 = (0);
var i__14070_14733 = (0);
while(true){
if((i__14070_14733 < count__14069_14732)){
var kid_14734 = chunk__14068_14731.cljs$core$IIndexed$_nth$arity$2(null,i__14070_14733);
kids_views_14691.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_14691.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_14734,it_14729)));


var G__14735 = seq__14067_14730;
var G__14736 = chunk__14068_14731;
var G__14737 = count__14069_14732;
var G__14738 = (i__14070_14733 + (1));
seq__14067_14730 = G__14735;
chunk__14068_14731 = G__14736;
count__14069_14732 = G__14737;
i__14070_14733 = G__14738;
continue;
} else {
var temp__5804__auto___14739__$1 = cljs.core.seq(seq__14067_14730);
if(temp__5804__auto___14739__$1){
var seq__14067_14740__$1 = temp__5804__auto___14739__$1;
if(cljs.core.chunked_seq_QMARK_(seq__14067_14740__$1)){
var c__5525__auto___14741 = cljs.core.chunk_first(seq__14067_14740__$1);
var G__14742 = cljs.core.chunk_rest(seq__14067_14740__$1);
var G__14743 = c__5525__auto___14741;
var G__14744 = cljs.core.count(c__5525__auto___14741);
var G__14745 = (0);
seq__14067_14730 = G__14742;
chunk__14068_14731 = G__14743;
count__14069_14732 = G__14744;
i__14070_14733 = G__14745;
continue;
} else {
var kid_14746 = cljs.core.first(seq__14067_14740__$1);
kids_views_14691.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_14691.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_14746,it_14729)));


var G__14747 = cljs.core.next(seq__14067_14740__$1);
var G__14748 = null;
var G__14749 = (0);
var G__14750 = (0);
seq__14067_14730 = G__14747;
chunk__14068_14731 = G__14748;
count__14069_14732 = G__14749;
i__14070_14733 = G__14750;
continue;
}
} else {
}
}
break;
}


var G__14751 = cljs.core.next(seq__14032_14723__$1);
var G__14752 = null;
var G__14753 = (0);
var G__14754 = (0);
seq__14032_14692 = G__14751;
chunk__14033_14693 = G__14752;
count__14034_14694 = G__14753;
i__14035_14695 = G__14754;
continue;
}
} else {
}
}
break;
}

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",src_14688));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.deref(kids_views_14691)));

break;
case "screen":
var at_14756 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"at");
var cur_screen_14757 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),at_14756,"");
var kids_14758 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids");
var only_14759 = cljs.core.some((function (p1__13999_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__13999_SHARP_,"id"),cur_screen_14757)){
return p1__13999_SHARP_;
} else {
return null;
}
}),kids_14758);
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"at",at_14756));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",(cljs.core.truth_(only_14759)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.kernel.child_view(rt,only_14759,null)], null):cljs.core.PersistentVector.EMPTY)));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__14008_14682)].join('')));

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
var G__14760 = (i + (1));
var G__14761 = (((acc * (31)) + c) & (1073741823));
i = G__14760;
acc = G__14761;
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
