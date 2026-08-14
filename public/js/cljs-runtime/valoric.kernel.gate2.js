goog.provide('valoric.kernel.gate2');
valoric.kernel.gate2.expr_tags = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 5, ["cell",null,"fn",null,"field",null,"op",null,"lit",null], null), null);
valoric.kernel.gate2.refuse = (function valoric$kernel$gate2$refuse(path,msg){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("refusal",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"g2","g2",-479351381),new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null));
});
valoric.kernel.gate2.ty_name = (function valoric$kernel$gate2$ty_name(t){
if(cljs.core.map_QMARK_(t)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"t");
} else {
return t;
}
});
valoric.kernel.gate2.sort_fields = (function valoric$kernel$gate2$sort_fields(fs){
return cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__32466_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__32466_SHARP_,"name");
}),fs);
});
valoric.kernel.gate2.eq_ty = (function valoric$kernel$gate2$eq_ty(a,b){
if(((typeof a === 'string') && (typeof b === 'string'))){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b);
} else {
if(((cljs.core.map_QMARK_(a)) && (((cljs.core.map_QMARK_(b)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"t"))))))){
var G__32467 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t");
switch (G__32467) {
case "list":
var G__32468 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"of");
var G__32469 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"of");
return (valoric.kernel.gate2.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.eq_ty.cljs$core$IFn$_invoke$arity$2(G__32468,G__32469) : valoric.kernel.gate2.eq_ty.call(null,G__32468,G__32469));

break;
case "rec":
var fa = valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"fields"));
var fb = valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"fields"));
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(fa),cljs.core.count(fb))) && (cljs.core.every_QMARK_(cljs.core.true_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (x,y){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"name"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"name"));
if(and__5000__auto____$1){
var G__32470 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"ty");
var G__32471 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"ty");
return (valoric.kernel.gate2.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.eq_ty.cljs$core$IFn$_invoke$arity$2(G__32470,G__32471) : valoric.kernel.gate2.eq_ty.call(null,G__32470,G__32471));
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
valoric.kernel.gate2.ty_of_val = (function valoric$kernel$gate2$ty_of_val(v){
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
var G__32473 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t");
switch (G__32473) {
case "list":
return new cljs.core.PersistentArrayMap(null, 2, ["t","list","of",cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of")], null);

break;
case "rec":
return new cljs.core.PersistentArrayMap(null, 2, ["t","rec","fields",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (f){
return new cljs.core.PersistentArrayMap(null, 2, ["name",cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),"ty",(function (){var G__32474 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v");
return (valoric.kernel.gate2.ty_of_val.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate2.ty_of_val.cljs$core$IFn$_invoke$arity$1(G__32474) : valoric.kernel.gate2.ty_of_val.call(null,G__32474));
})()], null);
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__32472_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__32472_SHARP_,"k");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields")))], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32473)].join('')));

}
} else {
return null;
}
}
}
}
});
valoric.kernel.gate2.item_key = (function valoric$kernel$gate2$item_key(v){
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
valoric.kernel.gate2.check_val = (function valoric$kernel$gate2$check_val(v,expected,path){
if(((cljs.core.map_QMARK_(v)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t"),"list")) && (((cljs.core.map_QMARK_(expected)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(expected,"t"),"list")))))))){
var elem = cljs.core.get.cljs$core$IFn$_invoke$arity$2(expected,"of");
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"items");
var at = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var seq__32475 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(items)));
var chunk__32476 = null;
var count__32477 = (0);
var i__32478 = (0);
while(true){
if((i__32478 < count__32477)){
var i = chunk__32476.cljs$core$IIndexed$_nth$arity$2(null,i__32478);
var item_33040 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,i);
var ip_33041 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"items",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var it_33042 = valoric.kernel.gate2.ty_of_val(item_33040);
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(it_33042,elem))){
} else {
valoric.kernel.gate2.refuse(ip_33041,["expected ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(elem)),", found ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(it_33042))].join(''));
}

var k_33043 = valoric.kernel.gate2.item_key(item_33040);
if(cljs.core.truth_(k_33043)){
if(cljs.core.contains_QMARK_(cljs.core.deref(at),k_33043)){
valoric.kernel.gate2.refuse(path,["duplicate key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_33043),"\" at items[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(at),k_33043)),"] and items[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join(''));
} else {
}

at.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(at.cljs$core$IDeref$_deref$arity$1(null),k_33043,i));
} else {
}

(valoric.kernel.gate2.check_val.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.check_val.cljs$core$IFn$_invoke$arity$3(item_33040,elem,ip_33041) : valoric.kernel.gate2.check_val.call(null,item_33040,elem,ip_33041));


var G__33044 = seq__32475;
var G__33045 = chunk__32476;
var G__33046 = count__32477;
var G__33047 = (i__32478 + (1));
seq__32475 = G__33044;
chunk__32476 = G__33045;
count__32477 = G__33046;
i__32478 = G__33047;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32475);
if(temp__5804__auto__){
var seq__32475__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32475__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32475__$1);
var G__33048 = cljs.core.chunk_rest(seq__32475__$1);
var G__33049 = c__5525__auto__;
var G__33050 = cljs.core.count(c__5525__auto__);
var G__33051 = (0);
seq__32475 = G__33048;
chunk__32476 = G__33049;
count__32477 = G__33050;
i__32478 = G__33051;
continue;
} else {
var i = cljs.core.first(seq__32475__$1);
var item_33052 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,i);
var ip_33053 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"items",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var it_33054 = valoric.kernel.gate2.ty_of_val(item_33052);
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(it_33054,elem))){
} else {
valoric.kernel.gate2.refuse(ip_33053,["expected ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(elem)),", found ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(it_33054))].join(''));
}

var k_33055 = valoric.kernel.gate2.item_key(item_33052);
if(cljs.core.truth_(k_33055)){
if(cljs.core.contains_QMARK_(cljs.core.deref(at),k_33055)){
valoric.kernel.gate2.refuse(path,["duplicate key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_33055),"\" at items[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(at),k_33055)),"] and items[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join(''));
} else {
}

at.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(at.cljs$core$IDeref$_deref$arity$1(null),k_33055,i));
} else {
}

(valoric.kernel.gate2.check_val.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.check_val.cljs$core$IFn$_invoke$arity$3(item_33052,elem,ip_33053) : valoric.kernel.gate2.check_val.call(null,item_33052,elem,ip_33053));


var G__33056 = cljs.core.next(seq__32475__$1);
var G__33057 = null;
var G__33058 = (0);
var G__33059 = (0);
seq__32475 = G__33056;
chunk__32476 = G__33057;
count__32477 = G__33058;
i__32478 = G__33059;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
});
valoric.kernel.gate2.check_ty = (function valoric$kernel$gate2$check_ty(t,path){
if(cljs.core.map_QMARK_(t)){
var G__32479 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"t");
switch (G__32479) {
case "list":
var of = cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"of");
if(((cljs.core.map_QMARK_(of)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(of,"t"),"rec")))){
var kt_33061 = cljs.core.some((function (f){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name"),"key")){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"ty");
} else {
return null;
}
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(of,"fields"));
if((kt_33061 == null)){
valoric.kernel.gate2.refuse(path,"list elements are records without the reserved field \"key\"");
} else {
}

if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(kt_33061,"str"))){
} else {
valoric.kernel.gate2.refuse(path,["reserved field \"key\" is str, found ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(kt_33061))].join(''));
}
} else {
}

var G__32480 = of;
var G__32481 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
return (valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2(G__32480,G__32481) : valoric.kernel.gate2.check_ty.call(null,G__32480,G__32481));

break;
case "rec":
var seq__32482 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"fields")))));
var chunk__32483 = null;
var count__32484 = (0);
var i__32485 = (0);
while(true){
if((i__32485 < count__32484)){
var i = chunk__32483.cljs$core$IIndexed$_nth$arity$2(null,i__32485);
var f_33067 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"fields")),i);
var G__32490_33068 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_33067,"ty");
var G__32491_33069 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"ty"], 0));
(valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2(G__32490_33068,G__32491_33069) : valoric.kernel.gate2.check_ty.call(null,G__32490_33068,G__32491_33069));


var G__33070 = seq__32482;
var G__33071 = chunk__32483;
var G__33072 = count__32484;
var G__33073 = (i__32485 + (1));
seq__32482 = G__33070;
chunk__32483 = G__33071;
count__32484 = G__33072;
i__32485 = G__33073;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32482);
if(temp__5804__auto__){
var seq__32482__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32482__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32482__$1);
var G__33074 = cljs.core.chunk_rest(seq__32482__$1);
var G__33075 = c__5525__auto__;
var G__33076 = cljs.core.count(c__5525__auto__);
var G__33077 = (0);
seq__32482 = G__33074;
chunk__32483 = G__33075;
count__32484 = G__33076;
i__32485 = G__33077;
continue;
} else {
var i = cljs.core.first(seq__32482__$1);
var f_33078 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"fields")),i);
var G__32492_33079 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_33078,"ty");
var G__32493_33080 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"ty"], 0));
(valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2(G__32492_33079,G__32493_33080) : valoric.kernel.gate2.check_ty.call(null,G__32492_33079,G__32493_33080));


var G__33086 = cljs.core.next(seq__32482__$1);
var G__33087 = null;
var G__33088 = (0);
var G__33089 = (0);
seq__32482 = G__33086;
chunk__32483 = G__33087;
count__32484 = G__33088;
i__32485 = G__33089;
continue;
}
} else {
return null;
}
}
break;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32479)].join('')));

}
} else {
return null;
}
});
valoric.kernel.gate2.field_ty = (function valoric$kernel$gate2$field_ty(fs,name){
return cljs.core.some((function (f){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name"),name)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"ty");
} else {
return null;
}
}),fs);
});
valoric.kernel.gate2.elem_fields = (function valoric$kernel$gate2$elem_fields(t){
if(((cljs.core.map_QMARK_(t)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"t"),"list")) && (((cljs.core.map_QMARK_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"of"))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"of"),"t"),"rec")))))))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"of"),"fields");
} else {
return null;
}
});
valoric.kernel.gate2.field_names = (function valoric$kernel$gate2$field_names(fs){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__32494_SHARP_){
return ["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__32494_SHARP_),"\""].join('');
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__32495_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__32495_SHARP_,"name");
}),valoric.kernel.gate2.sort_fields(fs))));
});
valoric.kernel.gate2.a_ty = (function valoric$kernel$gate2$a_ty(t){
var G__32496 = t;
switch (G__32496) {
case "int":
return "an int";

break;
case "str":
return "a str";

break;
case "bool":
return "a bool";

break;
case "list":
return "a list";

break;
case "rec":
return "a record";

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32496)].join('')));

}
});
valoric.kernel.gate2.wants = (function valoric$kernel$gate2$wants(f,t){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(f)," wants ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.a_ty(t))," source"].join('');
});
valoric.kernel.gate2.check_fn = (function valoric$kernel$gate2$check_fn(f,inn){
var G__32497 = f;
switch (G__32497) {
case "id-str":
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(inn,"str"))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,"str"], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [false,valoric.kernel.gate2.wants(f,"str")], null);
}

break;
case "upper":
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(inn,"str"))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,"str"], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [false,valoric.kernel.gate2.wants(f,"str")], null);
}

break;
case "show-int":
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(inn,"int"))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,"str"], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [false,valoric.kernel.gate2.wants(f,"int")], null);
}

break;
case "show-bool":
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(inn,"bool"))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,"str"], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [false,valoric.kernel.gate2.wants(f,"bool")], null);
}

break;
case "read-int":
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(inn,"str"))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,"int"], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [false,valoric.kernel.gate2.wants(f,"str")], null);
}

break;
case "count":
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.ty_name(inn),"list")){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,"int"], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [false,"count wants a list source"], null);
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32497)].join('')));

}
});
valoric.kernel.gate2.expr_ty = (function valoric$kernel$gate2$expr_ty(x,cell_ty,path){
var tag = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.expr_tags,cljs.core.keys(x)));
var G__32498 = tag;
switch (G__32498) {
case "lit":
return valoric.kernel.gate2.ty_of_val(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"lit"));

break;
case "cell":
var cid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"cell");
if(cljs.core.contains_QMARK_(cell_ty,cid)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid),"\""].join(''));
}

return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,cid);

break;
case "field":
return null;

break;
case "op":
var lt = (function (){var G__32499 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
var G__32500 = cell_ty;
var G__32501 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"l");
return (valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3(G__32499,G__32500,G__32501) : valoric.kernel.gate2.expr_ty.call(null,G__32499,G__32500,G__32501));
})();
var rt = (function (){var G__32502 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
var G__32503 = cell_ty;
var G__32504 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"r");
return (valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3(G__32502,G__32503,G__32504) : valoric.kernel.gate2.expr_ty.call(null,G__32502,G__32503,G__32504));
})();
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"op");
if((((lt == null)) || ((rt == null)))){
return null;
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,"+");
if(and__5000__auto__){
var and__5000__auto____$1 = valoric.kernel.gate2.eq_ty(lt,"str");
if(cljs.core.truth_(and__5000__auto____$1)){
return valoric.kernel.gate2.eq_ty(rt,"str");
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
})())){
return "str";
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,"+");
if(and__5000__auto__){
var and__5000__auto____$1 = valoric.kernel.gate2.eq_ty(lt,"int");
if(cljs.core.truth_(and__5000__auto____$1)){
return valoric.kernel.gate2.eq_ty(rt,"int");
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
})())){
return "int";
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,"+")){
return valoric.kernel.gate2.refuse(path,["+ wants two ints or two strs, left holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(lt)),", right holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(rt))].join(''));
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = valoric.kernel.gate2.eq_ty(lt,"int");
if(cljs.core.truth_(and__5000__auto__)){
return valoric.kernel.gate2.eq_ty(rt,"int");
} else {
return and__5000__auto__;
}
})())){
return "int";
} else {
return valoric.kernel.gate2.refuse(path,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(op)," wants two ints, left holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(lt)),", right holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(rt))].join(''));

}
}
}
}
}

break;
case "fn":
var inn = (function (){var G__32505 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
var G__32506 = cell_ty;
var G__32507 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
return (valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3(G__32505,G__32506,G__32507) : valoric.kernel.gate2.expr_ty.call(null,G__32505,G__32506,G__32507));
})();
if((inn == null)){
} else {
}

var vec__32508 = valoric.kernel.gate2.check_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"fn"),inn);
var ok = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32508,(0),null);
var t = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32508,(1),null);
if(cljs.core.truth_(ok)){
return t;
} else {
return valoric.kernel.gate2.refuse(path,t);
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32498)].join('')));

}
});
valoric.kernel.gate2.check_no_field = (function valoric$kernel$gate2$check_no_field(x,path){
var tag = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.expr_tags,cljs.core.keys(x)));
var G__32511 = tag;
switch (G__32511) {
case "field":
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"field"),["field source \".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"field")),"\" has no enclosing NEach"].join(''));

break;
case "op":
var G__32512_33117 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
var G__32513_33118 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"l");
(valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2(G__32512_33117,G__32513_33118) : valoric.kernel.gate2.check_no_field.call(null,G__32512_33117,G__32513_33118));

var G__32514 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
var G__32515 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"r");
return (valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2(G__32514,G__32515) : valoric.kernel.gate2.check_no_field.call(null,G__32514,G__32515));

break;
case "fn":
var G__32516 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
var G__32517 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
return (valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2(G__32516,G__32517) : valoric.kernel.gate2.check_no_field.call(null,G__32516,G__32517));

break;
default:
return null;

}
});
valoric.kernel.gate2.expr_cells = (function valoric$kernel$gate2$expr_cells(x){
var tag = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.expr_tags,cljs.core.keys(x)));
var G__32518 = tag;
switch (G__32518) {
case "lit":
return cljs.core.PersistentVector.EMPTY;

break;
case "field":
return cljs.core.PersistentVector.EMPTY;

break;
case "cell":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"cell")], null);

break;
case "op":
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__32519 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
return (valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1(G__32519) : valoric.kernel.gate2.expr_cells.call(null,G__32519));
})(),(function (){var G__32520 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
return (valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1(G__32520) : valoric.kernel.gate2.expr_cells.call(null,G__32520));
})());

break;
case "fn":
var G__32521 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1(G__32521) : valoric.kernel.gate2.expr_cells.call(null,G__32521));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32518)].join('')));

}
});
valoric.kernel.gate2.cell_index = (function valoric$kernel$gate2$cell_index(id,cells){
var or__5002__auto__ = cljs.core.first(cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (i,c){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"),id)){
return i;
} else {
return null;
}
}),cells));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (-1);
}
});
valoric.kernel.gate2.visit_cycle = (function valoric$kernel$gate2$visit_cycle(id,deps,gray,path){
var gray__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(gray,id,true);
var path__$1 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,id);
var temp__5802__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(deps,id);
if(cljs.core.truth_(temp__5802__auto__)){
var children = temp__5802__auto__;
var cs = children;
while(true){
if(cljs.core.seq(cs)){
var child = cljs.core.first(cs);
if((!(cljs.core.contains_QMARK_(deps,child)))){
var G__33143 = cljs.core.rest(cs);
cs = G__33143;
continue;
} else {
if(cljs.core.contains_QMARK_(gray__$1,child)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(path__$1,path__$1.indexOf(child)),child);
} else {
var ring = (valoric.kernel.gate2.visit_cycle.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.gate2.visit_cycle.cljs$core$IFn$_invoke$arity$4(child,deps,gray__$1,path__$1) : valoric.kernel.gate2.visit_cycle.call(null,child,deps,gray__$1,path__$1));
if(cljs.core.truth_(ring)){
return ring;
} else {
var G__33145 = cljs.core.rest(cs);
cs = G__33145;
continue;
}

}
}
} else {
return null;
}
break;
}
} else {
return null;
}
});
valoric.kernel.gate2.check_cycle = (function valoric$kernel$gate2$check_cycle(cells){
var deps = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function valoric$kernel$gate2$check_cycle_$_iter__32522(s__32523){
return (new cljs.core.LazySeq(null,(function (){
var s__32523__$1 = s__32523;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__32523__$1);
if(temp__5804__auto__){
var s__32523__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__32523__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__32523__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__32525 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__32524 = (0);
while(true){
if((i__32524 < size__5479__auto__)){
var c = cljs.core._nth(c__5478__auto__,i__32524);
if(cljs.core.contains_QMARK_(c,"from")){
cljs.core.chunk_append(b__32525,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"),valoric.kernel.gate2.expr_cells(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"from"))], null));

var G__33182 = (i__32524 + (1));
i__32524 = G__33182;
continue;
} else {
var G__33183 = (i__32524 + (1));
i__32524 = G__33183;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__32525),valoric$kernel$gate2$check_cycle_$_iter__32522(cljs.core.chunk_rest(s__32523__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__32525),null);
}
} else {
var c = cljs.core.first(s__32523__$2);
if(cljs.core.contains_QMARK_(c,"from")){
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"),valoric.kernel.gate2.expr_cells(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"from"))], null),valoric$kernel$gate2$check_cycle_$_iter__32522(cljs.core.rest(s__32523__$2)));
} else {
var G__33185 = cljs.core.rest(s__32523__$2);
s__32523__$1 = G__33185;
continue;
}
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cells);
})());
var seq__32527 = cljs.core.seq(cells);
var chunk__32528 = null;
var count__32529 = (0);
var i__32530 = (0);
while(true){
if((i__32530 < count__32529)){
var c = chunk__32528.cljs$core$IIndexed$_nth$arity$2(null,i__32530);
if(cljs.core.contains_QMARK_(c,"from")){
var cid_33192 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id");
var ring_33193 = valoric.kernel.gate2.visit_cycle(cid_33192,deps,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentVector.EMPTY);
if(cljs.core.truth_(ring_33193)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",valoric.kernel.gate2.cell_index(cid_33192,cells)], null),"from"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33192),"\" would form a cycle: ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(" -> ",ring_33193)].join(''));
} else {
}
} else {
}


var G__33199 = seq__32527;
var G__33200 = chunk__32528;
var G__33201 = count__32529;
var G__33202 = (i__32530 + (1));
seq__32527 = G__33199;
chunk__32528 = G__33200;
count__32529 = G__33201;
i__32530 = G__33202;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32527);
if(temp__5804__auto__){
var seq__32527__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32527__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32527__$1);
var G__33203 = cljs.core.chunk_rest(seq__32527__$1);
var G__33204 = c__5525__auto__;
var G__33205 = cljs.core.count(c__5525__auto__);
var G__33206 = (0);
seq__32527 = G__33203;
chunk__32528 = G__33204;
count__32529 = G__33205;
i__32530 = G__33206;
continue;
} else {
var c = cljs.core.first(seq__32527__$1);
if(cljs.core.contains_QMARK_(c,"from")){
var cid_33213 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id");
var ring_33214 = valoric.kernel.gate2.visit_cycle(cid_33213,deps,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentVector.EMPTY);
if(cljs.core.truth_(ring_33214)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",valoric.kernel.gate2.cell_index(cid_33213,cells)], null),"from"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33213),"\" would form a cycle: ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(" -> ",ring_33214)].join(''));
} else {
}
} else {
}


var G__33216 = cljs.core.next(seq__32527__$1);
var G__33217 = null;
var G__33218 = (0);
var G__33219 = (0);
seq__32527 = G__33216;
chunk__32528 = G__33217;
count__32529 = G__33218;
i__32530 = G__33219;
continue;
}
} else {
return null;
}
}
break;
}
});
valoric.kernel.gate2.slot_ty = (function valoric$kernel$gate2$slot_ty(s){
return "str";
});
valoric.kernel.gate2.owner = (function valoric$kernel$gate2$owner(s){
var G__32537 = s;
switch (G__32537) {
case "text":
return "text";

break;
case "label":
return "button";

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32537)].join('')));

}
});
valoric.kernel.gate2.owns_slot = (function valoric$kernel$gate2$owns_slot(k,s){
var G__32538 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,s], null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["text","text"], null),G__32538)){
return true;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["button","label"], null),G__32538)){
return true;
} else {
return false;

}
}
});
valoric.kernel.gate2.kind_name = (function valoric$kernel$gate2$kind_name(k){
var G__32539 = k;
switch (G__32539) {
case "stack":
return "stack";

break;
case "text":
return "text";

break;
case "button":
return "button";

break;
case "input":
return "input";

break;
case "each":
return "each";

break;
case "img":
return "img";

break;
case "grid":
return "grid";

break;
case "screen":
return "screen";

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32539)].join('')));

}
});
valoric.kernel.gate2.dup = (function valoric$kernel$gate2$dup(n,path,seen){
var nid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"id");
if(cljs.core.contains_QMARK_(cljs.core.deref(seen),nid)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),["node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(nid),"\" is already declared"].join(''));
} else {
}

return cljs.core._vreset_BANG_(seen,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core._deref(seen),nid));
});
valoric.kernel.gate2.check_input = (function valoric$kernel$gate2$check_input(n,path,cell_ty,derived){
var cid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"cell");
if(cljs.core.contains_QMARK_(cell_ty,cid)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid),"\""].join(''));
}

if(cljs.core.contains_QMARK_(derived,cid)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid),"\" is derived, inputs need an authored cell"].join(''));
} else {
}

var held = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,cid);
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(held,"str"))){
return null;
} else {
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"cell"),["input binds cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid),"\" which is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held)),", inputs need str"].join(''));
}
});
valoric.kernel.gate2.check_each_src = (function valoric$kernel$gate2$check_each_src(n,path,cell_ty,derived){
var cid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"src");
if(cljs.core.contains_QMARK_(cell_ty,cid)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"src"),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid),"\""].join(''));
}

var held = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,cid);
if(((cljs.core.map_QMARK_(held)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(held,"t"),"list")))){
return null;
} else {
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"src"),["each source cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held)),", each needs a list"].join(''));
}
});

valoric.kernel.gate2.act_cell = (function valoric$kernel$gate2$act_cell(a){
var G__32543 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"a");
switch (G__32543) {
case "set":
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"cell");

break;
case "toggle":
if(cljs.core.contains_QMARK_(a,"path")){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(a,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["path","root"], null));
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"cell");
}

break;
case "incr":
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"cell");

break;
case "append":
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"list");

break;
case "drop":
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"list");

break;
case "patch":
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(a,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["path","root"], null));

break;
case "move":
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"from");

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32543)].join('')));

}
});
valoric.kernel.gate2.act_types = (function valoric$kernel$gate2$act_types(act,path,cell_ty,derived){
var cell = valoric.kernel.gate2.act_cell(act);
var held = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,cell);
if(cljs.core.contains_QMARK_(cell_ty,cell)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["cell"], 0)),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\""].join(''));
}

if(cljs.core.contains_QMARK_(derived,cell)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["cell"], 0)),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" is derived, actions need an authored cell"].join(''));
} else {
}

var G__32548 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"a");
switch (G__32548) {
case "set":
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(valoric.kernel.gate2.ty_of_val(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"to")),held))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held)),", to holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.ty_of_val(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"to"))))].join(''));
}

return valoric.kernel.gate2.check_val(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"to"),held,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)));

break;
case "toggle":
var steps = ((cljs.core.contains_QMARK_(act,"path"))?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(act,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["path","steps"], null)):cljs.core.PersistentVector.EMPTY);
if(cljs.core.empty_QMARK_(steps)){
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(held,"bool"))){
return null;
} else {
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["cell"], 0)),["toggle needs a bool cell, \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held))].join(''));
}
} else {
var t = (valoric.kernel.gate2.path_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.path_ty.cljs$core$IFn$_invoke$arity$2(held,steps) : valoric.kernel.gate2.path_ty.call(null,held,steps));
if((t == null)){
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["path"], 0)),["toggle path does not resolve in cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\""].join(''));
} else {
if(cljs.core.not(valoric.kernel.gate2.eq_ty(t,"bool"))){
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["path"], 0)),["toggle needs a bool, the path holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(t))].join(''));
} else {
return null;
}
}
}

break;
case "incr":
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(held,"int"))){
return null;
} else {
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["cell"], 0)),["incr needs an int cell, \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held))].join(''));
}

break;
case "append":
var sid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"seq");
if(cljs.core.contains_QMARK_(cell_ty,sid)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["seq"], 0)),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(sid),"\""].join(''));
}

if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,sid),"int"))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["seq"], 0)),["append counts keys with an int cell, \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(sid),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,sid)))].join(''));
}

if(cljs.core.truth_(valoric.kernel.gate2.elem_fields(held))){
var fs = valoric.kernel.gate2.elem_fields(held);
var seq__32549 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"))));
var chunk__32550 = null;
var count__32551 = (0);
var i__32552 = (0);
while(true){
if((i__32552 < count__32551)){
var i = chunk__32550.cljs$core$IIndexed$_nth$arity$2(null,i__32552);
var f_33229 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"),i);
var fname_33230 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_33229,"name");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fname_33230,"key")){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"name"], 0)),"the key is issued by append, never authored");
} else {
}

var want_33231 = valoric.kernel.gate2.field_ty(fs,fname_33230);
if((want_33231 == null)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"name"], 0)),["field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname_33230),"\" is absent, the record carries ",valoric.kernel.gate2.field_names(fs)].join(''));
} else {
}

var got_33232 = valoric.kernel.gate2.expr_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_33229,"from"),cell_ty,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"from"], 0)));
if(cljs.core.truth_((function (){var and__5000__auto__ = got_33232;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(valoric.kernel.gate2.eq_ty(got_33232,want_33231));
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"from"], 0)),["field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname_33230),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(want_33231)),", the operand holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(got_33232))].join(''));
} else {
}


var G__33233 = seq__32549;
var G__33234 = chunk__32550;
var G__33235 = count__32551;
var G__33236 = (i__32552 + (1));
seq__32549 = G__33233;
chunk__32550 = G__33234;
count__32551 = G__33235;
i__32552 = G__33236;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32549);
if(temp__5804__auto__){
var seq__32549__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32549__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32549__$1);
var G__33237 = cljs.core.chunk_rest(seq__32549__$1);
var G__33238 = c__5525__auto__;
var G__33239 = cljs.core.count(c__5525__auto__);
var G__33240 = (0);
seq__32549 = G__33237;
chunk__32550 = G__33238;
count__32551 = G__33239;
i__32552 = G__33240;
continue;
} else {
var i = cljs.core.first(seq__32549__$1);
var f_33241 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"),i);
var fname_33242 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_33241,"name");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fname_33242,"key")){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"name"], 0)),"the key is issued by append, never authored");
} else {
}

var want_33243 = valoric.kernel.gate2.field_ty(fs,fname_33242);
if((want_33243 == null)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"name"], 0)),["field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname_33242),"\" is absent, the record carries ",valoric.kernel.gate2.field_names(fs)].join(''));
} else {
}

var got_33244 = valoric.kernel.gate2.expr_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_33241,"from"),cell_ty,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"from"], 0)));
if(cljs.core.truth_((function (){var and__5000__auto__ = got_33244;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(valoric.kernel.gate2.eq_ty(got_33244,want_33243));
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"from"], 0)),["field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname_33242),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(want_33243)),", the operand holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(got_33244))].join(''));
} else {
}


var G__33245 = cljs.core.next(seq__32549__$1);
var G__33246 = null;
var G__33247 = (0);
var G__33248 = (0);
seq__32549 = G__33245;
chunk__32550 = G__33246;
count__32551 = G__33247;
i__32552 = G__33248;
continue;
}
} else {
return null;
}
}
break;
}
} else {
if(((cljs.core.map_QMARK_(held)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(held,"t"),"list")))){
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["list"], 0)),["append builds a record, list \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(held,"of")))].join(''));
} else {
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["list"], 0)),["append needs a list cell, \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held))].join(''));
}
}

break;
case "drop":
if(((cljs.core.map_QMARK_(held)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(held,"t"),"list")))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["list"], 0)),["drop needs a list cell, \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held))].join(''));
}

var got = valoric.kernel.gate2.expr_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"key"),cell_ty,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["key"], 0)));
if(cljs.core.truth_((function (){var and__5000__auto__ = got;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(valoric.kernel.gate2.eq_ty(got,"str"));
} else {
return and__5000__auto__;
}
})())){
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["key"], 0)),["drop names a row by key, the operand holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(got))].join(''));
} else {
return null;
}

break;
case "patch":
return null;

break;
case "move":
var fc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"from");
var tc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"to");
if(cljs.core.contains_QMARK_(cell_ty,fc)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["from"], 0)),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fc),"\""].join(''));
}

if(cljs.core.contains_QMARK_(cell_ty,tc)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(tc),"\""].join(''));
}

var fheld_33249 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,fc);
if(((cljs.core.map_QMARK_(fheld_33249)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(fheld_33249,"t"),"list")))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["from"], 0)),["move needs a list source, \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fc),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(fheld_33249))].join(''));
}

var theld = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,tc);
if(((cljs.core.map_QMARK_(theld)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(theld,"t"),"list")))){
return null;
} else {
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["move needs a list destination, \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(tc),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(theld))].join(''));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32548)].join('')));

}
});
valoric.kernel.gate2.path_ty = (function valoric$kernel$gate2$path_ty(t,steps){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cur,s){
if((cur == null)){
return cljs.core.reduced(null);
} else {
var G__32593 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(s,"k");
switch (G__32593) {
case "key":
if(((cljs.core.map_QMARK_(cur)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cur,"t"),"list")))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cur,"of");
} else {
return null;
}

break;
case "row":
if(((cljs.core.map_QMARK_(cur)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cur,"t"),"list")))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cur,"of");
} else {
return null;
}

break;
case "field":
if(((cljs.core.map_QMARK_(cur)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cur,"t"),"rec")))){
return valoric.kernel.gate2.field_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cur,"fields"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(s,"v"));
} else {
return null;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32593)].join('')));

}
}
}),t,steps);
});
valoric.kernel.gate2.applies = (function valoric$kernel$gate2$applies(k,s,path){
if(cljs.core.contains_QMARK_(s,"fg")){
var G__32595_33251 = k;
switch (G__32595_33251) {
case "stack":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fg"], 0)),"a stack bears no type; fg belongs to text-bearing nodes (text, button, input)");

break;
case "each":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fg"], 0)),"a repeater bears no type; fg belongs to text-bearing nodes (text, button, input)");

break;
case "grid":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fg"], 0)),"a grid bears no type; fg belongs to text-bearing nodes (text, button, input)");

break;
case "img":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fg"], 0)),"an image bears no type; fg belongs to text-bearing nodes (text, button, input)");

break;
case "screen":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fg"], 0)),"a router bears no type; fg belongs to text-bearing nodes (text, button, input)");

break;
default:

}
} else {
}

if(cljs.core.contains_QMARK_(s,"motion")){
var G__32596_33253 = k;
switch (G__32596_33253) {
case "stack":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["motion"], 0)),"a stack has no state flips; motion belongs to interactive nodes (button, input)");

break;
case "text":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["motion"], 0)),"a text node has no state flips; motion belongs to interactive nodes (button, input)");

break;
case "each":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["motion"], 0)),"a repeater has no state flips; motion belongs to interactive nodes (button, input)");

break;
case "grid":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["motion"], 0)),"a grid has no state flips; motion belongs to interactive nodes (button, input)");

break;
case "img":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["motion"], 0)),"an image has no state flips; motion belongs to interactive nodes (button, input)");

break;
case "screen":
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["motion"], 0)),"a router has no state flips; motion belongs to interactive nodes (button, input)");

break;
default:

}
} else {
}

if(cljs.core.contains_QMARK_(s,"step")){
var G__32597 = k;
switch (G__32597) {
case "stack":
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["step"], 0)),"a stack bears no type; steps belong to text-bearing nodes (text, button, input)");

break;
case "each":
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["step"], 0)),"a repeater bears no type; steps belong to text-bearing nodes (text, button, input)");

break;
case "grid":
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["step"], 0)),"a grid bears no type; steps belong to text-bearing nodes (text, button, input)");

break;
case "img":
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["step"], 0)),"an image bears no type; steps belong to text-bearing nodes (text, button, input)");

break;
case "screen":
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"style",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["step"], 0)),"a router bears no type; steps belong to text-bearing nodes (text, button, input)");

break;
default:
return null;

}
} else {
return null;
}
});
valoric.kernel.gate2.check_kids = (function valoric$kernel$gate2$check_kids(n,path,seen,cell_ty,derived){
var seq__32600 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"))));
var chunk__32601 = null;
var count__32602 = (0);
var i__32603 = (0);
while(true){
if((i__32603 < count__32602)){
var i = chunk__32601.cljs$core$IIndexed$_nth$arity$2(null,i__32603);
var G__32614_33258 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"),i);
var G__32615_33259 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32616_33260 = seen;
var G__32617_33261 = cell_ty;
var G__32618_33262 = derived;
(valoric.kernel.gate2.check_entry.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.gate2.check_entry.cljs$core$IFn$_invoke$arity$5(G__32614_33258,G__32615_33259,G__32616_33260,G__32617_33261,G__32618_33262) : valoric.kernel.gate2.check_entry.call(null,G__32614_33258,G__32615_33259,G__32616_33260,G__32617_33261,G__32618_33262));


var G__33266 = seq__32600;
var G__33267 = chunk__32601;
var G__33268 = count__32602;
var G__33269 = (i__32603 + (1));
seq__32600 = G__33266;
chunk__32601 = G__33267;
count__32602 = G__33268;
i__32603 = G__33269;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32600);
if(temp__5804__auto__){
var seq__32600__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32600__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32600__$1);
var G__33274 = cljs.core.chunk_rest(seq__32600__$1);
var G__33275 = c__5525__auto__;
var G__33276 = cljs.core.count(c__5525__auto__);
var G__33277 = (0);
seq__32600 = G__33274;
chunk__32601 = G__33275;
count__32602 = G__33276;
i__32603 = G__33277;
continue;
} else {
var i = cljs.core.first(seq__32600__$1);
var G__32625_33283 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"),i);
var G__32626_33284 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32627_33285 = seen;
var G__32628_33286 = cell_ty;
var G__32629_33287 = derived;
(valoric.kernel.gate2.check_entry.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.gate2.check_entry.cljs$core$IFn$_invoke$arity$5(G__32625_33283,G__32626_33284,G__32627_33285,G__32628_33286,G__32629_33287) : valoric.kernel.gate2.check_entry.call(null,G__32625_33283,G__32626_33284,G__32627_33285,G__32628_33286,G__32629_33287));


var G__33288 = cljs.core.next(seq__32600__$1);
var G__33289 = null;
var G__33290 = (0);
var G__33291 = (0);
seq__32600 = G__33288;
chunk__32601 = G__33289;
count__32602 = G__33290;
i__32603 = G__33291;
continue;
}
} else {
return null;
}
}
break;
}
});
valoric.kernel.gate2.check_node = (function valoric$kernel$gate2$check_node(n,path,seen,cell_ty,derived){
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"k");
var G__32637_33292 = k;
switch (G__32637_33292) {
case "stack":
valoric.kernel.gate2.dup(n,path,seen);

valoric.kernel.gate2.check_kids(n,path,seen,cell_ty,derived);

break;
case "text":
valoric.kernel.gate2.dup(n,path,seen);

break;
case "button":
valoric.kernel.gate2.act_types(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"act"),path,cell_ty,derived);

valoric.kernel.gate2.dup(n,path,seen);

break;
case "input":
valoric.kernel.gate2.check_input(n,path,cell_ty,derived);

valoric.kernel.gate2.dup(n,path,seen);

break;
case "each":
valoric.kernel.gate2.check_each_src(n,path,cell_ty,derived);

valoric.kernel.gate2.dup(n,path,seen);

valoric.kernel.gate2.check_kids(n,path,seen,cell_ty,derived);

break;
case "img":
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"alt"),"")){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"alt"),["image \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"id")),"\" has no alt; an image carries a description"].join(''));
} else {
}

valoric.kernel.gate2.dup(n,path,seen);

break;
case "grid":
valoric.kernel.gate2.dup(n,path,seen);

valoric.kernel.gate2.check_kids(n,path,seen,cell_ty,derived);

break;
case "screen":
valoric.kernel.gate2.dup(n,path,seen);

valoric.kernel.gate2.check_kids(n,path,seen,cell_ty,derived);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32637_33292)].join('')));

}

if(cljs.core.contains_QMARK_(n,"style")){
return valoric.kernel.gate2.applies(k,cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"style"),path);
} else {
return null;
}
});
valoric.kernel.gate2.check_entry = (function valoric$kernel$gate2$check_entry(e,path,seen,cell_ty,derived){
var eid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"id");
if(cljs.core.contains_QMARK_(cljs.core.deref(seen),eid)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"id"),["node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(eid),"\" is already declared"].join(''));
} else {
}

cljs.core._vreset_BANG_(seen,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core._deref(seen),eid));

var k = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"k");
var G__32645_33294 = k;
switch (G__32645_33294) {
case "stack":
valoric.kernel.gate2.check_kids(e,path,seen,cell_ty,derived);

break;
case "text":

break;
case "button":
valoric.kernel.gate2.act_types(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"act"),path,cell_ty,derived);

break;
case "input":
valoric.kernel.gate2.check_input(e,path,cell_ty,derived);

break;
case "each":
valoric.kernel.gate2.check_each_src(e,path,cell_ty,derived);

valoric.kernel.gate2.check_kids(e,path,seen,cell_ty,derived);

break;
case "img":
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"alt"),"")){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"alt"),["image \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(eid),"\" has no alt; an image carries a description"].join(''));
} else {
}

break;
case "grid":
valoric.kernel.gate2.check_kids(e,path,seen,cell_ty,derived);

break;
case "screen":
valoric.kernel.gate2.check_kids(e,path,seen,cell_ty,derived);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32645_33294)].join('')));

}

if(cljs.core.contains_QMARK_(e,"style")){
return valoric.kernel.gate2.applies(k,cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"style"),path);
} else {
return null;
}
});
valoric.kernel.gate2.walk_routers = (function valoric$kernel$gate2$walk_routers(k,path,path_str,out,in_router,in_each){
var G__32650 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"k");
switch (G__32650) {
case "screen":
if(cljs.core.truth_(in_router)){
valoric.kernel.gate2.refuse(path,"a router cannot stand inside another router");
} else {
}

if(cljs.core.truth_(in_each)){
valoric.kernel.gate2.refuse(path,"a router cannot stand inside a repeater");
} else {
}

cljs.core._vreset_BANG_(out,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core._deref(out),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"at","at",1476951349),cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"at"),new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"path-str","path-str",259306316),path_str,new cljs.core.Keyword(null,"kids","kids",1156670771),cljs.core.set(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__32649_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__32649_SHARP_,"id");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids")))], null)));

var seq__32659 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__32660 = null;
var count__32661 = (0);
var i__32662 = (0);
while(true){
if((i__32662 < count__32661)){
var i = chunk__32660.cljs$core$IIndexed$_nth$arity$2(null,i__32662);
var G__32682_33304 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32683_33305 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32684_33306 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__32685_33307 = out;
var G__32686_33308 = true;
var G__32687_33309 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__32682_33304,G__32683_33305,G__32684_33306,G__32685_33307,G__32686_33308,G__32687_33309) : valoric.kernel.gate2.walk_routers.call(null,G__32682_33304,G__32683_33305,G__32684_33306,G__32685_33307,G__32686_33308,G__32687_33309));


var G__33311 = seq__32659;
var G__33312 = chunk__32660;
var G__33313 = count__32661;
var G__33314 = (i__32662 + (1));
seq__32659 = G__33311;
chunk__32660 = G__33312;
count__32661 = G__33313;
i__32662 = G__33314;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32659);
if(temp__5804__auto__){
var seq__32659__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32659__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32659__$1);
var G__33315 = cljs.core.chunk_rest(seq__32659__$1);
var G__33316 = c__5525__auto__;
var G__33317 = cljs.core.count(c__5525__auto__);
var G__33318 = (0);
seq__32659 = G__33315;
chunk__32660 = G__33316;
count__32661 = G__33317;
i__32662 = G__33318;
continue;
} else {
var i = cljs.core.first(seq__32659__$1);
var G__32688_33319 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32689_33320 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32690_33321 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__32691_33322 = out;
var G__32692_33323 = true;
var G__32693_33324 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__32688_33319,G__32689_33320,G__32690_33321,G__32691_33322,G__32692_33323,G__32693_33324) : valoric.kernel.gate2.walk_routers.call(null,G__32688_33319,G__32689_33320,G__32690_33321,G__32691_33322,G__32692_33323,G__32693_33324));


var G__33325 = cljs.core.next(seq__32659__$1);
var G__33326 = null;
var G__33327 = (0);
var G__33328 = (0);
seq__32659 = G__33325;
chunk__32660 = G__33326;
count__32661 = G__33327;
i__32662 = G__33328;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "each":
var seq__32697 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__32698 = null;
var count__32699 = (0);
var i__32700 = (0);
while(true){
if((i__32700 < count__32699)){
var i = chunk__32698.cljs$core$IIndexed$_nth$arity$2(null,i__32700);
var G__32716_33329 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32717_33330 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32718_33331 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__32719_33332 = out;
var G__32720_33333 = in_router;
var G__32721_33334 = true;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__32716_33329,G__32717_33330,G__32718_33331,G__32719_33332,G__32720_33333,G__32721_33334) : valoric.kernel.gate2.walk_routers.call(null,G__32716_33329,G__32717_33330,G__32718_33331,G__32719_33332,G__32720_33333,G__32721_33334));


var G__33335 = seq__32697;
var G__33336 = chunk__32698;
var G__33337 = count__32699;
var G__33338 = (i__32700 + (1));
seq__32697 = G__33335;
chunk__32698 = G__33336;
count__32699 = G__33337;
i__32700 = G__33338;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32697);
if(temp__5804__auto__){
var seq__32697__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32697__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32697__$1);
var G__33339 = cljs.core.chunk_rest(seq__32697__$1);
var G__33340 = c__5525__auto__;
var G__33341 = cljs.core.count(c__5525__auto__);
var G__33342 = (0);
seq__32697 = G__33339;
chunk__32698 = G__33340;
count__32699 = G__33341;
i__32700 = G__33342;
continue;
} else {
var i = cljs.core.first(seq__32697__$1);
var G__32733_33343 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32734_33344 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32735_33345 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__32736_33346 = out;
var G__32737_33347 = in_router;
var G__32738_33348 = true;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__32733_33343,G__32734_33344,G__32735_33345,G__32736_33346,G__32737_33347,G__32738_33348) : valoric.kernel.gate2.walk_routers.call(null,G__32733_33343,G__32734_33344,G__32735_33345,G__32736_33346,G__32737_33347,G__32738_33348));


var G__33349 = cljs.core.next(seq__32697__$1);
var G__33350 = null;
var G__33351 = (0);
var G__33352 = (0);
seq__32697 = G__33349;
chunk__32698 = G__33350;
count__32699 = G__33351;
i__32700 = G__33352;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "stack":
var seq__32748 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__32749 = null;
var count__32750 = (0);
var i__32751 = (0);
while(true){
if((i__32751 < count__32750)){
var i = chunk__32749.cljs$core$IIndexed$_nth$arity$2(null,i__32751);
var G__32804_33353 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32805_33354 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32806_33355 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__32807_33356 = out;
var G__32808_33357 = in_router;
var G__32809_33358 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__32804_33353,G__32805_33354,G__32806_33355,G__32807_33356,G__32808_33357,G__32809_33358) : valoric.kernel.gate2.walk_routers.call(null,G__32804_33353,G__32805_33354,G__32806_33355,G__32807_33356,G__32808_33357,G__32809_33358));


var G__33359 = seq__32748;
var G__33360 = chunk__32749;
var G__33361 = count__32750;
var G__33362 = (i__32751 + (1));
seq__32748 = G__33359;
chunk__32749 = G__33360;
count__32750 = G__33361;
i__32751 = G__33362;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32748);
if(temp__5804__auto__){
var seq__32748__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32748__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32748__$1);
var G__33363 = cljs.core.chunk_rest(seq__32748__$1);
var G__33364 = c__5525__auto__;
var G__33365 = cljs.core.count(c__5525__auto__);
var G__33366 = (0);
seq__32748 = G__33363;
chunk__32749 = G__33364;
count__32750 = G__33365;
i__32751 = G__33366;
continue;
} else {
var i = cljs.core.first(seq__32748__$1);
var G__32818_33367 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32819_33368 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32820_33369 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__32821_33370 = out;
var G__32822_33371 = in_router;
var G__32823_33372 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__32818_33367,G__32819_33368,G__32820_33369,G__32821_33370,G__32822_33371,G__32823_33372) : valoric.kernel.gate2.walk_routers.call(null,G__32818_33367,G__32819_33368,G__32820_33369,G__32821_33370,G__32822_33371,G__32823_33372));


var G__33373 = cljs.core.next(seq__32748__$1);
var G__33374 = null;
var G__33375 = (0);
var G__33376 = (0);
seq__32748 = G__33373;
chunk__32749 = G__33374;
count__32750 = G__33375;
i__32751 = G__33376;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "grid":
var seq__32826 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__32827 = null;
var count__32828 = (0);
var i__32829 = (0);
while(true){
if((i__32829 < count__32828)){
var i = chunk__32827.cljs$core$IIndexed$_nth$arity$2(null,i__32829);
var G__32850_33377 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32851_33378 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32852_33379 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__32853_33380 = out;
var G__32854_33381 = in_router;
var G__32855_33382 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__32850_33377,G__32851_33378,G__32852_33379,G__32853_33380,G__32854_33381,G__32855_33382) : valoric.kernel.gate2.walk_routers.call(null,G__32850_33377,G__32851_33378,G__32852_33379,G__32853_33380,G__32854_33381,G__32855_33382));


var G__33383 = seq__32826;
var G__33384 = chunk__32827;
var G__33385 = count__32828;
var G__33386 = (i__32829 + (1));
seq__32826 = G__33383;
chunk__32827 = G__33384;
count__32828 = G__33385;
i__32829 = G__33386;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32826);
if(temp__5804__auto__){
var seq__32826__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32826__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32826__$1);
var G__33387 = cljs.core.chunk_rest(seq__32826__$1);
var G__33388 = c__5525__auto__;
var G__33389 = cljs.core.count(c__5525__auto__);
var G__33390 = (0);
seq__32826 = G__33387;
chunk__32827 = G__33388;
count__32828 = G__33389;
i__32829 = G__33390;
continue;
} else {
var i = cljs.core.first(seq__32826__$1);
var G__32856_33391 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32857_33392 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32858_33393 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__32859_33394 = out;
var G__32860_33395 = in_router;
var G__32861_33396 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__32856_33391,G__32857_33392,G__32858_33393,G__32859_33394,G__32860_33395,G__32861_33396) : valoric.kernel.gate2.walk_routers.call(null,G__32856_33391,G__32857_33392,G__32858_33393,G__32859_33394,G__32860_33395,G__32861_33396));


var G__33397 = cljs.core.next(seq__32826__$1);
var G__33398 = null;
var G__33399 = (0);
var G__33400 = (0);
seq__32826 = G__33397;
chunk__32827 = G__33398;
count__32828 = G__33399;
i__32829 = G__33400;
continue;
}
} else {
return null;
}
}
break;
}

break;
default:
return null;

}
});
valoric.kernel.gate2.routes = (function valoric$kernel$gate2$routes(k,path,rs){
var G__32862 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"k");
switch (G__32862) {
case "button":
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["act","a"], null)),"set")){
var cell = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["act","cell"], null));
var seq__32863 = cljs.core.seq(rs);
var chunk__32864 = null;
var count__32865 = (0);
var i__32866 = (0);
while(true){
if((i__32866 < count__32865)){
var r = chunk__32864.cljs$core$IIndexed$_nth$arity$2(null,i__32866);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r),cell)){
var to_33402 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["act","to"], null));
if(((typeof to_33402 === 'string') && (cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(r),to_33402)))){
} else {
if(typeof to_33402 === 'string'){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["no screen named \"",to_33402,"\" on router \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"path-str","path-str",259306316).cljs$core$IFn$_invoke$arity$1(r)),"\""].join(''));
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["a screen is named by a str, cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" was set to ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.ty_of_val(to_33402)))].join(''));

}
}
} else {
}


var G__33403 = seq__32863;
var G__33404 = chunk__32864;
var G__33405 = count__32865;
var G__33406 = (i__32866 + (1));
seq__32863 = G__33403;
chunk__32864 = G__33404;
count__32865 = G__33405;
i__32866 = G__33406;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32863);
if(temp__5804__auto__){
var seq__32863__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32863__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32863__$1);
var G__33407 = cljs.core.chunk_rest(seq__32863__$1);
var G__33408 = c__5525__auto__;
var G__33409 = cljs.core.count(c__5525__auto__);
var G__33410 = (0);
seq__32863 = G__33407;
chunk__32864 = G__33408;
count__32865 = G__33409;
i__32866 = G__33410;
continue;
} else {
var r = cljs.core.first(seq__32863__$1);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r),cell)){
var to_33424 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["act","to"], null));
if(((typeof to_33424 === 'string') && (cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(r),to_33424)))){
} else {
if(typeof to_33424 === 'string'){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["no screen named \"",to_33424,"\" on router \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"path-str","path-str",259306316).cljs$core$IFn$_invoke$arity$1(r)),"\""].join(''));
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["a screen is named by a str, cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" was set to ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.ty_of_val(to_33424)))].join(''));

}
}
} else {
}


var G__33425 = cljs.core.next(seq__32863__$1);
var G__33426 = null;
var G__33427 = (0);
var G__33428 = (0);
seq__32863 = G__33425;
chunk__32864 = G__33426;
count__32865 = G__33427;
i__32866 = G__33428;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}

break;
case "stack":
var seq__32867 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__32868 = null;
var count__32869 = (0);
var i__32870 = (0);
while(true){
if((i__32870 < count__32869)){
var i = chunk__32868.cljs$core$IIndexed$_nth$arity$2(null,i__32870);
var G__32877_33429 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32878_33430 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32879_33431 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__32877_33429,G__32878_33430,G__32879_33431) : valoric.kernel.gate2.routes.call(null,G__32877_33429,G__32878_33430,G__32879_33431));


var G__33432 = seq__32867;
var G__33433 = chunk__32868;
var G__33434 = count__32869;
var G__33435 = (i__32870 + (1));
seq__32867 = G__33432;
chunk__32868 = G__33433;
count__32869 = G__33434;
i__32870 = G__33435;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32867);
if(temp__5804__auto__){
var seq__32867__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32867__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32867__$1);
var G__33436 = cljs.core.chunk_rest(seq__32867__$1);
var G__33437 = c__5525__auto__;
var G__33438 = cljs.core.count(c__5525__auto__);
var G__33439 = (0);
seq__32867 = G__33436;
chunk__32868 = G__33437;
count__32869 = G__33438;
i__32870 = G__33439;
continue;
} else {
var i = cljs.core.first(seq__32867__$1);
var G__32880_33440 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32881_33441 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32882_33442 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__32880_33440,G__32881_33441,G__32882_33442) : valoric.kernel.gate2.routes.call(null,G__32880_33440,G__32881_33441,G__32882_33442));


var G__33443 = cljs.core.next(seq__32867__$1);
var G__33444 = null;
var G__33445 = (0);
var G__33446 = (0);
seq__32867 = G__33443;
chunk__32868 = G__33444;
count__32869 = G__33445;
i__32870 = G__33446;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "each":
var seq__32883 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__32884 = null;
var count__32885 = (0);
var i__32886 = (0);
while(true){
if((i__32886 < count__32885)){
var i = chunk__32884.cljs$core$IIndexed$_nth$arity$2(null,i__32886);
var G__32893_33447 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32894_33448 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32895_33449 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__32893_33447,G__32894_33448,G__32895_33449) : valoric.kernel.gate2.routes.call(null,G__32893_33447,G__32894_33448,G__32895_33449));


var G__33450 = seq__32883;
var G__33451 = chunk__32884;
var G__33452 = count__32885;
var G__33453 = (i__32886 + (1));
seq__32883 = G__33450;
chunk__32884 = G__33451;
count__32885 = G__33452;
i__32886 = G__33453;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32883);
if(temp__5804__auto__){
var seq__32883__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32883__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32883__$1);
var G__33454 = cljs.core.chunk_rest(seq__32883__$1);
var G__33455 = c__5525__auto__;
var G__33456 = cljs.core.count(c__5525__auto__);
var G__33457 = (0);
seq__32883 = G__33454;
chunk__32884 = G__33455;
count__32885 = G__33456;
i__32886 = G__33457;
continue;
} else {
var i = cljs.core.first(seq__32883__$1);
var G__32896_33458 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32897_33459 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32898_33460 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__32896_33458,G__32897_33459,G__32898_33460) : valoric.kernel.gate2.routes.call(null,G__32896_33458,G__32897_33459,G__32898_33460));


var G__33475 = cljs.core.next(seq__32883__$1);
var G__33476 = null;
var G__33477 = (0);
var G__33478 = (0);
seq__32883 = G__33475;
chunk__32884 = G__33476;
count__32885 = G__33477;
i__32886 = G__33478;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "grid":
var seq__32899 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__32900 = null;
var count__32901 = (0);
var i__32902 = (0);
while(true){
if((i__32902 < count__32901)){
var i = chunk__32900.cljs$core$IIndexed$_nth$arity$2(null,i__32902);
var G__32909_33483 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32910_33484 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32911_33485 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__32909_33483,G__32910_33484,G__32911_33485) : valoric.kernel.gate2.routes.call(null,G__32909_33483,G__32910_33484,G__32911_33485));


var G__33486 = seq__32899;
var G__33487 = chunk__32900;
var G__33488 = count__32901;
var G__33489 = (i__32902 + (1));
seq__32899 = G__33486;
chunk__32900 = G__33487;
count__32901 = G__33488;
i__32902 = G__33489;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32899);
if(temp__5804__auto__){
var seq__32899__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32899__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32899__$1);
var G__33514 = cljs.core.chunk_rest(seq__32899__$1);
var G__33515 = c__5525__auto__;
var G__33516 = cljs.core.count(c__5525__auto__);
var G__33517 = (0);
seq__32899 = G__33514;
chunk__32900 = G__33515;
count__32901 = G__33516;
i__32902 = G__33517;
continue;
} else {
var i = cljs.core.first(seq__32899__$1);
var G__32912_33518 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32913_33519 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32914_33520 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__32912_33518,G__32913_33519,G__32914_33520) : valoric.kernel.gate2.routes.call(null,G__32912_33518,G__32913_33519,G__32914_33520));


var G__33521 = cljs.core.next(seq__32899__$1);
var G__33522 = null;
var G__33523 = (0);
var G__33524 = (0);
seq__32899 = G__33521;
chunk__32900 = G__33522;
count__32901 = G__33523;
i__32902 = G__33524;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "screen":
var seq__32915 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__32916 = null;
var count__32917 = (0);
var i__32918 = (0);
while(true){
if((i__32918 < count__32917)){
var i = chunk__32916.cljs$core$IIndexed$_nth$arity$2(null,i__32918);
var G__32925_33525 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32926_33526 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32927_33527 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__32925_33525,G__32926_33526,G__32927_33527) : valoric.kernel.gate2.routes.call(null,G__32925_33525,G__32926_33526,G__32927_33527));


var G__33528 = seq__32915;
var G__33529 = chunk__32916;
var G__33530 = count__32917;
var G__33531 = (i__32918 + (1));
seq__32915 = G__33528;
chunk__32916 = G__33529;
count__32917 = G__33530;
i__32918 = G__33531;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32915);
if(temp__5804__auto__){
var seq__32915__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32915__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32915__$1);
var G__33532 = cljs.core.chunk_rest(seq__32915__$1);
var G__33533 = c__5525__auto__;
var G__33534 = cljs.core.count(c__5525__auto__);
var G__33535 = (0);
seq__32915 = G__33532;
chunk__32916 = G__33533;
count__32917 = G__33534;
i__32918 = G__33535;
continue;
} else {
var i = cljs.core.first(seq__32915__$1);
var G__32928_33536 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__32929_33537 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__32930_33538 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__32928_33536,G__32929_33537,G__32930_33538) : valoric.kernel.gate2.routes.call(null,G__32928_33536,G__32929_33537,G__32930_33538));


var G__33539 = cljs.core.next(seq__32915__$1);
var G__33540 = null;
var G__33541 = (0);
var G__33542 = (0);
seq__32915 = G__33539;
chunk__32916 = G__33540;
count__32917 = G__33541;
i__32918 = G__33542;
continue;
}
} else {
return null;
}
}
break;
}

break;
default:
return null;

}
});
valoric.kernel.gate2.index = (function valoric$kernel$gate2$index(n,kinds){
if(cljs.core.contains_QMARK_(cljs.core.deref(kinds),cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"id"))){
} else {
cljs.core._vreset_BANG_(kinds,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core._deref(kinds),cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"id"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"k")));
}

var G__32931 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"k");
switch (G__32931) {
case "stack":
case "each":
case "grid":
case "screen":
var seq__32932 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__32933 = null;
var count__32934 = (0);
var i__32935 = (0);
while(true){
if((i__32935 < count__32934)){
var kid = chunk__32933.cljs$core$IIndexed$_nth$arity$2(null,i__32935);
(valoric.kernel.gate2.index.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.index.cljs$core$IFn$_invoke$arity$2(kid,kinds) : valoric.kernel.gate2.index.call(null,kid,kinds));


var G__33544 = seq__32932;
var G__33545 = chunk__32933;
var G__33546 = count__32934;
var G__33547 = (i__32935 + (1));
seq__32932 = G__33544;
chunk__32933 = G__33545;
count__32934 = G__33546;
i__32935 = G__33547;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32932);
if(temp__5804__auto__){
var seq__32932__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32932__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32932__$1);
var G__33548 = cljs.core.chunk_rest(seq__32932__$1);
var G__33549 = c__5525__auto__;
var G__33550 = cljs.core.count(c__5525__auto__);
var G__33551 = (0);
seq__32932 = G__33548;
chunk__32933 = G__33549;
count__32934 = G__33550;
i__32935 = G__33551;
continue;
} else {
var kid = cljs.core.first(seq__32932__$1);
(valoric.kernel.gate2.index.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.index.cljs$core$IFn$_invoke$arity$2(kid,kinds) : valoric.kernel.gate2.index.call(null,kid,kinds));


var G__33552 = cljs.core.next(seq__32932__$1);
var G__33553 = null;
var G__33554 = (0);
var G__33555 = (0);
seq__32932 = G__33552;
chunk__32933 = G__33553;
count__32934 = G__33554;
i__32935 = G__33555;
continue;
}
} else {
return null;
}
}
break;
}

break;
default:
return null;

}
});
valoric.kernel.gate2.index_inside_each_entry = (function valoric$kernel$gate2$index_inside_each_entry(e,in_each,inside){
if(cljs.core.truth_(inside)){
cljs.core._vreset_BANG_(in_each,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core._deref(in_each),cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"id"),true));
} else {
}

return (valoric.kernel.gate2.index_inside_each.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.index_inside_each.cljs$core$IFn$_invoke$arity$3(e,in_each,inside) : valoric.kernel.gate2.index_inside_each.call(null,e,in_each,inside));
});
valoric.kernel.gate2.index_inside_each = (function valoric$kernel$gate2$index_inside_each(n,in_each,inside){
var G__32936 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"k");
switch (G__32936) {
case "stack":
var seq__32937 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__32938 = null;
var count__32939 = (0);
var i__32940 = (0);
while(true){
if((i__32940 < count__32939)){
var kid = chunk__32938.cljs$core$IIndexed$_nth$arity$2(null,i__32940);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__33557 = seq__32937;
var G__33558 = chunk__32938;
var G__33559 = count__32939;
var G__33560 = (i__32940 + (1));
seq__32937 = G__33557;
chunk__32938 = G__33558;
count__32939 = G__33559;
i__32940 = G__33560;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32937);
if(temp__5804__auto__){
var seq__32937__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32937__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32937__$1);
var G__33561 = cljs.core.chunk_rest(seq__32937__$1);
var G__33562 = c__5525__auto__;
var G__33563 = cljs.core.count(c__5525__auto__);
var G__33564 = (0);
seq__32937 = G__33561;
chunk__32938 = G__33562;
count__32939 = G__33563;
i__32940 = G__33564;
continue;
} else {
var kid = cljs.core.first(seq__32937__$1);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__33565 = cljs.core.next(seq__32937__$1);
var G__33566 = null;
var G__33567 = (0);
var G__33568 = (0);
seq__32937 = G__33565;
chunk__32938 = G__33566;
count__32939 = G__33567;
i__32940 = G__33568;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "each":
var seq__32951 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__32952 = null;
var count__32953 = (0);
var i__32954 = (0);
while(true){
if((i__32954 < count__32953)){
var kid = chunk__32952.cljs$core$IIndexed$_nth$arity$2(null,i__32954);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,true);


var G__33569 = seq__32951;
var G__33570 = chunk__32952;
var G__33571 = count__32953;
var G__33572 = (i__32954 + (1));
seq__32951 = G__33569;
chunk__32952 = G__33570;
count__32953 = G__33571;
i__32954 = G__33572;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32951);
if(temp__5804__auto__){
var seq__32951__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32951__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32951__$1);
var G__33573 = cljs.core.chunk_rest(seq__32951__$1);
var G__33574 = c__5525__auto__;
var G__33575 = cljs.core.count(c__5525__auto__);
var G__33576 = (0);
seq__32951 = G__33573;
chunk__32952 = G__33574;
count__32953 = G__33575;
i__32954 = G__33576;
continue;
} else {
var kid = cljs.core.first(seq__32951__$1);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,true);


var G__33577 = cljs.core.next(seq__32951__$1);
var G__33578 = null;
var G__33579 = (0);
var G__33580 = (0);
seq__32951 = G__33577;
chunk__32952 = G__33578;
count__32953 = G__33579;
i__32954 = G__33580;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "grid":
var seq__32955 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__32956 = null;
var count__32957 = (0);
var i__32958 = (0);
while(true){
if((i__32958 < count__32957)){
var kid = chunk__32956.cljs$core$IIndexed$_nth$arity$2(null,i__32958);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__33581 = seq__32955;
var G__33582 = chunk__32956;
var G__33583 = count__32957;
var G__33584 = (i__32958 + (1));
seq__32955 = G__33581;
chunk__32956 = G__33582;
count__32957 = G__33583;
i__32958 = G__33584;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32955);
if(temp__5804__auto__){
var seq__32955__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32955__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32955__$1);
var G__33585 = cljs.core.chunk_rest(seq__32955__$1);
var G__33586 = c__5525__auto__;
var G__33587 = cljs.core.count(c__5525__auto__);
var G__33588 = (0);
seq__32955 = G__33585;
chunk__32956 = G__33586;
count__32957 = G__33587;
i__32958 = G__33588;
continue;
} else {
var kid = cljs.core.first(seq__32955__$1);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__33589 = cljs.core.next(seq__32955__$1);
var G__33590 = null;
var G__33591 = (0);
var G__33592 = (0);
seq__32955 = G__33589;
chunk__32956 = G__33590;
count__32957 = G__33591;
i__32958 = G__33592;
continue;
}
} else {
return null;
}
}
break;
}

break;
case "screen":
var seq__32963 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__32964 = null;
var count__32965 = (0);
var i__32966 = (0);
while(true){
if((i__32966 < count__32965)){
var kid = chunk__32964.cljs$core$IIndexed$_nth$arity$2(null,i__32966);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__33594 = seq__32963;
var G__33595 = chunk__32964;
var G__33596 = count__32965;
var G__33597 = (i__32966 + (1));
seq__32963 = G__33594;
chunk__32964 = G__33595;
count__32965 = G__33596;
i__32966 = G__33597;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32963);
if(temp__5804__auto__){
var seq__32963__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32963__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32963__$1);
var G__33598 = cljs.core.chunk_rest(seq__32963__$1);
var G__33599 = c__5525__auto__;
var G__33600 = cljs.core.count(c__5525__auto__);
var G__33601 = (0);
seq__32963 = G__33598;
chunk__32964 = G__33599;
count__32965 = G__33600;
i__32966 = G__33601;
continue;
} else {
var kid = cljs.core.first(seq__32963__$1);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__33602 = cljs.core.next(seq__32963__$1);
var G__33603 = null;
var G__33604 = (0);
var G__33605 = (0);
seq__32963 = G__33602;
chunk__32964 = G__33603;
count__32965 = G__33604;
i__32966 = G__33605;
continue;
}
} else {
return null;
}
}
break;
}

break;
default:
return null;

}
});
valoric.kernel.gate2.edges = (function valoric$kernel$gate2$edges(es,cell_ty,kinds,in_each){
var writer = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var seq__32972 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(es)));
var chunk__32973 = null;
var count__32974 = (0);
var i__32975 = (0);
while(true){
if((i__32975 < count__32974)){
var i = chunk__32973.cljs$core$IIndexed$_nth$arity$2(null,i__32975);
var e_33607 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(es,i);
var p_33608 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges",i], null);
var dst_33609 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"dst");
if(cljs.core.contains_QMARK_(kinds,dst_33609)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33608,"dst"),["no node named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_33609),"\""].join(''));
}

var src_33610 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"src");
if(clojure.string.starts_with_QMARK_(src_33610,".")){
if(cljs.core.contains_QMARK_(in_each,dst_33609)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33608,"src"),["field source \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_33610),"\" has no enclosing NEach"].join(''));
}
} else {
if(cljs.core.contains_QMARK_(cell_ty,src_33610)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33608,"src"),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_33610),"\""].join(''));
}

var held_33611 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,src_33610);
var f_33612 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"fn");
var vec__32984_33613 = valoric.kernel.gate2.check_fn(f_33612,held_33611);
var ok_33614 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32984_33613,(0),null);
var t_33615 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32984_33613,(1),null);
if(cljs.core.truth_(ok_33614)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33608,"fn"),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(t_33615),", cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_33610),"\" holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held_33611))].join(''));
}

if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(t_33615,valoric.kernel.gate2.slot_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"slot"))))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33608,"slot"),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(f_33612)," yields ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(t_33615)),", slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"slot"))," wants ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.slot_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"slot"))))].join(''));
}
}

var k_33616 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(kinds,dst_33609);
if(valoric.kernel.gate2.owns_slot(k_33616,cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"slot"))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33608,"slot"),["slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"slot"))," belongs to a ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.owner(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"slot")))," node, node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_33609),"\" has kind ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.kind_name(k_33616))].join(''));
}

var seat_33618 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_33609),"\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"slot"))].join('');
if(cljs.core.contains_QMARK_(cljs.core.deref(writer),seat_33618)){
valoric.kernel.gate2.refuse(p_33608,["slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33607,"slot"))," of node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_33609),"\" already has a writer"].join(''));
} else {
}

writer.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(writer.cljs$core$IDeref$_deref$arity$1(null),seat_33618,true));


var G__33619 = seq__32972;
var G__33620 = chunk__32973;
var G__33621 = count__32974;
var G__33622 = (i__32975 + (1));
seq__32972 = G__33619;
chunk__32973 = G__33620;
count__32974 = G__33621;
i__32975 = G__33622;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__32972);
if(temp__5804__auto__){
var seq__32972__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__32972__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__32972__$1);
var G__33623 = cljs.core.chunk_rest(seq__32972__$1);
var G__33624 = c__5525__auto__;
var G__33625 = cljs.core.count(c__5525__auto__);
var G__33626 = (0);
seq__32972 = G__33623;
chunk__32973 = G__33624;
count__32974 = G__33625;
i__32975 = G__33626;
continue;
} else {
var i = cljs.core.first(seq__32972__$1);
var e_33627 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(es,i);
var p_33628 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges",i], null);
var dst_33629 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"dst");
if(cljs.core.contains_QMARK_(kinds,dst_33629)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33628,"dst"),["no node named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_33629),"\""].join(''));
}

var src_33630 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"src");
if(clojure.string.starts_with_QMARK_(src_33630,".")){
if(cljs.core.contains_QMARK_(in_each,dst_33629)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33628,"src"),["field source \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_33630),"\" has no enclosing NEach"].join(''));
}
} else {
if(cljs.core.contains_QMARK_(cell_ty,src_33630)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33628,"src"),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_33630),"\""].join(''));
}

var held_33631 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,src_33630);
var f_33632 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"fn");
var vec__32991_33633 = valoric.kernel.gate2.check_fn(f_33632,held_33631);
var ok_33634 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32991_33633,(0),null);
var t_33635 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32991_33633,(1),null);
if(cljs.core.truth_(ok_33634)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33628,"fn"),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(t_33635),", cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_33630),"\" holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held_33631))].join(''));
}

if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(t_33635,valoric.kernel.gate2.slot_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"slot"))))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33628,"slot"),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(f_33632)," yields ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(t_33635)),", slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"slot"))," wants ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.slot_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"slot"))))].join(''));
}
}

var k_33636 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(kinds,dst_33629);
if(valoric.kernel.gate2.owns_slot(k_33636,cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"slot"))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_33628,"slot"),["slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"slot"))," belongs to a ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.owner(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"slot")))," node, node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_33629),"\" has kind ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.kind_name(k_33636))].join(''));
}

var seat_33637 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_33629),"\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"slot"))].join('');
if(cljs.core.contains_QMARK_(cljs.core.deref(writer),seat_33637)){
valoric.kernel.gate2.refuse(p_33628,["slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_33627,"slot"))," of node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_33629),"\" already has a writer"].join(''));
} else {
}

writer.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(writer.cljs$core$IDeref$_deref$arity$1(null),seat_33637,true));


var G__33638 = cljs.core.next(seq__32972__$1);
var G__33639 = null;
var G__33640 = (0);
var G__33641 = (0);
seq__32972 = G__33638;
chunk__32973 = G__33639;
count__32974 = G__33640;
i__32975 = G__33641;
continue;
}
} else {
return null;
}
}
break;
}
});
valoric.kernel.gate2.graph = (function valoric$kernel$gate2$graph(doc){
var cells = cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"cells");
var cell_ty = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var seq__33007_33642 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cells)));
var chunk__33008_33643 = null;
var count__33009_33644 = (0);
var i__33010_33645 = (0);
while(true){
if((i__33010_33645 < count__33009_33644)){
var i_33646 = chunk__33008_33643.cljs$core$IIndexed$_nth$arity$2(null,i__33010_33645);
var c_33647 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cells,i_33646);
var cid_33648 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33647,"id");
if(cljs.core.contains_QMARK_(cljs.core.deref(cell_ty),cid_33648)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33646], null),"id"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33648),"\" is already declared"].join(''));
} else {
}

if(cljs.core.contains_QMARK_(c_33647,"init")){
var init_33649 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33647,"init");
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(valoric.kernel.gate2.ty_of_val(init_33649),cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33647,"ty")))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33646], null),"init"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33648),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33647,"ty"))),", init holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.ty_of_val(init_33649)))].join(''));
}

valoric.kernel.gate2.check_val(init_33649,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33647,"ty"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33646], null),"init"));
} else {
}

valoric.kernel.gate2.check_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33647,"ty"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33646], null),"ty"));

cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_33648,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33647,"ty")));


var G__33650 = seq__33007_33642;
var G__33651 = chunk__33008_33643;
var G__33652 = count__33009_33644;
var G__33653 = (i__33010_33645 + (1));
seq__33007_33642 = G__33650;
chunk__33008_33643 = G__33651;
count__33009_33644 = G__33652;
i__33010_33645 = G__33653;
continue;
} else {
var temp__5804__auto___33654 = cljs.core.seq(seq__33007_33642);
if(temp__5804__auto___33654){
var seq__33007_33655__$1 = temp__5804__auto___33654;
if(cljs.core.chunked_seq_QMARK_(seq__33007_33655__$1)){
var c__5525__auto___33656 = cljs.core.chunk_first(seq__33007_33655__$1);
var G__33657 = cljs.core.chunk_rest(seq__33007_33655__$1);
var G__33658 = c__5525__auto___33656;
var G__33659 = cljs.core.count(c__5525__auto___33656);
var G__33660 = (0);
seq__33007_33642 = G__33657;
chunk__33008_33643 = G__33658;
count__33009_33644 = G__33659;
i__33010_33645 = G__33660;
continue;
} else {
var i_33661 = cljs.core.first(seq__33007_33655__$1);
var c_33662 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cells,i_33661);
var cid_33663 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33662,"id");
if(cljs.core.contains_QMARK_(cljs.core.deref(cell_ty),cid_33663)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33661], null),"id"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33663),"\" is already declared"].join(''));
} else {
}

if(cljs.core.contains_QMARK_(c_33662,"init")){
var init_33664 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33662,"init");
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(valoric.kernel.gate2.ty_of_val(init_33664),cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33662,"ty")))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33661], null),"init"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33663),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33662,"ty"))),", init holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.ty_of_val(init_33664)))].join(''));
}

valoric.kernel.gate2.check_val(init_33664,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33662,"ty"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33661], null),"init"));
} else {
}

valoric.kernel.gate2.check_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33662,"ty"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33661], null),"ty"));

cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_33663,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33662,"ty")));


var G__33674 = cljs.core.next(seq__33007_33655__$1);
var G__33675 = null;
var G__33676 = (0);
var G__33677 = (0);
seq__33007_33642 = G__33674;
chunk__33008_33643 = G__33675;
count__33009_33644 = G__33676;
i__33010_33645 = G__33677;
continue;
}
} else {
}
}
break;
}

var derived = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var seq__33015_33681 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cells)));
var chunk__33016_33682 = null;
var count__33017_33683 = (0);
var i__33018_33684 = (0);
while(true){
if((i__33018_33684 < count__33017_33683)){
var i_33690 = chunk__33016_33682.cljs$core$IIndexed$_nth$arity$2(null,i__33018_33684);
var c_33691 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cells,i_33690);
if(cljs.core.contains_QMARK_(c_33691,"from")){
var cid_33696 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33691,"id");
derived.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived.cljs$core$IDeref$_deref$arity$1(null),cid_33696,true));

valoric.kernel.gate2.check_no_field(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33691,"from"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33690], null),"from"));

var got_33697 = valoric.kernel.gate2.expr_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33691,"from"),cljs.core.deref(cell_ty),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33690], null),"from"));
if(cljs.core.truth_((function (){var and__5000__auto__ = got_33697;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(valoric.kernel.gate2.eq_ty(got_33697,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33691,"ty")));
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33690], null),"from"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33696),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33691,"ty"))),", expression yields ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(got_33697))].join(''));
} else {
}
} else {
}


var G__33698 = seq__33015_33681;
var G__33699 = chunk__33016_33682;
var G__33700 = count__33017_33683;
var G__33701 = (i__33018_33684 + (1));
seq__33015_33681 = G__33698;
chunk__33016_33682 = G__33699;
count__33017_33683 = G__33700;
i__33018_33684 = G__33701;
continue;
} else {
var temp__5804__auto___33702 = cljs.core.seq(seq__33015_33681);
if(temp__5804__auto___33702){
var seq__33015_33703__$1 = temp__5804__auto___33702;
if(cljs.core.chunked_seq_QMARK_(seq__33015_33703__$1)){
var c__5525__auto___33704 = cljs.core.chunk_first(seq__33015_33703__$1);
var G__33705 = cljs.core.chunk_rest(seq__33015_33703__$1);
var G__33706 = c__5525__auto___33704;
var G__33707 = cljs.core.count(c__5525__auto___33704);
var G__33708 = (0);
seq__33015_33681 = G__33705;
chunk__33016_33682 = G__33706;
count__33017_33683 = G__33707;
i__33018_33684 = G__33708;
continue;
} else {
var i_33709 = cljs.core.first(seq__33015_33703__$1);
var c_33710 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cells,i_33709);
if(cljs.core.contains_QMARK_(c_33710,"from")){
var cid_33711 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33710,"id");
derived.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived.cljs$core$IDeref$_deref$arity$1(null),cid_33711,true));

valoric.kernel.gate2.check_no_field(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33710,"from"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33709], null),"from"));

var got_33712 = valoric.kernel.gate2.expr_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33710,"from"),cljs.core.deref(cell_ty),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33709], null),"from"));
if(cljs.core.truth_((function (){var and__5000__auto__ = got_33712;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(valoric.kernel.gate2.eq_ty(got_33712,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33710,"ty")));
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_33709], null),"from"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33711),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_33710,"ty"))),", expression yields ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(got_33712))].join(''));
} else {
}
} else {
}


var G__33713 = cljs.core.next(seq__33015_33703__$1);
var G__33714 = null;
var G__33715 = (0);
var G__33716 = (0);
seq__33015_33681 = G__33713;
chunk__33016_33682 = G__33714;
count__33017_33683 = G__33715;
i__33018_33684 = G__33716;
continue;
}
} else {
}
}
break;
}

valoric.kernel.gate2.check_cycle(cells);

if(cljs.core.contains_QMARK_(doc,"clock")){
var cid_33717 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"clock");
if(cljs.core.contains_QMARK_(cljs.core.deref(cell_ty),cid_33717)){
} else {
valoric.kernel.gate2.refuse(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["clock"], null),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33717),"\""].join(''));
}

var held_33718 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cell_ty),cid_33717);
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(held_33718,"int"))){
} else {
valoric.kernel.gate2.refuse(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["clock"], null),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_33717),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held_33718)),", the clock wants int"].join(''));
}
} else {
}

var kinds = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var in_each = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
valoric.kernel.gate2.index(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),kinds);

valoric.kernel.gate2.index_inside_each(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),in_each,false);

valoric.kernel.gate2.edges(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"edges"),cljs.core.deref(cell_ty),cljs.core.deref(kinds),cljs.core.deref(in_each));

var out_33719 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
valoric.kernel.gate2.walk_routers(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["root"], null),"root",out_33719,false,false);

var seq__33020_33720 = cljs.core.seq(cljs.core.deref(out_33719));
var chunk__33021_33721 = null;
var count__33022_33722 = (0);
var i__33023_33723 = (0);
while(true){
if((i__33023_33723 < count__33022_33722)){
var r_33724 = chunk__33021_33721.cljs$core$IIndexed$_nth$arity$2(null,i__33023_33723);
var init_33725 = cljs.core.some(((function (seq__33020_33720,chunk__33021_33721,count__33022_33722,i__33023_33723,r_33724,out_33719,kinds,in_each,derived,cells,cell_ty){
return (function (c){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"),new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_33724))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"init");
} else {
return null;
}
});})(seq__33020_33720,chunk__33021_33721,count__33022_33722,i__33023_33723,r_33724,out_33719,kinds,in_each,derived,cells,cell_ty))
,cells);
if(((typeof init_33725 === 'string') && (cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(r_33724),init_33725)))){
} else {
if(typeof init_33725 === 'string'){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(r_33724),"at"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_33724)),"\" opens on \"",init_33725,"\", which is not a screen of this router"].join(''));
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(r_33724),"at"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_33724)),"\" must open on a screen of this router"].join(''));

}
}


var G__33726 = seq__33020_33720;
var G__33727 = chunk__33021_33721;
var G__33728 = count__33022_33722;
var G__33729 = (i__33023_33723 + (1));
seq__33020_33720 = G__33726;
chunk__33021_33721 = G__33727;
count__33022_33722 = G__33728;
i__33023_33723 = G__33729;
continue;
} else {
var temp__5804__auto___33730 = cljs.core.seq(seq__33020_33720);
if(temp__5804__auto___33730){
var seq__33020_33731__$1 = temp__5804__auto___33730;
if(cljs.core.chunked_seq_QMARK_(seq__33020_33731__$1)){
var c__5525__auto___33732 = cljs.core.chunk_first(seq__33020_33731__$1);
var G__33733 = cljs.core.chunk_rest(seq__33020_33731__$1);
var G__33734 = c__5525__auto___33732;
var G__33735 = cljs.core.count(c__5525__auto___33732);
var G__33736 = (0);
seq__33020_33720 = G__33733;
chunk__33021_33721 = G__33734;
count__33022_33722 = G__33735;
i__33023_33723 = G__33736;
continue;
} else {
var r_33737 = cljs.core.first(seq__33020_33731__$1);
var init_33738 = cljs.core.some(((function (seq__33020_33720,chunk__33021_33721,count__33022_33722,i__33023_33723,r_33737,seq__33020_33731__$1,temp__5804__auto___33730,out_33719,kinds,in_each,derived,cells,cell_ty){
return (function (c){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"),new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_33737))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"init");
} else {
return null;
}
});})(seq__33020_33720,chunk__33021_33721,count__33022_33722,i__33023_33723,r_33737,seq__33020_33731__$1,temp__5804__auto___33730,out_33719,kinds,in_each,derived,cells,cell_ty))
,cells);
if(((typeof init_33738 === 'string') && (cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(r_33737),init_33738)))){
} else {
if(typeof init_33738 === 'string'){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(r_33737),"at"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_33737)),"\" opens on \"",init_33738,"\", which is not a screen of this router"].join(''));
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(r_33737),"at"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_33737)),"\" must open on a screen of this router"].join(''));

}
}


var G__33739 = cljs.core.next(seq__33020_33731__$1);
var G__33740 = null;
var G__33741 = (0);
var G__33742 = (0);
seq__33020_33720 = G__33739;
chunk__33021_33721 = G__33740;
count__33022_33722 = G__33741;
i__33023_33723 = G__33742;
continue;
}
} else {
}
}
break;
}

valoric.kernel.gate2.routes(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["root"], null),cljs.core.deref(out_33719));

var seen_33743 = cljs.core.volatile_BANG_(cljs.core.PersistentHashSet.EMPTY);
valoric.kernel.gate2.check_node(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["root"], null),seen_33743,cljs.core.deref(cell_ty),cljs.core.deref(derived));

var v_33744 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"v");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(v_33744,(0))){
} else {
valoric.kernel.gate2.refuse(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["v"], null),["schema version must be 0, found ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_33744)].join(''));
}

return doc;
});
/**
 * Gate 2 — meaning. Over the gate-1-proved document; returns
 *   {:ok true :doc doc} or {:ok false :errors [{:gate :g2 :path [...] :msg ...}]}.
 *   The first refusal in the reference's visit order is returned.
 */
valoric.kernel.gate2.check = (function valoric$kernel$gate2$check(doc){
try{valoric.kernel.gate2.graph(doc);

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),true,new cljs.core.Keyword(null,"doc","doc",1913296891),doc], null);
}catch (e33035){if((e33035 instanceof clojure.lang.ExceptionInfo)){
var e = e33035;
if(cljs.core.truth_(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(cljs.core.ex_data(e)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"errors","errors",-908790718),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.select_keys(cljs.core.ex_data(e),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"msg","msg",-1386103444)], null))], null)], null);
} else {
throw e;
}
} else {
throw e33035;

}
}});

//# sourceMappingURL=valoric.kernel.gate2.js.map
