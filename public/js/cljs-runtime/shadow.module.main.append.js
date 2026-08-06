
shadow.cljs.devtools.client.env.module_loaded('main');

try { valoric.workbench.init(); } catch (e) { console.error("An error occurred when calling (valoric.workbench/init)"); console.error(e); }