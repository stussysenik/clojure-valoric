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
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(acc),cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18684 = c;
switch (G__18684) {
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
return ["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.escape_json_str(k)),"\":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18686 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(val,orig_key);
return (valoric.kernel.to_json_str.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.to_json_str.cljs$core$IFn$_invoke$arity$1(G__18686) : valoric.kernel.to_json_str.call(null,G__18686));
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
var G__18689 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t");
switch (G__18689) {
case "list":
var G__18690 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"of");
var G__18691 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"of");
return (valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2(G__18690,G__18691) : valoric.kernel.eq_ty.call(null,G__18690,G__18691));

break;
case "rec":
var fa = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18687_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18687_SHARP_,"name");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"fields"));
var fb = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18688_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18688_SHARP_,"name");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"fields"));
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(fa),cljs.core.count(fb))) && (cljs.core.every_QMARK_(cljs.core.true_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (x,y){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"name"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"name"));
if(and__5000__auto____$1){
var G__18692 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"ty");
var G__18693 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"ty");
return (valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_ty.cljs$core$IFn$_invoke$arity$2(G__18692,G__18693) : valoric.kernel.eq_ty.call(null,G__18692,G__18693));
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
var G__18695 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t");
switch (G__18695) {
case "list":
return new cljs.core.PersistentArrayMap(null, 2, ["t","list","of",cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of")], null);

break;
case "rec":
return new cljs.core.PersistentArrayMap(null, 2, ["t","rec","fields",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (f){
return new cljs.core.PersistentArrayMap(null, 2, ["name",cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),"ty",(function (){var G__18696 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v");
return (valoric.kernel.ty_of_val.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.ty_of_val.cljs$core$IFn$_invoke$arity$1(G__18696) : valoric.kernel.ty_of_val.call(null,G__18696));
})()], null);
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18694_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18694_SHARP_,"k");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields")))], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18695)].join('')));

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
return new cljs.core.PersistentArrayMap(null, 2, ["k",cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"name"),"v",(function (){var G__18697 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fd,"ty");
return (valoric.kernel.zero.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.zero.cljs$core$IFn$_invoke$arity$1(G__18697) : valoric.kernel.zero.call(null,G__18697));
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
var G__18698 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fa,k);
var G__18699 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fb,k);
return (valoric.kernel.eq_val.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.eq_val.cljs$core$IFn$_invoke$arity$2(G__18698,G__18699) : valoric.kernel.eq_val.call(null,G__18698,G__18699));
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
var G__19009 = (i + (1));
var G__19010 = next_n;
i = G__19009;
n = G__19010;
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
var G__18700 = f;
switch (G__18700) {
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
throw (new Error(["No matching clause: ",G__18700].join('')));

}
} else {
var fn_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"fn");
var G__18701 = fn_name;
switch (G__18701) {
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
var G__18702 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"cell");
return (cell_lookup.cljs$core$IFn$_invoke$arity$1 ? cell_lookup.cljs$core$IFn$_invoke$arity$1(G__18702) : cell_lookup.call(null,G__18702));
} else {
if(cljs.core.contains_QMARK_(x,"field")){
var G__18703 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"field");
return (field_lookup.cljs$core$IFn$_invoke$arity$1 ? field_lookup.cljs$core$IFn$_invoke$arity$1(G__18703) : field_lookup.call(null,G__18703));
} else {
if(cljs.core.contains_QMARK_(x,"op")){
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"op");
var l = (function (){var G__18704 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
var G__18705 = cell_lookup;
var G__18706 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__18704,G__18705,G__18706) : valoric.kernel.eval_expr.call(null,G__18704,G__18705,G__18706));
})();
var r = (function (){var G__18707 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
var G__18708 = cell_lookup;
var G__18709 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__18707,G__18708,G__18709) : valoric.kernel.eval_expr.call(null,G__18707,G__18708,G__18709));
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
var to_val = (function (){var G__18710 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"to");
var G__18711 = cell_lookup;
var G__18712 = field_lookup;
return (valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.eval_expr.cljs$core$IFn$_invoke$arity$3(G__18710,G__18711,G__18712) : valoric.kernel.eval_expr.call(null,G__18710,G__18711,G__18712));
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
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__18713 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18713) : valoric.kernel.expr_cells.call(null,G__18713));
})(),(function (){var G__18714 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18714) : valoric.kernel.expr_cells.call(null,G__18714));
})());
} else {
if(cljs.core.contains_QMARK_(x,"fn")){
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"fn");
if(((cljs.core.map_QMARK_(f)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"fn"),"filter")))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__18715 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18715) : valoric.kernel.expr_cells.call(null,G__18715));
})(),(function (){var G__18716 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"to");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18716) : valoric.kernel.expr_cells.call(null,G__18716));
})());
} else {
var G__18717 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.expr_cells.cljs$core$IFn$_invoke$arity$1(G__18717) : valoric.kernel.expr_cells.call(null,G__18717));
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
var deg = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__18718_SHARP_){
return cljs.core.contains_QMARK_(derived_from,p1__18718_SHARP_);
}),srcs));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,cid,deg);
}),cljs.core.PersistentArrayMap.EMPTY,cljs.core.keys(derived_from));
var queue = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__18719_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((0),cljs.core.get.cljs$core$IFn$_invoke$arity$2(in_degree,p1__18719_SHARP_));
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
var vec__18727 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (queue__$1,order,in_deg,cid,next_queue,in_degree,queue){
return (function (p__18730,other){
var vec__18731 = p__18730;
var q = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18731,(0),null);
var idg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18731,(1),null);
var srcs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(derived_sources,other);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([cid]),srcs))){
var deg = (cljs.core.get.cljs$core$IFn$_invoke$arity$2(idg,other) - (1));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(deg,(0)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(q,other):q),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(idg,other,deg)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [q,idg], null);
}
});})(queue__$1,order,in_deg,cid,next_queue,in_degree,queue))
,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [next_queue,in_deg], null),cljs.core.keys(derived_from));
var next_queue_SINGLEQUOTE_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18727,(0),null);
var next_in_deg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18727,(1),null);
var G__19013 = next_queue_SINGLEQUOTE_;
var G__19014 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(order,cid);
var G__19015 = next_in_deg;
queue__$1 = G__19013;
order = G__19014;
in_deg = G__19015;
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
var seq__18734 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(kids)));
var chunk__18735 = null;
var count__18736 = (0);
var i__18737 = (0);
while(true){
if((i__18737 < count__18736)){
var i = chunk__18735.cljs$core$IIndexed$_nth$arity$2(null,i__18737);
var G__18748_19016 = kinds;
var G__18749_19017 = paths;
var G__18750_19018 = slots;
var G__18751_19019 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(kids,i);
var G__18752_19020 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
(valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5(G__18748_19016,G__18749_19017,G__18750_19018,G__18751_19019,G__18752_19020) : valoric.kernel.seed.call(null,G__18748_19016,G__18749_19017,G__18750_19018,G__18751_19019,G__18752_19020));


var G__19021 = seq__18734;
var G__19022 = chunk__18735;
var G__19023 = count__18736;
var G__19024 = (i__18737 + (1));
seq__18734 = G__19021;
chunk__18735 = G__19022;
count__18736 = G__19023;
i__18737 = G__19024;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18734);
if(temp__5804__auto__){
var seq__18734__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18734__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18734__$1);
var G__19025 = cljs.core.chunk_rest(seq__18734__$1);
var G__19026 = c__5525__auto__;
var G__19027 = cljs.core.count(c__5525__auto__);
var G__19028 = (0);
seq__18734 = G__19025;
chunk__18735 = G__19026;
count__18736 = G__19027;
i__18737 = G__19028;
continue;
} else {
var i = cljs.core.first(seq__18734__$1);
var G__18753_19029 = kinds;
var G__18754_19030 = paths;
var G__18755_19031 = slots;
var G__18756_19032 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(kids,i);
var G__18757_19033 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
(valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.seed.cljs$core$IFn$_invoke$arity$5(G__18753_19029,G__18754_19030,G__18755_19031,G__18756_19032,G__18757_19033) : valoric.kernel.seed.call(null,G__18753_19029,G__18754_19030,G__18755_19031,G__18756_19032,G__18757_19033));


var G__19034 = cljs.core.next(seq__18734__$1);
var G__19035 = null;
var G__19036 = (0);
var G__19037 = (0);
seq__18734 = G__19034;
chunk__18735 = G__19035;
count__18736 = G__19036;
i__18737 = G__19037;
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
var seq__18758_19038 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__18759_19039 = null;
var count__18760_19040 = (0);
var i__18761_19041 = (0);
while(true){
if((i__18761_19041 < count__18760_19040)){
var i_19042 = chunk__18759_19039.cljs$core$IIndexed$_nth$arity$2(null,i__18761_19041);
if(cljs.core.contains_QMARK_(due,i_19042)){
var e_19043 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_19042);
var src_19044 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19043,"src");
if(((typeof src_19044 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_19044,".")))))){
var val_19045 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(state),src_19044);
var slot_val_19046 = valoric.kernel.apply_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19043,"fn"),val_19045);
var seat_id_19047 = valoric.kernel.seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19043,"dst"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19043,"slot"));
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

slots.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(slots.cljs$core$IDeref$_deref$arity$1(null),seat_id_19047,slot_val_19046));
} else {
}
} else {
}


var G__19048 = seq__18758_19038;
var G__19049 = chunk__18759_19039;
var G__19050 = count__18760_19040;
var G__19051 = (i__18761_19041 + (1));
seq__18758_19038 = G__19048;
chunk__18759_19039 = G__19049;
count__18760_19040 = G__19050;
i__18761_19041 = G__19051;
continue;
} else {
var temp__5804__auto___19052 = cljs.core.seq(seq__18758_19038);
if(temp__5804__auto___19052){
var seq__18758_19053__$1 = temp__5804__auto___19052;
if(cljs.core.chunked_seq_QMARK_(seq__18758_19053__$1)){
var c__5525__auto___19054 = cljs.core.chunk_first(seq__18758_19053__$1);
var G__19055 = cljs.core.chunk_rest(seq__18758_19053__$1);
var G__19056 = c__5525__auto___19054;
var G__19057 = cljs.core.count(c__5525__auto___19054);
var G__19058 = (0);
seq__18758_19038 = G__19055;
chunk__18759_19039 = G__19056;
count__18760_19040 = G__19057;
i__18761_19041 = G__19058;
continue;
} else {
var i_19059 = cljs.core.first(seq__18758_19053__$1);
if(cljs.core.contains_QMARK_(due,i_19059)){
var e_19060 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i_19059);
var src_19061 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19060,"src");
if(((typeof src_19061 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_19061,".")))))){
var val_19062 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(state),src_19061);
var slot_val_19063 = valoric.kernel.apply_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19060,"fn"),val_19062);
var seat_id_19064 = valoric.kernel.seat(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19060,"dst"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19060,"slot"));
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

slots.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(slots.cljs$core$IDeref$_deref$arity$1(null),seat_id_19064,slot_val_19063));
} else {
}
} else {
}


var G__19065 = cljs.core.next(seq__18758_19053__$1);
var G__19066 = null;
var G__19067 = (0);
var G__19068 = (0);
seq__18758_19038 = G__19065;
chunk__18759_19039 = G__19066;
count__18760_19040 = G__19067;
i__18761_19041 = G__19068;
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
var seq__18762_19069 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"cells"));
var chunk__18763_19070 = null;
var count__18764_19071 = (0);
var i__18765_19072 = (0);
while(true){
if((i__18765_19072 < count__18764_19071)){
var c_19073 = chunk__18763_19070.cljs$core$IIndexed$_nth$arity$2(null,i__18765_19072);
var cid_19074 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19073,"id");
var cty_19075 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19073,"ty");
cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_19074,cty_19075));

var temp__5802__auto___19076 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19073,"from");
if(cljs.core.truth_(temp__5802__auto___19076)){
var from_19077 = temp__5802__auto___19076;
derived_from.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_from.cljs$core$IDeref$_deref$arity$1(null),cid_19074,from_19077));

var srcs_19078 = valoric.kernel.expr_cells(from_19077);
derived_sources.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_sources.cljs$core$IDeref$_deref$arity$1(null),cid_19074,srcs_19078));

cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19074,valoric.kernel.zero(cty_19075)));

var seq__18774_19079 = cljs.core.seq(srcs_19078);
var chunk__18775_19080 = null;
var count__18776_19081 = (0);
var i__18777_19082 = (0);
while(true){
if((i__18777_19082 < count__18776_19081)){
var src_19083 = chunk__18775_19080.cljs$core$IIndexed$_nth$arity$2(null,i__18777_19082);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_19083,((function (seq__18774_19079,chunk__18775_19080,count__18776_19081,i__18777_19082,seq__18762_19069,chunk__18763_19070,count__18764_19071,i__18765_19072,src_19083,srcs_19078,from_19077,temp__5802__auto___19076,cid_19074,cty_19075,c_19073,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_19074);
});})(seq__18774_19079,chunk__18775_19080,count__18776_19081,i__18777_19082,seq__18762_19069,chunk__18763_19070,count__18764_19071,i__18765_19072,src_19083,srcs_19078,from_19077,temp__5802__auto___19076,cid_19074,cty_19075,c_19073,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__19084 = seq__18774_19079;
var G__19085 = chunk__18775_19080;
var G__19086 = count__18776_19081;
var G__19087 = (i__18777_19082 + (1));
seq__18774_19079 = G__19084;
chunk__18775_19080 = G__19085;
count__18776_19081 = G__19086;
i__18777_19082 = G__19087;
continue;
} else {
var temp__5804__auto___19088 = cljs.core.seq(seq__18774_19079);
if(temp__5804__auto___19088){
var seq__18774_19089__$1 = temp__5804__auto___19088;
if(cljs.core.chunked_seq_QMARK_(seq__18774_19089__$1)){
var c__5525__auto___19090 = cljs.core.chunk_first(seq__18774_19089__$1);
var G__19091 = cljs.core.chunk_rest(seq__18774_19089__$1);
var G__19092 = c__5525__auto___19090;
var G__19093 = cljs.core.count(c__5525__auto___19090);
var G__19094 = (0);
seq__18774_19079 = G__19091;
chunk__18775_19080 = G__19092;
count__18776_19081 = G__19093;
i__18777_19082 = G__19094;
continue;
} else {
var src_19095 = cljs.core.first(seq__18774_19089__$1);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_19095,((function (seq__18774_19079,chunk__18775_19080,count__18776_19081,i__18777_19082,seq__18762_19069,chunk__18763_19070,count__18764_19071,i__18765_19072,src_19095,seq__18774_19089__$1,temp__5804__auto___19088,srcs_19078,from_19077,temp__5802__auto___19076,cid_19074,cty_19075,c_19073,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_19074);
});})(seq__18774_19079,chunk__18775_19080,count__18776_19081,i__18777_19082,seq__18762_19069,chunk__18763_19070,count__18764_19071,i__18765_19072,src_19095,seq__18774_19089__$1,temp__5804__auto___19088,srcs_19078,from_19077,temp__5802__auto___19076,cid_19074,cty_19075,c_19073,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__19096 = cljs.core.next(seq__18774_19089__$1);
var G__19097 = null;
var G__19098 = (0);
var G__19099 = (0);
seq__18774_19079 = G__19096;
chunk__18775_19080 = G__19097;
count__18776_19081 = G__19098;
i__18777_19082 = G__19099;
continue;
}
} else {
}
}
break;
}
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19074,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19073,"init")));
}


var G__19100 = seq__18762_19069;
var G__19101 = chunk__18763_19070;
var G__19102 = count__18764_19071;
var G__19103 = (i__18765_19072 + (1));
seq__18762_19069 = G__19100;
chunk__18763_19070 = G__19101;
count__18764_19071 = G__19102;
i__18765_19072 = G__19103;
continue;
} else {
var temp__5804__auto___19104 = cljs.core.seq(seq__18762_19069);
if(temp__5804__auto___19104){
var seq__18762_19105__$1 = temp__5804__auto___19104;
if(cljs.core.chunked_seq_QMARK_(seq__18762_19105__$1)){
var c__5525__auto___19106 = cljs.core.chunk_first(seq__18762_19105__$1);
var G__19107 = cljs.core.chunk_rest(seq__18762_19105__$1);
var G__19108 = c__5525__auto___19106;
var G__19109 = cljs.core.count(c__5525__auto___19106);
var G__19110 = (0);
seq__18762_19069 = G__19107;
chunk__18763_19070 = G__19108;
count__18764_19071 = G__19109;
i__18765_19072 = G__19110;
continue;
} else {
var c_19111 = cljs.core.first(seq__18762_19105__$1);
var cid_19112 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19111,"id");
var cty_19113 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19111,"ty");
cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_19112,cty_19113));

var temp__5802__auto___19114 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19111,"from");
if(cljs.core.truth_(temp__5802__auto___19114)){
var from_19115 = temp__5802__auto___19114;
derived_from.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_from.cljs$core$IDeref$_deref$arity$1(null),cid_19112,from_19115));

var srcs_19116 = valoric.kernel.expr_cells(from_19115);
derived_sources.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived_sources.cljs$core$IDeref$_deref$arity$1(null),cid_19112,srcs_19116));

cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19112,valoric.kernel.zero(cty_19113)));

var seq__18778_19117 = cljs.core.seq(srcs_19116);
var chunk__18779_19118 = null;
var count__18780_19119 = (0);
var i__18781_19120 = (0);
while(true){
if((i__18781_19120 < count__18780_19119)){
var src_19121 = chunk__18779_19118.cljs$core$IIndexed$_nth$arity$2(null,i__18781_19120);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_19121,((function (seq__18778_19117,chunk__18779_19118,count__18780_19119,i__18781_19120,seq__18762_19069,chunk__18763_19070,count__18764_19071,i__18765_19072,src_19121,srcs_19116,from_19115,temp__5802__auto___19114,cid_19112,cty_19113,c_19111,seq__18762_19105__$1,temp__5804__auto___19104,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_19112);
});})(seq__18778_19117,chunk__18779_19118,count__18780_19119,i__18781_19120,seq__18762_19069,chunk__18763_19070,count__18764_19071,i__18765_19072,src_19121,srcs_19116,from_19115,temp__5802__auto___19114,cid_19112,cty_19113,c_19111,seq__18762_19105__$1,temp__5804__auto___19104,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__19122 = seq__18778_19117;
var G__19123 = chunk__18779_19118;
var G__19124 = count__18780_19119;
var G__19125 = (i__18781_19120 + (1));
seq__18778_19117 = G__19122;
chunk__18779_19118 = G__19123;
count__18780_19119 = G__19124;
i__18781_19120 = G__19125;
continue;
} else {
var temp__5804__auto___19126__$1 = cljs.core.seq(seq__18778_19117);
if(temp__5804__auto___19126__$1){
var seq__18778_19127__$1 = temp__5804__auto___19126__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18778_19127__$1)){
var c__5525__auto___19128 = cljs.core.chunk_first(seq__18778_19127__$1);
var G__19129 = cljs.core.chunk_rest(seq__18778_19127__$1);
var G__19130 = c__5525__auto___19128;
var G__19131 = cljs.core.count(c__5525__auto___19128);
var G__19132 = (0);
seq__18778_19117 = G__19129;
chunk__18779_19118 = G__19130;
count__18780_19119 = G__19131;
i__18781_19120 = G__19132;
continue;
} else {
var src_19133 = cljs.core.first(seq__18778_19127__$1);
derived_by_src.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(derived_by_src.cljs$core$IDeref$_deref$arity$1(null),src_19133,((function (seq__18778_19117,chunk__18779_19118,count__18780_19119,i__18781_19120,seq__18762_19069,chunk__18763_19070,count__18764_19071,i__18765_19072,src_19133,seq__18778_19127__$1,temp__5804__auto___19126__$1,srcs_19116,from_19115,temp__5802__auto___19114,cid_19112,cty_19113,c_19111,seq__18762_19105__$1,temp__5804__auto___19104,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),cid_19112);
});})(seq__18778_19117,chunk__18779_19118,count__18780_19119,i__18781_19120,seq__18762_19069,chunk__18763_19070,count__18764_19071,i__18765_19072,src_19133,seq__18778_19127__$1,temp__5804__auto___19126__$1,srcs_19116,from_19115,temp__5802__auto___19114,cid_19112,cty_19113,c_19111,seq__18762_19105__$1,temp__5804__auto___19104,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));


var G__19134 = cljs.core.next(seq__18778_19127__$1);
var G__19135 = null;
var G__19136 = (0);
var G__19137 = (0);
seq__18778_19117 = G__19134;
chunk__18779_19118 = G__19135;
count__18780_19119 = G__19136;
i__18781_19120 = G__19137;
continue;
}
} else {
}
}
break;
}
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19112,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_19111,"init")));
}


var G__19138 = cljs.core.next(seq__18762_19105__$1);
var G__19139 = null;
var G__19140 = (0);
var G__19141 = (0);
seq__18762_19069 = G__19138;
chunk__18763_19070 = G__19139;
count__18764_19071 = G__19140;
i__18765_19072 = G__19141;
continue;
}
} else {
}
}
break;
}

var derived_order = valoric.kernel.topo_order(cljs.core.deref(derived_from),cljs.core.deref(derived_sources));
var _ = (function (){var seq__18782 = cljs.core.seq(derived_order);
var chunk__18783 = null;
var count__18784 = (0);
var i__18785 = (0);
while(true){
if((i__18785 < count__18784)){
var cid = chunk__18783.cljs$core$IIndexed$_nth$arity$2(null,i__18785);
var from_19142 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(derived_from),cid);
var val_19143 = valoric.kernel.eval_expr(from_19142,((function (seq__18782,chunk__18783,count__18784,i__18785,from_19142,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__18782,chunk__18783,count__18784,i__18785,from_19142,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
,((function (seq__18782,chunk__18783,count__18784,i__18785,from_19142,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__18782,chunk__18783,count__18784,i__18785,from_19142,cid,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
);
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid,val_19143));


var G__19144 = seq__18782;
var G__19145 = chunk__18783;
var G__19146 = count__18784;
var G__19147 = (i__18785 + (1));
seq__18782 = G__19144;
chunk__18783 = G__19145;
count__18784 = G__19146;
i__18785 = G__19147;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18782);
if(temp__5804__auto__){
var seq__18782__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18782__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18782__$1);
var G__19148 = cljs.core.chunk_rest(seq__18782__$1);
var G__19149 = c__5525__auto__;
var G__19150 = cljs.core.count(c__5525__auto__);
var G__19151 = (0);
seq__18782 = G__19148;
chunk__18783 = G__19149;
count__18784 = G__19150;
i__18785 = G__19151;
continue;
} else {
var cid = cljs.core.first(seq__18782__$1);
var from_19152 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(derived_from),cid);
var val_19153 = valoric.kernel.eval_expr(from_19152,((function (seq__18782,chunk__18783,count__18784,i__18785,from_19152,cid,seq__18782__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__18782,chunk__18783,count__18784,i__18785,from_19152,cid,seq__18782__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
,((function (seq__18782,chunk__18783,count__18784,i__18785,from_19152,cid,seq__18782__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__18782,chunk__18783,count__18784,i__18785,from_19152,cid,seq__18782__$1,temp__5804__auto__,derived_order,cell_ty,cells,derived_from,derived_sources,derived_by_src))
);
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid,val_19153));


var G__19154 = cljs.core.next(seq__18782__$1);
var G__19155 = null;
var G__19156 = (0);
var G__19157 = (0);
seq__18782 = G__19154;
chunk__18783 = G__19155;
count__18784 = G__19156;
i__18785 = G__19157;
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
var ___$2 = (function (){var seq__18786 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(edges)));
var chunk__18787 = null;
var count__18788 = (0);
var i__18789 = (0);
while(true){
if((i__18789 < count__18788)){
var i = chunk__18787.cljs$core$IIndexed$_nth$arity$2(null,i__18789);
var e_19158 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i);
var src_19159 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19158,"src");
if(((typeof src_19159 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_19159,".")))))){
by_cell.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(by_cell.cljs$core$IDeref$_deref$arity$1(null),src_19159,((function (seq__18786,chunk__18787,count__18788,i__18789,e_19158,src_19159,i,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),i);
});})(seq__18786,chunk__18787,count__18788,i__18789,e_19158,src_19159,i,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));
} else {
}


var G__19160 = seq__18786;
var G__19161 = chunk__18787;
var G__19162 = count__18788;
var G__19163 = (i__18789 + (1));
seq__18786 = G__19160;
chunk__18787 = G__19161;
count__18788 = G__19162;
i__18789 = G__19163;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18786);
if(temp__5804__auto__){
var seq__18786__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18786__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18786__$1);
var G__19164 = cljs.core.chunk_rest(seq__18786__$1);
var G__19165 = c__5525__auto__;
var G__19166 = cljs.core.count(c__5525__auto__);
var G__19167 = (0);
seq__18786 = G__19164;
chunk__18787 = G__19165;
count__18788 = G__19166;
i__18789 = G__19167;
continue;
} else {
var i = cljs.core.first(seq__18786__$1);
var e_19168 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(edges,i);
var src_19169 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_19168,"src");
if(((typeof src_19169 === 'string') && ((!(clojure.string.starts_with_QMARK_(src_19169,".")))))){
by_cell.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.update.cljs$core$IFn$_invoke$arity$3(by_cell.cljs$core$IDeref$_deref$arity$1(null),src_19169,((function (seq__18786,chunk__18787,count__18788,i__18789,e_19168,src_19169,i,seq__18786__$1,temp__5804__auto__,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src){
return (function (old){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = old;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),i);
});})(seq__18786,chunk__18787,count__18788,i__18789,e_19168,src_19169,i,seq__18786__$1,temp__5804__auto__,derived_order,_,kinds,paths,slots,___$1,edges,by_cell,cell_ty,cells,derived_from,derived_sources,derived_by_src))
));
} else {
}


var G__19170 = cljs.core.next(seq__18786__$1);
var G__19171 = null;
var G__19172 = (0);
var G__19173 = (0);
seq__18786 = G__19170;
chunk__18787 = G__19171;
count__18788 = G__19172;
i__18789 = G__19173;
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
var seq__18791_19174 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(writes)));
var chunk__18792_19175 = null;
var count__18793_19176 = (0);
var i__18794_19177 = (0);
while(true){
if((i__18794_19177 < count__18793_19176)){
var i_19178 = chunk__18792_19175.cljs$core$IIndexed$_nth$arity$2(null,i__18794_19177);
var w_19179 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(writes,i_19178);
var cid_19180 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19179,"cell");
var val_19181 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19179,"val");
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_19180)))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19178),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19180),"\""].join('')], null)));
} else {
var held_19182 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_19180);
var vty_19183 = valoric.kernel.ty_of_val(val_19181);
if(cljs.core.not(valoric.kernel.eq_ty(vty_19183,held_19182))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19178),"].val"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19180),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(held_19182)),", the write holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(vty_19183))].join('')], null)));
} else {
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_19180)){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19178),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19180),"\" is derived, only its sources may be written"].join('')], null)));
} else {

}
}

}


var G__19184 = seq__18791_19174;
var G__19185 = chunk__18792_19175;
var G__19186 = count__18793_19176;
var G__19187 = (i__18794_19177 + (1));
seq__18791_19174 = G__19184;
chunk__18792_19175 = G__19185;
count__18793_19176 = G__19186;
i__18794_19177 = G__19187;
continue;
} else {
var temp__5804__auto___19188 = cljs.core.seq(seq__18791_19174);
if(temp__5804__auto___19188){
var seq__18791_19189__$1 = temp__5804__auto___19188;
if(cljs.core.chunked_seq_QMARK_(seq__18791_19189__$1)){
var c__5525__auto___19190 = cljs.core.chunk_first(seq__18791_19189__$1);
var G__19191 = cljs.core.chunk_rest(seq__18791_19189__$1);
var G__19192 = c__5525__auto___19190;
var G__19193 = cljs.core.count(c__5525__auto___19190);
var G__19194 = (0);
seq__18791_19174 = G__19191;
chunk__18792_19175 = G__19192;
count__18793_19176 = G__19193;
i__18794_19177 = G__19194;
continue;
} else {
var i_19195 = cljs.core.first(seq__18791_19189__$1);
var w_19196 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(writes,i_19195);
var cid_19197 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19196,"cell");
var val_19198 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19196,"val");
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_19197)))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19195),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19197),"\""].join('')], null)));
} else {
var held_19199 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),cid_19197);
var vty_19200 = valoric.kernel.ty_of_val(val_19198);
if(cljs.core.not(valoric.kernel.eq_ty(vty_19200,held_19199))){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19195),"].val"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19197),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(held_19199)),", the write holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.ty_name(vty_19200))].join('')], null)));
} else {
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_19197)){
errors.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(errors.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"path","path",-188191168),["writes[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i_19195),"].cell"].join(''),new cljs.core.Keyword(null,"msg","msg",-1386103444),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_19197),"\" is derived, only its sources may be written"].join('')], null)));
} else {

}
}

}


var G__19201 = cljs.core.next(seq__18791_19189__$1);
var G__19202 = null;
var G__19203 = (0);
var G__19204 = (0);
seq__18791_19174 = G__19201;
chunk__18792_19175 = G__19202;
count__18793_19176 = G__19203;
i__18794_19177 = G__19204;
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
var seq__18795_19205 = cljs.core.seq(writes);
var chunk__18796_19206 = null;
var count__18797_19207 = (0);
var i__18798_19208 = (0);
while(true){
if((i__18798_19208 < count__18797_19207)){
var w_19209 = chunk__18796_19206.cljs$core$IIndexed$_nth$arity$2(null,i__18798_19208);
var cid_19210 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19209,"cell");
var val_19211 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19209,"val");
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19210,val_19211));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_19210,true));

var temp__5804__auto___19212 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_19210);
if(cljs.core.truth_(temp__5804__auto___19212)){
var fed_19213 = temp__5804__auto___19212;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_19213));
} else {
}


var G__19214 = seq__18795_19205;
var G__19215 = chunk__18796_19206;
var G__19216 = count__18797_19207;
var G__19217 = (i__18798_19208 + (1));
seq__18795_19205 = G__19214;
chunk__18796_19206 = G__19215;
count__18797_19207 = G__19216;
i__18798_19208 = G__19217;
continue;
} else {
var temp__5804__auto___19218 = cljs.core.seq(seq__18795_19205);
if(temp__5804__auto___19218){
var seq__18795_19219__$1 = temp__5804__auto___19218;
if(cljs.core.chunked_seq_QMARK_(seq__18795_19219__$1)){
var c__5525__auto___19220 = cljs.core.chunk_first(seq__18795_19219__$1);
var G__19221 = cljs.core.chunk_rest(seq__18795_19219__$1);
var G__19222 = c__5525__auto___19220;
var G__19223 = cljs.core.count(c__5525__auto___19220);
var G__19224 = (0);
seq__18795_19205 = G__19221;
chunk__18796_19206 = G__19222;
count__18797_19207 = G__19223;
i__18798_19208 = G__19224;
continue;
} else {
var w_19225 = cljs.core.first(seq__18795_19219__$1);
var cid_19226 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19225,"cell");
var val_19227 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(w_19225,"val");
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19226,val_19227));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_19226,true));

var temp__5804__auto___19228__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_19226);
if(cljs.core.truth_(temp__5804__auto___19228__$1)){
var fed_19229 = temp__5804__auto___19228__$1;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_19229));
} else {
}


var G__19230 = cljs.core.next(seq__18795_19219__$1);
var G__19231 = null;
var G__19232 = (0);
var G__19233 = (0);
seq__18795_19205 = G__19230;
chunk__18796_19206 = G__19231;
count__18797_19207 = G__19232;
i__18798_19208 = G__19233;
continue;
}
} else {
}
}
break;
}

var seq__18799_19234 = cljs.core.seq(new cljs.core.Keyword(null,"derived-order","derived-order",936805789).cljs$core$IFn$_invoke$arity$1(rt));
var chunk__18800_19235 = null;
var count__18801_19236 = (0);
var i__18802_19237 = (0);
while(true){
if((i__18802_19237 < count__18801_19236)){
var cid_19238 = chunk__18800_19235.cljs$core$IIndexed$_nth$arity$2(null,i__18802_19237);
var srcs_19239 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-sources","derived-sources",-1824299857).cljs$core$IFn$_invoke$arity$1(rt),cid_19238);
var dirty_19240 = cljs.core.some(((function (seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,srcs_19239,cid_19238,cells,changed,touched,errors){
return (function (p1__18790_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.deref(changed),p1__18790_SHARP_);
});})(seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,srcs_19239,cid_19238,cells,changed,touched,errors))
,srcs_19239);
if(cljs.core.truth_(dirty_19240)){
var before_19241 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),cid_19238);
var after_19242 = valoric.kernel.eval_expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_19238),((function (seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,before_19241,srcs_19239,dirty_19240,cid_19238,cells,changed,touched,errors){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,before_19241,srcs_19239,dirty_19240,cid_19238,cells,changed,touched,errors))
,((function (seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,before_19241,srcs_19239,dirty_19240,cid_19238,cells,changed,touched,errors){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,before_19241,srcs_19239,dirty_19240,cid_19238,cells,changed,touched,errors))
);
if(valoric.kernel.eq_val(before_19241,after_19242)){
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19238,after_19242));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_19238,true));

var temp__5804__auto___19243 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_19238);
if(cljs.core.truth_(temp__5804__auto___19243)){
var fed_19244 = temp__5804__auto___19243;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_19244));
} else {
}
}
} else {
}


var G__19245 = seq__18799_19234;
var G__19246 = chunk__18800_19235;
var G__19247 = count__18801_19236;
var G__19248 = (i__18802_19237 + (1));
seq__18799_19234 = G__19245;
chunk__18800_19235 = G__19246;
count__18801_19236 = G__19247;
i__18802_19237 = G__19248;
continue;
} else {
var temp__5804__auto___19249 = cljs.core.seq(seq__18799_19234);
if(temp__5804__auto___19249){
var seq__18799_19250__$1 = temp__5804__auto___19249;
if(cljs.core.chunked_seq_QMARK_(seq__18799_19250__$1)){
var c__5525__auto___19251 = cljs.core.chunk_first(seq__18799_19250__$1);
var G__19252 = cljs.core.chunk_rest(seq__18799_19250__$1);
var G__19253 = c__5525__auto___19251;
var G__19254 = cljs.core.count(c__5525__auto___19251);
var G__19255 = (0);
seq__18799_19234 = G__19252;
chunk__18800_19235 = G__19253;
count__18801_19236 = G__19254;
i__18802_19237 = G__19255;
continue;
} else {
var cid_19256 = cljs.core.first(seq__18799_19250__$1);
var srcs_19257 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-sources","derived-sources",-1824299857).cljs$core$IFn$_invoke$arity$1(rt),cid_19256);
var dirty_19258 = cljs.core.some(((function (seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,srcs_19257,cid_19256,seq__18799_19250__$1,temp__5804__auto___19249,cells,changed,touched,errors){
return (function (p1__18790_SHARP_){
return cljs.core.contains_QMARK_(cljs.core.deref(changed),p1__18790_SHARP_);
});})(seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,srcs_19257,cid_19256,seq__18799_19250__$1,temp__5804__auto___19249,cells,changed,touched,errors))
,srcs_19257);
if(cljs.core.truth_(dirty_19258)){
var before_19259 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),cid_19256);
var after_19260 = valoric.kernel.eval_expr(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"derived-from","derived-from",699836258).cljs$core$IFn$_invoke$arity$1(rt),cid_19256),((function (seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,before_19259,srcs_19257,dirty_19258,cid_19256,seq__18799_19250__$1,temp__5804__auto___19249,cells,changed,touched,errors){
return (function (c){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cells),c);
});})(seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,before_19259,srcs_19257,dirty_19258,cid_19256,seq__18799_19250__$1,temp__5804__auto___19249,cells,changed,touched,errors))
,((function (seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,before_19259,srcs_19257,dirty_19258,cid_19256,seq__18799_19250__$1,temp__5804__auto___19249,cells,changed,touched,errors){
return (function (f){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("field in derived cell",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"field","field",-1302436500),f], null));
});})(seq__18799_19234,chunk__18800_19235,count__18801_19236,i__18802_19237,before_19259,srcs_19257,dirty_19258,cid_19256,seq__18799_19250__$1,temp__5804__auto___19249,cells,changed,touched,errors))
);
if(valoric.kernel.eq_val(before_19259,after_19260)){
} else {
cells.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cells.cljs$core$IDeref$_deref$arity$1(null),cid_19256,after_19260));

changed.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(changed.cljs$core$IDeref$_deref$arity$1(null),cid_19256,true));

var temp__5804__auto___19261__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"by-cell","by-cell",-296811700).cljs$core$IFn$_invoke$arity$1(rt),cid_19256);
if(cljs.core.truth_(temp__5804__auto___19261__$1)){
var fed_19262 = temp__5804__auto___19261__$1;
touched.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(touched.cljs$core$IDeref$_deref$arity$1(null),fed_19262));
} else {
}
}
} else {
}


var G__19263 = cljs.core.next(seq__18799_19250__$1);
var G__19264 = null;
var G__19265 = (0);
var G__19266 = (0);
seq__18799_19234 = G__19263;
chunk__18800_19235 = G__19264;
count__18801_19236 = G__19265;
i__18802_19237 = G__19266;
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
return cljs.core.some((function (p1__18803_SHARP_){
return (valoric.kernel.find_node.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.find_node.cljs$core$IFn$_invoke$arity$2(p1__18803_SHARP_,target_id) : valoric.kernel.find_node.call(null,p1__18803_SHARP_,target_id));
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
var item = (function (){var G__18804 = list_val;
var G__18805 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v",row], null)], null);
return (valoric.kernel.resolve_path.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.resolve_path.cljs$core$IFn$_invoke$arity$2(G__18804,G__18805) : valoric.kernel.resolve_path.call(null,G__18804,G__18805));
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
var G__18806 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(step,"k");
switch (G__18806) {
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
var target_idx = cljs.core.some((function (p__18807){
var vec__18808 = p__18807;
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18808,(0),null);
var f = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18808,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),sv)){
return idx;
} else {
return null;
}
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,fields));
if(cljs.core.truth_(target_idx)){
var sub = (function (){var G__18811 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(fields,target_idx),"v");
var G__18812 = rest_steps;
var G__18813 = to;
return (valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3(G__18811,G__18812,G__18813) : valoric.kernel.patch_in.call(null,G__18811,G__18812,G__18813));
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
var target_idx = cljs.core.some((function (p__18814){
var vec__18815 = p__18814;
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18815,(0),null);
var item = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18815,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(item),sv)){
return idx;
} else {
return null;
}
}),cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,items));
if(cljs.core.truth_(target_idx)){
var sub = (function (){var G__18818 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,target_idx);
var G__18819 = rest_steps;
var G__18820 = to;
return (valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.patch_in.cljs$core$IFn$_invoke$arity$3(G__18818,G__18819,G__18820) : valoric.kernel.patch_in.call(null,G__18818,G__18819,G__18820));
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
var G__18821 = act_type;
switch (G__18821) {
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
var ___$1 = (function (){var seq__18822 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"));
var chunk__18823 = null;
var count__18824 = (0);
var i__18825 = (0);
while(true){
if((i__18825 < count__18824)){
var f = chunk__18823.cljs$core$IIndexed$_nth$arity$2(null,i__18825);
var fname_19273 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name");
var fval_19274 = valoric.kernel.op_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"from"),list_cell,row);
new_fields.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,valoric.kernel.put_field(new_fields.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["k",fname_19273,"v",fval_19274], null)));


var G__19275 = seq__18822;
var G__19276 = chunk__18823;
var G__19277 = count__18824;
var G__19278 = (i__18825 + (1));
seq__18822 = G__19275;
chunk__18823 = G__19276;
count__18824 = G__19277;
i__18825 = G__19278;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18822);
if(temp__5804__auto__){
var seq__18822__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18822__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18822__$1);
var G__19279 = cljs.core.chunk_rest(seq__18822__$1);
var G__19280 = c__5525__auto__;
var G__19281 = cljs.core.count(c__5525__auto__);
var G__19282 = (0);
seq__18822 = G__19279;
chunk__18823 = G__19280;
count__18824 = G__19281;
i__18825 = G__19282;
continue;
} else {
var f = cljs.core.first(seq__18822__$1);
var fname_19283 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name");
var fval_19284 = valoric.kernel.op_val(rt,cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"from"),list_cell,row);
new_fields.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,valoric.kernel.put_field(new_fields.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["k",fname_19283,"v",fval_19284], null)));


var G__19285 = cljs.core.next(seq__18822__$1);
var G__19286 = null;
var G__19287 = (0);
var G__19288 = (0);
seq__18822 = G__19285;
chunk__18823 = G__19286;
count__18824 = G__19287;
i__18825 = G__19288;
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
var seq__18826_19289 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"));
var chunk__18827_19290 = null;
var count__18828_19291 = (0);
var i__18829_19292 = (0);
while(true){
if((i__18829_19292 < count__18828_19291)){
var f_19293 = chunk__18827_19290.cljs$core$IIndexed$_nth$arity$2(null,i__18829_19292);
var from_19294 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_19293,"from");
if(cljs.core.contains_QMARK_(from_19294,"cell")){
var c_19295 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(from_19294,"cell");
var zero_val_19296 = valoric.kernel.zero(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),c_19295));
out.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["cell",c_19295,"val",zero_val_19296], null)));
} else {
}


var G__19297 = seq__18826_19289;
var G__19298 = chunk__18827_19290;
var G__19299 = count__18828_19291;
var G__19300 = (i__18829_19292 + (1));
seq__18826_19289 = G__19297;
chunk__18827_19290 = G__19298;
count__18828_19291 = G__19299;
i__18829_19292 = G__19300;
continue;
} else {
var temp__5804__auto___19301 = cljs.core.seq(seq__18826_19289);
if(temp__5804__auto___19301){
var seq__18826_19302__$1 = temp__5804__auto___19301;
if(cljs.core.chunked_seq_QMARK_(seq__18826_19302__$1)){
var c__5525__auto___19303 = cljs.core.chunk_first(seq__18826_19302__$1);
var G__19304 = cljs.core.chunk_rest(seq__18826_19302__$1);
var G__19305 = c__5525__auto___19303;
var G__19306 = cljs.core.count(c__5525__auto___19303);
var G__19307 = (0);
seq__18826_19289 = G__19304;
chunk__18827_19290 = G__19305;
count__18828_19291 = G__19306;
i__18829_19292 = G__19307;
continue;
} else {
var f_19308 = cljs.core.first(seq__18826_19302__$1);
var from_19309 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_19308,"from");
if(cljs.core.contains_QMARK_(from_19309,"cell")){
var c_19310 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(from_19309,"cell");
var zero_val_19311 = valoric.kernel.zero(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cell-ty","cell-ty",1592583241).cljs$core$IFn$_invoke$arity$1(rt),c_19310));
out.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(out.cljs$core$IDeref$_deref$arity$1(null),new cljs.core.PersistentArrayMap(null, 2, ["cell",c_19310,"val",zero_val_19311], null)));
} else {
}


var G__19312 = cljs.core.next(seq__18826_19302__$1);
var G__19313 = null;
var G__19314 = (0);
var G__19315 = (0);
seq__18826_19289 = G__19312;
chunk__18827_19290 = G__19313;
count__18828_19291 = G__19314;
i__18829_19292 = G__19315;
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
var seq__18830_19317 = cljs.core.seq(titems);
var chunk__18831_19318 = null;
var count__18832_19319 = (0);
var i__18833_19320 = (0);
while(true){
if((i__18833_19320 < count__18832_19319)){
var v_19321 = chunk__18831_19318.cljs$core$IIndexed$_nth$arity$2(null,i__18833_19320);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(v_19321),before_val)){
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),cljs.core.deref(moving)));

res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_19321));
} else {
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_19321));
}


var G__19322 = seq__18830_19317;
var G__19323 = chunk__18831_19318;
var G__19324 = count__18832_19319;
var G__19325 = (i__18833_19320 + (1));
seq__18830_19317 = G__19322;
chunk__18831_19318 = G__19323;
count__18832_19319 = G__19324;
i__18833_19320 = G__19325;
continue;
} else {
var temp__5804__auto___19326 = cljs.core.seq(seq__18830_19317);
if(temp__5804__auto___19326){
var seq__18830_19327__$1 = temp__5804__auto___19326;
if(cljs.core.chunked_seq_QMARK_(seq__18830_19327__$1)){
var c__5525__auto___19328 = cljs.core.chunk_first(seq__18830_19327__$1);
var G__19330 = cljs.core.chunk_rest(seq__18830_19327__$1);
var G__19331 = c__5525__auto___19328;
var G__19332 = cljs.core.count(c__5525__auto___19328);
var G__19333 = (0);
seq__18830_19317 = G__19330;
chunk__18831_19318 = G__19331;
count__18832_19319 = G__19332;
i__18833_19320 = G__19333;
continue;
} else {
var v_19334 = cljs.core.first(seq__18830_19327__$1);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.item_key(v_19334),before_val)){
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),cljs.core.deref(moving)));

res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_19334));
} else {
res.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(res.cljs$core$IDeref$_deref$arity$1(null),v_19334));
}


var G__19335 = cljs.core.next(seq__18830_19327__$1);
var G__19336 = null;
var G__19337 = (0);
var G__19338 = (0);
seq__18830_19317 = G__19335;
chunk__18831_19318 = G__19336;
count__18832_19319 = G__19337;
i__18833_19320 = G__19338;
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18821)].join('')));

}
});
valoric.kernel.press = (function valoric$kernel$press(rt,id){
try{var vec__18835 = valoric.kernel.parse_press_id(new cljs.core.Keyword(null,"kinds","kinds",-294501889).cljs$core$IFn$_invoke$arity$1(rt),id);
var nid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18835,(0),null);
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18835,(1),null);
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"paths","paths",-1807389588).cljs$core$IFn$_invoke$arity$1(rt),nid),new cljs.core.Keyword(null,"msg","msg",-1386103444),["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18839 = k;
switch (G__18839) {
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
}catch (e18834){var e = e18834;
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"refusal","refusal",-44985842),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"paths","paths",-1807389588).cljs$core$IFn$_invoke$arity$1(rt),id),new cljs.core.Keyword(null,"msg","msg",-1386103444),["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18841 = k;
switch (G__18841) {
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
var G__18843 = op;
var G__18843__$1 = (((G__18843 instanceof cljs.core.Keyword))?G__18843.fqn:null);
switch (G__18843__$1) {
case "press":
var res = valoric.kernel.press(rt,id);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
var G__19349 = cljs.core.rest(evts);
var G__19350 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res);
evts = G__19349;
rt = G__19350;
continue;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("eval refused",new cljs.core.Keyword(null,"refusal","refusal",-44985842).cljs$core$IFn$_invoke$arity$1(res));
}

break;
case "edit":
var res = valoric.kernel.edit(rt,id,text);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(res))){
var G__19351 = cljs.core.rest(evts);
var G__19352 = new cljs.core.Keyword(null,"rt","rt",623480692).cljs$core$IFn$_invoke$arity$1(res);
evts = G__19351;
rt = G__19352;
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
var G__19353 = cljs.core.rest(evts);
var G__19354 = next_rt;
evts = G__19353;
rt = G__19354;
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
var G__18846 = k;
switch (G__18846) {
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
return new cljs.core.PersistentArrayMap(null, 3, ["dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"dir"),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"gap"),"kids",(function (){var G__18847 = rt;
var G__18848 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var G__18849 = txt_map;
var G__18850 = item;
return (valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4(G__18847,G__18848,G__18849,G__18850) : valoric.kernel.fold_kids.call(null,G__18847,G__18848,G__18849,G__18850));
})()], null);

break;
case "grid":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
return new cljs.core.PersistentArrayMap(null, 3, ["cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"cols"),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"gap"),"kids",(function (){var G__18851 = rt;
var G__18852 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids");
var G__18853 = txt_map;
var G__18854 = item;
return (valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.fold_kids.cljs$core$IFn$_invoke$arity$4(G__18851,G__18852,G__18853,G__18854) : valoric.kernel.fold_kids.call(null,G__18851,G__18852,G__18853,G__18854));
})()], null);

break;
case "each":
var n = valoric.kernel.find_node(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rt,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"app","app",-560961707),"root"], null)),nid);
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"src");
var list_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$3(list_val,"items",cljs.core.PersistentVector.EMPTY);
var tmpl = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18844_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18844_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var rows = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__18855_19360 = cljs.core.seq(items);
var chunk__18856_19361 = null;
var count__18857_19362 = (0);
var i__18858_19363 = (0);
while(true){
if((i__18858_19363 < count__18857_19362)){
var item_19364__$1 = chunk__18856_19361.cljs$core$IIndexed$_nth$arity$2(null,i__18858_19363);
var seq__18907_19365 = cljs.core.seq(tmpl);
var chunk__18908_19366 = null;
var count__18909_19367 = (0);
var i__18910_19368 = (0);
while(true){
if((i__18910_19368 < count__18909_19367)){
var e_19369 = chunk__18908_19366.cljs$core$IIndexed$_nth$arity$2(null,i__18910_19368);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__18921 = rt;
var G__18922 = e_19369;
var G__18923 = txt_map;
var G__18924 = item_19364__$1;
var G__18925 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__18921,G__18922,G__18923,G__18924,G__18925) : valoric.kernel.fold_kid.call(null,G__18921,G__18922,G__18923,G__18924,G__18925));
})()));


var G__19370 = seq__18907_19365;
var G__19371 = chunk__18908_19366;
var G__19372 = count__18909_19367;
var G__19373 = (i__18910_19368 + (1));
seq__18907_19365 = G__19370;
chunk__18908_19366 = G__19371;
count__18909_19367 = G__19372;
i__18910_19368 = G__19373;
continue;
} else {
var temp__5804__auto___19374 = cljs.core.seq(seq__18907_19365);
if(temp__5804__auto___19374){
var seq__18907_19375__$1 = temp__5804__auto___19374;
if(cljs.core.chunked_seq_QMARK_(seq__18907_19375__$1)){
var c__5525__auto___19376 = cljs.core.chunk_first(seq__18907_19375__$1);
var G__19377 = cljs.core.chunk_rest(seq__18907_19375__$1);
var G__19378 = c__5525__auto___19376;
var G__19379 = cljs.core.count(c__5525__auto___19376);
var G__19380 = (0);
seq__18907_19365 = G__19377;
chunk__18908_19366 = G__19378;
count__18909_19367 = G__19379;
i__18910_19368 = G__19380;
continue;
} else {
var e_19381 = cljs.core.first(seq__18907_19375__$1);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__18926 = rt;
var G__18927 = e_19381;
var G__18928 = txt_map;
var G__18929 = item_19364__$1;
var G__18930 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__18926,G__18927,G__18928,G__18929,G__18930) : valoric.kernel.fold_kid.call(null,G__18926,G__18927,G__18928,G__18929,G__18930));
})()));


var G__19386 = cljs.core.next(seq__18907_19375__$1);
var G__19387 = null;
var G__19388 = (0);
var G__19389 = (0);
seq__18907_19365 = G__19386;
chunk__18908_19366 = G__19387;
count__18909_19367 = G__19388;
i__18910_19368 = G__19389;
continue;
}
} else {
}
}
break;
}


var G__19392 = seq__18855_19360;
var G__19395 = chunk__18856_19361;
var G__19396 = count__18857_19362;
var G__19397 = (i__18858_19363 + (1));
seq__18855_19360 = G__19392;
chunk__18856_19361 = G__19395;
count__18857_19362 = G__19396;
i__18858_19363 = G__19397;
continue;
} else {
var temp__5804__auto___19398 = cljs.core.seq(seq__18855_19360);
if(temp__5804__auto___19398){
var seq__18855_19399__$1 = temp__5804__auto___19398;
if(cljs.core.chunked_seq_QMARK_(seq__18855_19399__$1)){
var c__5525__auto___19400 = cljs.core.chunk_first(seq__18855_19399__$1);
var G__19401 = cljs.core.chunk_rest(seq__18855_19399__$1);
var G__19402 = c__5525__auto___19400;
var G__19403 = cljs.core.count(c__5525__auto___19400);
var G__19404 = (0);
seq__18855_19360 = G__19401;
chunk__18856_19361 = G__19402;
count__18857_19362 = G__19403;
i__18858_19363 = G__19404;
continue;
} else {
var item_19405__$1 = cljs.core.first(seq__18855_19399__$1);
var seq__18931_19406 = cljs.core.seq(tmpl);
var chunk__18932_19407 = null;
var count__18933_19408 = (0);
var i__18934_19409 = (0);
while(true){
if((i__18934_19409 < count__18933_19408)){
var e_19410 = chunk__18932_19407.cljs$core$IIndexed$_nth$arity$2(null,i__18934_19409);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__18945 = rt;
var G__18946 = e_19410;
var G__18947 = txt_map;
var G__18948 = item_19405__$1;
var G__18949 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__18945,G__18946,G__18947,G__18948,G__18949) : valoric.kernel.fold_kid.call(null,G__18945,G__18946,G__18947,G__18948,G__18949));
})()));


var G__19411 = seq__18931_19406;
var G__19412 = chunk__18932_19407;
var G__19413 = count__18933_19408;
var G__19414 = (i__18934_19409 + (1));
seq__18931_19406 = G__19411;
chunk__18932_19407 = G__19412;
count__18933_19408 = G__19413;
i__18934_19409 = G__19414;
continue;
} else {
var temp__5804__auto___19415__$1 = cljs.core.seq(seq__18931_19406);
if(temp__5804__auto___19415__$1){
var seq__18931_19416__$1 = temp__5804__auto___19415__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18931_19416__$1)){
var c__5525__auto___19417 = cljs.core.chunk_first(seq__18931_19416__$1);
var G__19418 = cljs.core.chunk_rest(seq__18931_19416__$1);
var G__19419 = c__5525__auto___19417;
var G__19420 = cljs.core.count(c__5525__auto___19417);
var G__19421 = (0);
seq__18931_19406 = G__19418;
chunk__18932_19407 = G__19419;
count__18933_19408 = G__19420;
i__18934_19409 = G__19421;
continue;
} else {
var e_19422 = cljs.core.first(seq__18931_19416__$1);
rows.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rows.cljs$core$IDeref$_deref$arity$1(null),(function (){var G__18950 = rt;
var G__18951 = e_19422;
var G__18952 = txt_map;
var G__18953 = item_19405__$1;
var G__18954 = cljs.core.count(cljs.core.deref(rows));
return (valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(G__18950,G__18951,G__18952,G__18953,G__18954) : valoric.kernel.fold_kid.call(null,G__18950,G__18951,G__18952,G__18953,G__18954));
})()));


var G__19423 = cljs.core.next(seq__18931_19416__$1);
var G__19424 = null;
var G__19425 = (0);
var G__19426 = (0);
seq__18931_19406 = G__19423;
chunk__18932_19407 = G__19424;
count__18933_19408 = G__19425;
i__18934_19409 = G__19426;
continue;
}
} else {
}
}
break;
}


var G__19427 = cljs.core.next(seq__18855_19399__$1);
var G__19428 = null;
var G__19429 = (0);
var G__19430 = (0);
seq__18855_19360 = G__19427;
chunk__18856_19361 = G__19428;
count__18857_19362 = G__19429;
i__18858_19363 = G__19430;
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
var only = cljs.core.some((function (p1__18845_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18845_SHARP_,"id"),cur_screen)){
return p1__18845_SHARP_;
} else {
return null;
}
}),kids);
return new cljs.core.PersistentArrayMap(null, 2, ["at",at,"kids",(cljs.core.truth_(only)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.fold_kid.cljs$core$IFn$_invoke$arity$5(rt,only,txt_map,item,(0)) : valoric.kernel.fold_kid.call(null,rt,only,txt_map,item,(0)))], null):cljs.core.PersistentVector.EMPTY)], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18846)].join('')));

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
var sorted = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18955_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18955_SHARP_,"pos");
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
var temp__5804__auto___19436 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"style");
if(cljs.core.truth_(temp__5804__auto___19436)){
var st_19437 = temp__5804__auto___19436;
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"style",st_19437));
} else {
}

var G__18960_19438 = k;
switch (G__18960_19438) {
case "stack":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"dir")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__18956_SHARP_){
return (valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,p1__18956_SHARP_,item) : valoric.kernel.child_view.call(null,rt,p1__18956_SHARP_,item));
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids"))));

break;
case "grid":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"cols")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__18957_SHARP_){
return (valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,p1__18957_SHARP_,item) : valoric.kernel.child_view.call(null,rt,p1__18957_SHARP_,item));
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
var src_19440 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"src");
var items_19441 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src_19440),"items",cljs.core.PersistentVector.EMPTY);
var sorted_kids_19442 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18958_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18958_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids"));
var kids_views_19443 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__18961_19444 = cljs.core.seq(items_19441);
var chunk__18962_19445 = null;
var count__18963_19446 = (0);
var i__18964_19447 = (0);
while(true){
if((i__18964_19447 < count__18963_19446)){
var it_19452 = chunk__18962_19445.cljs$core$IIndexed$_nth$arity$2(null,i__18964_19447);
var seq__18973_19453 = cljs.core.seq(sorted_kids_19442);
var chunk__18974_19454 = null;
var count__18975_19455 = (0);
var i__18976_19456 = (0);
while(true){
if((i__18976_19456 < count__18975_19455)){
var kid_19457 = chunk__18974_19454.cljs$core$IIndexed$_nth$arity$2(null,i__18976_19456);
kids_views_19443.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19443.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_19457,it_19452) : valoric.kernel.child_view.call(null,rt,kid_19457,it_19452))));


var G__19458 = seq__18973_19453;
var G__19459 = chunk__18974_19454;
var G__19460 = count__18975_19455;
var G__19461 = (i__18976_19456 + (1));
seq__18973_19453 = G__19458;
chunk__18974_19454 = G__19459;
count__18975_19455 = G__19460;
i__18976_19456 = G__19461;
continue;
} else {
var temp__5804__auto___19462 = cljs.core.seq(seq__18973_19453);
if(temp__5804__auto___19462){
var seq__18973_19463__$1 = temp__5804__auto___19462;
if(cljs.core.chunked_seq_QMARK_(seq__18973_19463__$1)){
var c__5525__auto___19464 = cljs.core.chunk_first(seq__18973_19463__$1);
var G__19465 = cljs.core.chunk_rest(seq__18973_19463__$1);
var G__19466 = c__5525__auto___19464;
var G__19467 = cljs.core.count(c__5525__auto___19464);
var G__19468 = (0);
seq__18973_19453 = G__19465;
chunk__18974_19454 = G__19466;
count__18975_19455 = G__19467;
i__18976_19456 = G__19468;
continue;
} else {
var kid_19469 = cljs.core.first(seq__18973_19463__$1);
kids_views_19443.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19443.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_19469,it_19452) : valoric.kernel.child_view.call(null,rt,kid_19469,it_19452))));


var G__19470 = cljs.core.next(seq__18973_19463__$1);
var G__19471 = null;
var G__19472 = (0);
var G__19473 = (0);
seq__18973_19453 = G__19470;
chunk__18974_19454 = G__19471;
count__18975_19455 = G__19472;
i__18976_19456 = G__19473;
continue;
}
} else {
}
}
break;
}


var G__19474 = seq__18961_19444;
var G__19475 = chunk__18962_19445;
var G__19476 = count__18963_19446;
var G__19477 = (i__18964_19447 + (1));
seq__18961_19444 = G__19474;
chunk__18962_19445 = G__19475;
count__18963_19446 = G__19476;
i__18964_19447 = G__19477;
continue;
} else {
var temp__5804__auto___19478 = cljs.core.seq(seq__18961_19444);
if(temp__5804__auto___19478){
var seq__18961_19479__$1 = temp__5804__auto___19478;
if(cljs.core.chunked_seq_QMARK_(seq__18961_19479__$1)){
var c__5525__auto___19480 = cljs.core.chunk_first(seq__18961_19479__$1);
var G__19481 = cljs.core.chunk_rest(seq__18961_19479__$1);
var G__19482 = c__5525__auto___19480;
var G__19483 = cljs.core.count(c__5525__auto___19480);
var G__19484 = (0);
seq__18961_19444 = G__19481;
chunk__18962_19445 = G__19482;
count__18963_19446 = G__19483;
i__18964_19447 = G__19484;
continue;
} else {
var it_19485 = cljs.core.first(seq__18961_19479__$1);
var seq__18977_19486 = cljs.core.seq(sorted_kids_19442);
var chunk__18978_19487 = null;
var count__18979_19488 = (0);
var i__18980_19489 = (0);
while(true){
if((i__18980_19489 < count__18979_19488)){
var kid_19490 = chunk__18978_19487.cljs$core$IIndexed$_nth$arity$2(null,i__18980_19489);
kids_views_19443.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19443.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_19490,it_19485) : valoric.kernel.child_view.call(null,rt,kid_19490,it_19485))));


var G__19491 = seq__18977_19486;
var G__19492 = chunk__18978_19487;
var G__19493 = count__18979_19488;
var G__19494 = (i__18980_19489 + (1));
seq__18977_19486 = G__19491;
chunk__18978_19487 = G__19492;
count__18979_19488 = G__19493;
i__18980_19489 = G__19494;
continue;
} else {
var temp__5804__auto___19495__$1 = cljs.core.seq(seq__18977_19486);
if(temp__5804__auto___19495__$1){
var seq__18977_19496__$1 = temp__5804__auto___19495__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18977_19496__$1)){
var c__5525__auto___19497 = cljs.core.chunk_first(seq__18977_19496__$1);
var G__19498 = cljs.core.chunk_rest(seq__18977_19496__$1);
var G__19499 = c__5525__auto___19497;
var G__19500 = cljs.core.count(c__5525__auto___19497);
var G__19501 = (0);
seq__18977_19486 = G__19498;
chunk__18978_19487 = G__19499;
count__18979_19488 = G__19500;
i__18980_19489 = G__19501;
continue;
} else {
var kid_19502 = cljs.core.first(seq__18977_19496__$1);
kids_views_19443.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19443.cljs$core$IDeref$_deref$arity$1(null),(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,kid_19502,it_19485) : valoric.kernel.child_view.call(null,rt,kid_19502,it_19485))));


var G__19503 = cljs.core.next(seq__18977_19496__$1);
var G__19504 = null;
var G__19505 = (0);
var G__19506 = (0);
seq__18977_19486 = G__19503;
chunk__18978_19487 = G__19504;
count__18979_19488 = G__19505;
i__18980_19489 = G__19506;
continue;
}
} else {
}
}
break;
}


var G__19507 = cljs.core.next(seq__18961_19479__$1);
var G__19508 = null;
var G__19509 = (0);
var G__19510 = (0);
seq__18961_19444 = G__19507;
chunk__18962_19445 = G__19508;
count__18963_19446 = G__19509;
i__18964_19447 = G__19510;
continue;
}
} else {
}
}
break;
}

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",src_19440));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.deref(kids_views_19443)));

break;
case "screen":
var at_19511 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"at");
var cur_screen_19512 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),at_19511,"");
var kids_19513 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"kids");
var only_19514 = cljs.core.some((function (p1__18959_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18959_SHARP_,"id"),cur_screen_19512)){
return p1__18959_SHARP_;
} else {
return null;
}
}),kids_19513);
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"at",at_19511));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",(cljs.core.truth_(only_19514)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.child_view.cljs$core$IFn$_invoke$arity$3(rt,only_19514,item) : valoric.kernel.child_view.call(null,rt,only_19514,item))], null):cljs.core.PersistentVector.EMPTY)));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18960_19438)].join('')));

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
var temp__5804__auto___19519 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"style");
if(cljs.core.truth_(temp__5804__auto___19519)){
var st_19520 = temp__5804__auto___19519;
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"style",st_19520));
} else {
}

var G__18985_19521 = k;
switch (G__18985_19521) {
case "stack":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"dir",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"dir")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__18981_SHARP_){
return valoric.kernel.child_view(rt,p1__18981_SHARP_,null);
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids"))));

break;
case "grid":
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"cols",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"cols")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"gap",cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"gap")));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__18982_SHARP_){
return valoric.kernel.child_view(rt,p1__18982_SHARP_,null);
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
var src_19529 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"src");
var items_19530 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),src_19529),"items",cljs.core.PersistentVector.EMPTY);
var sorted_kids_19531 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__18983_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18983_SHARP_,"pos");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids"));
var kids_views_19532 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
var seq__18986_19533 = cljs.core.seq(items_19530);
var chunk__18987_19534 = null;
var count__18988_19535 = (0);
var i__18989_19536 = (0);
while(true){
if((i__18989_19536 < count__18988_19535)){
var it_19537 = chunk__18987_19534.cljs$core$IIndexed$_nth$arity$2(null,i__18989_19536);
var seq__18998_19538 = cljs.core.seq(sorted_kids_19531);
var chunk__18999_19539 = null;
var count__19000_19540 = (0);
var i__19001_19541 = (0);
while(true){
if((i__19001_19541 < count__19000_19540)){
var kid_19542 = chunk__18999_19539.cljs$core$IIndexed$_nth$arity$2(null,i__19001_19541);
kids_views_19532.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19532.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_19542,it_19537)));


var G__19543 = seq__18998_19538;
var G__19544 = chunk__18999_19539;
var G__19545 = count__19000_19540;
var G__19546 = (i__19001_19541 + (1));
seq__18998_19538 = G__19543;
chunk__18999_19539 = G__19544;
count__19000_19540 = G__19545;
i__19001_19541 = G__19546;
continue;
} else {
var temp__5804__auto___19547 = cljs.core.seq(seq__18998_19538);
if(temp__5804__auto___19547){
var seq__18998_19548__$1 = temp__5804__auto___19547;
if(cljs.core.chunked_seq_QMARK_(seq__18998_19548__$1)){
var c__5525__auto___19549 = cljs.core.chunk_first(seq__18998_19548__$1);
var G__19550 = cljs.core.chunk_rest(seq__18998_19548__$1);
var G__19551 = c__5525__auto___19549;
var G__19552 = cljs.core.count(c__5525__auto___19549);
var G__19553 = (0);
seq__18998_19538 = G__19550;
chunk__18999_19539 = G__19551;
count__19000_19540 = G__19552;
i__19001_19541 = G__19553;
continue;
} else {
var kid_19554 = cljs.core.first(seq__18998_19548__$1);
kids_views_19532.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19532.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_19554,it_19537)));


var G__19555 = cljs.core.next(seq__18998_19548__$1);
var G__19556 = null;
var G__19557 = (0);
var G__19558 = (0);
seq__18998_19538 = G__19555;
chunk__18999_19539 = G__19556;
count__19000_19540 = G__19557;
i__19001_19541 = G__19558;
continue;
}
} else {
}
}
break;
}


var G__19563 = seq__18986_19533;
var G__19564 = chunk__18987_19534;
var G__19565 = count__18988_19535;
var G__19566 = (i__18989_19536 + (1));
seq__18986_19533 = G__19563;
chunk__18987_19534 = G__19564;
count__18988_19535 = G__19565;
i__18989_19536 = G__19566;
continue;
} else {
var temp__5804__auto___19567 = cljs.core.seq(seq__18986_19533);
if(temp__5804__auto___19567){
var seq__18986_19568__$1 = temp__5804__auto___19567;
if(cljs.core.chunked_seq_QMARK_(seq__18986_19568__$1)){
var c__5525__auto___19569 = cljs.core.chunk_first(seq__18986_19568__$1);
var G__19570 = cljs.core.chunk_rest(seq__18986_19568__$1);
var G__19571 = c__5525__auto___19569;
var G__19572 = cljs.core.count(c__5525__auto___19569);
var G__19573 = (0);
seq__18986_19533 = G__19570;
chunk__18987_19534 = G__19571;
count__18988_19535 = G__19572;
i__18989_19536 = G__19573;
continue;
} else {
var it_19574 = cljs.core.first(seq__18986_19568__$1);
var seq__19002_19575 = cljs.core.seq(sorted_kids_19531);
var chunk__19003_19576 = null;
var count__19004_19577 = (0);
var i__19005_19578 = (0);
while(true){
if((i__19005_19578 < count__19004_19577)){
var kid_19579 = chunk__19003_19576.cljs$core$IIndexed$_nth$arity$2(null,i__19005_19578);
kids_views_19532.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19532.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_19579,it_19574)));


var G__19580 = seq__19002_19575;
var G__19581 = chunk__19003_19576;
var G__19582 = count__19004_19577;
var G__19583 = (i__19005_19578 + (1));
seq__19002_19575 = G__19580;
chunk__19003_19576 = G__19581;
count__19004_19577 = G__19582;
i__19005_19578 = G__19583;
continue;
} else {
var temp__5804__auto___19584__$1 = cljs.core.seq(seq__19002_19575);
if(temp__5804__auto___19584__$1){
var seq__19002_19585__$1 = temp__5804__auto___19584__$1;
if(cljs.core.chunked_seq_QMARK_(seq__19002_19585__$1)){
var c__5525__auto___19586 = cljs.core.chunk_first(seq__19002_19585__$1);
var G__19587 = cljs.core.chunk_rest(seq__19002_19585__$1);
var G__19588 = c__5525__auto___19586;
var G__19589 = cljs.core.count(c__5525__auto___19586);
var G__19590 = (0);
seq__19002_19575 = G__19587;
chunk__19003_19576 = G__19588;
count__19004_19577 = G__19589;
i__19005_19578 = G__19590;
continue;
} else {
var kid_19594 = cljs.core.first(seq__19002_19585__$1);
kids_views_19532.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(kids_views_19532.cljs$core$IDeref$_deref$arity$1(null),valoric.kernel.child_view(rt,kid_19594,it_19574)));


var G__19595 = cljs.core.next(seq__19002_19585__$1);
var G__19596 = null;
var G__19597 = (0);
var G__19598 = (0);
seq__19002_19575 = G__19595;
chunk__19003_19576 = G__19596;
count__19004_19577 = G__19597;
i__19005_19578 = G__19598;
continue;
}
} else {
}
}
break;
}


var G__19599 = cljs.core.next(seq__18986_19568__$1);
var G__19600 = null;
var G__19601 = (0);
var G__19602 = (0);
seq__18986_19533 = G__19599;
chunk__18987_19534 = G__19600;
count__18988_19535 = G__19601;
i__18989_19536 = G__19602;
continue;
}
} else {
}
}
break;
}

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"src",src_19529));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",cljs.core.deref(kids_views_19532)));

break;
case "screen":
var at_19603 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"at");
var cur_screen_19604 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"cells","cells",-985166822).cljs$core$IFn$_invoke$arity$1(rt),at_19603,"");
var kids_19605 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(root,"kids");
var only_19606 = cljs.core.some((function (p1__18984_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__18984_SHARP_,"id"),cur_screen_19604)){
return p1__18984_SHARP_;
} else {
return null;
}
}),kids_19605);
m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"at",at_19603));

m.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m.cljs$core$IDeref$_deref$arity$1(null),"kids",(cljs.core.truth_(only_19606)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [valoric.kernel.child_view(rt,only_19606,null)], null):cljs.core.PersistentVector.EMPTY)));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18985_19521)].join('')));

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
var G__19610 = (i + (1));
var G__19611 = (((acc * (31)) + c) & (1073741823));
i = G__19610;
acc = G__19611;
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
