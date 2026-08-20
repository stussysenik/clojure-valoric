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
return cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__38813_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__38813_SHARP_,"name");
}),fs);
});
valoric.kernel.gate2.eq_ty = (function valoric$kernel$gate2$eq_ty(a,b){
if(((typeof a === 'string') && (typeof b === 'string'))){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b);
} else {
if(((cljs.core.map_QMARK_(a)) && (((cljs.core.map_QMARK_(b)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"t"))))))){
var G__38814 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"t");
switch (G__38814) {
case "list":
var G__38815 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"of");
var G__38816 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"of");
return (valoric.kernel.gate2.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.eq_ty.cljs$core$IFn$_invoke$arity$2(G__38815,G__38816) : valoric.kernel.gate2.eq_ty.call(null,G__38815,G__38816));

break;
case "rec":
var fa = valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"fields"));
var fb = valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,"fields"));
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(fa),cljs.core.count(fb))) && (cljs.core.every_QMARK_(cljs.core.true_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$3((function (x,y){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"name"),cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"name"));
if(and__5000__auto____$1){
var G__38817 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"ty");
var G__38818 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(y,"ty");
return (valoric.kernel.gate2.eq_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.eq_ty.cljs$core$IFn$_invoke$arity$2(G__38817,G__38818) : valoric.kernel.gate2.eq_ty.call(null,G__38817,G__38818));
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
var G__38820 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"t");
switch (G__38820) {
case "list":
return new cljs.core.PersistentArrayMap(null, 2, ["t","list","of",cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"of")], null);

break;
case "rec":
return new cljs.core.PersistentArrayMap(null, 2, ["t","rec","fields",cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (f){
return new cljs.core.PersistentArrayMap(null, 2, ["name",cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"k"),"ty",(function (){var G__38821 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"v");
return (valoric.kernel.gate2.ty_of_val.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate2.ty_of_val.cljs$core$IFn$_invoke$arity$1(G__38821) : valoric.kernel.gate2.ty_of_val.call(null,G__38821));
})()], null);
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__38819_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__38819_SHARP_,"k");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(v,"fields")))], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38820)].join('')));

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
var seq__38822 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(items)));
var chunk__38823 = null;
var count__38824 = (0);
var i__38825 = (0);
while(true){
if((i__38825 < count__38824)){
var i = chunk__38823.cljs$core$IIndexed$_nth$arity$2(null,i__38825);
var item_39155 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,i);
var ip_39156 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"items",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var it_39157 = valoric.kernel.gate2.ty_of_val(item_39155);
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(it_39157,elem))){
} else {
valoric.kernel.gate2.refuse(ip_39156,["expected ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(elem)),", found ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(it_39157))].join(''));
}

var k_39159 = valoric.kernel.gate2.item_key(item_39155);
if(cljs.core.truth_(k_39159)){
if(cljs.core.contains_QMARK_(cljs.core.deref(at),k_39159)){
valoric.kernel.gate2.refuse(path,["duplicate key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_39159),"\" at items[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(at),k_39159)),"] and items[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join(''));
} else {
}

at.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(at.cljs$core$IDeref$_deref$arity$1(null),k_39159,i));
} else {
}

(valoric.kernel.gate2.check_val.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.check_val.cljs$core$IFn$_invoke$arity$3(item_39155,elem,ip_39156) : valoric.kernel.gate2.check_val.call(null,item_39155,elem,ip_39156));


var G__39160 = seq__38822;
var G__39161 = chunk__38823;
var G__39162 = count__38824;
var G__39163 = (i__38825 + (1));
seq__38822 = G__39160;
chunk__38823 = G__39161;
count__38824 = G__39162;
i__38825 = G__39163;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38822);
if(temp__5804__auto__){
var seq__38822__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38822__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38822__$1);
var G__39164 = cljs.core.chunk_rest(seq__38822__$1);
var G__39165 = c__5525__auto__;
var G__39166 = cljs.core.count(c__5525__auto__);
var G__39167 = (0);
seq__38822 = G__39164;
chunk__38823 = G__39165;
count__38824 = G__39166;
i__38825 = G__39167;
continue;
} else {
var i = cljs.core.first(seq__38822__$1);
var item_39168 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(items,i);
var ip_39169 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"items",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var it_39170 = valoric.kernel.gate2.ty_of_val(item_39168);
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(it_39170,elem))){
} else {
valoric.kernel.gate2.refuse(ip_39169,["expected ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(elem)),", found ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(it_39170))].join(''));
}

var k_39171 = valoric.kernel.gate2.item_key(item_39168);
if(cljs.core.truth_(k_39171)){
if(cljs.core.contains_QMARK_(cljs.core.deref(at),k_39171)){
valoric.kernel.gate2.refuse(path,["duplicate key \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_39171),"\" at items[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(at),k_39171)),"] and items[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join(''));
} else {
}

at.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(at.cljs$core$IDeref$_deref$arity$1(null),k_39171,i));
} else {
}

(valoric.kernel.gate2.check_val.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.check_val.cljs$core$IFn$_invoke$arity$3(item_39168,elem,ip_39169) : valoric.kernel.gate2.check_val.call(null,item_39168,elem,ip_39169));


var G__39172 = cljs.core.next(seq__38822__$1);
var G__39173 = null;
var G__39174 = (0);
var G__39175 = (0);
seq__38822 = G__39172;
chunk__38823 = G__39173;
count__38824 = G__39174;
i__38825 = G__39175;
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
var G__38826 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"t");
switch (G__38826) {
case "list":
var of = cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"of");
if(((cljs.core.map_QMARK_(of)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(of,"t"),"rec")))){
var kt_39177 = cljs.core.some((function (f){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"name"),"key")){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(f,"ty");
} else {
return null;
}
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(of,"fields"));
if((kt_39177 == null)){
valoric.kernel.gate2.refuse(path,"list elements are records without the reserved field \"key\"");
} else {
}

if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(kt_39177,"str"))){
} else {
valoric.kernel.gate2.refuse(path,["reserved field \"key\" is str, found ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(kt_39177))].join(''));
}
} else {
}

var G__38827 = of;
var G__38828 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
return (valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2(G__38827,G__38828) : valoric.kernel.gate2.check_ty.call(null,G__38827,G__38828));

break;
case "rec":
var seq__38829 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"fields")))));
var chunk__38830 = null;
var count__38831 = (0);
var i__38832 = (0);
while(true){
if((i__38832 < count__38831)){
var i = chunk__38830.cljs$core$IIndexed$_nth$arity$2(null,i__38832);
var f_39178 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"fields")),i);
var G__38837_39179 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_39178,"ty");
var G__38838_39180 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"ty"], 0));
(valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2(G__38837_39179,G__38838_39180) : valoric.kernel.gate2.check_ty.call(null,G__38837_39179,G__38838_39180));


var G__39181 = seq__38829;
var G__39182 = chunk__38830;
var G__39183 = count__38831;
var G__39184 = (i__38832 + (1));
seq__38829 = G__39181;
chunk__38830 = G__39182;
count__38831 = G__39183;
i__38832 = G__39184;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38829);
if(temp__5804__auto__){
var seq__38829__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38829__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38829__$1);
var G__39185 = cljs.core.chunk_rest(seq__38829__$1);
var G__39186 = c__5525__auto__;
var G__39187 = cljs.core.count(c__5525__auto__);
var G__39188 = (0);
seq__38829 = G__39185;
chunk__38830 = G__39186;
count__38831 = G__39187;
i__38832 = G__39188;
continue;
} else {
var i = cljs.core.first(seq__38829__$1);
var f_39189 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.sort_fields(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"fields")),i);
var G__38839_39190 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_39189,"ty");
var G__38840_39191 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"fields",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i,"ty"], 0));
(valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_ty.cljs$core$IFn$_invoke$arity$2(G__38839_39190,G__38840_39191) : valoric.kernel.gate2.check_ty.call(null,G__38839_39190,G__38840_39191));


var G__39192 = cljs.core.next(seq__38829__$1);
var G__39193 = null;
var G__39194 = (0);
var G__39195 = (0);
seq__38829 = G__39192;
chunk__38830 = G__39193;
count__38831 = G__39194;
i__38832 = G__39195;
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38826)].join('')));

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
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__38841_SHARP_){
return ["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__38841_SHARP_),"\""].join('');
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__38842_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__38842_SHARP_,"name");
}),valoric.kernel.gate2.sort_fields(fs))));
});
valoric.kernel.gate2.a_ty = (function valoric$kernel$gate2$a_ty(t){
var G__38843 = t;
switch (G__38843) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38843)].join('')));

}
});
valoric.kernel.gate2.wants = (function valoric$kernel$gate2$wants(f,t){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(f)," wants ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.a_ty(t))," source"].join('');
});
valoric.kernel.gate2.check_fn = (function valoric$kernel$gate2$check_fn(f,inn){
var G__38844 = f;
switch (G__38844) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38844)].join('')));

}
});
valoric.kernel.gate2.expr_ty = (function valoric$kernel$gate2$expr_ty(x,cell_ty,path){
var tag = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.expr_tags,cljs.core.keys(x)));
var G__38845 = tag;
switch (G__38845) {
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
var lt = (function (){var G__38846 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
var G__38847 = cell_ty;
var G__38848 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"l");
return (valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3(G__38846,G__38847,G__38848) : valoric.kernel.gate2.expr_ty.call(null,G__38846,G__38847,G__38848));
})();
var rt = (function (){var G__38849 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
var G__38850 = cell_ty;
var G__38851 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"r");
return (valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3(G__38849,G__38850,G__38851) : valoric.kernel.gate2.expr_ty.call(null,G__38849,G__38850,G__38851));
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
var inn = (function (){var G__38852 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
var G__38853 = cell_ty;
var G__38854 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
return (valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.expr_ty.cljs$core$IFn$_invoke$arity$3(G__38852,G__38853,G__38854) : valoric.kernel.gate2.expr_ty.call(null,G__38852,G__38853,G__38854));
})();
if((inn == null)){
} else {
}

var vec__38855 = valoric.kernel.gate2.check_fn(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"fn"),inn);
var ok = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38855,(0),null);
var t = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38855,(1),null);
if(cljs.core.truth_(ok)){
return t;
} else {
return valoric.kernel.gate2.refuse(path,t);
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38845)].join('')));

}
});
valoric.kernel.gate2.check_no_field = (function valoric$kernel$gate2$check_no_field(x,path){
var tag = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.expr_tags,cljs.core.keys(x)));
var G__38858 = tag;
switch (G__38858) {
case "field":
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"field"),["field source \".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"field")),"\" has no enclosing NEach"].join(''));

break;
case "op":
var G__38859_39200 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
var G__38860_39201 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"l");
(valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2(G__38859_39200,G__38860_39201) : valoric.kernel.gate2.check_no_field.call(null,G__38859_39200,G__38860_39201));

var G__38861 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
var G__38862 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"r");
return (valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2(G__38861,G__38862) : valoric.kernel.gate2.check_no_field.call(null,G__38861,G__38862));

break;
case "fn":
var G__38863 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
var G__38864 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,"of");
return (valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.check_no_field.cljs$core$IFn$_invoke$arity$2(G__38863,G__38864) : valoric.kernel.gate2.check_no_field.call(null,G__38863,G__38864));

break;
default:
return null;

}
});
valoric.kernel.gate2.expr_cells = (function valoric$kernel$gate2$expr_cells(x){
var tag = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(valoric.kernel.gate2.expr_tags,cljs.core.keys(x)));
var G__38865 = tag;
switch (G__38865) {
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
return cljs.core.into.cljs$core$IFn$_invoke$arity$2((function (){var G__38866 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"l");
return (valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1(G__38866) : valoric.kernel.gate2.expr_cells.call(null,G__38866));
})(),(function (){var G__38867 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"r");
return (valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1(G__38867) : valoric.kernel.gate2.expr_cells.call(null,G__38867));
})());

break;
case "fn":
var G__38868 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(x,"of");
return (valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1 ? valoric.kernel.gate2.expr_cells.cljs$core$IFn$_invoke$arity$1(G__38868) : valoric.kernel.gate2.expr_cells.call(null,G__38868));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38865)].join('')));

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
var G__39203 = cljs.core.rest(cs);
cs = G__39203;
continue;
} else {
if(cljs.core.contains_QMARK_(gray__$1,child)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(path__$1,path__$1.indexOf(child)),child);
} else {
var ring = (valoric.kernel.gate2.visit_cycle.cljs$core$IFn$_invoke$arity$4 ? valoric.kernel.gate2.visit_cycle.cljs$core$IFn$_invoke$arity$4(child,deps,gray__$1,path__$1) : valoric.kernel.gate2.visit_cycle.call(null,child,deps,gray__$1,path__$1));
if(cljs.core.truth_(ring)){
return ring;
} else {
var G__39204 = cljs.core.rest(cs);
cs = G__39204;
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
var deps = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function valoric$kernel$gate2$check_cycle_$_iter__38869(s__38870){
return (new cljs.core.LazySeq(null,(function (){
var s__38870__$1 = s__38870;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__38870__$1);
if(temp__5804__auto__){
var s__38870__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__38870__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__38870__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__38872 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__38871 = (0);
while(true){
if((i__38871 < size__5479__auto__)){
var c = cljs.core._nth(c__5478__auto__,i__38871);
if(cljs.core.contains_QMARK_(c,"from")){
cljs.core.chunk_append(b__38872,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"),valoric.kernel.gate2.expr_cells(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"from"))], null));

var G__39205 = (i__38871 + (1));
i__38871 = G__39205;
continue;
} else {
var G__39206 = (i__38871 + (1));
i__38871 = G__39206;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__38872),valoric$kernel$gate2$check_cycle_$_iter__38869(cljs.core.chunk_rest(s__38870__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__38872),null);
}
} else {
var c = cljs.core.first(s__38870__$2);
if(cljs.core.contains_QMARK_(c,"from")){
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"),valoric.kernel.gate2.expr_cells(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"from"))], null),valoric$kernel$gate2$check_cycle_$_iter__38869(cljs.core.rest(s__38870__$2)));
} else {
var G__39207 = cljs.core.rest(s__38870__$2);
s__38870__$1 = G__39207;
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
var seq__38873 = cljs.core.seq(cells);
var chunk__38874 = null;
var count__38875 = (0);
var i__38876 = (0);
while(true){
if((i__38876 < count__38875)){
var c = chunk__38874.cljs$core$IIndexed$_nth$arity$2(null,i__38876);
if(cljs.core.contains_QMARK_(c,"from")){
var cid_39208 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id");
var ring_39209 = valoric.kernel.gate2.visit_cycle(cid_39208,deps,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentVector.EMPTY);
if(cljs.core.truth_(ring_39209)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",valoric.kernel.gate2.cell_index(cid_39208,cells)], null),"from"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39208),"\" would form a cycle: ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(" -> ",ring_39209)].join(''));
} else {
}
} else {
}


var G__39210 = seq__38873;
var G__39211 = chunk__38874;
var G__39212 = count__38875;
var G__39213 = (i__38876 + (1));
seq__38873 = G__39210;
chunk__38874 = G__39211;
count__38875 = G__39212;
i__38876 = G__39213;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38873);
if(temp__5804__auto__){
var seq__38873__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38873__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38873__$1);
var G__39214 = cljs.core.chunk_rest(seq__38873__$1);
var G__39215 = c__5525__auto__;
var G__39216 = cljs.core.count(c__5525__auto__);
var G__39217 = (0);
seq__38873 = G__39214;
chunk__38874 = G__39215;
count__38875 = G__39216;
i__38876 = G__39217;
continue;
} else {
var c = cljs.core.first(seq__38873__$1);
if(cljs.core.contains_QMARK_(c,"from")){
var cid_39218 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id");
var ring_39219 = valoric.kernel.gate2.visit_cycle(cid_39218,deps,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentVector.EMPTY);
if(cljs.core.truth_(ring_39219)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",valoric.kernel.gate2.cell_index(cid_39218,cells)], null),"from"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39218),"\" would form a cycle: ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(" -> ",ring_39219)].join(''));
} else {
}
} else {
}


var G__39223 = cljs.core.next(seq__38873__$1);
var G__39224 = null;
var G__39225 = (0);
var G__39226 = (0);
seq__38873 = G__39223;
chunk__38874 = G__39224;
count__38875 = G__39225;
i__38876 = G__39226;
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
var G__38877 = s;
switch (G__38877) {
case "text":
return "text";

break;
case "label":
return "button";

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38877)].join('')));

}
});
valoric.kernel.gate2.owns_slot = (function valoric$kernel$gate2$owns_slot(k,s){
var G__38878 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,s], null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["text","text"], null),G__38878)){
return true;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["button","label"], null),G__38878)){
return true;
} else {
return false;

}
}
});
valoric.kernel.gate2.kind_name = (function valoric$kernel$gate2$kind_name(k){
var G__38879 = k;
switch (G__38879) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38879)].join('')));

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
var G__38880 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,"a");
switch (G__38880) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38880)].join('')));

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

var G__38881 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"a");
switch (G__38881) {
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
var seq__38882 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"))));
var chunk__38883 = null;
var count__38884 = (0);
var i__38885 = (0);
while(true){
if((i__38885 < count__38884)){
var i = chunk__38883.cljs$core$IIndexed$_nth$arity$2(null,i__38885);
var f_39232 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"),i);
var fname_39233 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_39232,"name");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fname_39233,"key")){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"name"], 0)),"the key is issued by append, never authored");
} else {
}

var want_39234 = valoric.kernel.gate2.field_ty(fs,fname_39233);
if((want_39234 == null)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"name"], 0)),["field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname_39233),"\" is absent, the record carries ",valoric.kernel.gate2.field_names(fs)].join(''));
} else {
}

var got_39235 = valoric.kernel.gate2.expr_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_39232,"from"),cell_ty,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"from"], 0)));
if(cljs.core.truth_((function (){var and__5000__auto__ = got_39235;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(valoric.kernel.gate2.eq_ty(got_39235,want_39234));
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"from"], 0)),["field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname_39233),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(want_39234)),", the operand holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(got_39235))].join(''));
} else {
}


var G__39236 = seq__38882;
var G__39237 = chunk__38883;
var G__39238 = count__38884;
var G__39239 = (i__38885 + (1));
seq__38882 = G__39236;
chunk__38883 = G__39237;
count__38884 = G__39238;
i__38885 = G__39239;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38882);
if(temp__5804__auto__){
var seq__38882__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38882__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38882__$1);
var G__39240 = cljs.core.chunk_rest(seq__38882__$1);
var G__39241 = c__5525__auto__;
var G__39242 = cljs.core.count(c__5525__auto__);
var G__39243 = (0);
seq__38882 = G__39240;
chunk__38883 = G__39241;
count__38884 = G__39242;
i__38885 = G__39243;
continue;
} else {
var i = cljs.core.first(seq__38882__$1);
var f_39244 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(act,"fields"),i);
var fname_39245 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_39244,"name");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fname_39245,"key")){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"name"], 0)),"the key is issued by append, never authored");
} else {
}

var want_39246 = valoric.kernel.gate2.field_ty(fs,fname_39245);
if((want_39246 == null)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"name"], 0)),["field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname_39245),"\" is absent, the record carries ",valoric.kernel.gate2.field_names(fs)].join(''));
} else {
}

var got_39247 = valoric.kernel.gate2.expr_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(f_39244,"from"),cell_ty,cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"from"], 0)));
if(cljs.core.truth_((function (){var and__5000__auto__ = got_39247;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(valoric.kernel.gate2.eq_ty(got_39247,want_39246));
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["fields",i,"from"], 0)),["field \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fname_39245),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(want_39246)),", the operand holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(got_39247))].join(''));
} else {
}


var G__39248 = cljs.core.next(seq__38882__$1);
var G__39249 = null;
var G__39250 = (0);
var G__39251 = (0);
seq__38882 = G__39248;
chunk__38883 = G__39249;
count__38884 = G__39250;
i__38885 = G__39251;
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

var fheld_39252 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,fc);
if(((cljs.core.map_QMARK_(fheld_39252)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(fheld_39252,"t"),"list")))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["from"], 0)),["move needs a list source, \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fc),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(fheld_39252))].join(''));
}

var theld = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,tc);
if(((cljs.core.map_QMARK_(theld)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(theld,"t"),"list")))){
return null;
} else {
return valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["move needs a list destination, \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(tc),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(theld))].join(''));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38881)].join('')));

}
});
valoric.kernel.gate2.path_ty = (function valoric$kernel$gate2$path_ty(t,steps){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (cur,s){
if((cur == null)){
return cljs.core.reduced(null);
} else {
var G__38886 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(s,"k");
switch (G__38886) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38886)].join('')));

}
}
}),t,steps);
});
valoric.kernel.gate2.applies = (function valoric$kernel$gate2$applies(k,s,path){
if(cljs.core.contains_QMARK_(s,"fg")){
var G__38887_39254 = k;
switch (G__38887_39254) {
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
var G__38888_39256 = k;
switch (G__38888_39256) {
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
var G__38889 = k;
switch (G__38889) {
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
var seq__38890 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"))));
var chunk__38891 = null;
var count__38892 = (0);
var i__38893 = (0);
while(true){
if((i__38893 < count__38892)){
var i = chunk__38891.cljs$core$IIndexed$_nth$arity$2(null,i__38893);
var G__38904_39259 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"),i);
var G__38905_39260 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__38906_39261 = seen;
var G__38907_39262 = cell_ty;
var G__38908_39263 = derived;
(valoric.kernel.gate2.check_entry.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.gate2.check_entry.cljs$core$IFn$_invoke$arity$5(G__38904_39259,G__38905_39260,G__38906_39261,G__38907_39262,G__38908_39263) : valoric.kernel.gate2.check_entry.call(null,G__38904_39259,G__38905_39260,G__38906_39261,G__38907_39262,G__38908_39263));


var G__39264 = seq__38890;
var G__39265 = chunk__38891;
var G__39266 = count__38892;
var G__39267 = (i__38893 + (1));
seq__38890 = G__39264;
chunk__38891 = G__39265;
count__38892 = G__39266;
i__38893 = G__39267;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38890);
if(temp__5804__auto__){
var seq__38890__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38890__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38890__$1);
var G__39268 = cljs.core.chunk_rest(seq__38890__$1);
var G__39269 = c__5525__auto__;
var G__39270 = cljs.core.count(c__5525__auto__);
var G__39271 = (0);
seq__38890 = G__39268;
chunk__38891 = G__39269;
count__38892 = G__39270;
i__38893 = G__39271;
continue;
} else {
var i = cljs.core.first(seq__38890__$1);
var G__38909_39272 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"),i);
var G__38910_39273 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__38911_39274 = seen;
var G__38912_39275 = cell_ty;
var G__38913_39276 = derived;
(valoric.kernel.gate2.check_entry.cljs$core$IFn$_invoke$arity$5 ? valoric.kernel.gate2.check_entry.cljs$core$IFn$_invoke$arity$5(G__38909_39272,G__38910_39273,G__38911_39274,G__38912_39275,G__38913_39276) : valoric.kernel.gate2.check_entry.call(null,G__38909_39272,G__38910_39273,G__38911_39274,G__38912_39275,G__38913_39276));


var G__39277 = cljs.core.next(seq__38890__$1);
var G__39278 = null;
var G__39279 = (0);
var G__39280 = (0);
seq__38890 = G__39277;
chunk__38891 = G__39278;
count__38892 = G__39279;
i__38893 = G__39280;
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
var G__38914_39281 = k;
switch (G__38914_39281) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38914_39281)].join('')));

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
var G__38915_39283 = k;
switch (G__38915_39283) {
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__38915_39283)].join('')));

}

if(cljs.core.contains_QMARK_(e,"style")){
return valoric.kernel.gate2.applies(k,cljs.core.get.cljs$core$IFn$_invoke$arity$2(e,"style"),path);
} else {
return null;
}
});
valoric.kernel.gate2.walk_routers = (function valoric$kernel$gate2$walk_routers(k,path,path_str,out,in_router,in_each){
var G__38917 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"k");
switch (G__38917) {
case "screen":
if(cljs.core.truth_(in_router)){
valoric.kernel.gate2.refuse(path,"a router cannot stand inside another router");
} else {
}

if(cljs.core.truth_(in_each)){
valoric.kernel.gate2.refuse(path,"a router cannot stand inside a repeater");
} else {
}

cljs.core._vreset_BANG_(out,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core._deref(out),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"at","at",1476951349),cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"at"),new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"path-str","path-str",259306316),path_str,new cljs.core.Keyword(null,"kids","kids",1156670771),cljs.core.set(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__38916_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__38916_SHARP_,"id");
}),cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids")))], null)));

var seq__38918 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__38919 = null;
var count__38920 = (0);
var i__38921 = (0);
while(true){
if((i__38921 < count__38920)){
var i = chunk__38919.cljs$core$IIndexed$_nth$arity$2(null,i__38921);
var G__38934_39286 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__38935_39287 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__38936_39288 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__38937_39289 = out;
var G__38938_39290 = true;
var G__38939_39291 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__38934_39286,G__38935_39287,G__38936_39288,G__38937_39289,G__38938_39290,G__38939_39291) : valoric.kernel.gate2.walk_routers.call(null,G__38934_39286,G__38935_39287,G__38936_39288,G__38937_39289,G__38938_39290,G__38939_39291));


var G__39292 = seq__38918;
var G__39293 = chunk__38919;
var G__39294 = count__38920;
var G__39295 = (i__38921 + (1));
seq__38918 = G__39292;
chunk__38919 = G__39293;
count__38920 = G__39294;
i__38921 = G__39295;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38918);
if(temp__5804__auto__){
var seq__38918__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38918__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38918__$1);
var G__39296 = cljs.core.chunk_rest(seq__38918__$1);
var G__39297 = c__5525__auto__;
var G__39298 = cljs.core.count(c__5525__auto__);
var G__39299 = (0);
seq__38918 = G__39296;
chunk__38919 = G__39297;
count__38920 = G__39298;
i__38921 = G__39299;
continue;
} else {
var i = cljs.core.first(seq__38918__$1);
var G__38940_39300 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__38941_39301 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__38942_39302 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__38943_39303 = out;
var G__38944_39304 = true;
var G__38945_39305 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__38940_39300,G__38941_39301,G__38942_39302,G__38943_39303,G__38944_39304,G__38945_39305) : valoric.kernel.gate2.walk_routers.call(null,G__38940_39300,G__38941_39301,G__38942_39302,G__38943_39303,G__38944_39304,G__38945_39305));


var G__39306 = cljs.core.next(seq__38918__$1);
var G__39307 = null;
var G__39308 = (0);
var G__39309 = (0);
seq__38918 = G__39306;
chunk__38919 = G__39307;
count__38920 = G__39308;
i__38921 = G__39309;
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
var seq__38946 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__38947 = null;
var count__38948 = (0);
var i__38949 = (0);
while(true){
if((i__38949 < count__38948)){
var i = chunk__38947.cljs$core$IIndexed$_nth$arity$2(null,i__38949);
var G__38962_39310 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__38963_39311 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__38964_39312 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__38965_39313 = out;
var G__38966_39314 = in_router;
var G__38967_39315 = true;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__38962_39310,G__38963_39311,G__38964_39312,G__38965_39313,G__38966_39314,G__38967_39315) : valoric.kernel.gate2.walk_routers.call(null,G__38962_39310,G__38963_39311,G__38964_39312,G__38965_39313,G__38966_39314,G__38967_39315));


var G__39316 = seq__38946;
var G__39317 = chunk__38947;
var G__39318 = count__38948;
var G__39319 = (i__38949 + (1));
seq__38946 = G__39316;
chunk__38947 = G__39317;
count__38948 = G__39318;
i__38949 = G__39319;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38946);
if(temp__5804__auto__){
var seq__38946__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38946__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38946__$1);
var G__39320 = cljs.core.chunk_rest(seq__38946__$1);
var G__39321 = c__5525__auto__;
var G__39322 = cljs.core.count(c__5525__auto__);
var G__39323 = (0);
seq__38946 = G__39320;
chunk__38947 = G__39321;
count__38948 = G__39322;
i__38949 = G__39323;
continue;
} else {
var i = cljs.core.first(seq__38946__$1);
var G__38968_39324 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__38969_39325 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__38970_39326 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__38971_39327 = out;
var G__38972_39328 = in_router;
var G__38973_39329 = true;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__38968_39324,G__38969_39325,G__38970_39326,G__38971_39327,G__38972_39328,G__38973_39329) : valoric.kernel.gate2.walk_routers.call(null,G__38968_39324,G__38969_39325,G__38970_39326,G__38971_39327,G__38972_39328,G__38973_39329));


var G__39330 = cljs.core.next(seq__38946__$1);
var G__39331 = null;
var G__39332 = (0);
var G__39333 = (0);
seq__38946 = G__39330;
chunk__38947 = G__39331;
count__38948 = G__39332;
i__38949 = G__39333;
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
var seq__38974 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__38975 = null;
var count__38976 = (0);
var i__38977 = (0);
while(true){
if((i__38977 < count__38976)){
var i = chunk__38975.cljs$core$IIndexed$_nth$arity$2(null,i__38977);
var G__38990_39334 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__38991_39335 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__38992_39336 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__38993_39337 = out;
var G__38994_39338 = in_router;
var G__38995_39339 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__38990_39334,G__38991_39335,G__38992_39336,G__38993_39337,G__38994_39338,G__38995_39339) : valoric.kernel.gate2.walk_routers.call(null,G__38990_39334,G__38991_39335,G__38992_39336,G__38993_39337,G__38994_39338,G__38995_39339));


var G__39340 = seq__38974;
var G__39341 = chunk__38975;
var G__39342 = count__38976;
var G__39343 = (i__38977 + (1));
seq__38974 = G__39340;
chunk__38975 = G__39341;
count__38976 = G__39342;
i__38977 = G__39343;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__38974);
if(temp__5804__auto__){
var seq__38974__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__38974__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__38974__$1);
var G__39344 = cljs.core.chunk_rest(seq__38974__$1);
var G__39345 = c__5525__auto__;
var G__39346 = cljs.core.count(c__5525__auto__);
var G__39347 = (0);
seq__38974 = G__39344;
chunk__38975 = G__39345;
count__38976 = G__39346;
i__38977 = G__39347;
continue;
} else {
var i = cljs.core.first(seq__38974__$1);
var G__38996_39348 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__38997_39349 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__38998_39350 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__38999_39351 = out;
var G__39000_39352 = in_router;
var G__39001_39353 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__38996_39348,G__38997_39349,G__38998_39350,G__38999_39351,G__39000_39352,G__39001_39353) : valoric.kernel.gate2.walk_routers.call(null,G__38996_39348,G__38997_39349,G__38998_39350,G__38999_39351,G__39000_39352,G__39001_39353));


var G__39354 = cljs.core.next(seq__38974__$1);
var G__39355 = null;
var G__39356 = (0);
var G__39357 = (0);
seq__38974 = G__39354;
chunk__38975 = G__39355;
count__38976 = G__39356;
i__38977 = G__39357;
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
var seq__39002 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__39003 = null;
var count__39004 = (0);
var i__39005 = (0);
while(true){
if((i__39005 < count__39004)){
var i = chunk__39003.cljs$core$IIndexed$_nth$arity$2(null,i__39005);
var G__39018_39358 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39019_39359 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39020_39360 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__39021_39361 = out;
var G__39022_39362 = in_router;
var G__39023_39363 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__39018_39358,G__39019_39359,G__39020_39360,G__39021_39361,G__39022_39362,G__39023_39363) : valoric.kernel.gate2.walk_routers.call(null,G__39018_39358,G__39019_39359,G__39020_39360,G__39021_39361,G__39022_39362,G__39023_39363));


var G__39364 = seq__39002;
var G__39365 = chunk__39003;
var G__39366 = count__39004;
var G__39367 = (i__39005 + (1));
seq__39002 = G__39364;
chunk__39003 = G__39365;
count__39004 = G__39366;
i__39005 = G__39367;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39002);
if(temp__5804__auto__){
var seq__39002__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39002__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39002__$1);
var G__39368 = cljs.core.chunk_rest(seq__39002__$1);
var G__39369 = c__5525__auto__;
var G__39370 = cljs.core.count(c__5525__auto__);
var G__39371 = (0);
seq__39002 = G__39368;
chunk__39003 = G__39369;
count__39004 = G__39370;
i__39005 = G__39371;
continue;
} else {
var i = cljs.core.first(seq__39002__$1);
var G__39024_39372 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39025_39373 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39026_39374 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_str),".kids[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join('');
var G__39027_39375 = out;
var G__39028_39376 = in_router;
var G__39029_39377 = in_each;
(valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6 ? valoric.kernel.gate2.walk_routers.cljs$core$IFn$_invoke$arity$6(G__39024_39372,G__39025_39373,G__39026_39374,G__39027_39375,G__39028_39376,G__39029_39377) : valoric.kernel.gate2.walk_routers.call(null,G__39024_39372,G__39025_39373,G__39026_39374,G__39027_39375,G__39028_39376,G__39029_39377));


var G__39378 = cljs.core.next(seq__39002__$1);
var G__39379 = null;
var G__39380 = (0);
var G__39381 = (0);
seq__39002 = G__39378;
chunk__39003 = G__39379;
count__39004 = G__39380;
i__39005 = G__39381;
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
var G__39030 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"k");
switch (G__39030) {
case "button":
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["act","a"], null)),"set")){
var cell = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["act","cell"], null));
var seq__39031 = cljs.core.seq(rs);
var chunk__39032 = null;
var count__39033 = (0);
var i__39034 = (0);
while(true){
if((i__39034 < count__39033)){
var r = chunk__39032.cljs$core$IIndexed$_nth$arity$2(null,i__39034);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r),cell)){
var to_39383 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["act","to"], null));
if(((typeof to_39383 === 'string') && (cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(r),to_39383)))){
} else {
if(typeof to_39383 === 'string'){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["no screen named \"",to_39383,"\" on router \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"path-str","path-str",259306316).cljs$core$IFn$_invoke$arity$1(r)),"\""].join(''));
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["a screen is named by a str, cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" was set to ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.ty_of_val(to_39383)))].join(''));

}
}
} else {
}


var G__39384 = seq__39031;
var G__39385 = chunk__39032;
var G__39386 = count__39033;
var G__39387 = (i__39034 + (1));
seq__39031 = G__39384;
chunk__39032 = G__39385;
count__39033 = G__39386;
i__39034 = G__39387;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39031);
if(temp__5804__auto__){
var seq__39031__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39031__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39031__$1);
var G__39388 = cljs.core.chunk_rest(seq__39031__$1);
var G__39389 = c__5525__auto__;
var G__39390 = cljs.core.count(c__5525__auto__);
var G__39391 = (0);
seq__39031 = G__39388;
chunk__39032 = G__39389;
count__39033 = G__39390;
i__39034 = G__39391;
continue;
} else {
var r = cljs.core.first(seq__39031__$1);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r),cell)){
var to_39392 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(k,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["act","to"], null));
if(((typeof to_39392 === 'string') && (cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(r),to_39392)))){
} else {
if(typeof to_39392 === 'string'){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["no screen named \"",to_39392,"\" on router \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"path-str","path-str",259306316).cljs$core$IFn$_invoke$arity$1(r)),"\""].join(''));
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"act",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["to"], 0)),["a screen is named by a str, cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell),"\" was set to ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.ty_of_val(to_39392)))].join(''));

}
}
} else {
}


var G__39393 = cljs.core.next(seq__39031__$1);
var G__39394 = null;
var G__39395 = (0);
var G__39396 = (0);
seq__39031 = G__39393;
chunk__39032 = G__39394;
count__39033 = G__39395;
i__39034 = G__39396;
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
var seq__39035 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__39036 = null;
var count__39037 = (0);
var i__39038 = (0);
while(true){
if((i__39038 < count__39037)){
var i = chunk__39036.cljs$core$IIndexed$_nth$arity$2(null,i__39038);
var G__39045_39397 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39046_39398 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39047_39399 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__39045_39397,G__39046_39398,G__39047_39399) : valoric.kernel.gate2.routes.call(null,G__39045_39397,G__39046_39398,G__39047_39399));


var G__39400 = seq__39035;
var G__39401 = chunk__39036;
var G__39402 = count__39037;
var G__39403 = (i__39038 + (1));
seq__39035 = G__39400;
chunk__39036 = G__39401;
count__39037 = G__39402;
i__39038 = G__39403;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39035);
if(temp__5804__auto__){
var seq__39035__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39035__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39035__$1);
var G__39404 = cljs.core.chunk_rest(seq__39035__$1);
var G__39405 = c__5525__auto__;
var G__39406 = cljs.core.count(c__5525__auto__);
var G__39407 = (0);
seq__39035 = G__39404;
chunk__39036 = G__39405;
count__39037 = G__39406;
i__39038 = G__39407;
continue;
} else {
var i = cljs.core.first(seq__39035__$1);
var G__39048_39408 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39049_39409 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39050_39410 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__39048_39408,G__39049_39409,G__39050_39410) : valoric.kernel.gate2.routes.call(null,G__39048_39408,G__39049_39409,G__39050_39410));


var G__39411 = cljs.core.next(seq__39035__$1);
var G__39412 = null;
var G__39413 = (0);
var G__39414 = (0);
seq__39035 = G__39411;
chunk__39036 = G__39412;
count__39037 = G__39413;
i__39038 = G__39414;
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
var seq__39051 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__39052 = null;
var count__39053 = (0);
var i__39054 = (0);
while(true){
if((i__39054 < count__39053)){
var i = chunk__39052.cljs$core$IIndexed$_nth$arity$2(null,i__39054);
var G__39061_39415 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39062_39416 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39063_39417 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__39061_39415,G__39062_39416,G__39063_39417) : valoric.kernel.gate2.routes.call(null,G__39061_39415,G__39062_39416,G__39063_39417));


var G__39418 = seq__39051;
var G__39419 = chunk__39052;
var G__39420 = count__39053;
var G__39421 = (i__39054 + (1));
seq__39051 = G__39418;
chunk__39052 = G__39419;
count__39053 = G__39420;
i__39054 = G__39421;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39051);
if(temp__5804__auto__){
var seq__39051__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39051__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39051__$1);
var G__39422 = cljs.core.chunk_rest(seq__39051__$1);
var G__39423 = c__5525__auto__;
var G__39424 = cljs.core.count(c__5525__auto__);
var G__39425 = (0);
seq__39051 = G__39422;
chunk__39052 = G__39423;
count__39053 = G__39424;
i__39054 = G__39425;
continue;
} else {
var i = cljs.core.first(seq__39051__$1);
var G__39064_39426 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39065_39427 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39066_39428 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__39064_39426,G__39065_39427,G__39066_39428) : valoric.kernel.gate2.routes.call(null,G__39064_39426,G__39065_39427,G__39066_39428));


var G__39429 = cljs.core.next(seq__39051__$1);
var G__39430 = null;
var G__39431 = (0);
var G__39432 = (0);
seq__39051 = G__39429;
chunk__39052 = G__39430;
count__39053 = G__39431;
i__39054 = G__39432;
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
var seq__39067 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__39068 = null;
var count__39069 = (0);
var i__39070 = (0);
while(true){
if((i__39070 < count__39069)){
var i = chunk__39068.cljs$core$IIndexed$_nth$arity$2(null,i__39070);
var G__39077_39433 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39078_39434 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39079_39435 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__39077_39433,G__39078_39434,G__39079_39435) : valoric.kernel.gate2.routes.call(null,G__39077_39433,G__39078_39434,G__39079_39435));


var G__39436 = seq__39067;
var G__39437 = chunk__39068;
var G__39438 = count__39069;
var G__39439 = (i__39070 + (1));
seq__39067 = G__39436;
chunk__39068 = G__39437;
count__39069 = G__39438;
i__39070 = G__39439;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39067);
if(temp__5804__auto__){
var seq__39067__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39067__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39067__$1);
var G__39440 = cljs.core.chunk_rest(seq__39067__$1);
var G__39441 = c__5525__auto__;
var G__39442 = cljs.core.count(c__5525__auto__);
var G__39443 = (0);
seq__39067 = G__39440;
chunk__39068 = G__39441;
count__39069 = G__39442;
i__39070 = G__39443;
continue;
} else {
var i = cljs.core.first(seq__39067__$1);
var G__39080_39444 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39081_39445 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39082_39446 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__39080_39444,G__39081_39445,G__39082_39446) : valoric.kernel.gate2.routes.call(null,G__39080_39444,G__39081_39445,G__39082_39446));


var G__39447 = cljs.core.next(seq__39067__$1);
var G__39448 = null;
var G__39449 = (0);
var G__39450 = (0);
seq__39067 = G__39447;
chunk__39068 = G__39448;
count__39069 = G__39449;
i__39070 = G__39450;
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
var seq__39083 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"))));
var chunk__39084 = null;
var count__39085 = (0);
var i__39086 = (0);
while(true){
if((i__39086 < count__39085)){
var i = chunk__39084.cljs$core$IIndexed$_nth$arity$2(null,i__39086);
var G__39093_39451 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39094_39452 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39095_39453 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__39093_39451,G__39094_39452,G__39095_39453) : valoric.kernel.gate2.routes.call(null,G__39093_39451,G__39094_39452,G__39095_39453));


var G__39454 = seq__39083;
var G__39455 = chunk__39084;
var G__39456 = count__39085;
var G__39457 = (i__39086 + (1));
seq__39083 = G__39454;
chunk__39084 = G__39455;
count__39085 = G__39456;
i__39086 = G__39457;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39083);
if(temp__5804__auto__){
var seq__39083__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39083__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39083__$1);
var G__39458 = cljs.core.chunk_rest(seq__39083__$1);
var G__39459 = c__5525__auto__;
var G__39460 = cljs.core.count(c__5525__auto__);
var G__39461 = (0);
seq__39083 = G__39458;
chunk__39084 = G__39459;
count__39085 = G__39460;
i__39086 = G__39461;
continue;
} else {
var i = cljs.core.first(seq__39083__$1);
var G__39096_39462 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(k,"kids"),i);
var G__39097_39463 = cljs.core.conj.cljs$core$IFn$_invoke$arity$variadic(path,"kids",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));
var G__39098_39464 = rs;
(valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3 ? valoric.kernel.gate2.routes.cljs$core$IFn$_invoke$arity$3(G__39096_39462,G__39097_39463,G__39098_39464) : valoric.kernel.gate2.routes.call(null,G__39096_39462,G__39097_39463,G__39098_39464));


var G__39465 = cljs.core.next(seq__39083__$1);
var G__39466 = null;
var G__39467 = (0);
var G__39468 = (0);
seq__39083 = G__39465;
chunk__39084 = G__39466;
count__39085 = G__39467;
i__39086 = G__39468;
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

var G__39099 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"k");
switch (G__39099) {
case "stack":
case "each":
case "grid":
case "screen":
var seq__39100 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__39101 = null;
var count__39102 = (0);
var i__39103 = (0);
while(true){
if((i__39103 < count__39102)){
var kid = chunk__39101.cljs$core$IIndexed$_nth$arity$2(null,i__39103);
(valoric.kernel.gate2.index.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.index.cljs$core$IFn$_invoke$arity$2(kid,kinds) : valoric.kernel.gate2.index.call(null,kid,kinds));


var G__39470 = seq__39100;
var G__39471 = chunk__39101;
var G__39472 = count__39102;
var G__39473 = (i__39103 + (1));
seq__39100 = G__39470;
chunk__39101 = G__39471;
count__39102 = G__39472;
i__39103 = G__39473;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39100);
if(temp__5804__auto__){
var seq__39100__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39100__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39100__$1);
var G__39474 = cljs.core.chunk_rest(seq__39100__$1);
var G__39475 = c__5525__auto__;
var G__39476 = cljs.core.count(c__5525__auto__);
var G__39477 = (0);
seq__39100 = G__39474;
chunk__39101 = G__39475;
count__39102 = G__39476;
i__39103 = G__39477;
continue;
} else {
var kid = cljs.core.first(seq__39100__$1);
(valoric.kernel.gate2.index.cljs$core$IFn$_invoke$arity$2 ? valoric.kernel.gate2.index.cljs$core$IFn$_invoke$arity$2(kid,kinds) : valoric.kernel.gate2.index.call(null,kid,kinds));


var G__39478 = cljs.core.next(seq__39100__$1);
var G__39479 = null;
var G__39480 = (0);
var G__39481 = (0);
seq__39100 = G__39478;
chunk__39101 = G__39479;
count__39102 = G__39480;
i__39103 = G__39481;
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
var G__39104 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"k");
switch (G__39104) {
case "stack":
var seq__39105 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__39106 = null;
var count__39107 = (0);
var i__39108 = (0);
while(true){
if((i__39108 < count__39107)){
var kid = chunk__39106.cljs$core$IIndexed$_nth$arity$2(null,i__39108);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__39483 = seq__39105;
var G__39484 = chunk__39106;
var G__39485 = count__39107;
var G__39486 = (i__39108 + (1));
seq__39105 = G__39483;
chunk__39106 = G__39484;
count__39107 = G__39485;
i__39108 = G__39486;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39105);
if(temp__5804__auto__){
var seq__39105__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39105__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39105__$1);
var G__39487 = cljs.core.chunk_rest(seq__39105__$1);
var G__39488 = c__5525__auto__;
var G__39489 = cljs.core.count(c__5525__auto__);
var G__39490 = (0);
seq__39105 = G__39487;
chunk__39106 = G__39488;
count__39107 = G__39489;
i__39108 = G__39490;
continue;
} else {
var kid = cljs.core.first(seq__39105__$1);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__39491 = cljs.core.next(seq__39105__$1);
var G__39492 = null;
var G__39493 = (0);
var G__39494 = (0);
seq__39105 = G__39491;
chunk__39106 = G__39492;
count__39107 = G__39493;
i__39108 = G__39494;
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
var seq__39109 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__39110 = null;
var count__39111 = (0);
var i__39112 = (0);
while(true){
if((i__39112 < count__39111)){
var kid = chunk__39110.cljs$core$IIndexed$_nth$arity$2(null,i__39112);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,true);


var G__39495 = seq__39109;
var G__39496 = chunk__39110;
var G__39497 = count__39111;
var G__39498 = (i__39112 + (1));
seq__39109 = G__39495;
chunk__39110 = G__39496;
count__39111 = G__39497;
i__39112 = G__39498;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39109);
if(temp__5804__auto__){
var seq__39109__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39109__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39109__$1);
var G__39499 = cljs.core.chunk_rest(seq__39109__$1);
var G__39500 = c__5525__auto__;
var G__39501 = cljs.core.count(c__5525__auto__);
var G__39502 = (0);
seq__39109 = G__39499;
chunk__39110 = G__39500;
count__39111 = G__39501;
i__39112 = G__39502;
continue;
} else {
var kid = cljs.core.first(seq__39109__$1);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,true);


var G__39503 = cljs.core.next(seq__39109__$1);
var G__39504 = null;
var G__39505 = (0);
var G__39506 = (0);
seq__39109 = G__39503;
chunk__39110 = G__39504;
count__39111 = G__39505;
i__39112 = G__39506;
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
var seq__39113 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__39114 = null;
var count__39115 = (0);
var i__39116 = (0);
while(true){
if((i__39116 < count__39115)){
var kid = chunk__39114.cljs$core$IIndexed$_nth$arity$2(null,i__39116);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__39507 = seq__39113;
var G__39508 = chunk__39114;
var G__39509 = count__39115;
var G__39510 = (i__39116 + (1));
seq__39113 = G__39507;
chunk__39114 = G__39508;
count__39115 = G__39509;
i__39116 = G__39510;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39113);
if(temp__5804__auto__){
var seq__39113__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39113__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39113__$1);
var G__39511 = cljs.core.chunk_rest(seq__39113__$1);
var G__39512 = c__5525__auto__;
var G__39513 = cljs.core.count(c__5525__auto__);
var G__39514 = (0);
seq__39113 = G__39511;
chunk__39114 = G__39512;
count__39115 = G__39513;
i__39116 = G__39514;
continue;
} else {
var kid = cljs.core.first(seq__39113__$1);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__39515 = cljs.core.next(seq__39113__$1);
var G__39516 = null;
var G__39517 = (0);
var G__39518 = (0);
seq__39113 = G__39515;
chunk__39114 = G__39516;
count__39115 = G__39517;
i__39116 = G__39518;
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
var seq__39117 = cljs.core.seq(cljs.core.get.cljs$core$IFn$_invoke$arity$2(n,"kids"));
var chunk__39118 = null;
var count__39119 = (0);
var i__39120 = (0);
while(true){
if((i__39120 < count__39119)){
var kid = chunk__39118.cljs$core$IIndexed$_nth$arity$2(null,i__39120);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__39519 = seq__39117;
var G__39520 = chunk__39118;
var G__39521 = count__39119;
var G__39522 = (i__39120 + (1));
seq__39117 = G__39519;
chunk__39118 = G__39520;
count__39119 = G__39521;
i__39120 = G__39522;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39117);
if(temp__5804__auto__){
var seq__39117__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39117__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39117__$1);
var G__39523 = cljs.core.chunk_rest(seq__39117__$1);
var G__39524 = c__5525__auto__;
var G__39525 = cljs.core.count(c__5525__auto__);
var G__39526 = (0);
seq__39117 = G__39523;
chunk__39118 = G__39524;
count__39119 = G__39525;
i__39120 = G__39526;
continue;
} else {
var kid = cljs.core.first(seq__39117__$1);
valoric.kernel.gate2.index_inside_each_entry(kid,in_each,inside);


var G__39527 = cljs.core.next(seq__39117__$1);
var G__39528 = null;
var G__39529 = (0);
var G__39530 = (0);
seq__39117 = G__39527;
chunk__39118 = G__39528;
count__39119 = G__39529;
i__39120 = G__39530;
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
var seq__39121 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(es)));
var chunk__39122 = null;
var count__39123 = (0);
var i__39124 = (0);
while(true){
if((i__39124 < count__39123)){
var i = chunk__39122.cljs$core$IIndexed$_nth$arity$2(null,i__39124);
var e_39531 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(es,i);
var p_39532 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges",i], null);
var dst_39533 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"dst");
if(cljs.core.contains_QMARK_(kinds,dst_39533)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39532,"dst"),["no node named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_39533),"\""].join(''));
}

var src_39534 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"src");
if(clojure.string.starts_with_QMARK_(src_39534,".")){
if(cljs.core.contains_QMARK_(in_each,dst_39533)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39532,"src"),["field source \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_39534),"\" has no enclosing NEach"].join(''));
}
} else {
if(cljs.core.contains_QMARK_(cell_ty,src_39534)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39532,"src"),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_39534),"\""].join(''));
}

var held_39535 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,src_39534);
var f_39536 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"fn");
var vec__39131_39537 = valoric.kernel.gate2.check_fn(f_39536,held_39535);
var ok_39538 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39131_39537,(0),null);
var t_39539 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39131_39537,(1),null);
if(cljs.core.truth_(ok_39538)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39532,"fn"),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(t_39539),", cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_39534),"\" holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held_39535))].join(''));
}

if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(t_39539,valoric.kernel.gate2.slot_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"slot"))))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39532,"slot"),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(f_39536)," yields ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(t_39539)),", slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"slot"))," wants ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.slot_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"slot"))))].join(''));
}
}

var k_39540 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(kinds,dst_39533);
if(valoric.kernel.gate2.owns_slot(k_39540,cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"slot"))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39532,"slot"),["slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"slot"))," belongs to a ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.owner(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"slot")))," node, node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_39533),"\" has kind ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.kind_name(k_39540))].join(''));
}

var seat_39541 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_39533),"\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"slot"))].join('');
if(cljs.core.contains_QMARK_(cljs.core.deref(writer),seat_39541)){
valoric.kernel.gate2.refuse(p_39532,["slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39531,"slot"))," of node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_39533),"\" already has a writer"].join(''));
} else {
}

writer.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(writer.cljs$core$IDeref$_deref$arity$1(null),seat_39541,true));


var G__39542 = seq__39121;
var G__39543 = chunk__39122;
var G__39544 = count__39123;
var G__39545 = (i__39124 + (1));
seq__39121 = G__39542;
chunk__39122 = G__39543;
count__39123 = G__39544;
i__39124 = G__39545;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__39121);
if(temp__5804__auto__){
var seq__39121__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39121__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__39121__$1);
var G__39546 = cljs.core.chunk_rest(seq__39121__$1);
var G__39547 = c__5525__auto__;
var G__39548 = cljs.core.count(c__5525__auto__);
var G__39549 = (0);
seq__39121 = G__39546;
chunk__39122 = G__39547;
count__39123 = G__39548;
i__39124 = G__39549;
continue;
} else {
var i = cljs.core.first(seq__39121__$1);
var e_39550 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(es,i);
var p_39551 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["edges",i], null);
var dst_39552 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"dst");
if(cljs.core.contains_QMARK_(kinds,dst_39552)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39551,"dst"),["no node named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_39552),"\""].join(''));
}

var src_39553 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"src");
if(clojure.string.starts_with_QMARK_(src_39553,".")){
if(cljs.core.contains_QMARK_(in_each,dst_39552)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39551,"src"),["field source \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_39553),"\" has no enclosing NEach"].join(''));
}
} else {
if(cljs.core.contains_QMARK_(cell_ty,src_39553)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39551,"src"),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_39553),"\""].join(''));
}

var held_39554 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cell_ty,src_39553);
var f_39555 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"fn");
var vec__39134_39556 = valoric.kernel.gate2.check_fn(f_39555,held_39554);
var ok_39557 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39134_39556,(0),null);
var t_39558 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39134_39556,(1),null);
if(cljs.core.truth_(ok_39557)){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39551,"fn"),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(t_39558),", cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(src_39553),"\" holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held_39554))].join(''));
}

if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(t_39558,valoric.kernel.gate2.slot_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"slot"))))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39551,"slot"),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(f_39555)," yields ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(t_39558)),", slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"slot"))," wants ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.slot_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"slot"))))].join(''));
}
}

var k_39559 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(kinds,dst_39552);
if(valoric.kernel.gate2.owns_slot(k_39559,cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"slot"))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p_39551,"slot"),["slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"slot"))," belongs to a ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.owner(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"slot")))," node, node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_39552),"\" has kind ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.kind_name(k_39559))].join(''));
}

var seat_39560 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_39552),"\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"slot"))].join('');
if(cljs.core.contains_QMARK_(cljs.core.deref(writer),seat_39560)){
valoric.kernel.gate2.refuse(p_39551,["slot ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(e_39550,"slot"))," of node \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(dst_39552),"\" already has a writer"].join(''));
} else {
}

writer.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(writer.cljs$core$IDeref$_deref$arity$1(null),seat_39560,true));


var G__39561 = cljs.core.next(seq__39121__$1);
var G__39562 = null;
var G__39563 = (0);
var G__39564 = (0);
seq__39121 = G__39561;
chunk__39122 = G__39562;
count__39123 = G__39563;
i__39124 = G__39564;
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
var seq__39137_39565 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cells)));
var chunk__39138_39566 = null;
var count__39139_39567 = (0);
var i__39140_39568 = (0);
while(true){
if((i__39140_39568 < count__39139_39567)){
var i_39569 = chunk__39138_39566.cljs$core$IIndexed$_nth$arity$2(null,i__39140_39568);
var c_39570 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cells,i_39569);
var cid_39571 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39570,"id");
if(cljs.core.contains_QMARK_(cljs.core.deref(cell_ty),cid_39571)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39569], null),"id"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39571),"\" is already declared"].join(''));
} else {
}

if(cljs.core.contains_QMARK_(c_39570,"init")){
var init_39572 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39570,"init");
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(valoric.kernel.gate2.ty_of_val(init_39572),cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39570,"ty")))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39569], null),"init"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39571),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39570,"ty"))),", init holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.ty_of_val(init_39572)))].join(''));
}

valoric.kernel.gate2.check_val(init_39572,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39570,"ty"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39569], null),"init"));
} else {
}

valoric.kernel.gate2.check_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39570,"ty"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39569], null),"ty"));

cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_39571,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39570,"ty")));


var G__39573 = seq__39137_39565;
var G__39574 = chunk__39138_39566;
var G__39575 = count__39139_39567;
var G__39576 = (i__39140_39568 + (1));
seq__39137_39565 = G__39573;
chunk__39138_39566 = G__39574;
count__39139_39567 = G__39575;
i__39140_39568 = G__39576;
continue;
} else {
var temp__5804__auto___39577 = cljs.core.seq(seq__39137_39565);
if(temp__5804__auto___39577){
var seq__39137_39578__$1 = temp__5804__auto___39577;
if(cljs.core.chunked_seq_QMARK_(seq__39137_39578__$1)){
var c__5525__auto___39579 = cljs.core.chunk_first(seq__39137_39578__$1);
var G__39580 = cljs.core.chunk_rest(seq__39137_39578__$1);
var G__39581 = c__5525__auto___39579;
var G__39582 = cljs.core.count(c__5525__auto___39579);
var G__39583 = (0);
seq__39137_39565 = G__39580;
chunk__39138_39566 = G__39581;
count__39139_39567 = G__39582;
i__39140_39568 = G__39583;
continue;
} else {
var i_39584 = cljs.core.first(seq__39137_39578__$1);
var c_39585 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cells,i_39584);
var cid_39586 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39585,"id");
if(cljs.core.contains_QMARK_(cljs.core.deref(cell_ty),cid_39586)){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39584], null),"id"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39586),"\" is already declared"].join(''));
} else {
}

if(cljs.core.contains_QMARK_(c_39585,"init")){
var init_39587 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39585,"init");
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(valoric.kernel.gate2.ty_of_val(init_39587),cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39585,"ty")))){
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39584], null),"init"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39586),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39585,"ty"))),", init holds ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(valoric.kernel.gate2.ty_of_val(init_39587)))].join(''));
}

valoric.kernel.gate2.check_val(init_39587,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39585,"ty"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39584], null),"init"));
} else {
}

valoric.kernel.gate2.check_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39585,"ty"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39584], null),"ty"));

cell_ty.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cell_ty.cljs$core$IDeref$_deref$arity$1(null),cid_39586,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39585,"ty")));


var G__39588 = cljs.core.next(seq__39137_39578__$1);
var G__39589 = null;
var G__39590 = (0);
var G__39591 = (0);
seq__39137_39565 = G__39588;
chunk__39138_39566 = G__39589;
count__39139_39567 = G__39590;
i__39140_39568 = G__39591;
continue;
}
} else {
}
}
break;
}

var derived = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var seq__39141_39592 = cljs.core.seq(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cells)));
var chunk__39142_39593 = null;
var count__39143_39594 = (0);
var i__39144_39595 = (0);
while(true){
if((i__39144_39595 < count__39143_39594)){
var i_39596 = chunk__39142_39593.cljs$core$IIndexed$_nth$arity$2(null,i__39144_39595);
var c_39597 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cells,i_39596);
if(cljs.core.contains_QMARK_(c_39597,"from")){
var cid_39598 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39597,"id");
derived.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived.cljs$core$IDeref$_deref$arity$1(null),cid_39598,true));

valoric.kernel.gate2.check_no_field(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39597,"from"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39596], null),"from"));

var got_39599 = valoric.kernel.gate2.expr_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39597,"from"),cljs.core.deref(cell_ty),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39596], null),"from"));
if(cljs.core.truth_((function (){var and__5000__auto__ = got_39599;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(valoric.kernel.gate2.eq_ty(got_39599,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39597,"ty")));
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39596], null),"from"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39598),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39597,"ty"))),", expression yields ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(got_39599))].join(''));
} else {
}
} else {
}


var G__39600 = seq__39141_39592;
var G__39601 = chunk__39142_39593;
var G__39602 = count__39143_39594;
var G__39603 = (i__39144_39595 + (1));
seq__39141_39592 = G__39600;
chunk__39142_39593 = G__39601;
count__39143_39594 = G__39602;
i__39144_39595 = G__39603;
continue;
} else {
var temp__5804__auto___39604 = cljs.core.seq(seq__39141_39592);
if(temp__5804__auto___39604){
var seq__39141_39605__$1 = temp__5804__auto___39604;
if(cljs.core.chunked_seq_QMARK_(seq__39141_39605__$1)){
var c__5525__auto___39606 = cljs.core.chunk_first(seq__39141_39605__$1);
var G__39607 = cljs.core.chunk_rest(seq__39141_39605__$1);
var G__39608 = c__5525__auto___39606;
var G__39609 = cljs.core.count(c__5525__auto___39606);
var G__39610 = (0);
seq__39141_39592 = G__39607;
chunk__39142_39593 = G__39608;
count__39143_39594 = G__39609;
i__39144_39595 = G__39610;
continue;
} else {
var i_39611 = cljs.core.first(seq__39141_39605__$1);
var c_39612 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(cells,i_39611);
if(cljs.core.contains_QMARK_(c_39612,"from")){
var cid_39613 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39612,"id");
derived.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(derived.cljs$core$IDeref$_deref$arity$1(null),cid_39613,true));

valoric.kernel.gate2.check_no_field(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39612,"from"),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39611], null),"from"));

var got_39614 = valoric.kernel.gate2.expr_ty(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39612,"from"),cljs.core.deref(cell_ty),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39611], null),"from"));
if(cljs.core.truth_((function (){var and__5000__auto__ = got_39614;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(valoric.kernel.gate2.eq_ty(got_39614,cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39612,"ty")));
} else {
return and__5000__auto__;
}
})())){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cells",i_39611], null),"from"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39613),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c_39612,"ty"))),", expression yields ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(got_39614))].join(''));
} else {
}
} else {
}


var G__39615 = cljs.core.next(seq__39141_39605__$1);
var G__39616 = null;
var G__39617 = (0);
var G__39618 = (0);
seq__39141_39592 = G__39615;
chunk__39142_39593 = G__39616;
count__39143_39594 = G__39617;
i__39144_39595 = G__39618;
continue;
}
} else {
}
}
break;
}

valoric.kernel.gate2.check_cycle(cells);

if(cljs.core.contains_QMARK_(doc,"clock")){
var cid_39619 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"clock");
if(cljs.core.contains_QMARK_(cljs.core.deref(cell_ty),cid_39619)){
} else {
valoric.kernel.gate2.refuse(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["clock"], null),["no cell named \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39619),"\""].join(''));
}

var held_39620 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cell_ty),cid_39619);
if(cljs.core.truth_(valoric.kernel.gate2.eq_ty(held_39620,"int"))){
} else {
valoric.kernel.gate2.refuse(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["clock"], null),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cid_39619),"\" is ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.ty_name(held_39620)),", the clock wants int"].join(''));
}
} else {
}

var kinds = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
var in_each = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
valoric.kernel.gate2.index(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),kinds);

valoric.kernel.gate2.index_inside_each(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),in_each,false);

valoric.kernel.gate2.edges(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"edges"),cljs.core.deref(cell_ty),cljs.core.deref(kinds),cljs.core.deref(in_each));

var out_39621 = cljs.core.volatile_BANG_(cljs.core.PersistentVector.EMPTY);
valoric.kernel.gate2.walk_routers(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["root"], null),"root",out_39621,false,false);

var seq__39145_39622 = cljs.core.seq(cljs.core.deref(out_39621));
var chunk__39146_39623 = null;
var count__39147_39624 = (0);
var i__39148_39625 = (0);
while(true){
if((i__39148_39625 < count__39147_39624)){
var r_39626 = chunk__39146_39623.cljs$core$IIndexed$_nth$arity$2(null,i__39148_39625);
var init_39627 = cljs.core.some(((function (seq__39145_39622,chunk__39146_39623,count__39147_39624,i__39148_39625,r_39626,out_39621,kinds,in_each,derived,cells,cell_ty){
return (function (c){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"),new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_39626))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"init");
} else {
return null;
}
});})(seq__39145_39622,chunk__39146_39623,count__39147_39624,i__39148_39625,r_39626,out_39621,kinds,in_each,derived,cells,cell_ty))
,cells);
if(((typeof init_39627 === 'string') && (cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(r_39626),init_39627)))){
} else {
if(typeof init_39627 === 'string'){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(r_39626),"at"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_39626)),"\" opens on \"",init_39627,"\", which is not a screen of this router"].join(''));
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(r_39626),"at"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_39626)),"\" must open on a screen of this router"].join(''));

}
}


var G__39628 = seq__39145_39622;
var G__39629 = chunk__39146_39623;
var G__39630 = count__39147_39624;
var G__39631 = (i__39148_39625 + (1));
seq__39145_39622 = G__39628;
chunk__39146_39623 = G__39629;
count__39147_39624 = G__39630;
i__39148_39625 = G__39631;
continue;
} else {
var temp__5804__auto___39632 = cljs.core.seq(seq__39145_39622);
if(temp__5804__auto___39632){
var seq__39145_39633__$1 = temp__5804__auto___39632;
if(cljs.core.chunked_seq_QMARK_(seq__39145_39633__$1)){
var c__5525__auto___39634 = cljs.core.chunk_first(seq__39145_39633__$1);
var G__39635 = cljs.core.chunk_rest(seq__39145_39633__$1);
var G__39636 = c__5525__auto___39634;
var G__39637 = cljs.core.count(c__5525__auto___39634);
var G__39638 = (0);
seq__39145_39622 = G__39635;
chunk__39146_39623 = G__39636;
count__39147_39624 = G__39637;
i__39148_39625 = G__39638;
continue;
} else {
var r_39639 = cljs.core.first(seq__39145_39633__$1);
var init_39640 = cljs.core.some(((function (seq__39145_39622,chunk__39146_39623,count__39147_39624,i__39148_39625,r_39639,seq__39145_39633__$1,temp__5804__auto___39632,out_39621,kinds,in_each,derived,cells,cell_ty){
return (function (c){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"id"),new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_39639))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(c,"init");
} else {
return null;
}
});})(seq__39145_39622,chunk__39146_39623,count__39147_39624,i__39148_39625,r_39639,seq__39145_39633__$1,temp__5804__auto___39632,out_39621,kinds,in_each,derived,cells,cell_ty))
,cells);
if(((typeof init_39640 === 'string') && (cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"kids","kids",1156670771).cljs$core$IFn$_invoke$arity$1(r_39639),init_39640)))){
} else {
if(typeof init_39640 === 'string'){
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(r_39639),"at"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_39639)),"\" opens on \"",init_39640,"\", which is not a screen of this router"].join(''));
} else {
valoric.kernel.gate2.refuse(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(r_39639),"at"),["cell \"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(r_39639)),"\" must open on a screen of this router"].join(''));

}
}


var G__39641 = cljs.core.next(seq__39145_39633__$1);
var G__39642 = null;
var G__39643 = (0);
var G__39644 = (0);
seq__39145_39622 = G__39641;
chunk__39146_39623 = G__39642;
count__39147_39624 = G__39643;
i__39148_39625 = G__39644;
continue;
}
} else {
}
}
break;
}

valoric.kernel.gate2.routes(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["root"], null),cljs.core.deref(out_39621));

var seen_39645 = cljs.core.volatile_BANG_(cljs.core.PersistentHashSet.EMPTY);
valoric.kernel.gate2.check_node(cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"root"),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["root"], null),seen_39645,cljs.core.deref(cell_ty),cljs.core.deref(derived));

var v_39646 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(doc,"v");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(v_39646,(0))){
} else {
valoric.kernel.gate2.refuse(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["v"], null),["schema version must be 0, found ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_39646)].join(''));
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
}catch (e39149){if((e39149 instanceof cljs.core.ExceptionInfo)){
var e = e39149;
if(cljs.core.truth_(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(cljs.core.ex_data(e)))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"errors","errors",-908790718),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.select_keys(cljs.core.ex_data(e),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"gate","gate",818072149),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.Keyword(null,"msg","msg",-1386103444)], null))], null)], null);
} else {
throw e;
}
} else {
throw e39149;

}
}});

//# sourceMappingURL=valoric.kernel.gate2.js.map
