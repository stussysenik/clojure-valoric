goog.provide('valoric.ds');
valoric.ds.tokens_file = "ds/tokens.edn";
valoric.ds.tokens = (function valoric$ds$tokens(){
return cljs.core.PersistentHashMap.fromArrays(["blue","track","space","ink","semantic","workbench","paper","elevation","measure","radius","stroke","green","red","type","amber","hairline","focus-ring","motion","grid-dot","weight"],[new cljs.core.PersistentArrayMap(null, 6, ["10","#EDF5FF","20","#DCEBFF","40","#7FC0FF","60","#0D82F5","70","#0A66C2","80","#084C91"], null),new cljs.core.PersistentArrayMap(null, 3, ["flat","0em","tight","-0.01em","wide","0.08em"], null),new cljs.core.PersistentArrayMap(null, 8, ["between-groups",(16),"between-sections",(32),"group-pad",(12),"inline",(4),"micro",(2),"page",(64),"unit",(8),"within-group",(8)], null),new cljs.core.PersistentArrayMap(null, 4, ["100","#141414","30","#BDBDBD","50","#8C8C8C","70","#575757"], null),cljs.core.PersistentHashMap.fromArrays(["grammar","text-muted","refusal-soft","alive-soft","refusal","grammar-soft","focus","grammar-border","surface-raised","surface-desk","text-secondary","hairline","golem-soft","golem","text-primary","alive"],["blue-60","ink-50","red-10","green-10","red-60","blue-10","blue-40","blue-40","paper-0","paper-20","ink-70","paper-40","amber-10","amber-60","ink-100","green-60"]),cljs.core.PersistentHashMap.fromArrays(["margin","timeline","slot","toolbar","side-dock","status-bar","bezel","stage-min","ctl","popover","row","gutter","modes","preview","page","frame","rail","panel-title-row"],[new cljs.core.PersistentArrayMap(null, 2, ["page",(24),"panel",(8)], null),new cljs.core.PersistentArrayMap(null, 2, ["max",(320),"min",(96)], null),new cljs.core.PersistentArrayMap(null, 3, ["default",(192),"max",(320),"min",(96)], null),(40),new cljs.core.PersistentArrayMap(null, 3, ["default",(240),"max",(360),"min",(200)], null),(24),new cljs.core.PersistentArrayMap(null, 4, ["band",(2),"desktop",new cljs.core.PersistentArrayMap(null, 2, ["color","#CFCFCF","radius",(2)], null),"phone",new cljs.core.PersistentArrayMap(null, 2, ["color","#141414","radius",(12)], null),"tablet",new cljs.core.PersistentArrayMap(null, 2, ["color","#8C8C8C","radius",(8)], null)], null),(480),(24),(280),(24),(24),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["design","logic","motion"], null),(192),new cljs.core.PersistentArrayMap(null, 3, ["design",new cljs.core.PersistentArrayMap(null, 3, ["panel1",(240),"panel2",(240),"toolbar",(40)], null),"logic",new cljs.core.PersistentArrayMap(null, 3, ["panel1",(240),"panel2",(240),"toolbar",(40)], null),"motion",new cljs.core.PersistentArrayMap(null, 3, ["panel1",(240),"panel2",(240),"toolbar",(40)], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["desktop",new cljs.core.PersistentArrayMap(null, 2, ["h",(900),"w",(1440)], null),"phone",new cljs.core.PersistentArrayMap(null, 2, ["h",(812),"w",(375)], null),"tablet",new cljs.core.PersistentArrayMap(null, 2, ["h",(1194),"w",(834)], null)], null),new cljs.core.PersistentArrayMap(null, 2, ["default",(56),"icon-only",(40)], null),(24)]),new cljs.core.PersistentArrayMap(null, 6, ["0","#FFFFFF","10","#FCFCFC","20","#F5F5F5","30","#EBEBEB","40","#E0E0E0","50","#CFCFCF"], null),new cljs.core.PersistentArrayMap(null, 4, ["1","0 1px 2px rgba(0,0,0,0.06)","2","0 2px 6px rgba(0,0,0,0.08)","3","0 8px 24px rgba(0,0,0,0.12)","hard","4px 4px 0 0 #141414"], null),new cljs.core.PersistentArrayMap(null, 4, ["full","none","narrow","34rem","text","44rem","wide","64rem"], null),new cljs.core.PersistentArrayMap(null, 4, ["full",(999),"l",(6),"m",(4),"s",(2)], null),new cljs.core.PersistentArrayMap(null, 3, ["hair","var(--hairline-w)","thick","6px","thin","2px"], null),new cljs.core.PersistentArrayMap(null, 4, ["10","#EAF8F0","20","#D6F1E2","60","#14AE5C","70","#0E7A41"], null),new cljs.core.PersistentArrayMap(null, 4, ["10","#FDECEB","40","#F4A9A4","60","#E5484D","70","#A82A2E"], null),new cljs.core.PersistentArrayMap(null, 4, ["mono","SF Mono","sans","SF Pro Text","scale",cljs.core.PersistentHashMap.fromArrays(["3","4","mono_1","7","5","_1","mono_2","6","_2","1","0","2","mono0"],[new cljs.core.PersistentArrayMap(null, 3, ["l",(24),"s",(18),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(32),"s",(24),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(16),"s",(10),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(76),"s",(72),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(40),"s",(32),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(16),"s",(11),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(12),"s",(9),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(56),"s",(48),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(12),"s",(9),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(16),"s",(12),"w",(500)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(20),"s",(13),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(20),"s",(14),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(20),"s",(12),"w",(400)], null)]),"serif","Instrument Serif"], null),new cljs.core.PersistentArrayMap(null, 5, ["10","#FFF8E6","20","#FFEFC4","40","#FFD666","60","#E8A200","70","#7A5600"], null),new cljs.core.PersistentArrayMap(null, 2, ["retina",0.5,"w",(1)], null),"0 0 0 1px #FFFFFF, 0 0 0 3px #7FC0FF",new cljs.core.PersistentArrayMap(null, 4, ["base","150ms","ease","cubic-bezier(0.3,0.7,0.4,1)","fast","80ms","slow","240ms"], null),"#DCDCDC",new cljs.core.PersistentArrayMap(null, 5, ["black",(900),"bold",(700),"book",(400),"light",(300),"med",(500)], null)]);
});
valoric.ds.corpus = (function valoric$ds$corpus(){
return cljs.core.PersistentHashMap.fromArrays(["studio","desk","hero","stock","brand","menu","hours","cart","queue","foot","field","split","clock","todos","gallery","tracker","board","feed","cargo","price","feat"],[new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","none","init",(0),"ty","int"], null)], null),"edges",cljs.core.PersistentVector.EMPTY,"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-sections","id","page","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","mast","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Studio","id","studio","k","text","pos","FV","role","head","style",new cljs.core.PersistentArrayMap(null, 5, ["family","serif","fg","ink-100","step","7","track","tight","weight","light"], null)], null),new cljs.core.PersistentArrayMap(null, 5, ["content","\u2014","id","divider","k","text","pos","V0","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-30","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Design, direction, and software","id","tag","k","text","pos","kV","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-70","step","1","track","wide"], null)], null)], null),"pos","CO","style",new cljs.core.PersistentArrayMap(null, 2, ["align","center","pad","between-sections"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","We make things that live on screens \u2014 identities that move, publications that read like spaces, and tools that feel like they belong to the people using them.","id","lede","k","text","pos","On","role","body","style",new cljs.core.PersistentArrayMap(null, 4, ["align","center","fg","ink-50","measure","narrow","step","0"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["cols","3","gap","between-groups","id","projects","k","grid","kids",new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","a","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["alt","Field Notes","id","a-img","k","img","pos","CO","src","https://picsum.photos/600/450?img=64","style",new cljs.core.PersistentArrayMap(null, 4, ["border",new cljs.core.PersistentArrayMap(null, 2, ["p","paper-30","w","hair"], null),"measure","full","radius","s","shadow","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","PROJECT","id","a-tag","k","text","pos","On","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","blue-70","step","mono_1","track","wide"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Field Notes","id","a-title","k","text","pos","bC","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-100","step","1","weight","med"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Material studies in colour, type and form for a biannual publication.","id","a-note","k","text","pos","nb","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-70","measure","text","step","0"], null)], null)], null),"pos","8r","role","media"], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","b","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["alt","Signal System","id","b-img","k","img","pos","CO","src","https://picsum.photos/600/450?img=65","style",new cljs.core.PersistentArrayMap(null, 4, ["border",new cljs.core.PersistentArrayMap(null, 2, ["p","paper-30","w","hair"], null),"measure","full","radius","s","shadow","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","PROJECT","id","b-tag","k","text","pos","On","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","red-60","step","mono_1","track","wide"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Signal System","id","b-title","k","text","pos","bC","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-100","step","1","weight","med"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Identity, motion and environment for an independent record label.","id","b-note","k","text","pos","nb","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-70","measure","text","step","0"], null)], null)], null),"pos","Hi","role","media"], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","c","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["alt","Long Format","id","c-img","k","img","pos","CO","src","https://picsum.photos/600/450?img=66","style",new cljs.core.PersistentArrayMap(null, 4, ["border",new cljs.core.PersistentArrayMap(null, 2, ["p","paper-30","w","hair"], null),"measure","full","radius","s","shadow","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","PROJECT","id","c-tag","k","text","pos","On","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","amber-60","step","mono_1","track","wide"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Long Format","id","c-title","k","text","pos","bC","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-100","step","1","weight","med"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Editorial design and art direction for a printed journal on slow living.","id","c-note","k","text","pos","nb","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-70","measure","text","step","0"], null)], null)], null),"pos","QZ","role","media"], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","d","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["alt","Common Ground","id","d-img","k","img","pos","CO","src","https://picsum.photos/600/450?img=67","style",new cljs.core.PersistentArrayMap(null, 4, ["border",new cljs.core.PersistentArrayMap(null, 2, ["p","paper-30","w","hair"], null),"measure","full","radius","s","shadow","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","PROJECT","id","d-tag","k","text","pos","On","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","green-60","step","mono_1","track","wide"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Common Ground","id","d-title","k","text","pos","bC","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-100","step","1","weight","med"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Wayfinding, signage and digital presence for a civic cultural centre.","id","d-note","k","text","pos","nb","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-70","measure","text","step","0"], null)], null)], null),"pos","ZQ","role","media"], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","e","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["alt","Thread","id","e-img","k","img","pos","CO","src","https://picsum.photos/600/450?img=68","style",new cljs.core.PersistentArrayMap(null, 4, ["border",new cljs.core.PersistentArrayMap(null, 2, ["p","paper-30","w","hair"], null),"measure","full","radius","s","shadow","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","PROJECT","id","e-tag","k","text","pos","On","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","blue-60","step","mono_1","track","wide"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Thread","id","e-title","k","text","pos","bC","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-100","step","1","weight","med"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","E-commerce identity and platform design for a materials atelier.","id","e-note","k","text","pos","nb","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-70","measure","text","step","0"], null)], null)], null),"pos","iH","role","media"], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","f","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["alt","Assembly","id","f-img","k","img","pos","CO","src","https://picsum.photos/600/450?img=69","style",new cljs.core.PersistentArrayMap(null, 4, ["border",new cljs.core.PersistentArrayMap(null, 2, ["p","paper-30","w","hair"], null),"measure","full","radius","s","shadow","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","PROJECT","id","f-tag","k","text","pos","On","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","red-40","step","mono_1","track","wide"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Assembly","id","f-title","k","text","pos","bC","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-100","step","1","weight","med"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Conference identity, campaign and live programme for a design gathering.","id","f-note","k","text","pos","nb","role","note","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-70","measure","text","step","0"], null)], null)], null),"pos","r8","role","media"], null)], null),"pos","bC"], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Studio \u2014 Valoric","id","foot","k","text","pos","nb","role","note","style",new cljs.core.PersistentArrayMap(null, 4, ["align","center","fg","ink-50","step","_1","track","wide"], null)], null)], null),"style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-0","measure","wide","pad","page"], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","rows","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","at","v","09:00"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","d0"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","state","v","open"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","who","v","Alma"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","at","v","10:30"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","d1"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","state","v","hold"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","who","v","Bo"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","at","v","13:15"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","d2"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","state","v","open"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","who","v","Cyd"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","at","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","state","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","who","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","at","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","state","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","who","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","who","fn","id-str","slot","text","src",".who"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","at","fn","id-str","slot","text","src",".at"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","st","fn","upper","slot","text","src",".state"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 5, ["dir","v","gap","between-groups","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Desk","id","head","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","list","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","micro","id","row","k","stack","kids",new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["content","","id","who","k","text","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","at","k","text","pos","aG","role","val"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","st","k","text","pos","aV","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","patch","path",new cljs.core.PersistentArrayMap(null, 2, ["root","rows","steps",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","row","v",""], null),new cljs.core.PersistentArrayMap(null, 2, ["k","field","v","state"], null)], null)], null),"to","hold"], null),"id","hold","k","button","label","Hold","pos","ac"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","patch","path",new cljs.core.PersistentArrayMap(null, 2, ["root","rows","steps",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","row","v",""], null),new cljs.core.PersistentArrayMap(null, 2, ["k","field","v","state"], null)], null)], null),"to","done"], null),"id","done","k","button","label","Done","pos","az"], null)], null),"pos","a0","role","item"], null)], null),"pos","aG","src","rows"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",cljs.core.PersistentVector.EMPTY,"edges",cljs.core.PersistentVector.EMPTY,"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-sections","id","hero","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Studio","id","head","k","text","pos","20","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","5"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Design and software, made in one place.","id","lede","k","text","pos","40","role","body","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-70","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Open Monday to Friday","id","mark","k","text","pos","60","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-50","step","mono0"], null)], null)], null),"style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-0","measure","text","pad","page"], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","at","init","list","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","draft","init","","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","seq","init",(1),"ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","items","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","i0"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Ink"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","qty","v",(4)], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","qty","ty","int"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","qty","ty","int"], null)], null),"t","rec"], null),"t","list"], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["from",new cljs.core.PersistentArrayMap(null, 2, ["fn","count","of",new cljs.core.PersistentArrayMap(null, 1, ["cell","items"], null)], null),"id","n","ty","int"], null)], null),"edges",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","name","fn","id-str","slot","text","src",".name"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","tally","fn","show-int","slot","text","src","n"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","qty","fn","show-int","slot","text","src",".qty"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 4, ["at","at","id","app","k","screen","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","within-group","id","list","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Stock","id","head","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","tally","k","text","pos","a8","role","val"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","rows","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","micro","id","row","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["content","","id","name","k","text","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","qty","k","text","pos","aG","role","val"], null)], null),"pos","a0","role","item"], null)], null),"pos","aG","src","items"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","at","to","add"], null),"id","go","k","button","label","Add","pos","aV"], null)], null),"pos","a0"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","within-group","id","add","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["cell","draft","id","new","k","input","placeholder","Item","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 4, ["a","append","fields",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["from",new cljs.core.PersistentArrayMap(null, 1, ["cell","draft"], null),"name","name"], null)], null),"list","items","seq","seq"], null),"id","put","k","button","label","Save","pos","aG"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","at","to","list"], null),"id","back","k","button","label","Stock","pos","aV"], null)], null),"pos","aG"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","proj","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","a"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","note","v","2024 \u2014 ongoing"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","txt","v","Archive"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","b"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","note","v","Commissions and collaborations"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","txt","v","Studio"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","c"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","note","v","Everything else"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","txt","v","Index"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","note","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","txt","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","note","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","txt","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","name","fn","upper","slot","text","src",".txt"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","note","fn","id-str","slot","text","src",".note"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-sections","id","site","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Studio","id","who","k","text","pos","CO","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Design and software, made in one place.","id","say","k","text","pos","On","role","body","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-70","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 5, ["id","index","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 8, ["dir","h","gap","between-groups","id","line","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","name","k","text","pos","Kf","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","0"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","","id","note","k","text","pos","fK","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-50","step","mono0"], null)], null)], null),"pos","V0","role","item","style",new cljs.core.PersistentArrayMap(null, 1, ["pad","within-group"], null)], null)], null),"pos","bC","src","proj"], null),new cljs.core.PersistentArrayMap(null, 6, ["content","hello@studio","id","mail","k","text","pos","nb","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-70","step","mono0"], null)], null)], null),"style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-10","measure","text","pad","page"], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","at","init","file","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","items","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","f1"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","label","v","File"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","e1"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","label","v","Edit"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","v1"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","label","v","View"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","label","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","label","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","item","fn","upper","slot","text","src",".label"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 5, ["dir","v","gap","micro","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Menu","id","head","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","within-group","id","nav","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","at","to","file"], null),"id","gofile","k","button","label","File","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","at","to","edit"], null),"id","goedit","k","button","label","Edit","pos","aG"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","at","to","view"], null),"id","goview","k","button","label","View","pos","aV"], null)], null),"pos","aG","role","nav"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","list","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","item","k","text","pos","a0","role","item"], null)], null),"pos","aV","src","items"], null),new cljs.core.PersistentArrayMap(null, 5, ["at","at","id","body","k","screen","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","file","k","stack","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","File","id","filet","k","text","pos","a0","role","sub"], null)], null),"pos","a0"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","edit","k","stack","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Edit","id","editt","k","text","pos","a0","role","sub"], null)], null),"pos","aG"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","view","k","stack","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","View","id","viewt","k","text","pos","a0","role","sub"], null)], null),"pos","aV"], null)], null),"pos","ac"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","days","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","day","v","Monday"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","a"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","span","v","11 \u2013 19"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","day","v","Tuesday"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","b"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","span","v","11 \u2013 19"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","day","v","Wednesday"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","c"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","span","v","11 \u2013 19"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","day","v","Thursday"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","d"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","span","v","11 \u2013 19"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","day","v","Friday"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","e"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","span","v","11 \u2013 21"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","day","v","Saturday"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","f"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","span","v","10 \u2013 21"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","day","v","Sunday"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","g"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","span","v","Closed"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","day","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","span","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","day","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","span","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","day","fn","id-str","slot","text","src",".day"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","span","fn","id-str","slot","text","src",".span"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-sections","id","hours","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Hours","id","open","k","text","pos","20","role","sub","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 5, ["id","week","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 8, ["dir","h","gap","between-groups","id","line","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","day","k","text","pos","20","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","","id","span","k","text","pos","40","role","val","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-70","step","mono0"], null)], null)], null),"pos","50","role","item","style",new cljs.core.PersistentArrayMap(null, 1, ["pad","within-group"], null)], null)], null),"pos","40","src","days"], null)], null),"style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-0","measure","wide","pad","page"], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","unit","init",(350),"ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","typed","init","2","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["from",new cljs.core.PersistentArrayMap(null, 2, ["fn","read-int","of",new cljs.core.PersistentArrayMap(null, 1, ["cell","typed"], null)], null),"id","n","ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["from",new cljs.core.PersistentArrayMap(null, 3, ["l",new cljs.core.PersistentArrayMap(null, 1, ["cell","n"], null),"op","*","r",new cljs.core.PersistentArrayMap(null, 1, ["cell","unit"], null)], null),"id","line","ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["from",new cljs.core.PersistentArrayMap(null, 3, ["l",new cljs.core.PersistentArrayMap(null, 1, ["lit",(5000)], null),"op","-","r",new cljs.core.PersistentArrayMap(null, 1, ["cell","line"], null)], null),"id","left","ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["from",new cljs.core.PersistentArrayMap(null, 3, ["l",new cljs.core.PersistentArrayMap(null, 1, ["cell","line"], null),"op","+","r",new cljs.core.PersistentArrayMap(null, 1, ["lit",(500)], null)], null),"id","due","ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","opts","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","gift"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Gift wrap"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","on","v",false], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","note"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Receipt"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","on","v",true], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","on","ty","bool"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","on","ty","bool"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","unitv","fn","show-int","slot","text","src","unit"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","linev","fn","show-int","slot","text","src","line"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","duev","fn","show-int","slot","text","src","due"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","leftv","fn","show-int","slot","text","src","left"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","onm","fn","id-str","slot","text","src",".name"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","onst","fn","show-bool","slot","text","src",".on"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 5, ["dir","v","gap","page","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Cart","id","head","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 6, ["cols","4","gap","between-groups","id","sum","k","grid","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","c1","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Unit","id","l1","k","text","pos","a0","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","unitv","k","text","pos","aG","role","val"], null)], null),"pos","a0"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","c2","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Qty","id","l2","k","text","pos","a0","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["cell","typed","id","qty","k","input","placeholder","Qty","pos","aG"], null)], null),"pos","aG"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","c3","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Line","id","l3","k","text","pos","a0","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","linev","k","text","pos","aG","role","val"], null)], null),"pos","aV"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","c4","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Due","id","l4","k","text","pos","a0","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","duev","k","text","pos","aG","role","val"], null)], null),"pos","ac"], null)], null),"pos","aG"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","h","gap","micro","id","free","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","To free ship","id","l5","k","text","pos","a0","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","leftv","k","text","pos","aG","role","val"], null)], null),"pos","aV"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","within-group","id","opt","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["id","rows","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","micro","id","orow","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["content","","id","onm","k","text","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","onst","k","text","pos","aG","role","val"], null)], null),"pos","a0","role","item"], null)], null),"pos","a0","src","opts"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 2, ["a","toggle","path",new cljs.core.PersistentArrayMap(null, 2, ["root","opts","steps",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","gift"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","field","v","on"], null)], null)], null)], null),"id","gift","k","button","label","Gift","pos","aG"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 2, ["a","toggle","path",new cljs.core.PersistentArrayMap(null, 2, ["root","opts","steps",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","note"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","field","v","on"], null)], null)], null)], null),"id","note","k","button","label","Receipt","pos","aV"], null)], null),"pos","ac"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","wait","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","q0"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Alma"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","q1"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Bo"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["id","seat","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","q2"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Cyd"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","wnm","fn","id-str","slot","text","src",".name"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","snm","fn","id-str","slot","text","src",".name"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 5, ["dir","v","gap","between-groups","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Queue","id","head","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","h","gap","within-group","id","ctl","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 4, ["a","move","from","wait","key","q0","to","seat"], null),"id","call","k","button","label","Seat","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 4, ["a","move","from","seat","key","q0","to","wait"], null),"id","back","k","button","label","Recall","pos","aG"], null)], null),"pos","aG"], null),new cljs.core.PersistentArrayMap(null, 6, ["cols","2","gap","within-group","id","lanes","k","grid","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","wlane","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Waiting","id","whd","k","text","pos","a0","role","sub"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","weach","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","wnm","k","text","pos","a0","role","item"], null)], null),"pos","aG","src","wait"], null)], null),"pos","a0"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","slane","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Seated","id","shd","k","text","pos","a0","role","sub"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","seach","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","snm","k","text","pos","a0","role","item"], null)], null),"pos","aG","src","seat"], null)], null),"pos","aG"], null)], null),"pos","aV"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",cljs.core.PersistentVector.EMPTY,"edges",cljs.core.PersistentVector.EMPTY,"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","within-group","id","foot","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","hello@studio","id","mail","k","text","pos","20","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-70","step","mono0"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Made in Valoric","id","copy","k","text","pos","40","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-50","step","mono0"], null)], null)], null),"style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-20","measure","full","pad","between-sections"], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","works","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","a"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","note","v","Colour study, three fields"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","txt","v","Blue Red and Purple"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","b"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","note","v","Editorial layout for a printed run"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","txt","v","Long Format"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","c"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","note","v","Identity and motion for a record label"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","txt","v","Signal"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","note","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","txt","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","note","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","txt","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","name","fn","id-str","slot","text","src",".txt"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","note","fn","id-str","slot","text","src",".note"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-sections","id","site","k","stack","kids",new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Blue Red and Purple","id","wordmark","k","text","pos","8r","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","4"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","A field of colour, three at a time.","id","line","k","text","pos","Hi","role","body","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-70","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","h","gap","between-groups","id","fields","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","blue","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Blue","id","blue-head","k","text","pos","Kf","role","sub","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","First field","id","blue-note","k","text","pos","fK","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","_1"], null)], null)], null),"pos","FV","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","blue-70","pad","between-sections","radius","m"], null)], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","red","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Red","id","red-head","k","text","pos","Kf","role","sub","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Second field","id","red-note","k","text","pos","fK","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","_1"], null)], null)], null),"pos","V0","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","red-60","pad","between-sections","radius","m"], null)], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","violet","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Purple","id","violet-head","k","text","pos","Kf","role","sub","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Third field","id","violet-note","k","text","pos","fK","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","_1"], null)], null)], null),"pos","kV","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","blue-80","pad","between-sections","radius","m"], null)], null)], null),"pos","QZ"], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Works","id","works","k","text","pos","ZQ","role","sub","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","2"], null)], null),new cljs.core.PersistentArrayMap(null, 5, ["id","list","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 8, ["dir","v","gap","micro","id","item","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","name","k","text","pos","Kf","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","2"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","","id","note","k","text","pos","fK","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-70","step","0"], null)], null)], null),"pos","V0","role","item","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-20","pad","group-pad","radius","m"], null)], null)], null),"pos","iH","src","works"], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Built in Valoric","id","foot","k","text","pos","r8","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-50","step","_1"], null)], null)], null),"style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-0","measure","wide","pad","page"], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","amount","init",(12000),"ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","heads","init",(5),"ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["from",new cljs.core.PersistentArrayMap(null, 3, ["l",new cljs.core.PersistentArrayMap(null, 1, ["cell","amount"], null),"op","/","r",new cljs.core.PersistentArrayMap(null, 1, ["cell","heads"], null)], null),"id","share","ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["from",new cljs.core.PersistentArrayMap(null, 3, ["l",new cljs.core.PersistentArrayMap(null, 1, ["cell","amount"], null),"op","%","r",new cljs.core.PersistentArrayMap(null, 1, ["cell","heads"], null)], null),"id","odd","ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","party","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","p0"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Alma"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","p1"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Bo"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","p2"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Cyd"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","amt","fn","show-int","slot","text","src","amount"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","hds","fn","show-int","slot","text","src","heads"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","shr","fn","show-int","slot","text","src","share"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","od","fn","show-int","slot","text","src","odd"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","pnm","fn","id-str","slot","text","src",".name"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 5, ["dir","v","gap","between-sections","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Split","id","head","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 6, ["cols","6","gap","group-pad","id","pick","k","grid","kids",new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","amount","to",(1000)], null),"id","p1","k","button","label","10","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","amount","to",(2000)], null),"id","p2","k","button","label","20","pos","aG"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","amount","to",(5000)], null),"id","p3","k","button","label","50","pos","aV"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","amount","to",(10000)], null),"id","p4","k","button","label","100","pos","ac"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","amount","to",(20000)], null),"id","p5","k","button","label","200","pos","az"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","amount","to",(50000)], null),"id","p6","k","button","label","500","pos","b6"], null)], null),"pos","aG"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","h","gap","micro","id","tot","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Total","id","l1","k","text","pos","a0","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","amt","k","text","pos","aG","role","val"], null)], null),"pos","aV"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","h","gap","micro","id","hd","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Heads","id","l2","k","text","pos","a0","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","hds","k","text","pos","aG","role","val"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 2, ["a","incr","cell","heads"], null),"id","more","k","button","label","Add","pos","aV"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","heads","to",(2)], null),"id","few","k","button","label","Reset","pos","ac"], null)], null),"pos","ac"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","h","gap","micro","id","sh","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Share","id","l3","k","text","pos","a0","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","shr","k","text","pos","aG","role","val"], null)], null),"pos","az"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","h","gap","micro","id","rem","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Odd","id","l4","k","text","pos","a0","role","note"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","od","k","text","pos","aG","role","val"], null)], null),"pos","b6"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","who","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","pnm","k","text","pos","a0","role","item"], null)], null),"pos","bM","src","party"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 5, ["cells",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","count","init",(0),"ty","int"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","t","init",(114),"ty","int"], null)], null),"clock","t","edges",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","ms","fn","show-int","slot","text","src","t"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 5, ["dir","v","gap","within-group","id","col","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","0","id","ms","k","text","pos","a0","role","val"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 2, ["a","incr","cell","count"], null),"id","inc","k","button","label","+1","pos","aG"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","todos","init",new cljs.core.PersistentArrayMap(null, 3, ["items",cljs.core.PersistentVector.EMPTY,"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","done","ty","bool"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","txt","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","done","ty","bool"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","txt","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["id","draft","init","","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","seq","init",(0),"ty","int"], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","task","fn","id-str","slot","text","src",".txt"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","mark","fn","show-bool","slot","label","src",".done"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 5, ["dir","v","gap","between-groups","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["cell","draft","id","new","k","input","placeholder","Task","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 4, ["a","append","fields",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["from",new cljs.core.PersistentArrayMap(null, 1, ["cell","draft"], null),"name","txt"], null)], null),"list","todos","seq","seq"], null),"id","add","k","button","label","Add","pos","aG"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","list","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","micro","id","row","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["content","","id","task","k","text","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 2, ["a","toggle","path",new cljs.core.PersistentArrayMap(null, 2, ["root","todos","steps",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","row","v",""], null),new cljs.core.PersistentArrayMap(null, 2, ["k","field","v","done"], null)], null)], null)], null),"id","mark","k","button","label","","pos","aG"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","drop","key",new cljs.core.PersistentArrayMap(null, 1, ["field","key"], null),"list","todos"], null),"id","del","k","button","label","Drop","pos","az"], null)], null),"pos","a0","role","item"], null)], null),"pos","az","src","todos"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","images","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","alt","v","Mountains"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","g0"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","url","v","/img/mountains.png"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","alt","v","Ocean"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","g1"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","url","v","/img/ocean.png"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","alt","v","Forest"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","g2"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","url","v","/img/forest.png"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","alt","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","url","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","alt","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","url","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","cap","fn","upper","slot","text","src",".alt"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","src","fn","id-str","slot","text","src",".url"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 5, ["dir","v","gap","within-group","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Gallery","id","head","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","list","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","micro","id","img","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["content","","id","cap","k","text","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","src","k","text","pos","aG","role","note"], null)], null),"pos","a0","role","item"], null)], null),"pos","aG","src","images"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","habits","init",new cljs.core.PersistentArrayMap(null, 3, ["items",cljs.core.PersistentVector.EMPTY,"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","done","ty","bool"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","txt","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","done","ty","bool"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","txt","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["id","draft","init","","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","seq","init",(0),"ty","int"], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","name","fn","id-str","slot","text","src",".txt"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","mark","fn","show-bool","slot","label","src",".done"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-groups","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","within-group","id","head","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Habits","id","title","k","text","pos","a0","role","head","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","paper-0","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Today","id","tally","k","text","pos","aG","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","blue-20","step","1"], null)], null)], null),"pos","a0","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","blue-70","pad","group-pad","radius","m"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["cell","draft","id","new","k","input","placeholder","Habit","pos","aG","style",new cljs.core.PersistentArrayMap(null, 4, ["bg","paper-0","fg","ink-100","pad","within-group","radius","s"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 4, ["a","append","fields",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["from",new cljs.core.PersistentArrayMap(null, 1, ["cell","draft"], null),"name","txt"], null)], null),"list","habits","seq","seq"], null),"id","add","k","button","label","Add","pos","aV","style",new cljs.core.PersistentArrayMap(null, 6, ["bg","green-60","fg","paper-0","motion","fast","pad","within-group","radius","s","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 5, ["id","list","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 8, ["dir","h","gap","inline","id","row","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","name","k","text","pos","a0","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","0"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 2, ["a","toggle","path",new cljs.core.PersistentArrayMap(null, 2, ["root","habits","steps",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","row","v",""], null),new cljs.core.PersistentArrayMap(null, 2, ["k","field","v","done"], null)], null)], null)], null),"id","mark","k","button","label","","pos","aG","style",new cljs.core.PersistentArrayMap(null, 4, ["bg","amber-20","fg","amber-70","pad","inline","radius","full"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","drop","key",new cljs.core.PersistentArrayMap(null, 1, ["field","key"], null),"list","habits"], null),"id","del","k","button","label","Drop","pos","az","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","red-60","pad","inline","step","_1"], null)], null)], null),"pos","a0","role","item","style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-0","pad","within-group","radius","s"], null)], null)], null),"pos","az","src","habits"], null)], null),"style",new cljs.core.PersistentArrayMap(null, 2, ["bg","paper-20","pad","between-sections"], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","open","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","b0"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Draft the specials board"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","b1"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Photograph the new arrivals"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["id","done","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","b2"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Renew the street permit"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["id","draft","init","","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","seq","init",(0),"ty","int"], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","onm","fn","id-str","slot","text","src",".name"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","dnm","fn","id-str","slot","text","src",".name"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 5, ["dir","v","gap","between-groups","id","app","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Board","id","head","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 5, ["cell","draft","id","new","k","input","placeholder","Card","pos","aG"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 4, ["a","append","fields",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["from",new cljs.core.PersistentArrayMap(null, 1, ["cell","draft"], null),"name","name"], null)], null),"list","open","seq","seq"], null),"id","add","k","button","label","Add","pos","aV"], null),new cljs.core.PersistentArrayMap(null, 6, ["cols","2","gap","within-group","id","cols","k","grid","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","olane","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Open","id","ohd","k","text","pos","a0","role","sub"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","oeach","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","micro","id","olanec","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["content","","id","onm","k","text","pos","a0"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","drop","key",new cljs.core.PersistentArrayMap(null, 1, ["field","key"], null),"list","open"], null),"id","odrop","k","button","label","Drop","pos","aG"], null)], null),"pos","a0","role","item"], null)], null),"pos","aG","src","open"], null)], null),"pos","a0"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","micro","id","dlane","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Done","id","dhd","k","text","pos","a0","role","sub"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","deach","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","h","gap","micro","id","dlanec","k","stack","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["content","","id","dnm","k","text","pos","a0"], null)], null),"pos","a0","role","item"], null)], null),"pos","aG","src","done"], null)], null),"pos","aG"], null)], null),"pos","az"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","at","init","feed","ty","str"], null),new cljs.core.PersistentArrayMap(null, 3, ["id","posts","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","author","v","System"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","body","v","Welcome to Valoric"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","p0"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","author","v","User"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","body","v","First post"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","p1"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","author","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","body","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","author","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","body","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","author","fn","id-str","slot","text","src",".author"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","body","fn","id-str","slot","text","src",".body"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 4, ["at","at","id","app","k","screen","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","within-group","id","feed","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Feed","id","head","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 5, ["id","list","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","micro","id","post","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","author","k","text","pos","a0","role","sub"], null),new cljs.core.PersistentArrayMap(null, 5, ["content","","id","body","k","text","pos","aG","role","body"], null)], null),"pos","a0","role","item"], null)], null),"pos","aG","src","posts"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","at","to","one"], null),"id","open","k","button","label","Post","pos","aV"], null)], null),"pos","a0"], null),new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","within-group","id","one","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","Post","id","title","k","text","pos","a0","role","head"], null),new cljs.core.PersistentArrayMap(null, 5, ["act",new cljs.core.PersistentArrayMap(null, 3, ["a","set","cell","at","to","feed"], null),"id","back","k","button","label","Feed","pos","aG"], null)], null),"pos","aG"], null)], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","none","init",(0),"ty","int"], null)], null),"edges",cljs.core.PersistentVector.EMPTY,"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-sections","id","page","k","stack","kids",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","within-group","id","head","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Studio Cargo","id","title","k","text","pos","Kf","role","head","style",new cljs.core.PersistentArrayMap(null, 4, ["family","serif","fg","ink-100","step","6","weight","light"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Design and direction","id","tagline","k","text","pos","fK","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-70","step","1","track","wide"], null)], null)], null),"pos","CO","style",new cljs.core.PersistentArrayMap(null, 1, ["align","center"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Selected projects, organised as a grid of images with notes on process and material.","id","lede","k","text","pos","On","role","body","style",new cljs.core.PersistentArrayMap(null, 4, ["align","center","fg","ink-50","measure","narrow","step","0"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["cols","3","gap","between-groups","id","projects","k","grid","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","micro","id","a","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["alt","Field Notes","id","a-img","k","img","pos","FV","src","https://picsum.photos/400/300?img=1","style",new cljs.core.PersistentArrayMap(null, 4, ["border",new cljs.core.PersistentArrayMap(null, 2, ["p","paper-30","w","thin"], null),"measure","full","radius","m","shadow","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Field Notes","id","a-title","k","text","pos","V0","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-100","step","0","weight","med"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Material studies in colour and form","id","a-note","k","text","pos","kV","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-50","step","_1"], null)], null)], null),"pos","FV","role","media"], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","micro","id","b","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["alt","Signal System","id","b-img","k","img","pos","FV","src","https://picsum.photos/400/300?img=2","style",new cljs.core.PersistentArrayMap(null, 4, ["border",new cljs.core.PersistentArrayMap(null, 2, ["p","paper-30","w","thin"], null),"measure","full","radius","m","shadow","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Signal System","id","b-title","k","text","pos","V0","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-100","step","0","weight","med"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Identity and motion for a record label","id","b-note","k","text","pos","kV","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-50","step","_1"], null)], null)], null),"pos","V0","role","media"], null),new cljs.core.PersistentArrayMap(null, 7, ["dir","v","gap","micro","id","c","k","stack","kids",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["alt","Long Format","id","c-img","k","img","pos","FV","src","https://picsum.photos/400/300?img=3","style",new cljs.core.PersistentArrayMap(null, 4, ["border",new cljs.core.PersistentArrayMap(null, 2, ["p","paper-30","w","thin"], null),"measure","full","radius","m","shadow","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Long Format","id","c-title","k","text","pos","V0","role","sub","style",new cljs.core.PersistentArrayMap(null, 3, ["fg","ink-100","step","0","weight","med"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Editorial layout for a printed run","id","c-note","k","text","pos","kV","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-50","step","_1"], null)], null)], null),"pos","kV","role","media"], null)], null),"pos","bC"], null),new cljs.core.PersistentArrayMap(null, 6, ["content","Built with Valoric","id","foot","k","text","pos","nb","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-50","step","_1"], null)], null)], null),"style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-10","measure","text","pad","page"], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","plans","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","a"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","rate","v","9"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","tier","v","Solo"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","b"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","rate","v","29"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","tier","v","Studio"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","c"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","rate","v","99"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","tier","v","House"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","rate","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","tier","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","rate","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","tier","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","tier","fn","id-str","slot","text","src",".tier"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","rate","fn","id-str","slot","text","src",".rate"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-sections","id","price","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","Plans","id","cost","k","text","pos","20","role","sub","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 5, ["id","tiers","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 8, ["dir","h","gap","between-groups","id","plan","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","tier","k","text","pos","20","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","","id","rate","k","text","pos","40","role","val","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-70","step","mono0"], null)], null)], null),"pos","50","role","item","style",new cljs.core.PersistentArrayMap(null, 1, ["pad","within-group"], null)], null)], null),"pos","40","src","plans"], null)], null),"style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-0","measure","wide","pad","page"], null)], null),"v",(0)], null),new cljs.core.PersistentArrayMap(null, 4, ["cells",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, ["id","parts","init",new cljs.core.PersistentArrayMap(null, 3, ["items",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","a"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Draw"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","note","v","Shapes, text and frames on one canvas"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","b"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Bind"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","note","v","Values follow the data they came from"], null)], null),"t","rec"], null),new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["k","key","v","c"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","name","v","Ship"], null),new cljs.core.PersistentArrayMap(null, 2, ["k","note","v","One document, every target"], null)], null),"t","rec"], null)], null),"of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","note","ty","str"], null)], null),"t","rec"], null),"t","list"], null),"ty",new cljs.core.PersistentArrayMap(null, 2, ["of",new cljs.core.PersistentArrayMap(null, 2, ["fields",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, ["name","key","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","name","ty","str"], null),new cljs.core.PersistentArrayMap(null, 2, ["name","note","ty","str"], null)], null),"t","rec"], null),"t","list"], null)], null)], null),"edges",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, ["dst","name","fn","id-str","slot","text","src",".name"], null),new cljs.core.PersistentArrayMap(null, 4, ["dst","note","fn","id-str","slot","text","src",".note"], null)], null),"root",new cljs.core.PersistentArrayMap(null, 6, ["dir","v","gap","between-sections","id","feat","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 6, ["content","What it does","id","what","k","text","pos","20","role","sub","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","3"], null)], null),new cljs.core.PersistentArrayMap(null, 5, ["id","grid","k","each","kids",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 8, ["dir","v","gap","within-group","id","card","k","stack","kids",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, ["content","","id","name","k","text","pos","20","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-100","step","1"], null)], null),new cljs.core.PersistentArrayMap(null, 6, ["content","","id","note","k","text","pos","40","role","note","style",new cljs.core.PersistentArrayMap(null, 2, ["fg","ink-70","step","0"], null)], null)], null),"pos","50","role","item","style",new cljs.core.PersistentArrayMap(null, 1, ["pad","within-group"], null)], null)], null),"pos","40","src","parts"], null)], null),"style",new cljs.core.PersistentArrayMap(null, 3, ["bg","paper-10","measure","wide","pad","page"], null)], null),"v",(0)], null)]);
});
/**
 * The tone abbreviations — a closed lexicon (D53), decided once, not
 *   derived: ink->ik, blue->bl, amber->am, green->gr, red->rd, paper->pa.
 */
valoric.ds.ramp_names = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"ink","ink",1753764830),new cljs.core.Keyword(null,"ik","ik",-436644237),new cljs.core.Keyword(null,"blue","blue",-622100620),new cljs.core.Keyword(null,"bl","bl",8157834),new cljs.core.Keyword(null,"amber","amber",-1205391175),new cljs.core.Keyword(null,"am","am",-523340433),new cljs.core.Keyword(null,"green","green",-945526839),new cljs.core.Keyword(null,"gr","gr",-1367505104),new cljs.core.Keyword(null,"red","red",-969428204),new cljs.core.Keyword(null,"rd","rd",-182724632),new cljs.core.Keyword(null,"paper","paper",-836673493),new cljs.core.Keyword(null,"pa","pa",471307347)], null);
/**
 * The keyword set for one tone ramp, derived from the token keys:
 *   :pa0 :pa10 … from the paper ramp's steps. Members == token keys, by test.
 */
valoric.ds.tone_set = (function valoric$ds$tone_set(ramp){
var ab = cljs.core.name((valoric.ds.ramp_names.cljs$core$IFn$_invoke$arity$1 ? valoric.ds.ramp_names.cljs$core$IFn$_invoke$arity$1(ramp) : valoric.ds.ramp_names.call(null,ramp)));
var steps = cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),cljs.core.name(ramp)));
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (step){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1([ab,cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''));
})),steps);
});
valoric.ds.ink_tones = valoric.ds.tone_set(new cljs.core.Keyword(null,"ink","ink",1753764830));
valoric.ds.paper_tones = valoric.ds.tone_set(new cljs.core.Keyword(null,"paper","paper",-836673493));
valoric.ds.blue_tones = valoric.ds.tone_set(new cljs.core.Keyword(null,"blue","blue",-622100620));
valoric.ds.amber_tones = valoric.ds.tone_set(new cljs.core.Keyword(null,"amber","amber",-1205391175));
valoric.ds.green_tones = valoric.ds.tone_set(new cljs.core.Keyword(null,"green","green",-945526839));
valoric.ds.red_tones = valoric.ds.tone_set(new cljs.core.Keyword(null,"red","red",-969428204));
/**
 * Chrome paints only roles. Every semantic key is a role; tokens decide.
 */
valoric.ds.color_roles = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.keyword),cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),"semantic")));
/**
 * Token scale keys to type-step keywords: 0->:ts0, _1->:ts-m1,
 *   mono0->:ts-mono0, mono_1->:ts-mono-m1, mono_2->:ts-mono-m2.
 */
valoric.ds.type_step_names = cljs.core.PersistentHashMap.fromArrays(["3","4","mono_1","7","5","_1","mono_2","6","_2","1","0","2","mono0"],[new cljs.core.Keyword(null,"ts3","ts3",-287026550),new cljs.core.Keyword(null,"ts4","ts4",-754398370),new cljs.core.Keyword(null,"ts-mono-m1","ts-mono-m1",-2003479605),new cljs.core.Keyword(null,"ts7","ts7",-2118709609),new cljs.core.Keyword(null,"ts5","ts5",-318482095),new cljs.core.Keyword(null,"ts-m1","ts-m1",1202541711),new cljs.core.Keyword(null,"ts-mono-m2","ts-mono-m2",-1968806678),new cljs.core.Keyword(null,"ts6","ts6",-1688954239),new cljs.core.Keyword(null,"ts-m2","ts-m2",-691652030),new cljs.core.Keyword(null,"ts1","ts1",2119929792),new cljs.core.Keyword(null,"ts0","ts0",-2023935438),new cljs.core.Keyword(null,"ts2","ts2",-1720871052),new cljs.core.Keyword(null,"ts-mono0","ts-mono0",-1273163192)]);
valoric.ds.type_steps = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(valoric.ds.type_step_names),cljs.core.keys(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale"], null))));
valoric.ds.radius = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__17115_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["r-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__17115_SHARP_)].join(''));
})),cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),"radius")));
valoric.ds.motion = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__17116_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["mo-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__17116_SHARP_)].join(''));
})),cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),"motion")));
valoric.ds.stroke = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__17117_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["sk-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__17117_SHARP_)].join(''));
})),cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),"stroke")));
/**
 * The closed spacing values (px), for gate 1: gaps must be on scale.
 */
valoric.ds.space_steps = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,cljs.core.vals(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),"space")));
valoric.ds.space_keys = new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, ["micro","inline","unit","group-pad","between-groups","between-sections","page"], null);
/**
 * Resolve a color spec to its hex: a ramp step ('ink-100') or a semantic
 *   role ('text-primary' → 'ink-100') — the same walk the workbench renders
 *   with, so chrome and creations resolve colors identically.
 */
valoric.ds.hex_of = (function valoric$ds$hex_of(spec){
var t = valoric.ds.tokens();
var s = spec;
while(true){
var temp__5802__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",s], null));
if(cljs.core.truth_(temp__5802__auto__)){
var sem = temp__5802__auto__;
var G__17334 = sem;
s = G__17334;
continue;
} else {
var vec__17118 = clojure.string.split.cljs$core$IFn$_invoke$arity$2(s,/-/);
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17118,(0),null);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17118,(1),null);
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null));
}
break;
}
});
valoric.ds.px = (function valoric$ds$px(v){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),"px"].join('');
});
/**
 * Numeric order for a ramp step key ('60' → 60); non-numeric steps sort last.
 */
valoric.ds.step_num = (function valoric$ds$step_num(s){
var n = parseInt(s,(10));
if(cljs.core.truth_(isNaN(n))){
return (9999);
} else {
return n;
}
});
/**
 * The complete class table: [{:class "pa3" :props {"padding" "8px"}} …].
 *   :src is the token path the value was derived from — nil for layout
 *   primitives (fixed semantics, closed set, printed as such by the gate).
 */
valoric.ds.emit_rules = (function valoric$ds$emit_rules(){
var t = valoric.ds.tokens();
var sp = cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"space");
var steps = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(sp,valoric.ds.space_keys);
var typ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale"], null));
var ramp_steps = new cljs.core.PersistentArrayMap(null, 6, ["ink",cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"ink")),"paper",cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"paper")),"blue",cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"blue")),"amber",cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"amber")),"green",cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"green")),"red",cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"red"))], null);
var type_class = cljs.core.PersistentHashMap.fromArrays(["t1","d1","t3","d3","tm2","d2","tm3","t2","tm1","t0"],["1","5","3","7","mono_1","6","mono_2","2","mono0","0"]);
var radius = new cljs.core.PersistentArrayMap(null, 4, ["br-s","s","br-m","m","br-l","l","br-full","full"], null);
var elev = new cljs.core.PersistentArrayMap(null, 4, ["elev-1","1","elev-2","2","elev-3","3","elev-hard","hard"], null);
var stroke = new cljs.core.PersistentArrayMap(null, 2, ["sk-thin","thin","sk-thick","thick"], null);
var motion = new cljs.core.PersistentArrayMap(null, 3, ["m-fast","fast","m-base","base","m-slow","slow"], null);
var measure = new cljs.core.PersistentArrayMap(null, 3, ["m-narrow","narrow","m-text","text","m-wide","wide"], null);
var weight = new cljs.core.PersistentArrayMap(null, 5, ["fw4","book","fw5","med","fw6","fw6semi","fw7","bold","fw9","black"], null);
var track = new cljs.core.PersistentArrayMap(null, 2, ["tr-tight","tight","tr-wide","wide"], null);
var roles = cljs.core.PersistentHashMap.fromArrays(["bg-golem-soft","c-primary","c-refusal","bg-refusal-soft","b-grammar","c-grammar","bg-alive-soft","bg-grammar-soft","bg-desk","c-golem","bg-raised","c-secondary","c-alive","b-focus","c-muted"],[new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","golem-soft"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","text-primary"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","refusal"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","refusal-soft"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["border-color","grammar-border"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","grammar"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","alive-soft"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","grammar-soft"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","surface-desk"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","golem"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","surface-raised"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","text-secondary"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","alive"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["border-color","focus"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","text-muted"], null)]);
var sides = cljs.core.PersistentHashMap.fromArrays(["pt","pl","mb","ma","ml","mt","mr","pa","pb","pr"],["padding-top","padding-left","margin-bottom","margin","margin-left","margin-top","margin-right","padding","padding-bottom","padding-right"]);
var axes = new cljs.core.PersistentArrayMap(null, 4, ["ph",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["padding","padding-left","padding-right"], null),"pv",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["padding","padding-top","padding-bottom"], null),"mh",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["margin","margin-left","margin-right"], null),"mv",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["margin","margin-top","margin-bottom"], null)], null);
var spacing = cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17121(s__17122){
return (new cljs.core.LazySeq(null,(function (){
var s__17122__$1 = s__17122;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17122__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var n = cljs.core.first(xs__6360__auto__);
var iterys__5476__auto__ = ((function (s__17122__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes){
return (function valoric$ds$emit_rules_$_iter__17121_$_iter__17123(s__17124){
return (new cljs.core.LazySeq(null,((function (s__17122__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes){
return (function (){
var s__17124__$1 = s__17124;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__17124__$1);
if(temp__5804__auto____$1){
var s__17124__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__17124__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17124__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17126 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17125 = (0);
while(true){
if((i__17125 < size__5479__auto__)){
var vec__17127 = cljs.core._nth(c__5478__auto__,i__17125);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17127,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17127,(1),null);
cljs.core.chunk_append(b__17126,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,(((n === (0)))?"0":valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))))]),new cljs.core.Keyword(null,"src","src",-1651076051),(((n > (0)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null):null)], null));

var G__17335 = (i__17125 + (1));
i__17125 = G__17335;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17126),valoric$ds$emit_rules_$_iter__17121_$_iter__17123(cljs.core.chunk_rest(s__17124__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17126),null);
}
} else {
var vec__17130 = cljs.core.first(s__17124__$2);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17130,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17130,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,(((n === (0)))?"0":valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))))]),new cljs.core.Keyword(null,"src","src",-1651076051),(((n > (0)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null):null)], null),valoric$ds$emit_rules_$_iter__17121_$_iter__17123(cljs.core.rest(s__17124__$2)));
}
} else {
return null;
}
break;
}
});})(s__17122__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes))
,null,null));
});})(s__17122__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(sides));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$emit_rules_$_iter__17121(cljs.core.rest(s__17122__$1)));
} else {
var G__17336 = cljs.core.rest(s__17122__$1);
s__17122__$1 = G__17336;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$2((0),(8)));
})(),(function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17133(s__17134){
return (new cljs.core.LazySeq(null,(function (){
var s__17134__$1 = s__17134;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17134__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var n = cljs.core.first(xs__6360__auto__);
var iterys__5476__auto__ = ((function (s__17134__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes){
return (function valoric$ds$emit_rules_$_iter__17133_$_iter__17135(s__17136){
return (new cljs.core.LazySeq(null,((function (s__17134__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes){
return (function (){
var s__17136__$1 = s__17136;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__17136__$1);
if(temp__5804__auto____$1){
var s__17136__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__17136__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17136__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17138 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17137 = (0);
while(true){
if((i__17137 < size__5479__auto__)){
var vec__17139 = cljs.core._nth(c__5478__auto__,i__17137);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17139,(0),null);
var vec__17142 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17139,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17142,(0),null);
var ax1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17142,(1),null);
var ax2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17142,(2),null);
cljs.core.chunk_append(b__17138,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))),ax1,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))),ax2,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1))))]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null)], null));

var G__17337 = (i__17137 + (1));
i__17137 = G__17337;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17138),valoric$ds$emit_rules_$_iter__17133_$_iter__17135(cljs.core.chunk_rest(s__17136__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17138),null);
}
} else {
var vec__17145 = cljs.core.first(s__17136__$2);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17145,(0),null);
var vec__17148 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17145,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17148,(0),null);
var ax1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17148,(1),null);
var ax2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17148,(2),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))),ax1,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))),ax2,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1))))]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null)], null),valoric$ds$emit_rules_$_iter__17133_$_iter__17135(cljs.core.rest(s__17136__$2)));
}
} else {
return null;
}
break;
}
});})(s__17134__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes))
,null,null));
});})(s__17134__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(axes));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$emit_rules_$_iter__17133(cljs.core.rest(s__17134__$1)));
} else {
var G__17338 = cljs.core.rest(s__17134__$1);
s__17134__$1 = G__17338;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$2((1),(8)));
})(),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17151(s__17152){
return (new cljs.core.LazySeq(null,(function (){
var s__17152__$1 = s__17152;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17152__$1);
if(temp__5804__auto__){
var s__17152__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17152__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17152__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17154 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17153 = (0);
while(true){
if((i__17153 < size__5479__auto__)){
var n = cljs.core._nth(c__5478__auto__,i__17153);
cljs.core.chunk_append(b__17154,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),["gap-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["gap",valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null)], null));

var G__17339 = (i__17153 + (1));
i__17153 = G__17339;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17154),valoric$ds$emit_rules_$_iter__17151(cljs.core.chunk_rest(s__17152__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17154),null);
}
} else {
var n = cljs.core.first(s__17152__$2);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),["gap-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["gap",valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null)], null),valoric$ds$emit_rules_$_iter__17151(cljs.core.rest(s__17152__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$2((1),(8)));
})()], 0));
var typed = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17155(s__17156){
return (new cljs.core.LazySeq(null,(function (){
var s__17156__$1 = s__17156;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17156__$1);
if(temp__5804__auto__){
var s__17156__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17156__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17156__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17158 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17157 = (0);
while(true){
if((i__17157 < size__5479__auto__)){
var vec__17159 = cljs.core._nth(c__5478__auto__,i__17157);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17159,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17159,(1),null);
var st = cljs.core.get.cljs$core$IFn$_invoke$arity$2(typ,k);
cljs.core.chunk_append(b__17158,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 3, ["font-size",valoric.ds.px(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"s")),"line-height",valoric.ds.px(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"l")),"font-weight",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"w"))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale",k], null)], null));

var G__17340 = (i__17157 + (1));
i__17157 = G__17340;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17158),valoric$ds$emit_rules_$_iter__17155(cljs.core.chunk_rest(s__17156__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17158),null);
}
} else {
var vec__17162 = cljs.core.first(s__17156__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17162,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17162,(1),null);
var st = cljs.core.get.cljs$core$IFn$_invoke$arity$2(typ,k);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 3, ["font-size",valoric.ds.px(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"s")),"line-height",valoric.ds.px(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"l")),"font-weight",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"w"))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale",k], null)], null),valoric$ds$emit_rules_$_iter__17155(cljs.core.rest(s__17156__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(type_class);
})();
var toned = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__17165){
var vec__17166 = p__17165;
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17166,(0),null);
var rs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17166,(1),null);
var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17169(s__17170){
return (new cljs.core.LazySeq(null,(function (){
var s__17170__$1 = s__17170;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17170__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var step = cljs.core.first(xs__6360__auto__);
var hex = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null));
var iterys__5476__auto__ = ((function (s__17170__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__17166,ramp,rs,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed){
return (function valoric$ds$emit_rules_$_iter__17169_$_iter__17171(s__17172){
return (new cljs.core.LazySeq(null,((function (s__17170__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__17166,ramp,rs,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed){
return (function (){
var s__17172__$1 = s__17172;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__17172__$1);
if(temp__5804__auto____$1){
var s__17172__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__17172__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17172__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17174 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17173 = (0);
while(true){
if((i__17173 < size__5479__auto__)){
var vec__17175 = cljs.core._nth(c__5478__auto__,i__17173);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17175,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17175,(1),null);
cljs.core.chunk_append(b__17174,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,hex]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null)], null));

var G__17341 = (i__17173 + (1));
i__17173 = G__17341;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17174),valoric$ds$emit_rules_$_iter__17169_$_iter__17171(cljs.core.chunk_rest(s__17172__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17174),null);
}
} else {
var vec__17178 = cljs.core.first(s__17172__$2);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17178,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17178,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,hex]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null)], null),valoric$ds$emit_rules_$_iter__17169_$_iter__17171(cljs.core.rest(s__17172__$2)));
}
} else {
return null;
}
break;
}
});})(s__17170__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__17166,ramp,rs,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed))
,null,null));
});})(s__17170__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__17166,ramp,rs,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c-","color"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["bg-","background-color"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["b-","border-color"], null)], null)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$emit_rules_$_iter__17169(cljs.core.rest(s__17170__$1)));
} else {
var G__17342 = cljs.core.rest(s__17170__$1);
s__17170__$1 = G__17342;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(valoric.ds.step_num,rs));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ramp_steps], 0));
var role_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17181(s__17182){
return (new cljs.core.LazySeq(null,(function (){
var s__17182__$1 = s__17182;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17182__$1);
if(temp__5804__auto__){
var s__17182__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17182__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17182__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17184 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17183 = (0);
while(true){
if((i__17183 < size__5479__auto__)){
var vec__17185 = cljs.core._nth(c__5478__auto__,i__17183);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17185,(0),null);
var vec__17188 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17185,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17188,(0),null);
var role = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17188,(1),null);
cljs.core.chunk_append(b__17184,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.hex_of(role)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",role], null)], null));

var G__17343 = (i__17183 + (1));
i__17183 = G__17343;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17184),valoric$ds$emit_rules_$_iter__17181(cljs.core.chunk_rest(s__17182__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17184),null);
}
} else {
var vec__17191 = cljs.core.first(s__17182__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17191,(0),null);
var vec__17194 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17191,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17194,(0),null);
var role = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17194,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.hex_of(role)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",role], null)], null),valoric$ds$emit_rules_$_iter__17181(cljs.core.rest(s__17182__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(roles);
})();
var radius_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17197(s__17198){
return (new cljs.core.LazySeq(null,(function (){
var s__17198__$1 = s__17198;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17198__$1);
if(temp__5804__auto__){
var s__17198__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17198__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17198__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17200 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17199 = (0);
while(true){
if((i__17199 < size__5479__auto__)){
var vec__17201 = cljs.core._nth(c__5478__auto__,i__17199);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17201,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17201,(1),null);
cljs.core.chunk_append(b__17200,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["border-radius",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"full"))?"999px":valoric.ds.px(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",k], null))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",k], null)], null));

var G__17344 = (i__17199 + (1));
i__17199 = G__17344;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17200),valoric$ds$emit_rules_$_iter__17197(cljs.core.chunk_rest(s__17198__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17200),null);
}
} else {
var vec__17204 = cljs.core.first(s__17198__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17204,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17204,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["border-radius",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"full"))?"999px":valoric.ds.px(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",k], null))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",k], null)], null),valoric$ds$emit_rules_$_iter__17197(cljs.core.rest(s__17198__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(radius);
})();
var elev_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17207(s__17208){
return (new cljs.core.LazySeq(null,(function (){
var s__17208__$1 = s__17208;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17208__$1);
if(temp__5804__auto__){
var s__17208__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17208__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17208__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17210 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17209 = (0);
while(true){
if((i__17209 < size__5479__auto__)){
var vec__17211 = cljs.core._nth(c__5478__auto__,i__17209);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17211,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17211,(1),null);
cljs.core.chunk_append(b__17210,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["box-shadow",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["elevation",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["elevation",k], null)], null));

var G__17345 = (i__17209 + (1));
i__17209 = G__17345;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17210),valoric$ds$emit_rules_$_iter__17207(cljs.core.chunk_rest(s__17208__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17210),null);
}
} else {
var vec__17214 = cljs.core.first(s__17208__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17214,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17214,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["box-shadow",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["elevation",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["elevation",k], null)], null),valoric$ds$emit_rules_$_iter__17207(cljs.core.rest(s__17208__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(elev);
})();
var hl_rule = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"hl",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 2, ["border-top",["1px solid ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.ds.hex_of("hairline"))].join(''),"border-bottom",["1px solid ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.ds.hex_of("hairline"))].join('')], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic","hairline"], null)], null)], null);
var stroke_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17217(s__17218){
return (new cljs.core.LazySeq(null,(function (){
var s__17218__$1 = s__17218;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17218__$1);
if(temp__5804__auto__){
var s__17218__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17218__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17218__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17220 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17219 = (0);
while(true){
if((i__17219 < size__5479__auto__)){
var vec__17221 = cljs.core._nth(c__5478__auto__,i__17219);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17221,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17221,(1),null);
cljs.core.chunk_append(b__17220,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["border-width",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["stroke",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["stroke",k], null)], null));

var G__17346 = (i__17219 + (1));
i__17219 = G__17346;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17220),valoric$ds$emit_rules_$_iter__17217(cljs.core.chunk_rest(s__17218__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17220),null);
}
} else {
var vec__17224 = cljs.core.first(s__17218__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17224,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17224,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["border-width",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["stroke",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["stroke",k], null)], null),valoric$ds$emit_rules_$_iter__17217(cljs.core.rest(s__17218__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(stroke);
})();
var motion_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17227(s__17228){
return (new cljs.core.LazySeq(null,(function (){
var s__17228__$1 = s__17228;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17228__$1);
if(temp__5804__auto__){
var s__17228__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17228__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17228__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17230 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17229 = (0);
while(true){
if((i__17229 < size__5479__auto__)){
var vec__17231 = cljs.core._nth(c__5478__auto__,i__17229);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17231,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17231,(1),null);
cljs.core.chunk_append(b__17230,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 3, ["transition-duration",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion",k], null)),"transition-timing-function",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion","ease"], null)),"transition-property","color, background-color, border-color, opacity, transform"], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion",k], null)], null));

var G__17347 = (i__17229 + (1));
i__17229 = G__17347;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17230),valoric$ds$emit_rules_$_iter__17227(cljs.core.chunk_rest(s__17228__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17230),null);
}
} else {
var vec__17234 = cljs.core.first(s__17228__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17234,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17234,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 3, ["transition-duration",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion",k], null)),"transition-timing-function",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion","ease"], null)),"transition-property","color, background-color, border-color, opacity, transform"], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion",k], null)], null),valoric$ds$emit_rules_$_iter__17227(cljs.core.rest(s__17228__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(motion);
})();
var measure_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17237(s__17238){
return (new cljs.core.LazySeq(null,(function (){
var s__17238__$1 = s__17238;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17238__$1);
if(temp__5804__auto__){
var s__17238__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17238__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17238__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17240 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17239 = (0);
while(true){
if((i__17239 < size__5479__auto__)){
var vec__17241 = cljs.core._nth(c__5478__auto__,i__17239);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17241,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17241,(1),null);
cljs.core.chunk_append(b__17240,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["max-width",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["measure",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["measure",k], null)], null));

var G__17348 = (i__17239 + (1));
i__17239 = G__17348;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17240),valoric$ds$emit_rules_$_iter__17237(cljs.core.chunk_rest(s__17238__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17240),null);
}
} else {
var vec__17244 = cljs.core.first(s__17238__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17244,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17244,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["max-width",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["measure",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["measure",k], null)], null),valoric$ds$emit_rules_$_iter__17237(cljs.core.rest(s__17238__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(measure);
})();
var weight_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17247(s__17248){
return (new cljs.core.LazySeq(null,(function (){
var s__17248__$1 = s__17248;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17248__$1);
if(temp__5804__auto__){
var s__17248__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17248__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17248__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17250 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17249 = (0);
while(true){
if((i__17249 < size__5479__auto__)){
var vec__17251 = cljs.core._nth(c__5478__auto__,i__17249);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17251,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17251,(1),null);
cljs.core.chunk_append(b__17250,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["font-weight",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"fw6semi"))?cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(typ,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["3","w"], null))):cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["weight",k], null))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"fw6semi"))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale","3","w"], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["weight",k], null))], null));

var G__17349 = (i__17249 + (1));
i__17249 = G__17349;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17250),valoric$ds$emit_rules_$_iter__17247(cljs.core.chunk_rest(s__17248__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17250),null);
}
} else {
var vec__17254 = cljs.core.first(s__17248__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17254,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17254,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["font-weight",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"fw6semi"))?cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(typ,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["3","w"], null))):cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["weight",k], null))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"fw6semi"))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale","3","w"], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["weight",k], null))], null),valoric$ds$emit_rules_$_iter__17247(cljs.core.rest(s__17248__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(weight);
})();
var track_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17257(s__17258){
return (new cljs.core.LazySeq(null,(function (){
var s__17258__$1 = s__17258;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17258__$1);
if(temp__5804__auto__){
var s__17258__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17258__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17258__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17260 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17259 = (0);
while(true){
if((i__17259 < size__5479__auto__)){
var vec__17261 = cljs.core._nth(c__5478__auto__,i__17259);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17261,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17261,(1),null);
cljs.core.chunk_append(b__17260,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["letter-spacing",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["track",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["track",k], null)], null));

var G__17350 = (i__17259 + (1));
i__17259 = G__17350;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17260),valoric$ds$emit_rules_$_iter__17257(cljs.core.chunk_rest(s__17258__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17260),null);
}
} else {
var vec__17264 = cljs.core.first(s__17258__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17264,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17264,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["letter-spacing",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["track",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["track",k], null)], null),valoric$ds$emit_rules_$_iter__17257(cljs.core.rest(s__17258__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(track);
})();
var serif_rule = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"f-serif",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["font-family",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","serif"], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","serif"], null)], null)], null);
var layout_primitives = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__17267){
var vec__17268 = p__17267;
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17268,(0),null);
var props = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17268,(1),null);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),props,new cljs.core.Keyword(null,"src","src",-1651076051),null], null);
}),new cljs.core.PersistentVector(null, 17, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["flx",new cljs.core.PersistentArrayMap(null, 1, ["display","flex"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["flx-row",new cljs.core.PersistentArrayMap(null, 2, ["display","flex","flex-direction","row"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["flx-col",new cljs.core.PersistentArrayMap(null, 2, ["display","flex","flex-direction","column"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["items-center",new cljs.core.PersistentArrayMap(null, 1, ["align-items","center"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["items-start",new cljs.core.PersistentArrayMap(null, 1, ["align-items","flex-start"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["items-end",new cljs.core.PersistentArrayMap(null, 1, ["align-items","flex-end"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["justify-center",new cljs.core.PersistentArrayMap(null, 1, ["justify-content","center"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["justify-between",new cljs.core.PersistentArrayMap(null, 1, ["justify-content","space-between"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["justify-start",new cljs.core.PersistentArrayMap(null, 1, ["justify-content","flex-start"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["justify-end",new cljs.core.PersistentArrayMap(null, 1, ["justify-content","flex-end"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["wrap",new cljs.core.PersistentArrayMap(null, 1, ["flex-wrap","wrap"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["flex-1",new cljs.core.PersistentArrayMap(null, 1, ["flex","1 1 0%"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ov-auto",new cljs.core.PersistentArrayMap(null, 1, ["overflow","auto"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ov-hide",new cljs.core.PersistentArrayMap(null, 1, ["overflow","hidden"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["mn-w-0",new cljs.core.PersistentArrayMap(null, 1, ["min-width","0"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["mn-h-0",new cljs.core.PersistentArrayMap(null, 1, ["min-height","0"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ellipsis",new cljs.core.PersistentArrayMap(null, 3, ["overflow","hidden","text-overflow","ellipsis","white-space","nowrap"], null)], null)], null));
var sizing = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__17271(s__17272){
return (new cljs.core.LazySeq(null,(function (){
var s__17272__$1 = s__17272;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17272__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var n = cljs.core.first(xs__6360__auto__);
if(cljs.core.integer_QMARK_(n)){
var iterys__5476__auto__ = ((function (s__17272__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules,radius_rules,elev_rules,hl_rule,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives){
return (function valoric$ds$emit_rules_$_iter__17271_$_iter__17273(s__17274){
return (new cljs.core.LazySeq(null,((function (s__17272__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules,radius_rules,elev_rules,hl_rule,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives){
return (function (){
var s__17274__$1 = s__17274;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__17274__$1);
if(temp__5804__auto____$1){
var s__17274__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__17274__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17274__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17276 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17275 = (0);
while(true){
if((i__17275 < size__5479__auto__)){
var vec__17277 = cljs.core._nth(c__5478__auto__,i__17275);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17277,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17277,(1),null);
cljs.core.chunk_append(b__17276,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.px(n)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["workbench",cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx)], null)], null));

var G__17351 = (i__17275 + (1));
i__17275 = G__17351;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17276),valoric$ds$emit_rules_$_iter__17271_$_iter__17273(cljs.core.chunk_rest(s__17274__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17276),null);
}
} else {
var vec__17280 = cljs.core.first(s__17274__$2);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17280,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17280,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.px(n)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["workbench",cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx)], null)], null),valoric$ds$emit_rules_$_iter__17271_$_iter__17273(cljs.core.rest(s__17274__$2)));
}
} else {
return null;
}
break;
}
});})(s__17272__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules,radius_rules,elev_rules,hl_rule,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives))
,null,null));
});})(s__17272__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules,radius_rules,elev_rules,hl_rule,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["w","width"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["h","height"], null)], null)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$emit_rules_$_iter__17271(cljs.core.rest(s__17272__$1)));
} else {
var G__17352 = cljs.core.rest(s__17272__$1);
s__17272__$1 = G__17352;
continue;
}
} else {
var G__17353 = cljs.core.rest(s__17272__$1);
s__17272__$1 = G__17353;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.distinct.cljs$core$IFn$_invoke$arity$1(cljs.core.vals(cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"workbench"))));
})();
return cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic(spacing,typed,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([toned,role_rules,radius_rules,elev_rules,hl_rule,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives,sizing,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-100vh",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["height","100vh"], null),new cljs.core.Keyword(null,"src","src",-1651076051),null], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-100vw",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["width","100vw"], null),new cljs.core.Keyword(null,"src","src",-1651076051),null], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-100%",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["height","100%"], null),new cljs.core.Keyword(null,"src","src",-1651076051),null], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-100%",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["width","100%"], null),new cljs.core.Keyword(null,"src","src",-1651076051),null], null)], null)], 0));
});
/**
 * The closed class set — every class the generated stylesheet owns. The cls
 *   helper accepts only members; a class that is not here does not exist.
 */
valoric.ds.classes = (new cljs.core.Delay((function (){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996)),valoric.ds.emit_rules());
}),null));
/**
 * The one class helper (SPEC 04 §1): (cls :pa3 :bg-desk :t2) → a class
 *   string. An unknown class or an off-scale literal throws — unrepresentable,
 *   not handled (canon 20).
 */
valoric.ds.cls = (function valoric$ds$cls(var_args){
var args__5732__auto__ = [];
var len__5726__auto___17354 = arguments.length;
var i__5727__auto___17355 = (0);
while(true){
if((i__5727__auto___17355 < len__5726__auto___17354)){
args__5732__auto__.push((arguments[i__5727__auto___17355]));

var G__17356 = (i__5727__auto___17355 + (1));
i__5727__auto___17355 = G__17356;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return valoric.ds.cls.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(valoric.ds.cls.cljs$core$IFn$_invoke$arity$variadic = (function (ks){
var set = cljs.core.deref(valoric.ds.classes);
var seq__17284_17357 = cljs.core.seq(ks);
var chunk__17285_17358 = null;
var count__17286_17359 = (0);
var i__17287_17360 = (0);
while(true){
if((i__17287_17360 < count__17286_17359)){
var k_17361 = chunk__17285_17358.cljs$core$IIndexed$_nth$arity$2(null,i__17287_17360);
var n_17362 = cljs.core.name(k_17361);
if(cljs.core.contains_QMARK_(set,n_17362)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["no such class: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_17361], 0))," \u2014 a class the stylesheet does not own does not exist"].join(''),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),k_17361,new cljs.core.Keyword(null,"closed-count","closed-count",278167310),cljs.core.count(set)], null));
}


var G__17363 = seq__17284_17357;
var G__17364 = chunk__17285_17358;
var G__17365 = count__17286_17359;
var G__17366 = (i__17287_17360 + (1));
seq__17284_17357 = G__17363;
chunk__17285_17358 = G__17364;
count__17286_17359 = G__17365;
i__17287_17360 = G__17366;
continue;
} else {
var temp__5804__auto___17367 = cljs.core.seq(seq__17284_17357);
if(temp__5804__auto___17367){
var seq__17284_17368__$1 = temp__5804__auto___17367;
if(cljs.core.chunked_seq_QMARK_(seq__17284_17368__$1)){
var c__5525__auto___17369 = cljs.core.chunk_first(seq__17284_17368__$1);
var G__17370 = cljs.core.chunk_rest(seq__17284_17368__$1);
var G__17371 = c__5525__auto___17369;
var G__17372 = cljs.core.count(c__5525__auto___17369);
var G__17373 = (0);
seq__17284_17357 = G__17370;
chunk__17285_17358 = G__17371;
count__17286_17359 = G__17372;
i__17287_17360 = G__17373;
continue;
} else {
var k_17374 = cljs.core.first(seq__17284_17368__$1);
var n_17375 = cljs.core.name(k_17374);
if(cljs.core.contains_QMARK_(set,n_17375)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["no such class: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_17374], 0))," \u2014 a class the stylesheet does not own does not exist"].join(''),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),k_17374,new cljs.core.Keyword(null,"closed-count","closed-count",278167310),cljs.core.count(set)], null));
}


var G__17376 = cljs.core.next(seq__17284_17368__$1);
var G__17377 = null;
var G__17378 = (0);
var G__17379 = (0);
seq__17284_17357 = G__17376;
chunk__17285_17358 = G__17377;
count__17286_17359 = G__17378;
i__17287_17360 = G__17379;
continue;
}
} else {
}
}
break;
}

return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.name,ks));
}));

(valoric.ds.cls.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(valoric.ds.cls.cljs$lang$applyTo = (function (seq17283){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq17283));
}));

/**
 * The generated stylesheet, from the class table. Pure: identical bytes for
 *   identical tokens (the golden gate compares this to the checked-in file).
 */
valoric.ds.emit_css = (function valoric$ds$emit_css(){
var body = clojure.string.join.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function valoric$ds$emit_css_$_iter__17288(s__17289){
return (new cljs.core.LazySeq(null,(function (){
var s__17289__$1 = s__17289;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__17289__$1);
if(temp__5804__auto__){
var s__17289__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__17289__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17289__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17291 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17290 = (0);
while(true){
if((i__17290 < size__5479__auto__)){
var map__17292 = cljs.core._nth(c__5478__auto__,i__17290);
var map__17292__$1 = cljs.core.__destructure_map(map__17292);
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17292__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var props = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17292__$1,new cljs.core.Keyword(null,"props","props",453281727));
cljs.core.chunk_append(b__17291,[".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$),"{",clojure.string.join.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = ((function (i__17290,map__17292,map__17292__$1,class$,props,c__5478__auto__,size__5479__auto__,b__17291,s__17289__$2,temp__5804__auto__){
return (function valoric$ds$emit_css_$_iter__17288_$_iter__17303(s__17304){
return (new cljs.core.LazySeq(null,((function (i__17290,map__17292,map__17292__$1,class$,props,c__5478__auto__,size__5479__auto__,b__17291,s__17289__$2,temp__5804__auto__){
return (function (){
var s__17304__$1 = s__17304;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__17304__$1);
if(temp__5804__auto____$1){
var s__17304__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__17304__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__17304__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__17306 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__17305 = (0);
while(true){
if((i__17305 < size__5479__auto____$1)){
var vec__17307 = cljs.core._nth(c__5478__auto____$1,i__17305);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17307,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17307,(1),null);
cljs.core.chunk_append(b__17306,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),";"].join(''));

var G__17380 = (i__17305 + (1));
i__17305 = G__17380;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17306),valoric$ds$emit_css_$_iter__17288_$_iter__17303(cljs.core.chunk_rest(s__17304__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17306),null);
}
} else {
var vec__17310 = cljs.core.first(s__17304__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17310,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17310,(1),null);
return cljs.core.cons([cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),";"].join(''),valoric$ds$emit_css_$_iter__17288_$_iter__17303(cljs.core.rest(s__17304__$2)));
}
} else {
return null;
}
break;
}
});})(i__17290,map__17292,map__17292__$1,class$,props,c__5478__auto__,size__5479__auto__,b__17291,s__17289__$2,temp__5804__auto__))
,null,null));
});})(i__17290,map__17292,map__17292__$1,class$,props,c__5478__auto__,size__5479__auto__,b__17291,s__17289__$2,temp__5804__auto__))
;
return iter__5480__auto__(props);
})()),"}"].join(''));

var G__17381 = (i__17290 + (1));
i__17290 = G__17381;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17291),valoric$ds$emit_css_$_iter__17288(cljs.core.chunk_rest(s__17289__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17291),null);
}
} else {
var map__17313 = cljs.core.first(s__17289__$2);
var map__17313__$1 = cljs.core.__destructure_map(map__17313);
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17313__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var props = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17313__$1,new cljs.core.Keyword(null,"props","props",453281727));
return cljs.core.cons([".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$),"{",clojure.string.join.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = ((function (map__17313,map__17313__$1,class$,props,s__17289__$2,temp__5804__auto__){
return (function valoric$ds$emit_css_$_iter__17288_$_iter__17324(s__17325){
return (new cljs.core.LazySeq(null,(function (){
var s__17325__$1 = s__17325;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__17325__$1);
if(temp__5804__auto____$1){
var s__17325__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__17325__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__17325__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__17327 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__17326 = (0);
while(true){
if((i__17326 < size__5479__auto__)){
var vec__17328 = cljs.core._nth(c__5478__auto__,i__17326);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17328,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17328,(1),null);
cljs.core.chunk_append(b__17327,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),";"].join(''));

var G__17382 = (i__17326 + (1));
i__17326 = G__17382;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__17327),valoric$ds$emit_css_$_iter__17288_$_iter__17324(cljs.core.chunk_rest(s__17325__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__17327),null);
}
} else {
var vec__17331 = cljs.core.first(s__17325__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17331,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17331,(1),null);
return cljs.core.cons([cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),";"].join(''),valoric$ds$emit_css_$_iter__17288_$_iter__17324(cljs.core.rest(s__17325__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(map__17313,map__17313__$1,class$,props,s__17289__$2,temp__5804__auto__))
;
return iter__5480__auto__(props);
})()),"}"].join(''),valoric$ds$emit_css_$_iter__17288(cljs.core.rest(s__17289__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(valoric.ds.emit_rules());
})());
return ["/* generated from ds/tokens.edn by valoric.ds/emit-css \u2014 do not edit;\n","   a class that is not here does not exist (SPEC 04 \u00A71) */\n",body,"\n"].join('');
});

//# sourceMappingURL=valoric.ds.js.map
