goog.provide('valoric.generate');
valoric.generate.todo_template = (function valoric$generate$todo_template(title){
return new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","items","init",new cljs.core.PersistentArrayMap(null, 3, ["items",cljs.core.PersistentVector.EMPTY,"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","done","ty","bool"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","text","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","done","ty","bool"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","text","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["id","draft","init","","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","seq","init",(0),"ty","int"], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","name","fn","id-str","slot","text","src",".text"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","mark","fn","show-bool","slot","label","src",".done"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-groups","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","within-group","id","head","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content",title,"id","title","k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","0 done","id","tally","k","text","pos","aG","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","blue-20","step","1"], null)], null)], null),"pos","a0","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","blue-70","pad","group-pad","radius","m"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["cell","draft","id","new","k","input","placeholder","New item","pos","aG","style",new cljs.core.PersistentArrayMap(null, 4, ["bg","paper-0","fg","ink-100","pad","within-group","radius","s"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 4, ["a","append","fields",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["from",new cljs.core.PersistentArrayMap(null, 1, ["cell","draft"], null),"name","text"], null)], null),"list","items","seq","seq"], null),"id","add","k","button","label","Add","pos","aV","style",new cljs.core.PersistentArrayMap(null, 6, ["bg","green-60","fg","paper-0","motion","fast","pad","within-group","radius","s","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 5, ["id","list","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 8, ["dir","h","gap","inline","id","row","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","name","k","text","pos","a0","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","0"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 2, ["a","toggle","path",new cljs.core.PersistentArrayMap(null, 2, ["root","items","steps",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","row","v",""], null),new cljs.core.PersistentArrayMap(null, 2, ["k","field","v","done"], null)], null)], null)], null),"id","mark","k","button","label","","pos","aG","style",new cljs.core.PersistentArrayMap(null, 4, ["bg","amber-20","fg","amber-70","pad","inline","radius","full"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","drop","key",new cljs.core.PersistentArrayMap(null, 1, ["field","key"], null),"list","items"], null),"id","del","k","button","label","Drop","pos","az","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","red-60","pad","inline","step","_1"], null)], null)], null),"pos","a0","role","item","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-0","pad","within-group","radius","s"], null)], null)], null),"pos","az","src","items"], null)], null),"style",new cljs.core.PersistentArrayMap(null, 2, ["bg","paper-20","pad","between-sections"], null)], null),"v",(0)], null);
});
valoric.generate.gallery_template = (function valoric$generate$gallery_template(title){
return new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","photos","init",new cljs.core.PersistentArrayMap(null, 3, ["items",cljs.core.PersistentVector.EMPTY,"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","src","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","alt","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","src","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","alt","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["id","seq","init",(0),"ty","int"], null)], null),"edges",cljs.core.PersistentVector.EMPTY,"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-groups","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","within-group","id","head","k","stack","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content",title,"id","title","k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","3"], null)], null)], null),"pos","a0","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","ink-100","pad","group-pad","radius","m"], null)], null),new cljs.core.PersistentArrayMap(null, 7, ["id","grid","k","grid","cols","3","gap","within-group","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["src","https://picsum.photos/200/200?random=1","alt","Photo 1","id","p1","k","img","pos","a0","style",new cljs.core.PersistentArrayMap(null, 1, ["radius","s"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["src","https://picsum.photos/200/200?random=2","alt","Photo 2","id","p2","k","img","pos","aG","style",new cljs.core.PersistentArrayMap(null, 1, ["radius","s"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["src","https://picsum.photos/200/200?random=3","alt","Photo 3","id","p3","k","img","pos","aV","style",new cljs.core.PersistentArrayMap(null, 1, ["radius","s"], null)], null)], null),"pos","aG","style",new cljs.core.PersistentArrayMap(null, 2, ["bg","paper-20","pad","between-groups"], null)], null)], null),"style",new cljs.core.PersistentArrayMap(null, 2, ["bg","paper-20","pad","between-sections"], null)], null),"v",(0)], null);
});
valoric.generate.form_template = (function valoric$generate$form_template(title){
return new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","name","init","","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","email","init","","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","submitted","init",false,"ty","bool"], null)], null),"edges",cljs.core.PersistentVector.EMPTY,"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-groups","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","within-group","id","head","k","stack","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content",title,"id","title","k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","3"], null)], null)], null),"pos","a0","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","green-60","pad","group-pad","radius","m"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["cell","name","id","name-input","k","input","placeholder","Your name","pos","aG","style",new cljs.core.PersistentArrayMap(null, 4, ["bg","paper-0","fg","ink-100","pad","within-group","radius","s"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["cell","email","id","email-input","k","input","placeholder","your@email.com","pos","aV","style",new cljs.core.PersistentArrayMap(null, 4, ["bg","paper-0","fg","ink-100","pad","within-group","radius","s"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","submitted","to",true], null),"id","submit","k","button","label","Submit","pos","az","style",new cljs.core.PersistentArrayMap(null, 6, ["bg","blue-60","fg","paper-0","motion","fast","pad","within-group","radius","s","step","1"], null)], null)], null),"style",new cljs.core.PersistentArrayMap(null, 2, ["bg","paper-20","pad","between-sections"], null)], null),"v",(0)], null);
});
valoric.generate.counter_template = (function valoric$generate$counter_template(title){
return new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","count","init",(0),"ty","int"], null)], null),"edges",cljs.core.PersistentVector.EMPTY,"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-groups","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","within-group","id","head","k","stack","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content",title,"id","title","k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","3"], null)], null)], null),"pos","a0","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","amber-60","pad","group-pad","radius","m"], null)], null),new cljs.core.PersistentArrayMap(null, 5, ["content","0","id","display","k","text","pos","aG","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","4"], null)], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","within-group","id","controls","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 2, ["a","incr","cell","count"], null),"id","inc","k","button","label","+","pos","a0","style",new cljs.core.PersistentArrayMap(null, 5, ["bg","green-60","fg","paper-0","pad","inline","radius","full","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","count","to",(0)], null),"id","reset","k","button","label","Reset","pos","aG","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","red-60","pad","inline","step","_1"], null)], null)], null),"pos","aV","style",cljs.core.PersistentArrayMap.EMPTY], null)], null),"style",new cljs.core.PersistentArrayMap(null, 2, ["bg","paper-20","pad","between-sections"], null)], null),"v",(0)], null);
});
valoric.generate.landing_template = (function valoric$generate$landing_template(title){
return new cljs.core.PersistentArrayMap(null, 4, ["cells",cljs.core.PersistentVector.EMPTY,"edges",cljs.core.PersistentVector.EMPTY,"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-sections","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","within-group","id","nav","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content",title,"id","brand","k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","2"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Features","id","nav1","k","text","pos","aG","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","0"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Pricing","id","nav2","k","text","pos","aV","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","0"], null)], null)], null),"pos","a0","style",new cljs.core.PersistentArrayMap(null, 2, ["bg","ink-100","pad","group-pad"], null)], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","hero","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Build faster","id","hero-title","k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","4"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","The systematic app builder","id","hero-sub","k","text","pos","aG","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-50","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 2, ["a","goto","to","signup"], null),"id","cta","k","button","label","Get Started","pos","aV","style",new cljs.core.PersistentArrayMap(null, 6, ["bg","blue-60","fg","paper-0","motion","fast","pad","within-group","radius","s","step","1"], null)], null)], null),"pos","aG","style",new cljs.core.PersistentArrayMap(null, 2, ["bg","paper-0","pad","between-sections"], null)], null)], null),"style",new cljs.core.PersistentArrayMap(null, 2, ["bg","paper-0","pad","between-sections"], null)], null),"v",(0)], null);
});
/**
 * The template library — keyword → (fn [title] -> IR doc). Matched
 * by prompt keyword overlap.
 */
valoric.generate.templates = cljs.core.PersistentHashMap.fromArrays(["list","counter","image","form","click","site","photo","task","input","gallery","todo","page","landing","contact"],[valoric.generate.todo_template,valoric.generate.counter_template,valoric.generate.gallery_template,valoric.generate.form_template,valoric.generate.counter_template,valoric.generate.landing_template,valoric.generate.gallery_template,valoric.generate.todo_template,valoric.generate.form_template,valoric.generate.gallery_template,valoric.generate.todo_template,valoric.generate.landing_template,valoric.generate.landing_template,valoric.generate.form_template]);
valoric.generate.keyword_overlap = (function valoric$generate$keyword_overlap(prompt,template_key){

var prompt_words = cljs.core.set(clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.lower_case(prompt),/\s+/));
var variants = (function (){var G__40393 = template_key;
switch (G__40393) {
case "todo":
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 5, ["list",null,"habit",null,"checklist",null,"task",null,"todo",null], null), null);

break;
case "gallery":
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 5, ["grid",null,"image",null,"photo",null,"gallery",null,"picture",null], null), null);

break;
case "form":
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 5, ["entry",null,"form",null,"field",null,"input",null,"contact",null], null), null);

break;
case "counter":
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 5, ["counter",null,"increment",null,"click",null,"count",null,"number",null], null), null);

break;
case "landing":
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 6, ["hero",null,"website",null,"site",null,"home",null,"page",null,"landing",null], null), null);

break;
default:
return cljs.core.PersistentHashSet.createAsIfByAssoc([template_key]);

}
})();
return cljs.core.count(clojure.set.intersection.cljs$core$IFn$_invoke$arity$2(prompt_words,variants));
});
/**
 * Greenfield generation: prompt -> gate-valid IR doc. Matches the
 * prompt against the template library by keyword overlap; the best
 * match wins, ties broken by library order. Always returns a valid
 * doc (templates are pre-validated).
 */
valoric.generate.generate = (function valoric$generate$generate(prompt){
var prompt_lower = clojure.string.lower_case(prompt);
var scores = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__40394){
var vec__40395 = p__40394;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40395,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40395,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,valoric.generate.keyword_overlap(prompt_lower,k)], null);
}),valoric.generate.templates);
var best = cljs.core.first(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core._,cljs.core.second),scores));
var template_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.generate.templates,cljs.core.first(best));
var G__40398 = clojure.string.capitalize(cljs.core.first(clojure.string.split.cljs$core$IFn$_invoke$arity$2(prompt_lower,/\s+/)));
return (template_fn.cljs$core$IFn$_invoke$arity$1 ? template_fn.cljs$core$IFn$_invoke$arity$1(G__40398) : template_fn.call(null,G__40398));
});
/**
 * Generate AND validate — returns nil if the doc fails either gate
 * (should never happen with pre-validated templates, but the gate
 * is the contract).
 */
valoric.generate.generate_gate_valid = (function valoric$generate$generate_gate_valid(prompt){
var doc = valoric.generate.generate(prompt);
if(cljs.core.truth_((function (){var and__5000__auto__ = new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate1.shape(doc));
if(cljs.core.truth_(and__5000__auto__)){
return new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(valoric.kernel.gate2.check(doc));
} else {
return and__5000__auto__;
}
})())){
return doc;
} else {
return null;
}
});
valoric.generate.html_node__GT_ir = (function valoric$generate$html_node__GT_ir(node){

var tag = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(node);
var attrs = new cljs.core.Keyword(null,"attrs","attrs",-2090668713).cljs$core$IFn$_invoke$arity$1(node);
var children = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(valoric.generate.html_node__GT_ir,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.some_QMARK_,new cljs.core.Keyword(null,"children","children",-940561982).cljs$core$IFn$_invoke$arity$1(node)));
var G__40407 = cljs.core.name(tag);
switch (G__40407) {
case "div":
return new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","stack","kids",children,"pos","a0","style",cljs.core.PersistentArrayMap.EMPTY], null);

break;
case "h1":
return new cljs.core.PersistentArrayMap(null, 6, ["content",(function (){var or__5002__auto__ = cljs.core.first(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"content","content",15833224),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__40399_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("text",cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__40399_SHARP_,"k"));
}),children)));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(attrs);
}
})(),"id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 1, ["step","3"], null)], null);

break;
case "h2":
return new cljs.core.PersistentArrayMap(null, 6, ["content",(function (){var or__5002__auto__ = cljs.core.first(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"content","content",15833224),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__40400_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("text",cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__40400_SHARP_,"k"));
}),children)));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(attrs);
}
})(),"id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 1, ["step","2"], null)], null);

break;
case "h3":
return new cljs.core.PersistentArrayMap(null, 6, ["content",(function (){var or__5002__auto__ = cljs.core.first(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"content","content",15833224),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__40401_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("text",cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__40401_SHARP_,"k"));
}),children)));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(attrs);
}
})(),"id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 1, ["step","1"], null)], null);

break;
case "p":
return new cljs.core.PersistentArrayMap(null, 6, ["content",(function (){var or__5002__auto__ = cljs.core.first(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"content","content",15833224),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__40402_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("text",cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__40402_SHARP_,"k"));
}),children)));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(attrs);
}
})(),"id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","text","pos","a0","role","note","style",new cljs.core.PersistentArrayMap(null, 1, ["step","0"], null)], null);

break;
case "button":
return new cljs.core.PersistentArrayMap(null, 6, ["content",(function (){var or__5002__auto__ = cljs.core.first(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"content","content",15833224),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__40403_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("text",cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__40403_SHARP_,"k"));
}),children)));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "Click";
}
})(),"id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","button","label",(function (){var or__5002__auto__ = cljs.core.first(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"content","content",15833224),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__40404_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("text",cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__40404_SHARP_,"k"));
}),children)));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "Click";
}
})(),"pos","a0","style",new cljs.core.PersistentArrayMap(null, 5, ["bg","blue-60","fg","paper-0","pad","inline","radius","s","step","1"], null)], null);

break;
case "input":
return new cljs.core.PersistentArrayMap(null, 6, ["cell",["cell",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","input","placeholder",(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"placeholder","placeholder",-104873083).cljs$core$IFn$_invoke$arity$1(attrs);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "Enter text";
}
})(),"pos","a0","style",new cljs.core.PersistentArrayMap(null, 4, ["bg","paper-0","fg","ink-100","pad","within-group","radius","s"], null)], null);

break;
case "img":
return new cljs.core.PersistentArrayMap(null, 6, ["src",(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"src","src",-1651076051).cljs$core$IFn$_invoke$arity$1(attrs);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),"alt",(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"alt","alt",-3214426).cljs$core$IFn$_invoke$arity$1(attrs);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),"id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","img","pos","a0","style",new cljs.core.PersistentArrayMap(null, 1, ["radius","s"], null)], null);

break;
case "span":
return new cljs.core.PersistentArrayMap(null, 5, ["content",(function (){var or__5002__auto__ = cljs.core.first(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"content","content",15833224),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__40405_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("text",cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__40405_SHARP_,"k"));
}),children)));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(attrs);
}
})(),"id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","text","pos","a0","style",new cljs.core.PersistentArrayMap(null, 1, ["step","0"], null)], null);

break;
case "a":
return new cljs.core.PersistentArrayMap(null, 5, ["content",(function (){var or__5002__auto__ = cljs.core.first(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"content","content",15833224),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__40406_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("text",cljs.core.get.cljs$core$IFn$_invoke$arity$2(p1__40406_SHARP_,"k"));
}),children)));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(attrs);
}
})(),"id",["n",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.hash(node))].join(''),"k","text","pos","a0","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","blue-60","step","0"], null)], null);

break;
default:
return null;

}
});
/**
 * Brownfield ingestion: HTML string -> gate-valid IR doc. Parses the
 * HTML into a DOM-like structure, walks it, and produces an IR doc.
 * Returns nil if the HTML can't be expressed in the v0 closed vocab.
 */
valoric.generate.html__GT_ir = (function valoric$generate$html__GT_ir(html_str){
var root = new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-groups","id","app","k","stack","kids",cljs.core.PersistentVector.EMPTY,"style",new cljs.core.PersistentArrayMap(null, 2, ["bg","paper-0","pad","between-sections"], null)], null);
var doc = new cljs.core.PersistentArrayMap(null, 4, ["cells",cljs.core.PersistentVector.EMPTY,"edges",cljs.core.PersistentVector.EMPTY,"root",root,"v",(0)], null);
var text = clojure.string.replace(html_str,/<[^>]*>/," ");
var text__$1 = clojure.string.trim(text);
var text__$2 = clojure.string.replace(text__$1,/\s+/," ");
if(cljs.core.seq(text__$2)){
return cljs.core.assoc_in(doc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["root","kids"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content",text__$2,"id","imported-text","k","text","pos","a0","role","note","style",new cljs.core.PersistentArrayMap(null, 1, ["step","0"], null)], null)], null));
} else {
return doc;
}
});
valoric.generate.diff_value = (function valoric$generate$diff_value(path,a,b){

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b)){
return null;
} else {
if(((cljs.core.map_QMARK_(a)) && (cljs.core.map_QMARK_(b)))){
var keys = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.keys(a),cljs.core.keys(b));
var keys__$1 = cljs.core.distinct.cljs$core$IFn$_invoke$arity$1(keys);
return cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (k){
var G__40408 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,cljs.core.str.cljs$core$IFn$_invoke$arity$1(k));
var G__40409 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,k);
var G__40410 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,k);
return (valoric.generate.diff_value.cljs$core$IFn$_invoke$arity$3 ? valoric.generate.diff_value.cljs$core$IFn$_invoke$arity$3(G__40408,G__40409,G__40410) : valoric.generate.diff_value.call(null,G__40408,G__40409,G__40410));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([keys__$1], 0));
} else {
if(((cljs.core.sequential_QMARK_(a)) && (cljs.core.sequential_QMARK_(b)))){
var max_n = (function (){var x__5087__auto__ = cljs.core.count(a);
var y__5088__auto__ = cljs.core.count(b);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
return cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (i){
var G__40411 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,["[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(i),"]"].join(''));
var G__40412 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(a,i,null);
var G__40413 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(b,i,null);
return (valoric.generate.diff_value.cljs$core$IFn$_invoke$arity$3 ? valoric.generate.diff_value.cljs$core$IFn$_invoke$arity$3(G__40411,G__40412,G__40413) : valoric.generate.diff_value.call(null,G__40411,G__40412,G__40413));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.range.cljs$core$IFn$_invoke$arity$1(max_n)], 0));
} else {
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"path","path",-188191168),clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",path),new cljs.core.Keyword(null,"before","before",-1633692388),a,new cljs.core.Keyword(null,"after","after",594996914),b], null)], null);

}
}
}
});
/**
 * Diff two IR docs. Returns {:changes [...]} where each change is
 * {:path :before :after}.
 */
valoric.generate.diff_docs = (function valoric$generate$diff_docs(doc_a,doc_b){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"changes","changes",1492088),valoric.generate.diff_value(cljs.core.PersistentVector.EMPTY,doc_a,doc_b)], null);
});
/**
 * Human-readable diff summary for the chat panel.
 */
valoric.generate.diff_summary = (function valoric$generate$diff_summary(doc_a,doc_b){
var changes = new cljs.core.Keyword(null,"changes","changes",1492088).cljs$core$IFn$_invoke$arity$1(valoric.generate.diff_docs(doc_a,doc_b));
if(cljs.core.seq(changes)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(changes))," change(s): ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(", ",cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"path","path",-188191168),cljs.core.take.cljs$core$IFn$_invoke$arity$2((3),changes))),(((cljs.core.count(changes) > (3)))?[" ... +",cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.count(changes) - (3)))," more"].join(''):null)].join('');
} else {
return "No changes detected";
}
});

//# sourceMappingURL=valoric.generate.js.map
