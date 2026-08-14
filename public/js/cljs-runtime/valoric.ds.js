goog.provide('valoric.ds');
valoric.ds.tokens_file = "ds/tokens.edn";
valoric.ds.tokens = (function valoric$ds$tokens(){
return cljs.core.PersistentHashMap.fromArrays(["blue","track","space","ink","semantic","workbench","paper","elevation","border","measure","radius","stroke","surface","green","red","type","amber","hairline","focus-ring","motion","themes","grid-dot","weight"],[new cljs.core.PersistentArrayMap(null, 6, ["10","#EDF5FF","20","#DCEBFF","40","#7FC0FF","60","#0D82F5","70","#0A66C2","80","#084C91"], null),new cljs.core.PersistentArrayMap(null, 3, ["flat","0em","tight","-0.01em","wide","0.08em"], null),new cljs.core.PersistentArrayMap(null, 8, ["between-groups",(16),"between-sections",(32),"group-pad",(12),"inline",(4),"micro",(2),"page",(64),"unit",(8),"within-group",(8)], null),new cljs.core.PersistentArrayMap(null, 4, ["100","#141414","30","#BDBDBD","50","#8C8C8C","70","#575757"], null),cljs.core.PersistentHashMap.fromArrays(["grammar","text-muted","refusal-soft","alive-soft","refusal","grammar-soft","focus","grammar-border","surface-raised","surface-desk","text-secondary","hairline","golem-soft","golem","text-primary","alive"],["blue-60","ink-50","red-10","green-10","red-60","blue-10","blue-40","blue-40","surface-layer","surface-base","ink-70","border-hairline","amber-10","amber-60","ink-100","green-60"]),cljs.core.PersistentHashMap.fromArrays(["margin","timeline","slot","toolbar","side-dock","status-bar","bezel","stage-min","ctl","popover","row","gutter","modes","preview","page","frame","rail","panel-title-row"],[new cljs.core.PersistentArrayMap(null, 2, ["page",(24),"panel",(8)], null),new cljs.core.PersistentArrayMap(null, 2, ["max",(320),"min",(96)], null),new cljs.core.PersistentArrayMap(null, 3, ["default",(192),"max",(320),"min",(96)], null),(40),new cljs.core.PersistentArrayMap(null, 3, ["default",(240),"max",(360),"min",(200)], null),(24),new cljs.core.PersistentArrayMap(null, 4, ["band",(2),"desktop",new cljs.core.PersistentArrayMap(null, 2, ["color","#CFCFCF","radius",(2)], null),"phone",new cljs.core.PersistentArrayMap(null, 2, ["color","#141414","radius",(12)], null),"tablet",new cljs.core.PersistentArrayMap(null, 2, ["color","#8C8C8C","radius",(8)], null)], null),(480),(24),(280),(24),(24),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["design","logic","motion"], null),(192),new cljs.core.PersistentArrayMap(null, 3, ["design",new cljs.core.PersistentArrayMap(null, 3, ["panel1",(240),"panel2",(240),"toolbar",(40)], null),"logic",new cljs.core.PersistentArrayMap(null, 3, ["panel1",(240),"panel2",(240),"toolbar",(40)], null),"motion",new cljs.core.PersistentArrayMap(null, 3, ["panel1",(240),"panel2",(240),"toolbar",(40)], null)], null),new cljs.core.PersistentArrayMap(null, 3, ["desktop",new cljs.core.PersistentArrayMap(null, 2, ["h",(900),"w",(1440)], null),"phone",new cljs.core.PersistentArrayMap(null, 2, ["h",(812),"w",(375)], null),"tablet",new cljs.core.PersistentArrayMap(null, 2, ["h",(1194),"w",(834)], null)], null),new cljs.core.PersistentArrayMap(null, 2, ["default",(56),"icon-only",(40)], null),(24)]),new cljs.core.PersistentArrayMap(null, 6, ["0","#FFFFFF","10","#FCFCFC","20","#F5F5F5","30","#EBEBEB","40","#E0E0E0","50","#CFCFCF"], null),new cljs.core.PersistentArrayMap(null, 4, ["1","0 1px 2px rgba(0,0,0,0.06)","2","0 2px 6px rgba(0,0,0,0.08)","3","0 8px 24px rgba(0,0,0,0.12)","hard","4px 4px 0 0 #141414"], null),new cljs.core.PersistentArrayMap(null, 1, ["hairline","#E0E0E0"], null),new cljs.core.PersistentArrayMap(null, 4, ["full","none","narrow","34rem","text","44rem","wide","64rem"], null),new cljs.core.PersistentArrayMap(null, 4, ["full",(999),"l",(6),"m",(4),"s",(2)], null),new cljs.core.PersistentArrayMap(null, 3, ["hair","var(--hairline-w)","thick","6px","thin","2px"], null),new cljs.core.PersistentArrayMap(null, 2, ["base","#F5F5F5","layer","#FFFFFF"], null),new cljs.core.PersistentArrayMap(null, 4, ["10","#EAF8F0","20","#D6F1E2","60","#14AE5C","70","#0E7A41"], null),new cljs.core.PersistentArrayMap(null, 4, ["10","#FDECEB","40","#F4A9A4","60","#E5484D","70","#A82A2E"], null),new cljs.core.PersistentArrayMap(null, 4, ["mono","SF Mono","sans","SF Pro Text","scale",cljs.core.PersistentHashMap.fromArrays(["3","4","mono_1","7","5","_1","mono_2","6","_2","1","0","2","mono0"],[new cljs.core.PersistentArrayMap(null, 3, ["l",(24),"s",(18),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(32),"s",(24),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(16),"s",(10),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(76),"s",(72),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(40),"s",(32),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(16),"s",(11),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(12),"s",(9),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(56),"s",(48),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(12),"s",(9),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(16),"s",(12),"w",(500)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(20),"s",(13),"w",(400)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(20),"s",(14),"w",(600)], null),new cljs.core.PersistentArrayMap(null, 3, ["l",(20),"s",(12),"w",(400)], null)]),"serif","Instrument Serif"], null),new cljs.core.PersistentArrayMap(null, 5, ["10","#FFF8E6","20","#FFEFC4","40","#FFD666","60","#E8A200","70","#7A5600"], null),new cljs.core.PersistentArrayMap(null, 2, ["retina",0.5,"w",(1)], null),"0 0 0 1px #FFFFFF, 0 0 0 3px #7FC0FF",new cljs.core.PersistentArrayMap(null, 4, ["base","150ms","ease","cubic-bezier(0.3,0.7,0.4,1)","fast","80ms","slow","240ms"], null),new cljs.core.PersistentArrayMap(null, 1, ["dark",new cljs.core.PersistentArrayMap(null, 4, ["ink",new cljs.core.PersistentArrayMap(null, 4, ["30","#878787","50","#C1C1C1","70","#E9E9E9","100","#FDFDFD"], null),"paper",new cljs.core.PersistentArrayMap(null, 6, ["0","#141414","10","#1A1A1A","20","#282828","30","#3C3C3C","40","#505050","50","#6C6C6C"], null),"surface",new cljs.core.PersistentArrayMap(null, 2, ["base","#1a1a1a","layer","#1e1e1e"], null),"border",new cljs.core.PersistentArrayMap(null, 1, ["hairline","rgba(255,255,255,0.06)"], null)], null)], null),"#DCDCDC",new cljs.core.PersistentArrayMap(null, 5, ["black",(900),"bold",(700),"book",(400),"light",(300),"med",(500)], null)]);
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
/**
 * The device frame presets (SPEC 03 §4): phone/tablet/desktop w+h from the
 *   tokens' workbench section — the single source, never hand-copied.
 */
valoric.ds.frame_sizes = (function valoric$ds$frame_sizes(){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["workbench","frame"], null));
});
/**
 * One preset as {:h int :w int}, or nil for a key the tokens do not name.
 */
valoric.ds.frame_size = (function valoric$ds$frame_size(k){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.frame_sizes(),cljs.core.name(k));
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
valoric.ds.radius = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__19942_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["r-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__19942_SHARP_)].join(''));
})),cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),"radius")));
valoric.ds.motion = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__19943_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["mo-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__19943_SHARP_)].join(''));
})),cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),"motion")));
valoric.ds.stroke = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p1__19944_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(["sk-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__19944_SHARP_)].join(''));
})),cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),"stroke")));
/**
 * The closed spacing values (px), for gate 1: gaps must be on scale.
 */
valoric.ds.space_steps = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,cljs.core.vals(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),"space")));
/**
 * The spacing ladder, in class order (SPEC 04 §2): space token key at each
 *   step 1..7 — the same ladder the emitter iterates. within-group shares the
 *   unit value, so it lands on the same step.
 */
valoric.ds.space_steps_order = new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, ["micro","inline","unit","group-pad","between-groups","between-sections","page"], null);
/**
 * Space keys whose value already has a step (same px, one class — canon 2:
 *   one concept per name, one class per value).
 */
valoric.ds.space_aliases = new cljs.core.PersistentArrayMap(null, 1, ["within-group","unit"], null);
valoric.ds.space_keys = valoric.ds.space_steps_order;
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
var G__20321 = sem;
s = G__20321;
continue;
} else {
var vec__19945 = clojure.string.split.cljs$core$IFn$_invoke$arity$2(s,/-/);
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19945,(0),null);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19945,(1),null);
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null));
}
break;
}
});
/**
 * The ramp a color spec walks to ('ink-100' → "ink", 'text-primary' →
 *   'ink-100' → "ink"). Theme-dependence is decided at the ramp, by test.
 */
valoric.ds.ramp_of = (function valoric$ds$ramp_of(spec){
var t = valoric.ds.tokens();
var s = spec;
while(true){
var temp__5802__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",s], null));
if(cljs.core.truth_(temp__5802__auto__)){
var sem = temp__5802__auto__;
var G__20325 = sem;
s = G__20325;
continue;
} else {
return cljs.core.first(clojure.string.split.cljs$core$IFn$_invoke$arity$2(s,/-/));
}
break;
}
});
/**
 * D-C20: the dark theme is a ramp swap — same roles, swapped values. A
 *   monochrome spec (ink/paper) resolves through the derived dark ramp; a
 *   crayon spec resolves identically in both themes (the four meanings are
 *   fixed).
 */
valoric.ds.dark_hex_of = (function valoric$ds$dark_hex_of(spec){
var t = valoric.ds.tokens();
var resolved = (function (){var s = spec;
while(true){
var temp__5802__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",s], null));
if(cljs.core.truth_(temp__5802__auto__)){
var sem = temp__5802__auto__;
var G__20326 = sem;
s = G__20326;
continue;
} else {
return s;
}
break;
}
})();
var vec__19948 = clojure.string.split.cljs$core$IFn$_invoke$arity$2(resolved,/-/);
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19948,(0),null);
var step = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19948,(1),null);
var dark = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["themes","dark",ramp,step], null));
var or__5002__auto__ = dark;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null));
}
});
valoric.ds.px = (function valoric$ds$px(v){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),"px"].join('');
});
/**
 * The hex of a color spec, per theme (D-C20): the dark theme is a ramp swap
 *   — monochrome specs (ink/paper, roles that walk there) resolve through the
 *   derived dark set; the four crayon meanings resolve identically in both
 *   themes. The canvas seat and the emitter resolve colors through the same
 *   walk.
 */
valoric.ds.color_of = (function valoric$ds$color_of(spec,theme){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(theme,new cljs.core.Keyword(null,"dark","dark",1818973999))){
return valoric.ds.dark_hex_of(spec);
} else {
return valoric.ds.hex_of(spec);
}
});
/**
 * D-C20: the dark theme is a scoped ramp swap — one class table, two value
 *   sets; the same classes resolve per theme, decided once at the root.
 */
valoric.ds.dark_scope = "[data-theme=\"dark\"]";
/**
 * The role class table (SPEC 04 §4): chrome wears roles, creations wear
 *   tones. Every role class resolves through the semantic token map.
 */
valoric.ds.roles_map = cljs.core.PersistentHashMap.fromArrays(["bg-golem-soft","c-primary","c-refusal","bg-refusal-soft","b-grammar","c-grammar","bg-alive-soft","bg-grammar-soft","bg-desk","c-golem","bg-raised","c-secondary","c-alive","b-focus","c-muted"],[new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","golem-soft"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","text-primary"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","refusal"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","refusal-soft"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["border-color","grammar-border"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","grammar"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","alive-soft"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","grammar-soft"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","surface-desk"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","golem"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["background-color","surface-raised"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","text-secondary"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","alive"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["border-color","focus"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["color","text-muted"], null)]);
/**
 * The closed role class set — the chrome vocabulary's colored members,
 *   including the hairline group class.
 */
valoric.ds.role_classes = (new cljs.core.Delay((function (){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["hl",null], null), null),cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.first),valoric.ds.roles_map);
}),null));
/**
 * The four crayon ramp classes (blue/amber/green/red) — meaning-bearing,
 *   refused in chrome (a chrome paint that is a tone is a lint failure).
 */
valoric.ds.chromatic_tones = (new cljs.core.Delay((function (){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$1((function (ramp){
var iter__5480__auto__ = (function valoric$ds$iter__19951(s__19952){
return (new cljs.core.LazySeq(null,(function (){
var s__19952__$1 = s__19952;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__19952__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var step = cljs.core.first(xs__6360__auto__);
var iterys__5476__auto__ = ((function (s__19952__$1,step,xs__6360__auto__,temp__5804__auto__){
return (function valoric$ds$iter__19951_$_iter__19953(s__19954){
return (new cljs.core.LazySeq(null,((function (s__19952__$1,step,xs__6360__auto__,temp__5804__auto__){
return (function (){
var s__19954__$1 = s__19954;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__19954__$1);
if(temp__5804__auto____$1){
var s__19954__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__19954__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__19954__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__19956 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__19955 = (0);
while(true){
if((i__19955 < size__5479__auto__)){
var pfx = cljs.core._nth(c__5478__auto__,i__19955);
cljs.core.chunk_append(b__19956,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''));

var G__20328 = (i__19955 + (1));
i__19955 = G__20328;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__19956),valoric$ds$iter__19951_$_iter__19953(cljs.core.chunk_rest(s__19954__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__19956),null);
}
} else {
var pfx = cljs.core.first(s__19954__$2);
return cljs.core.cons([cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),valoric$ds$iter__19951_$_iter__19953(cljs.core.rest(s__19954__$2)));
}
} else {
return null;
}
break;
}
});})(s__19952__$1,step,xs__6360__auto__,temp__5804__auto__))
,null,null));
});})(s__19952__$1,step,xs__6360__auto__,temp__5804__auto__))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c-","bg-","b-"], null)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$iter__19951(cljs.core.rest(s__19952__$1)));
} else {
var G__20329 = cljs.core.rest(s__19952__$1);
s__19952__$1 = G__20329;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),ramp)));
})),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["blue","amber","green","red"], null));
}),null));
/**
 * The monochrome ramp classes (ink/paper) — the neutral axis, legal in both
 *   vocabularies (the D-C20 ink/paper chrome).
 */
valoric.ds.neutral_tones = (new cljs.core.Delay((function (){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$1((function (ramp){
var iter__5480__auto__ = (function valoric$ds$iter__19957(s__19958){
return (new cljs.core.LazySeq(null,(function (){
var s__19958__$1 = s__19958;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__19958__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var step = cljs.core.first(xs__6360__auto__);
var iterys__5476__auto__ = ((function (s__19958__$1,step,xs__6360__auto__,temp__5804__auto__){
return (function valoric$ds$iter__19957_$_iter__19959(s__19960){
return (new cljs.core.LazySeq(null,((function (s__19958__$1,step,xs__6360__auto__,temp__5804__auto__){
return (function (){
var s__19960__$1 = s__19960;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__19960__$1);
if(temp__5804__auto____$1){
var s__19960__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__19960__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__19960__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__19962 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__19961 = (0);
while(true){
if((i__19961 < size__5479__auto__)){
var pfx = cljs.core._nth(c__5478__auto__,i__19961);
cljs.core.chunk_append(b__19962,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''));

var G__20333 = (i__19961 + (1));
i__19961 = G__20333;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__19962),valoric$ds$iter__19957_$_iter__19959(cljs.core.chunk_rest(s__19960__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__19962),null);
}
} else {
var pfx = cljs.core.first(s__19960__$2);
return cljs.core.cons([cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),valoric$ds$iter__19957_$_iter__19959(cljs.core.rest(s__19960__$2)));
}
} else {
return null;
}
break;
}
});})(s__19958__$1,step,xs__6360__auto__,temp__5804__auto__))
,null,null));
});})(s__19958__$1,step,xs__6360__auto__,temp__5804__auto__))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c-","bg-","b-"], null)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$iter__19957(cljs.core.rest(s__19958__$1)));
} else {
var G__20334 = cljs.core.rest(s__19958__$1);
s__19958__$1 = G__20334;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.keys(cljs.core.get.cljs$core$IFn$_invoke$arity$2(valoric.ds.tokens(),ramp)));
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ink","paper"], null));
}),null));
/**
 * SPEC 04 §3 — the display register, refused in chrome: d1…d3, tm3.
 */
valoric.ds.display_steps = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, ["d1",null,"d3",null,"d2",null,"tm3",null], null), null);
/**
 * Token scale keys → type class names (SPEC 04 §3): the same map the emitter
 *   renders with, so creations resolve steps identically.
 */
valoric.ds.type_class_map = cljs.core.PersistentHashMap.fromArrays(["t1","d1","t3","d3","tm2","d2","tm3","t2","tm1","t0","t4"],["1","5","3","7","mono_1","6","mono_2","2","mono0","0","4"]);
valoric.ds.radius_class_map = new cljs.core.PersistentArrayMap(null, 4, ["br-s","s","br-m","m","br-l","l","br-full","full"], null);
/**
 * Class index (1..7) of a space token key — the shared algebra for gaps and
 *   padding; a key outside the ladder is unrepresentable.
 */
valoric.ds.space_step = (function valoric$ds$space_step(k){
var idx = valoric.ds.space_steps_order.indexOf(cljs.core.get.cljs$core$IFn$_invoke$arity$3(valoric.ds.space_aliases,k,k));
if((idx < (0))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["no such space step: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
} else {
}

return (idx + (1));
});
/**
 * A spacing class from a space token key: (space-class "pa" "between-groups")
 *   → "pa5", (space-class "gap" "within-group") → "gap-3". The class name
 *   is the step, the value is the token (SPEC 04 §2: padding and margin are
 *   dashless, the gap class carries the dash).
 */
valoric.ds.space_class = (function valoric$ds$space_class(pfx,k){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(pfx,"gap"))?"-":null),cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.ds.space_step(k))].join('');
});
/**
 * Corpus spellings of the mono steps: the reference corpus writes "_1"
 *   where tokens.edn keys the same step "mono_1" (SPEC 04 §3, tm2/tm3).
 */
valoric.ds.type_step_aliases = new cljs.core.PersistentArrayMap(null, 2, ["_1","mono_1","_2","mono_2"], null);
/**
 * The type class for a scale step key: "4" → "t4", "6" → "d2",
 *   "_1" → "tm2" (mono_1). A step the tokens lack is unrepresentable.
 */
valoric.ds.type_class = (function valoric$ds$type_class(step){
var s = cljs.core.str.cljs$core$IFn$_invoke$arity$1(step);
var k = cljs.core.get.cljs$core$IFn$_invoke$arity$3(valoric.ds.type_step_aliases,s,s);
var vec__19964 = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__19963_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,cljs.core.second(p1__19963_SHARP_));
}),valoric.ds.type_class_map));
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19964,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19964,(1),null);
var or__5002__auto__ = cls;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["no such type step: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([step], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"step","step",1288888124),step], null));
}
});
/**
 * The radius class for a radius token key: "s" → "br-s".
 */
valoric.ds.radius_class = (function valoric$ds$radius_class(k){
var vec__19968 = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__19967_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,cljs.core.second(p1__19967_SHARP_));
}),valoric.ds.radius_class_map));
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19968,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19968,(1),null);
var or__5002__auto__ = cls;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["no such radius: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
}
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
var type_class = valoric.ds.type_class_map;
var radius = valoric.ds.radius_class_map;
var elev = new cljs.core.PersistentArrayMap(null, 4, ["elev-1","1","elev-2","2","elev-3","3","elev-hard","hard"], null);
var stroke = new cljs.core.PersistentArrayMap(null, 3, ["sk-hair","hair","sk-thin","thin","sk-thick","thick"], null);
var motion = new cljs.core.PersistentArrayMap(null, 3, ["m-fast","fast","m-base","base","m-slow","slow"], null);
var measure = new cljs.core.PersistentArrayMap(null, 3, ["m-narrow","narrow","m-text","text","m-wide","wide"], null);
var weight = new cljs.core.PersistentArrayMap(null, 5, ["fw4","book","fw5","med","fw6","fw6semi","fw7","bold","fw9","black"], null);
var track = new cljs.core.PersistentArrayMap(null, 2, ["tr-tight","tight","tr-wide","wide"], null);
var roles = valoric.ds.roles_map;
var sides = cljs.core.PersistentHashMap.fromArrays(["pt","pl","mb","ma","ml","mt","mr","pa","pb","pr"],["padding-top","padding-left","margin-bottom","margin","margin-left","margin-top","margin-right","padding","padding-bottom","padding-right"]);
var axes = new cljs.core.PersistentArrayMap(null, 4, ["ph",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["padding","padding-left","padding-right"], null),"pv",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["padding","padding-top","padding-bottom"], null),"mh",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["margin","margin-left","margin-right"], null),"mv",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["margin","margin-top","margin-bottom"], null)], null);
var spacing = cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__19971(s__19972){
return (new cljs.core.LazySeq(null,(function (){
var s__19972__$1 = s__19972;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__19972__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var n = cljs.core.first(xs__6360__auto__);
var iterys__5476__auto__ = ((function (s__19972__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes){
return (function valoric$ds$emit_rules_$_iter__19971_$_iter__19973(s__19974){
return (new cljs.core.LazySeq(null,((function (s__19972__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes){
return (function (){
var s__19974__$1 = s__19974;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__19974__$1);
if(temp__5804__auto____$1){
var s__19974__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__19974__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__19974__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__19976 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__19975 = (0);
while(true){
if((i__19975 < size__5479__auto__)){
var vec__19977 = cljs.core._nth(c__5478__auto__,i__19975);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19977,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19977,(1),null);
cljs.core.chunk_append(b__19976,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,(((n === (0)))?"0":valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))))]),new cljs.core.Keyword(null,"src","src",-1651076051),(((n > (0)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null):null)], null));

var G__20342 = (i__19975 + (1));
i__19975 = G__20342;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__19976),valoric$ds$emit_rules_$_iter__19971_$_iter__19973(cljs.core.chunk_rest(s__19974__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__19976),null);
}
} else {
var vec__19980 = cljs.core.first(s__19974__$2);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19980,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19980,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,(((n === (0)))?"0":valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))))]),new cljs.core.Keyword(null,"src","src",-1651076051),(((n > (0)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null):null)], null),valoric$ds$emit_rules_$_iter__19971_$_iter__19973(cljs.core.rest(s__19974__$2)));
}
} else {
return null;
}
break;
}
});})(s__19972__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes))
,null,null));
});})(s__19972__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(sides));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$emit_rules_$_iter__19971(cljs.core.rest(s__19972__$1)));
} else {
var G__20348 = cljs.core.rest(s__19972__$1);
s__19972__$1 = G__20348;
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
})(),(function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__19983(s__19984){
return (new cljs.core.LazySeq(null,(function (){
var s__19984__$1 = s__19984;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__19984__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var n = cljs.core.first(xs__6360__auto__);
var iterys__5476__auto__ = ((function (s__19984__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes){
return (function valoric$ds$emit_rules_$_iter__19983_$_iter__19985(s__19986){
return (new cljs.core.LazySeq(null,((function (s__19984__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes){
return (function (){
var s__19986__$1 = s__19986;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__19986__$1);
if(temp__5804__auto____$1){
var s__19986__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__19986__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__19986__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__19988 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__19987 = (0);
while(true){
if((i__19987 < size__5479__auto__)){
var vec__19989 = cljs.core._nth(c__5478__auto__,i__19987);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19989,(0),null);
var vec__19992 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19989,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19992,(0),null);
var ax1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19992,(1),null);
var ax2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19992,(2),null);
cljs.core.chunk_append(b__19988,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))),ax1,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))),ax2,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1))))]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null)], null));

var G__20352 = (i__19987 + (1));
i__19987 = G__20352;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__19988),valoric$ds$emit_rules_$_iter__19983_$_iter__19985(cljs.core.chunk_rest(s__19986__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__19988),null);
}
} else {
var vec__19995 = cljs.core.first(s__19986__$2);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19995,(0),null);
var vec__19998 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19995,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19998,(0),null);
var ax1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19998,(1),null);
var ax2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19998,(2),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))),ax1,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1)))),ax2,valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1))))]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null)], null),valoric$ds$emit_rules_$_iter__19983_$_iter__19985(cljs.core.rest(s__19986__$2)));
}
} else {
return null;
}
break;
}
});})(s__19984__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes))
,null,null));
});})(s__19984__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(axes));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$emit_rules_$_iter__19983(cljs.core.rest(s__19984__$1)));
} else {
var G__20353 = cljs.core.rest(s__19984__$1);
s__19984__$1 = G__20353;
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
})(),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20001(s__20002){
return (new cljs.core.LazySeq(null,(function (){
var s__20002__$1 = s__20002;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20002__$1);
if(temp__5804__auto__){
var s__20002__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20002__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20002__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20004 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20003 = (0);
while(true){
if((i__20003 < size__5479__auto__)){
var n = cljs.core._nth(c__5478__auto__,i__20003);
cljs.core.chunk_append(b__20004,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),["gap-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["gap",valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null)], null));

var G__20358 = (i__20003 + (1));
i__20003 = G__20358;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20004),valoric$ds$emit_rules_$_iter__20001(cljs.core.chunk_rest(s__20002__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20004),null);
}
} else {
var n = cljs.core.first(s__20002__$2);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),["gap-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["gap",valoric.ds.px(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,(n - (1))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["space",cljs.core.nth.cljs$core$IFn$_invoke$arity$2(valoric.ds.space_keys,(n - (1)))], null)], null),valoric$ds$emit_rules_$_iter__20001(cljs.core.rest(s__20002__$2)));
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
var typed = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20005(s__20006){
return (new cljs.core.LazySeq(null,(function (){
var s__20006__$1 = s__20006;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20006__$1);
if(temp__5804__auto__){
var s__20006__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20006__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20006__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20008 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20007 = (0);
while(true){
if((i__20007 < size__5479__auto__)){
var vec__20009 = cljs.core._nth(c__5478__auto__,i__20007);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20009,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20009,(1),null);
var st = cljs.core.get.cljs$core$IFn$_invoke$arity$2(typ,k);
cljs.core.chunk_append(b__20008,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 4, ["font-size",valoric.ds.px(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"s")),"line-height",valoric.ds.px(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"l")),"font-weight",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"w")),"font-family",((clojure.string.starts_with_QMARK_(k,"mono"))?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","mono"], null)):cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","sans"], null)))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale",k], null)], null));

var G__20366 = (i__20007 + (1));
i__20007 = G__20366;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20008),valoric$ds$emit_rules_$_iter__20005(cljs.core.chunk_rest(s__20006__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20008),null);
}
} else {
var vec__20012 = cljs.core.first(s__20006__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20012,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20012,(1),null);
var st = cljs.core.get.cljs$core$IFn$_invoke$arity$2(typ,k);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 4, ["font-size",valoric.ds.px(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"s")),"line-height",valoric.ds.px(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"l")),"font-weight",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(st,"w")),"font-family",((clojure.string.starts_with_QMARK_(k,"mono"))?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","mono"], null)):cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","sans"], null)))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale",k], null)], null),valoric$ds$emit_rules_$_iter__20005(cljs.core.rest(s__20006__$2)));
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
var toned = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__20015){
var vec__20016 = p__20015;
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20016,(0),null);
var rs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20016,(1),null);
var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20019(s__20020){
return (new cljs.core.LazySeq(null,(function (){
var s__20020__$1 = s__20020;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20020__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var step = cljs.core.first(xs__6360__auto__);
var hex = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null));
var iterys__5476__auto__ = ((function (s__20020__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__20016,ramp,rs,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed){
return (function valoric$ds$emit_rules_$_iter__20019_$_iter__20021(s__20022){
return (new cljs.core.LazySeq(null,((function (s__20020__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__20016,ramp,rs,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed){
return (function (){
var s__20022__$1 = s__20022;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__20022__$1);
if(temp__5804__auto____$1){
var s__20022__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__20022__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20022__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20024 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20023 = (0);
while(true){
if((i__20023 < size__5479__auto__)){
var vec__20025 = cljs.core._nth(c__5478__auto__,i__20023);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20025,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20025,(1),null);
cljs.core.chunk_append(b__20024,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,hex]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null)], null));

var G__20373 = (i__20023 + (1));
i__20023 = G__20373;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20024),valoric$ds$emit_rules_$_iter__20019_$_iter__20021(cljs.core.chunk_rest(s__20022__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20024),null);
}
} else {
var vec__20028 = cljs.core.first(s__20022__$2);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20028,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20028,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,hex]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ramp,step], null)], null),valoric$ds$emit_rules_$_iter__20019_$_iter__20021(cljs.core.rest(s__20022__$2)));
}
} else {
return null;
}
break;
}
});})(s__20020__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__20016,ramp,rs,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed))
,null,null));
});})(s__20020__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__20016,ramp,rs,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c-","color"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["bg-","background-color"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["b-","border-color"], null)], null)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$emit_rules_$_iter__20019(cljs.core.rest(s__20020__$1)));
} else {
var G__20374 = cljs.core.rest(s__20020__$1);
s__20020__$1 = G__20374;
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
var role_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20031(s__20032){
return (new cljs.core.LazySeq(null,(function (){
var s__20032__$1 = s__20032;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20032__$1);
if(temp__5804__auto__){
var s__20032__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20032__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20032__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20034 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20033 = (0);
while(true){
if((i__20033 < size__5479__auto__)){
var vec__20035 = cljs.core._nth(c__5478__auto__,i__20033);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20035,(0),null);
var vec__20038 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20035,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20038,(0),null);
var role = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20038,(1),null);
cljs.core.chunk_append(b__20034,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.hex_of(role)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",role], null)], null));

var G__20375 = (i__20033 + (1));
i__20033 = G__20375;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20034),valoric$ds$emit_rules_$_iter__20031(cljs.core.chunk_rest(s__20032__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20034),null);
}
} else {
var vec__20041 = cljs.core.first(s__20032__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20041,(0),null);
var vec__20044 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20041,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20044,(0),null);
var role = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20044,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.hex_of(role)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",role], null)], null),valoric$ds$emit_rules_$_iter__20031(cljs.core.rest(s__20032__$2)));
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
var dark_toned = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__20047){
var vec__20048 = p__20047;
var ramp = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20048,(0),null);
var steps__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20048,(1),null);
var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20051(s__20052){
return (new cljs.core.LazySeq(null,(function (){
var s__20052__$1 = s__20052;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20052__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var step = cljs.core.first(xs__6360__auto__);
var hex = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["themes","dark",ramp,step], null));
var iterys__5476__auto__ = ((function (s__20052__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__20048,ramp,steps__$1,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules){
return (function valoric$ds$emit_rules_$_iter__20051_$_iter__20053(s__20054){
return (new cljs.core.LazySeq(null,((function (s__20052__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__20048,ramp,steps__$1,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules){
return (function (){
var s__20054__$1 = s__20054;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__20054__$1);
if(temp__5804__auto____$1){
var s__20054__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__20054__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20054__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20056 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20055 = (0);
while(true){
if((i__20055 < size__5479__auto__)){
var vec__20057 = cljs.core._nth(c__5478__auto__,i__20055);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20057,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20057,(1),null);
cljs.core.chunk_append(b__20056,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,hex]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["themes","dark",ramp,step], null),new cljs.core.Keyword(null,"scope","scope",-439358418),valoric.ds.dark_scope], null));

var G__20392 = (i__20055 + (1));
i__20055 = G__20392;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20056),valoric$ds$emit_rules_$_iter__20051_$_iter__20053(cljs.core.chunk_rest(s__20054__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20056),null);
}
} else {
var vec__20060 = cljs.core.first(s__20054__$2);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20060,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20060,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),cljs.core.str.cljs$core$IFn$_invoke$arity$1(ramp),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(step)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,hex]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["themes","dark",ramp,step], null),new cljs.core.Keyword(null,"scope","scope",-439358418),valoric.ds.dark_scope], null),valoric$ds$emit_rules_$_iter__20051_$_iter__20053(cljs.core.rest(s__20054__$2)));
}
} else {
return null;
}
break;
}
});})(s__20052__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__20048,ramp,steps__$1,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules))
,null,null));
});})(s__20052__$1,hex,step,xs__6360__auto__,temp__5804__auto__,vec__20048,ramp,steps__$1,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["c-","color"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["bg-","background-color"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["b-","border-color"], null)], null)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$emit_rules_$_iter__20051(cljs.core.rest(s__20052__$1)));
} else {
var G__20397 = cljs.core.rest(s__20052__$1);
s__20052__$1 = G__20397;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(valoric.ds.step_num,steps__$1));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__20063){
var vec__20064 = p__20063;
var r = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20064,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20064,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,cljs.core.keys(m)], null);
})),cljs.core.select_keys(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["themes","dark"], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ink","paper"], null)))], 0));
var dark_role_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20067(s__20068){
return (new cljs.core.LazySeq(null,(function (){
var s__20068__$1 = s__20068;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20068__$1);
if(temp__5804__auto__){
var s__20068__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20068__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20068__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20070 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20069 = (0);
while(true){
if((i__20069 < size__5479__auto__)){
var vec__20071 = cljs.core._nth(c__5478__auto__,i__20069);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20071,(0),null);
var vec__20074 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20071,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20074,(0),null);
var role = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20074,(1),null);
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["ink",null,"paper",null], null), null),valoric.ds.ramp_of(role))){
cljs.core.chunk_append(b__20070,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.dark_hex_of(role)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",role], null),new cljs.core.Keyword(null,"scope","scope",-439358418),valoric.ds.dark_scope], null));

var G__20408 = (i__20069 + (1));
i__20069 = G__20408;
continue;
} else {
var G__20409 = (i__20069 + (1));
i__20069 = G__20409;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20070),valoric$ds$emit_rules_$_iter__20067(cljs.core.chunk_rest(s__20068__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20070),null);
}
} else {
var vec__20077 = cljs.core.first(s__20068__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20077,(0),null);
var vec__20080 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20077,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20080,(0),null);
var role = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20080,(1),null);
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["ink",null,"paper",null], null), null),valoric.ds.ramp_of(role))){
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.dark_hex_of(role)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",role], null),new cljs.core.Keyword(null,"scope","scope",-439358418),valoric.ds.dark_scope], null),valoric$ds$emit_rules_$_iter__20067(cljs.core.rest(s__20068__$2)));
} else {
var G__20418 = cljs.core.rest(s__20068__$2);
s__20068__$1 = G__20418;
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
return iter__5480__auto__(roles);
})();
var dark_surface_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20083(s__20084){
return (new cljs.core.LazySeq(null,(function (){
var s__20084__$1 = s__20084;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20084__$1);
if(temp__5804__auto__){
var s__20084__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20084__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20084__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20086 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20085 = (0);
while(true){
if((i__20085 < size__5479__auto__)){
var vec__20087 = cljs.core._nth(c__5478__auto__,i__20085);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20087,(0),null);
var vec__20090 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20087,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20090,(0),null);
var role = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20090,(1),null);
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["border",null,"surface",null], null), null),valoric.ds.ramp_of(role))){
cljs.core.chunk_append(b__20086,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.dark_hex_of(role)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",role], null),new cljs.core.Keyword(null,"scope","scope",-439358418),valoric.ds.dark_scope], null));

var G__20423 = (i__20085 + (1));
i__20085 = G__20423;
continue;
} else {
var G__20424 = (i__20085 + (1));
i__20085 = G__20424;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20086),valoric$ds$emit_rules_$_iter__20083(cljs.core.chunk_rest(s__20084__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20086),null);
}
} else {
var vec__20093 = cljs.core.first(s__20084__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20093,(0),null);
var vec__20096 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20093,(1),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20096,(0),null);
var role = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20096,(1),null);
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["border",null,"surface",null], null), null),valoric.ds.ramp_of(role))){
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.dark_hex_of(role)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",role], null),new cljs.core.Keyword(null,"scope","scope",-439358418),valoric.ds.dark_scope], null),valoric$ds$emit_rules_$_iter__20083(cljs.core.rest(s__20084__$2)));
} else {
var G__20426 = cljs.core.rest(s__20084__$2);
s__20084__$1 = G__20426;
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
return iter__5480__auto__(roles);
})();
var radius_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20099(s__20100){
return (new cljs.core.LazySeq(null,(function (){
var s__20100__$1 = s__20100;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20100__$1);
if(temp__5804__auto__){
var s__20100__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20100__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20100__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20102 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20101 = (0);
while(true){
if((i__20101 < size__5479__auto__)){
var vec__20103 = cljs.core._nth(c__5478__auto__,i__20101);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20103,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20103,(1),null);
cljs.core.chunk_append(b__20102,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["border-radius",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"full"))?"999px":valoric.ds.px(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",k], null))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",k], null)], null));

var G__20433 = (i__20101 + (1));
i__20101 = G__20433;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20102),valoric$ds$emit_rules_$_iter__20099(cljs.core.chunk_rest(s__20100__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20102),null);
}
} else {
var vec__20106 = cljs.core.first(s__20100__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20106,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20106,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["border-radius",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"full"))?"999px":valoric.ds.px(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",k], null))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["radius",k], null)], null),valoric$ds$emit_rules_$_iter__20099(cljs.core.rest(s__20100__$2)));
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
var elev_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20109(s__20110){
return (new cljs.core.LazySeq(null,(function (){
var s__20110__$1 = s__20110;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20110__$1);
if(temp__5804__auto__){
var s__20110__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20110__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20110__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20112 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20111 = (0);
while(true){
if((i__20111 < size__5479__auto__)){
var vec__20113 = cljs.core._nth(c__5478__auto__,i__20111);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20113,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20113,(1),null);
cljs.core.chunk_append(b__20112,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["box-shadow",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["elevation",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["elevation",k], null)], null));

var G__20442 = (i__20111 + (1));
i__20111 = G__20442;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20112),valoric$ds$emit_rules_$_iter__20109(cljs.core.chunk_rest(s__20110__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20112),null);
}
} else {
var vec__20116 = cljs.core.first(s__20110__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20116,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20116,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["box-shadow",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["elevation",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["elevation",k], null)], null),valoric$ds$emit_rules_$_iter__20109(cljs.core.rest(s__20110__$2)));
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
var hl_rule = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"hl",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 2, ["border-top",["1px solid ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.ds.hex_of("hairline"))].join(''),"border-bottom",["1px solid ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.ds.hex_of("hairline"))].join('')], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic","hairline"], null)], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),"hl",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 2, ["border-top",["1px solid ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.ds.dark_hex_of("hairline"))].join(''),"border-bottom",["1px solid ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(valoric.ds.dark_hex_of("hairline"))].join('')], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic","hairline"], null),new cljs.core.Keyword(null,"scope","scope",-439358418),valoric.ds.dark_scope], null)], null);
var root_vars = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),null,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["--hairline-w",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["hairline","w"], null))),"px"].join('')], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["hairline","w"], null)], null)], null);
var stroke_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20119(s__20120){
return (new cljs.core.LazySeq(null,(function (){
var s__20120__$1 = s__20120;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20120__$1);
if(temp__5804__auto__){
var s__20120__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20120__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20120__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20122 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20121 = (0);
while(true){
if((i__20121 < size__5479__auto__)){
var vec__20123 = cljs.core._nth(c__5478__auto__,i__20121);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20123,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20123,(1),null);
cljs.core.chunk_append(b__20122,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["border-width",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["stroke",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["stroke",k], null)], null));

var G__20453 = (i__20121 + (1));
i__20121 = G__20453;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20122),valoric$ds$emit_rules_$_iter__20119(cljs.core.chunk_rest(s__20120__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20122),null);
}
} else {
var vec__20126 = cljs.core.first(s__20120__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20126,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20126,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["border-width",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["stroke",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["stroke",k], null)], null),valoric$ds$emit_rules_$_iter__20119(cljs.core.rest(s__20120__$2)));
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
var motion_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20129(s__20130){
return (new cljs.core.LazySeq(null,(function (){
var s__20130__$1 = s__20130;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20130__$1);
if(temp__5804__auto__){
var s__20130__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20130__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20130__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20132 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20131 = (0);
while(true){
if((i__20131 < size__5479__auto__)){
var vec__20133 = cljs.core._nth(c__5478__auto__,i__20131);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20133,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20133,(1),null);
cljs.core.chunk_append(b__20132,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 3, ["transition-duration",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion",k], null)),"transition-timing-function",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion","ease"], null)),"transition-property","color, background-color, border-color, opacity, transform"], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion",k], null)], null));

var G__20460 = (i__20131 + (1));
i__20131 = G__20460;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20132),valoric$ds$emit_rules_$_iter__20129(cljs.core.chunk_rest(s__20130__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20132),null);
}
} else {
var vec__20136 = cljs.core.first(s__20130__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20136,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20136,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 3, ["transition-duration",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion",k], null)),"transition-timing-function",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion","ease"], null)),"transition-property","color, background-color, border-color, opacity, transform"], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["motion",k], null)], null),valoric$ds$emit_rules_$_iter__20129(cljs.core.rest(s__20130__$2)));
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
var measure_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20139(s__20140){
return (new cljs.core.LazySeq(null,(function (){
var s__20140__$1 = s__20140;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20140__$1);
if(temp__5804__auto__){
var s__20140__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20140__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20140__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20142 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20141 = (0);
while(true){
if((i__20141 < size__5479__auto__)){
var vec__20143 = cljs.core._nth(c__5478__auto__,i__20141);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20143,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20143,(1),null);
cljs.core.chunk_append(b__20142,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["max-width",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["measure",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["measure",k], null)], null));

var G__20463 = (i__20141 + (1));
i__20141 = G__20463;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20142),valoric$ds$emit_rules_$_iter__20139(cljs.core.chunk_rest(s__20140__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20142),null);
}
} else {
var vec__20146 = cljs.core.first(s__20140__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20146,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20146,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["max-width",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["measure",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["measure",k], null)], null),valoric$ds$emit_rules_$_iter__20139(cljs.core.rest(s__20140__$2)));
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
var weight_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20149(s__20150){
return (new cljs.core.LazySeq(null,(function (){
var s__20150__$1 = s__20150;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20150__$1);
if(temp__5804__auto__){
var s__20150__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20150__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20150__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20152 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20151 = (0);
while(true){
if((i__20151 < size__5479__auto__)){
var vec__20153 = cljs.core._nth(c__5478__auto__,i__20151);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20153,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20153,(1),null);
cljs.core.chunk_append(b__20152,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["font-weight",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"fw6semi"))?cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(typ,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["3","w"], null))):cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["weight",k], null))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"fw6semi"))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale","3","w"], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["weight",k], null))], null));

var G__20471 = (i__20151 + (1));
i__20151 = G__20471;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20152),valoric$ds$emit_rules_$_iter__20149(cljs.core.chunk_rest(s__20150__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20152),null);
}
} else {
var vec__20156 = cljs.core.first(s__20150__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20156,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20156,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["font-weight",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"fw6semi"))?cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(typ,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["3","w"], null))):cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["weight",k], null))))], null),new cljs.core.Keyword(null,"src","src",-1651076051),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(k,"fw6semi"))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["type","scale","3","w"], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["weight",k], null))], null),valoric$ds$emit_rules_$_iter__20149(cljs.core.rest(s__20150__$2)));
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
var track_rules = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20159(s__20160){
return (new cljs.core.LazySeq(null,(function (){
var s__20160__$1 = s__20160;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20160__$1);
if(temp__5804__auto__){
var s__20160__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20160__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20160__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20162 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20161 = (0);
while(true){
if((i__20161 < size__5479__auto__)){
var vec__20163 = cljs.core._nth(c__5478__auto__,i__20161);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20163,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20163,(1),null);
cljs.core.chunk_append(b__20162,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["letter-spacing",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["track",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["track",k], null)], null));

var G__20484 = (i__20161 + (1));
i__20161 = G__20484;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20162),valoric$ds$emit_rules_$_iter__20159(cljs.core.chunk_rest(s__20160__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20162),null);
}
} else {
var vec__20166 = cljs.core.first(s__20160__$2);
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20166,(0),null);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20166,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["letter-spacing",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["track",k], null))], null),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["track",k], null)], null),valoric$ds$emit_rules_$_iter__20159(cljs.core.rest(s__20160__$2)));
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
var layout_primitives = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__20169){
var vec__20170 = p__20169;
var cls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20170,(0),null);
var props = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20170,(1),null);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),cls,new cljs.core.Keyword(null,"props","props",453281727),props,new cljs.core.Keyword(null,"src","src",-1651076051),null], null);
}),cljs.core.PersistentVector.fromArray([new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["flx",new cljs.core.PersistentArrayMap(null, 1, ["display","flex"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["flx-row",new cljs.core.PersistentArrayMap(null, 2, ["display","flex","flex-direction","row"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["flx-col",new cljs.core.PersistentArrayMap(null, 2, ["display","flex","flex-direction","column"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["items-center",new cljs.core.PersistentArrayMap(null, 1, ["align-items","center"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["items-start",new cljs.core.PersistentArrayMap(null, 1, ["align-items","flex-start"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["items-end",new cljs.core.PersistentArrayMap(null, 1, ["align-items","flex-end"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["justify-center",new cljs.core.PersistentArrayMap(null, 1, ["justify-content","center"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["justify-between",new cljs.core.PersistentArrayMap(null, 1, ["justify-content","space-between"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["justify-start",new cljs.core.PersistentArrayMap(null, 1, ["justify-content","flex-start"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["justify-end",new cljs.core.PersistentArrayMap(null, 1, ["justify-content","flex-end"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["wrap",new cljs.core.PersistentArrayMap(null, 1, ["flex-wrap","wrap"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["flex-1",new cljs.core.PersistentArrayMap(null, 1, ["flex","1 1 0%"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ov-auto",new cljs.core.PersistentArrayMap(null, 1, ["overflow","auto"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ov-hide",new cljs.core.PersistentArrayMap(null, 1, ["overflow","hidden"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["mn-w-0",new cljs.core.PersistentArrayMap(null, 1, ["min-width","0"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["mn-h-0",new cljs.core.PersistentArrayMap(null, 1, ["min-height","0"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ellipsis",new cljs.core.PersistentArrayMap(null, 3, ["overflow","hidden","text-overflow","ellipsis","white-space","nowrap"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["pointer",new cljs.core.PersistentArrayMap(null, 1, ["cursor","pointer"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["bdz",new cljs.core.PersistentArrayMap(null, 1, ["box-sizing","border-box"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ta-l",new cljs.core.PersistentArrayMap(null, 1, ["text-align","left"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ta-c",new cljs.core.PersistentArrayMap(null, 1, ["text-align","center"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["ta-r",new cljs.core.PersistentArrayMap(null, 1, ["text-align","right"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["bd-0",new cljs.core.PersistentArrayMap(null, 1, ["border","0"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["bd-b",new cljs.core.PersistentArrayMap(null, 2, ["border-bottom-width","1px","border-bottom-style","solid"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["grid",new cljs.core.PersistentArrayMap(null, 1, ["display","grid"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["g-cols-2",new cljs.core.PersistentArrayMap(null, 1, ["grid-template-columns","repeat(2, 1fr)"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["g-cols-3",new cljs.core.PersistentArrayMap(null, 1, ["grid-template-columns","repeat(3, 1fr)"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["g-cols-4",new cljs.core.PersistentArrayMap(null, 1, ["grid-template-columns","repeat(4, 1fr)"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["g-cols-6",new cljs.core.PersistentArrayMap(null, 1, ["grid-template-columns","repeat(6, 1fr)"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["relative",new cljs.core.PersistentArrayMap(null, 1, ["position","relative"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["absolute",new cljs.core.PersistentArrayMap(null, 1, ["position","absolute"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["top-0",new cljs.core.PersistentArrayMap(null, 1, ["top","0"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["right-0",new cljs.core.PersistentArrayMap(null, 1, ["right","0"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["bottom-0",new cljs.core.PersistentArrayMap(null, 1, ["bottom","0"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["left-0",new cljs.core.PersistentArrayMap(null, 1, ["left","0"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["z-10",new cljs.core.PersistentArrayMap(null, 1, ["z-index","10"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["select-none",new cljs.core.PersistentArrayMap(null, 1, ["user-select","none"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["op-50",new cljs.core.PersistentArrayMap(null, 1, ["opacity","0.5"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["op-80",new cljs.core.PersistentArrayMap(null, 1, ["opacity","0.8"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["bd-a",new cljs.core.PersistentArrayMap(null, 2, ["border-width","1px","border-style","solid"], null)], null)], true));
var sizing = (function (){var iter__5480__auto__ = (function valoric$ds$emit_rules_$_iter__20173(s__20174){
return (new cljs.core.LazySeq(null,(function (){
var s__20174__$1 = s__20174;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20174__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var n = cljs.core.first(xs__6360__auto__);
var iterys__5476__auto__ = ((function (s__20174__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules,dark_toned,dark_role_rules,dark_surface_rules,radius_rules,elev_rules,hl_rule,root_vars,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives){
return (function valoric$ds$emit_rules_$_iter__20173_$_iter__20175(s__20176){
return (new cljs.core.LazySeq(null,((function (s__20174__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules,dark_toned,dark_role_rules,dark_surface_rules,radius_rules,elev_rules,hl_rule,root_vars,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives){
return (function (){
var s__20176__$1 = s__20176;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__20176__$1);
if(temp__5804__auto____$1){
var s__20176__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__20176__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20176__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20178 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20177 = (0);
while(true){
if((i__20177 < size__5479__auto__)){
var vec__20179 = cljs.core._nth(c__5478__auto__,i__20177);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20179,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20179,(1),null);
cljs.core.chunk_append(b__20178,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.px(n)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["workbench",cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx)], null)], null));

var G__20494 = (i__20177 + (1));
i__20177 = G__20494;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20178),valoric$ds$emit_rules_$_iter__20173_$_iter__20175(cljs.core.chunk_rest(s__20176__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20178),null);
}
} else {
var vec__20182 = cljs.core.first(s__20176__$2);
var pfx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20182,(0),null);
var prop = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20182,(1),null);
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join(''),new cljs.core.Keyword(null,"props","props",453281727),cljs.core.PersistentArrayMap.createAsIfByAssoc([prop,valoric.ds.px(n)]),new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["workbench",cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx)], null)], null),valoric$ds$emit_rules_$_iter__20173_$_iter__20175(cljs.core.rest(s__20176__$2)));
}
} else {
return null;
}
break;
}
});})(s__20174__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules,dark_toned,dark_role_rules,dark_surface_rules,radius_rules,elev_rules,hl_rule,root_vars,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives))
,null,null));
});})(s__20174__$1,n,xs__6360__auto__,temp__5804__auto__,t,sp,steps,typ,ramp_steps,type_class,radius,elev,stroke,motion,measure,weight,track,roles,sides,axes,spacing,typed,toned,role_rules,dark_toned,dark_role_rules,dark_surface_rules,radius_rules,elev_rules,hl_rule,root_vars,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["w","width"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["h","height"], null)], null)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,valoric$ds$emit_rules_$_iter__20173(cljs.core.rest(s__20174__$1)));
} else {
var G__20507 = cljs.core.rest(s__20174__$1);
s__20174__$1 = G__20507;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.distinct.cljs$core$IFn$_invoke$arity$1(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.integer_QMARK_,cljs.core.tree_seq(cljs.core.map_QMARK_,cljs.core.vals,cljs.core.get.cljs$core$IFn$_invoke$arity$2(t,"workbench")))));
})();
return cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic(spacing,typed,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([toned,role_rules,dark_toned,dark_role_rules,dark_surface_rules,radius_rules,elev_rules,hl_rule,root_vars,stroke_rules,motion_rules,measure_rules,weight_rules,track_rules,serif_rule,layout_primitives,sizing,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-100vh",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["height","100vh"], null),new cljs.core.Keyword(null,"src","src",-1651076051),null], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-100vw",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["width","100vw"], null),new cljs.core.Keyword(null,"src","src",-1651076051),null], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"h-100%",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["height","100%"], null),new cljs.core.Keyword(null,"src","src",-1651076051),null], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-100%",new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 1, ["width","100%"], null),new cljs.core.Keyword(null,"src","src",-1651076051),null], null)], null)], 0));
});
/**
 * The closed class set — every class the generated stylesheet owns. The cls
 *   helper accepts only members; a class that is not here does not exist.
 */
valoric.ds.classes = (new cljs.core.Delay((function (){
return cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"class","class",-2030961996)),valoric.ds.emit_rules());
}),null));
/**
 * A tone class from a creation style value (SPEC 04 §4): (tone-class "bg"
 *   "ink-100") → "bg-ink-100". A semantic role is refused — creations wear
 *   tones, never roles (unrepresentable, not handled).
 */
valoric.ds.tone_class = (function valoric$ds$tone_class(pfx,spec){
var t = valoric.ds.tokens();
var resolved = (function (){var s = spec;
while(true){
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(t,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["semantic",s], null)))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["creations wear tones, not roles: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([spec], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"spec","spec",347520401),spec], null));
} else {
return s;
}
break;
}
})();
var n = cljs.core.name(resolved);
var cls = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(pfx),"-",n].join('');
if(cljs.core.contains_QMARK_(cljs.core.deref(valoric.ds.classes),cls)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["no such tone class: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cls], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"spec","spec",347520401),spec], null));
}

return cls;
});
/**
 * A grid column class from a creation cols value: 3 → "g-cols-3". A column
 *   count the layout algebra lacks is unrepresentable.
 */
valoric.ds.grid_class = (function valoric$ds$grid_class(n){
var cls = ["g-cols-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join('');
if(cljs.core.contains_QMARK_(cljs.core.deref(valoric.ds.classes),cls)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["no such grid class: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([n], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cols","cols",-1914801295),n], null));
}

return cls;
});
/**
 * The one class helper (SPEC 04 §1): (cls :pa3 :bg-desk :t2) → a class
 *   string. An unknown class or an off-scale literal throws — unrepresentable,
 *   not handled (canon 20).
 */
valoric.ds.cls = (function valoric$ds$cls(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20543 = arguments.length;
var i__5727__auto___20544 = (0);
while(true){
if((i__5727__auto___20544 < len__5726__auto___20543)){
args__5732__auto__.push((arguments[i__5727__auto___20544]));

var G__20545 = (i__5727__auto___20544 + (1));
i__5727__auto___20544 = G__20545;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return valoric.ds.cls.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(valoric.ds.cls.cljs$core$IFn$_invoke$arity$variadic = (function (ks){
var ks__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,ks);
var set = cljs.core.deref(valoric.ds.classes);
var seq__20186_20546 = cljs.core.seq(ks__$1);
var chunk__20187_20547 = null;
var count__20188_20548 = (0);
var i__20189_20549 = (0);
while(true){
if((i__20189_20549 < count__20188_20548)){
var k_20550 = chunk__20187_20547.cljs$core$IIndexed$_nth$arity$2(null,i__20189_20549);
var n_20551 = cljs.core.name(k_20550);
if(cljs.core.contains_QMARK_(set,n_20551)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["no such class: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_20550], 0))," \u2014 a class the stylesheet does not own does not exist"].join(''),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20550,new cljs.core.Keyword(null,"closed-count","closed-count",278167310),cljs.core.count(set)], null));
}


var G__20554 = seq__20186_20546;
var G__20555 = chunk__20187_20547;
var G__20556 = count__20188_20548;
var G__20557 = (i__20189_20549 + (1));
seq__20186_20546 = G__20554;
chunk__20187_20547 = G__20555;
count__20188_20548 = G__20556;
i__20189_20549 = G__20557;
continue;
} else {
var temp__5804__auto___20558 = cljs.core.seq(seq__20186_20546);
if(temp__5804__auto___20558){
var seq__20186_20559__$1 = temp__5804__auto___20558;
if(cljs.core.chunked_seq_QMARK_(seq__20186_20559__$1)){
var c__5525__auto___20560 = cljs.core.chunk_first(seq__20186_20559__$1);
var G__20561 = cljs.core.chunk_rest(seq__20186_20559__$1);
var G__20562 = c__5525__auto___20560;
var G__20563 = cljs.core.count(c__5525__auto___20560);
var G__20564 = (0);
seq__20186_20546 = G__20561;
chunk__20187_20547 = G__20562;
count__20188_20548 = G__20563;
i__20189_20549 = G__20564;
continue;
} else {
var k_20565 = cljs.core.first(seq__20186_20559__$1);
var n_20566 = cljs.core.name(k_20565);
if(cljs.core.contains_QMARK_(set,n_20566)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["no such class: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_20565], 0))," \u2014 a class the stylesheet does not own does not exist"].join(''),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20565,new cljs.core.Keyword(null,"closed-count","closed-count",278167310),cljs.core.count(set)], null));
}


var G__20567 = cljs.core.next(seq__20186_20559__$1);
var G__20568 = null;
var G__20569 = (0);
var G__20570 = (0);
seq__20186_20546 = G__20567;
chunk__20187_20547 = G__20568;
count__20188_20548 = G__20569;
i__20189_20549 = G__20570;
continue;
}
} else {
}
}
break;
}

return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.name,ks__$1));
}));

(valoric.ds.cls.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(valoric.ds.cls.cljs$lang$applyTo = (function (seq20185){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq20185));
}));

/**
 * The chrome vocabulary (SPEC 04 §4): role classes and the neutral ink/paper
 *   axis, chrome type register, layout — never a chromatic tone, never a
 *   display step, never the serif. A violation throws — unrepresentable.
 */
valoric.ds.chrome_cls = (function valoric$ds$chrome_cls(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20571 = arguments.length;
var i__5727__auto___20572 = (0);
while(true){
if((i__5727__auto___20572 < len__5726__auto___20571)){
args__5732__auto__.push((arguments[i__5727__auto___20572]));

var G__20573 = (i__5727__auto___20572 + (1));
i__5727__auto___20572 = G__20573;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(valoric.ds.chrome_cls.cljs$core$IFn$_invoke$arity$variadic = (function (ks){
var seq__20191_20574 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,ks));
var chunk__20192_20575 = null;
var count__20193_20576 = (0);
var i__20194_20577 = (0);
while(true){
if((i__20194_20577 < count__20193_20576)){
var k_20578 = chunk__20192_20575.cljs$core$IIndexed$_nth$arity$2(null,i__20194_20577);
var n_20579 = cljs.core.name(k_20578);
if(cljs.core.contains_QMARK_(cljs.core.deref(valoric.ds.chromatic_tones),n_20579)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["chrome wears roles, not tones: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_20578], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20578], null));
} else {
if(cljs.core.contains_QMARK_(valoric.ds.display_steps,n_20579)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["display step refused in chrome: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_20578], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20578], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n_20579,"f-serif")){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("the serif is refused in chrome",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20578], null));
} else {
}
}
}


var G__20580 = seq__20191_20574;
var G__20581 = chunk__20192_20575;
var G__20582 = count__20193_20576;
var G__20583 = (i__20194_20577 + (1));
seq__20191_20574 = G__20580;
chunk__20192_20575 = G__20581;
count__20193_20576 = G__20582;
i__20194_20577 = G__20583;
continue;
} else {
var temp__5804__auto___20584 = cljs.core.seq(seq__20191_20574);
if(temp__5804__auto___20584){
var seq__20191_20585__$1 = temp__5804__auto___20584;
if(cljs.core.chunked_seq_QMARK_(seq__20191_20585__$1)){
var c__5525__auto___20586 = cljs.core.chunk_first(seq__20191_20585__$1);
var G__20587 = cljs.core.chunk_rest(seq__20191_20585__$1);
var G__20588 = c__5525__auto___20586;
var G__20589 = cljs.core.count(c__5525__auto___20586);
var G__20590 = (0);
seq__20191_20574 = G__20587;
chunk__20192_20575 = G__20588;
count__20193_20576 = G__20589;
i__20194_20577 = G__20590;
continue;
} else {
var k_20591 = cljs.core.first(seq__20191_20585__$1);
var n_20592 = cljs.core.name(k_20591);
if(cljs.core.contains_QMARK_(cljs.core.deref(valoric.ds.chromatic_tones),n_20592)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["chrome wears roles, not tones: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_20591], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20591], null));
} else {
if(cljs.core.contains_QMARK_(valoric.ds.display_steps,n_20592)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["display step refused in chrome: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_20591], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20591], null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n_20592,"f-serif")){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("the serif is refused in chrome",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20591], null));
} else {
}
}
}


var G__20594 = cljs.core.next(seq__20191_20585__$1);
var G__20595 = null;
var G__20596 = (0);
var G__20597 = (0);
seq__20191_20574 = G__20594;
chunk__20192_20575 = G__20595;
count__20193_20576 = G__20596;
i__20194_20577 = G__20597;
continue;
}
} else {
}
}
break;
}

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,ks);
}));

(valoric.ds.chrome_cls.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(valoric.ds.chrome_cls.cljs$lang$applyTo = (function (seq20190){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq20190));
}));

/**
 * The creation vocabulary (SPEC 04 §4): tones and layout, any type step —
 *   never a role class. A violation throws — unrepresentable.
 */
valoric.ds.create_cls = (function valoric$ds$create_cls(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20598 = arguments.length;
var i__5727__auto___20599 = (0);
while(true){
if((i__5727__auto___20599 < len__5726__auto___20598)){
args__5732__auto__.push((arguments[i__5727__auto___20599]));

var G__20600 = (i__5727__auto___20599 + (1));
i__5727__auto___20599 = G__20600;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(valoric.ds.create_cls.cljs$core$IFn$_invoke$arity$variadic = (function (ks){
var seq__20196_20605 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,ks));
var chunk__20197_20606 = null;
var count__20198_20607 = (0);
var i__20199_20608 = (0);
while(true){
if((i__20199_20608 < count__20198_20607)){
var k_20609 = chunk__20197_20606.cljs$core$IIndexed$_nth$arity$2(null,i__20199_20608);
var n_20610 = cljs.core.name(k_20609);
if(cljs.core.contains_QMARK_(cljs.core.deref(valoric.ds.role_classes),n_20610)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["creations wear tones, not roles: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_20609], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20609], null));
} else {
}


var G__20611 = seq__20196_20605;
var G__20612 = chunk__20197_20606;
var G__20613 = count__20198_20607;
var G__20614 = (i__20199_20608 + (1));
seq__20196_20605 = G__20611;
chunk__20197_20606 = G__20612;
count__20198_20607 = G__20613;
i__20199_20608 = G__20614;
continue;
} else {
var temp__5804__auto___20615 = cljs.core.seq(seq__20196_20605);
if(temp__5804__auto___20615){
var seq__20196_20616__$1 = temp__5804__auto___20615;
if(cljs.core.chunked_seq_QMARK_(seq__20196_20616__$1)){
var c__5525__auto___20617 = cljs.core.chunk_first(seq__20196_20616__$1);
var G__20618 = cljs.core.chunk_rest(seq__20196_20616__$1);
var G__20619 = c__5525__auto___20617;
var G__20620 = cljs.core.count(c__5525__auto___20617);
var G__20621 = (0);
seq__20196_20605 = G__20618;
chunk__20197_20606 = G__20619;
count__20198_20607 = G__20620;
i__20199_20608 = G__20621;
continue;
} else {
var k_20622 = cljs.core.first(seq__20196_20616__$1);
var n_20623 = cljs.core.name(k_20622);
if(cljs.core.contains_QMARK_(cljs.core.deref(valoric.ds.role_classes),n_20623)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["creations wear tones, not roles: ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([k_20622], 0))].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),k_20622], null));
} else {
}


var G__20624 = cljs.core.next(seq__20196_20616__$1);
var G__20625 = null;
var G__20626 = (0);
var G__20627 = (0);
seq__20196_20605 = G__20624;
chunk__20197_20606 = G__20625;
count__20198_20607 = G__20626;
i__20199_20608 = G__20627;
continue;
}
} else {
}
}
break;
}

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(valoric.ds.cls,ks);
}));

(valoric.ds.create_cls.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(valoric.ds.create_cls.cljs$lang$applyTo = (function (seq20195){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq20195));
}));

/**
 * The generated stylesheet, from the class table. Pure: identical bytes for
 *   identical tokens (the golden gate compares this to the checked-in file).
 *   Scoped rules (the D-C20 dark swap) render under their selector; a nil
 *   :class renders as :root.
 */
valoric.ds.emit_css = (function valoric$ds$emit_css(){
var body = clojure.string.join.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function valoric$ds$emit_css_$_iter__20200(s__20201){
return (new cljs.core.LazySeq(null,(function (){
var s__20201__$1 = s__20201;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__20201__$1);
if(temp__5804__auto__){
var s__20201__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20201__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20201__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20203 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20202 = (0);
while(true){
if((i__20202 < size__5479__auto__)){
var map__20204 = cljs.core._nth(c__5478__auto__,i__20202);
var map__20204__$1 = cljs.core.__destructure_map(map__20204);
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20204__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var props = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20204__$1,new cljs.core.Keyword(null,"props","props",453281727));
var scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20204__$1,new cljs.core.Keyword(null,"scope","scope",-439358418));
var sel = (cljs.core.truth_(class$)?(cljs.core.truth_(scope)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(scope)," .",cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$),",",cljs.core.str.cljs$core$IFn$_invoke$arity$1(scope),".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$)].join(''):[".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$)].join('')):":root");
cljs.core.chunk_append(b__20203,[sel,"{",clojure.string.join.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = ((function (i__20202,sel,map__20204,map__20204__$1,class$,props,scope,c__5478__auto__,size__5479__auto__,b__20203,s__20201__$2,temp__5804__auto__){
return (function valoric$ds$emit_css_$_iter__20200_$_iter__20215(s__20216){
return (new cljs.core.LazySeq(null,((function (i__20202,sel,map__20204,map__20204__$1,class$,props,scope,c__5478__auto__,size__5479__auto__,b__20203,s__20201__$2,temp__5804__auto__){
return (function (){
var s__20216__$1 = s__20216;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__20216__$1);
if(temp__5804__auto____$1){
var s__20216__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__20216__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__20216__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__20218 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__20217 = (0);
while(true){
if((i__20217 < size__5479__auto____$1)){
var vec__20219 = cljs.core._nth(c__5478__auto____$1,i__20217);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20219,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20219,(1),null);
cljs.core.chunk_append(b__20218,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),";"].join(''));

var G__20628 = (i__20217 + (1));
i__20217 = G__20628;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20218),valoric$ds$emit_css_$_iter__20200_$_iter__20215(cljs.core.chunk_rest(s__20216__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20218),null);
}
} else {
var vec__20222 = cljs.core.first(s__20216__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20222,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20222,(1),null);
return cljs.core.cons([cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),";"].join(''),valoric$ds$emit_css_$_iter__20200_$_iter__20215(cljs.core.rest(s__20216__$2)));
}
} else {
return null;
}
break;
}
});})(i__20202,sel,map__20204,map__20204__$1,class$,props,scope,c__5478__auto__,size__5479__auto__,b__20203,s__20201__$2,temp__5804__auto__))
,null,null));
});})(i__20202,sel,map__20204,map__20204__$1,class$,props,scope,c__5478__auto__,size__5479__auto__,b__20203,s__20201__$2,temp__5804__auto__))
;
return iter__5480__auto__(props);
})()),"}"].join(''));

var G__20629 = (i__20202 + (1));
i__20202 = G__20629;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20203),valoric$ds$emit_css_$_iter__20200(cljs.core.chunk_rest(s__20201__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20203),null);
}
} else {
var map__20225 = cljs.core.first(s__20201__$2);
var map__20225__$1 = cljs.core.__destructure_map(map__20225);
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var props = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"props","props",453281727));
var scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"scope","scope",-439358418));
var sel = (cljs.core.truth_(class$)?(cljs.core.truth_(scope)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(scope)," .",cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$),",",cljs.core.str.cljs$core$IFn$_invoke$arity$1(scope),".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$)].join(''):[".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(class$)].join('')):":root");
return cljs.core.cons([sel,"{",clojure.string.join.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = ((function (sel,map__20225,map__20225__$1,class$,props,scope,s__20201__$2,temp__5804__auto__){
return (function valoric$ds$emit_css_$_iter__20200_$_iter__20236(s__20237){
return (new cljs.core.LazySeq(null,(function (){
var s__20237__$1 = s__20237;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__20237__$1);
if(temp__5804__auto____$1){
var s__20237__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__20237__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20237__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20239 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20238 = (0);
while(true){
if((i__20238 < size__5479__auto__)){
var vec__20240 = cljs.core._nth(c__5478__auto__,i__20238);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20240,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20240,(1),null);
cljs.core.chunk_append(b__20239,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),";"].join(''));

var G__20630 = (i__20238 + (1));
i__20238 = G__20630;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20239),valoric$ds$emit_css_$_iter__20200_$_iter__20236(cljs.core.chunk_rest(s__20237__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20239),null);
}
} else {
var vec__20243 = cljs.core.first(s__20237__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20243,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20243,(1),null);
return cljs.core.cons([cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(v),";"].join(''),valoric$ds$emit_css_$_iter__20200_$_iter__20236(cljs.core.rest(s__20237__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(sel,map__20225,map__20225__$1,class$,props,scope,s__20201__$2,temp__5804__auto__))
;
return iter__5480__auto__(props);
})()),"}"].join(''),valoric$ds$emit_css_$_iter__20200(cljs.core.rest(s__20201__$2)));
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
