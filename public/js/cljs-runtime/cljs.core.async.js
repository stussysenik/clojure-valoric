goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12867 = (function (f,blockable,meta12868){
this.f = f;
this.blockable = blockable;
this.meta12868 = meta12868;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12867.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12869,meta12868__$1){
var self__ = this;
var _12869__$1 = this;
return (new cljs.core.async.t_cljs$core$async12867(self__.f,self__.blockable,meta12868__$1));
}));

(cljs.core.async.t_cljs$core$async12867.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12869){
var self__ = this;
var _12869__$1 = this;
return self__.meta12868;
}));

(cljs.core.async.t_cljs$core$async12867.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12867.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12867.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async12867.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async12867.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta12868","meta12868",759689623,null)], null);
}));

(cljs.core.async.t_cljs$core$async12867.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12867.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12867");

(cljs.core.async.t_cljs$core$async12867.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12867");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12867.
 */
cljs.core.async.__GT_t_cljs$core$async12867 = (function cljs$core$async$__GT_t_cljs$core$async12867(f,blockable,meta12868){
return (new cljs.core.async.t_cljs$core$async12867(f,blockable,meta12868));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__12855 = arguments.length;
switch (G__12855) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async12867(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__12910 = arguments.length;
switch (G__12910) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__12926 = arguments.length;
switch (G__12926) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__12931 = arguments.length;
switch (G__12931) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_15427 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_15427) : fn1.call(null,val_15427));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_15427) : fn1.call(null,val_15427));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__12935 = arguments.length;
switch (G__12935) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5802__auto__)){
var ret = temp__5802__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5802__auto__)){
var retb = temp__5802__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___15432 = n;
var x_15433 = (0);
while(true){
if((x_15433 < n__5593__auto___15432)){
(a[x_15433] = x_15433);

var G__15434 = (x_15433 + (1));
x_15433 = G__15434;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12941 = (function (flag,meta12942){
this.flag = flag;
this.meta12942 = meta12942;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12941.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12943,meta12942__$1){
var self__ = this;
var _12943__$1 = this;
return (new cljs.core.async.t_cljs$core$async12941(self__.flag,meta12942__$1));
}));

(cljs.core.async.t_cljs$core$async12941.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12943){
var self__ = this;
var _12943__$1 = this;
return self__.meta12942;
}));

(cljs.core.async.t_cljs$core$async12941.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12941.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async12941.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12941.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async12941.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta12942","meta12942",-545778386,null)], null);
}));

(cljs.core.async.t_cljs$core$async12941.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12941.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12941");

(cljs.core.async.t_cljs$core$async12941.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12941");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12941.
 */
cljs.core.async.__GT_t_cljs$core$async12941 = (function cljs$core$async$__GT_t_cljs$core$async12941(flag,meta12942){
return (new cljs.core.async.t_cljs$core$async12941(flag,meta12942));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async12941(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12952 = (function (flag,cb,meta12953){
this.flag = flag;
this.cb = cb;
this.meta12953 = meta12953;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12952.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12954,meta12953__$1){
var self__ = this;
var _12954__$1 = this;
return (new cljs.core.async.t_cljs$core$async12952(self__.flag,self__.cb,meta12953__$1));
}));

(cljs.core.async.t_cljs$core$async12952.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12954){
var self__ = this;
var _12954__$1 = this;
return self__.meta12953;
}));

(cljs.core.async.t_cljs$core$async12952.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12952.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async12952.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12952.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async12952.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta12953","meta12953",915839804,null)], null);
}));

(cljs.core.async.t_cljs$core$async12952.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12952.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12952");

(cljs.core.async.t_cljs$core$async12952.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12952");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12952.
 */
cljs.core.async.__GT_t_cljs$core$async12952 = (function cljs$core$async$__GT_t_cljs$core$async12952(flag,cb,meta12953){
return (new cljs.core.async.t_cljs$core$async12952(flag,cb,meta12953));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async12952(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__12959_SHARP_){
var G__12967 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12959_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__12967) : fret.call(null,G__12967));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__12960_SHARP_){
var G__12968 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12960_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__12968) : fret.call(null,G__12968));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__15435 = (i + (1));
i = G__15435;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5804__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5804__auto__)){
var got = temp__5804__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___15439 = arguments.length;
var i__5727__auto___15440 = (0);
while(true){
if((i__5727__auto___15440 < len__5726__auto___15439)){
args__5732__auto__.push((arguments[i__5727__auto___15440]));

var G__15441 = (i__5727__auto___15440 + (1));
i__5727__auto___15440 = G__15441;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__12978){
var map__12979 = p__12978;
var map__12979__$1 = cljs.core.__destructure_map(map__12979);
var opts = map__12979__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq12971){
var G__12972 = cljs.core.first(seq12971);
var seq12971__$1 = cljs.core.next(seq12971);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__12972,seq12971__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__12982 = arguments.length;
switch (G__12982) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__12682__auto___15450 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_13013){
var state_val_13014 = (state_13013[(1)]);
if((state_val_13014 === (7))){
var inst_13008 = (state_13013[(2)]);
var state_13013__$1 = state_13013;
var statearr_13016_15451 = state_13013__$1;
(statearr_13016_15451[(2)] = inst_13008);

(statearr_13016_15451[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (1))){
var state_13013__$1 = state_13013;
var statearr_13017_15452 = state_13013__$1;
(statearr_13017_15452[(2)] = null);

(statearr_13017_15452[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (4))){
var inst_12991 = (state_13013[(7)]);
var inst_12991__$1 = (state_13013[(2)]);
var inst_12992 = (inst_12991__$1 == null);
var state_13013__$1 = (function (){var statearr_13020 = state_13013;
(statearr_13020[(7)] = inst_12991__$1);

return statearr_13020;
})();
if(cljs.core.truth_(inst_12992)){
var statearr_13021_15453 = state_13013__$1;
(statearr_13021_15453[(1)] = (5));

} else {
var statearr_13022_15454 = state_13013__$1;
(statearr_13022_15454[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (13))){
var state_13013__$1 = state_13013;
var statearr_13023_15455 = state_13013__$1;
(statearr_13023_15455[(2)] = null);

(statearr_13023_15455[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (6))){
var inst_12991 = (state_13013[(7)]);
var state_13013__$1 = state_13013;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13013__$1,(11),to,inst_12991);
} else {
if((state_val_13014 === (3))){
var inst_13011 = (state_13013[(2)]);
var state_13013__$1 = state_13013;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13013__$1,inst_13011);
} else {
if((state_val_13014 === (12))){
var state_13013__$1 = state_13013;
var statearr_13029_15456 = state_13013__$1;
(statearr_13029_15456[(2)] = null);

(statearr_13029_15456[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (2))){
var state_13013__$1 = state_13013;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13013__$1,(4),from);
} else {
if((state_val_13014 === (11))){
var inst_13001 = (state_13013[(2)]);
var state_13013__$1 = state_13013;
if(cljs.core.truth_(inst_13001)){
var statearr_13031_15460 = state_13013__$1;
(statearr_13031_15460[(1)] = (12));

} else {
var statearr_13032_15461 = state_13013__$1;
(statearr_13032_15461[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (9))){
var state_13013__$1 = state_13013;
var statearr_13034_15462 = state_13013__$1;
(statearr_13034_15462[(2)] = null);

(statearr_13034_15462[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (5))){
var state_13013__$1 = state_13013;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13035_15463 = state_13013__$1;
(statearr_13035_15463[(1)] = (8));

} else {
var statearr_13036_15464 = state_13013__$1;
(statearr_13036_15464[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (14))){
var inst_13006 = (state_13013[(2)]);
var state_13013__$1 = state_13013;
var statearr_13038_15465 = state_13013__$1;
(statearr_13038_15465[(2)] = inst_13006);

(statearr_13038_15465[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (10))){
var inst_12998 = (state_13013[(2)]);
var state_13013__$1 = state_13013;
var statearr_13039_15469 = state_13013__$1;
(statearr_13039_15469[(2)] = inst_12998);

(statearr_13039_15469[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (8))){
var inst_12995 = cljs.core.async.close_BANG_(to);
var state_13013__$1 = state_13013;
var statearr_13040_15470 = state_13013__$1;
(statearr_13040_15470[(2)] = inst_12995);

(statearr_13040_15470[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_13045 = [null,null,null,null,null,null,null,null];
(statearr_13045[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_13045[(1)] = (1));

return statearr_13045;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_13013){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13013);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13047){var ex__11910__auto__ = e13047;
var statearr_13048_15471 = state_13013;
(statearr_13048_15471[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13013[(4)]))){
var statearr_13049_15475 = state_13013;
(statearr_13049_15475[(1)] = cljs.core.first((state_13013[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15477 = state_13013;
state_13013 = G__15477;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_13013){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_13013);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_13050 = f__12683__auto__();
(statearr_13050[(6)] = c__12682__auto___15450);

return statearr_13050;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__13052){
var vec__13053 = p__13052;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13053,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13053,(1),null);
var job = vec__13053;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__12682__auto___15480 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_13061){
var state_val_13062 = (state_13061[(1)]);
if((state_val_13062 === (1))){
var state_13061__$1 = state_13061;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13061__$1,(2),res,v);
} else {
if((state_val_13062 === (2))){
var inst_13058 = (state_13061[(2)]);
var inst_13059 = cljs.core.async.close_BANG_(res);
var state_13061__$1 = (function (){var statearr_13063 = state_13061;
(statearr_13063[(7)] = inst_13058);

return statearr_13063;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_13061__$1,inst_13059);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0 = (function (){
var statearr_13065 = [null,null,null,null,null,null,null,null];
(statearr_13065[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__);

(statearr_13065[(1)] = (1));

return statearr_13065;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1 = (function (state_13061){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13061);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13066){var ex__11910__auto__ = e13066;
var statearr_13067_15481 = state_13061;
(statearr_13067_15481[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13061[(4)]))){
var statearr_13072_15482 = state_13061;
(statearr_13072_15482[(1)] = cljs.core.first((state_13061[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15483 = state_13061;
state_13061 = G__15483;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = function(state_13061){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1.call(this,state_13061);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_13073 = f__12683__auto__();
(statearr_13073[(6)] = c__12682__auto___15480);

return statearr_13073;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__13074){
var vec__13075 = p__13074;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13075,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13075,(1),null);
var job = vec__13075;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___15490 = n;
var __15491 = (0);
while(true){
if((__15491 < n__5593__auto___15490)){
var G__13078_15492 = type;
var G__13078_15493__$1 = (((G__13078_15492 instanceof cljs.core.Keyword))?G__13078_15492.fqn:null);
switch (G__13078_15493__$1) {
case "compute":
var c__12682__auto___15499 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__15491,c__12682__auto___15499,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async){
return (function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = ((function (__15491,c__12682__auto___15499,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async){
return (function (state_13092){
var state_val_13093 = (state_13092[(1)]);
if((state_val_13093 === (1))){
var state_13092__$1 = state_13092;
var statearr_13094_15500 = state_13092__$1;
(statearr_13094_15500[(2)] = null);

(statearr_13094_15500[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13093 === (2))){
var state_13092__$1 = state_13092;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13092__$1,(4),jobs);
} else {
if((state_val_13093 === (3))){
var inst_13090 = (state_13092[(2)]);
var state_13092__$1 = state_13092;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13092__$1,inst_13090);
} else {
if((state_val_13093 === (4))){
var inst_13082 = (state_13092[(2)]);
var inst_13083 = process__$1(inst_13082);
var state_13092__$1 = state_13092;
if(cljs.core.truth_(inst_13083)){
var statearr_13097_15501 = state_13092__$1;
(statearr_13097_15501[(1)] = (5));

} else {
var statearr_13098_15502 = state_13092__$1;
(statearr_13098_15502[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13093 === (5))){
var state_13092__$1 = state_13092;
var statearr_13099_15504 = state_13092__$1;
(statearr_13099_15504[(2)] = null);

(statearr_13099_15504[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13093 === (6))){
var state_13092__$1 = state_13092;
var statearr_13100_15505 = state_13092__$1;
(statearr_13100_15505[(2)] = null);

(statearr_13100_15505[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13093 === (7))){
var inst_13088 = (state_13092[(2)]);
var state_13092__$1 = state_13092;
var statearr_13105_15506 = state_13092__$1;
(statearr_13105_15506[(2)] = inst_13088);

(statearr_13105_15506[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__15491,c__12682__auto___15499,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async))
;
return ((function (__15491,switch__11906__auto__,c__12682__auto___15499,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0 = (function (){
var statearr_13107 = [null,null,null,null,null,null,null];
(statearr_13107[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__);

(statearr_13107[(1)] = (1));

return statearr_13107;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1 = (function (state_13092){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13092);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13108){var ex__11910__auto__ = e13108;
var statearr_13110_15507 = state_13092;
(statearr_13110_15507[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13092[(4)]))){
var statearr_13111_15508 = state_13092;
(statearr_13111_15508[(1)] = cljs.core.first((state_13092[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15509 = state_13092;
state_13092 = G__15509;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = function(state_13092){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1.call(this,state_13092);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__;
})()
;})(__15491,switch__11906__auto__,c__12682__auto___15499,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async))
})();
var state__12684__auto__ = (function (){var statearr_13113 = f__12683__auto__();
(statearr_13113[(6)] = c__12682__auto___15499);

return statearr_13113;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
});})(__15491,c__12682__auto___15499,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async))
);


break;
case "async":
var c__12682__auto___15510 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__15491,c__12682__auto___15510,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async){
return (function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = ((function (__15491,c__12682__auto___15510,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async){
return (function (state_13126){
var state_val_13127 = (state_13126[(1)]);
if((state_val_13127 === (1))){
var state_13126__$1 = state_13126;
var statearr_13132_15511 = state_13126__$1;
(statearr_13132_15511[(2)] = null);

(statearr_13132_15511[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13127 === (2))){
var state_13126__$1 = state_13126;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13126__$1,(4),jobs);
} else {
if((state_val_13127 === (3))){
var inst_13124 = (state_13126[(2)]);
var state_13126__$1 = state_13126;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13126__$1,inst_13124);
} else {
if((state_val_13127 === (4))){
var inst_13116 = (state_13126[(2)]);
var inst_13117 = async(inst_13116);
var state_13126__$1 = state_13126;
if(cljs.core.truth_(inst_13117)){
var statearr_13134_15514 = state_13126__$1;
(statearr_13134_15514[(1)] = (5));

} else {
var statearr_13135_15515 = state_13126__$1;
(statearr_13135_15515[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13127 === (5))){
var state_13126__$1 = state_13126;
var statearr_13136_15516 = state_13126__$1;
(statearr_13136_15516[(2)] = null);

(statearr_13136_15516[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13127 === (6))){
var state_13126__$1 = state_13126;
var statearr_13137_15517 = state_13126__$1;
(statearr_13137_15517[(2)] = null);

(statearr_13137_15517[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13127 === (7))){
var inst_13122 = (state_13126[(2)]);
var state_13126__$1 = state_13126;
var statearr_13138_15518 = state_13126__$1;
(statearr_13138_15518[(2)] = inst_13122);

(statearr_13138_15518[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__15491,c__12682__auto___15510,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async))
;
return ((function (__15491,switch__11906__auto__,c__12682__auto___15510,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0 = (function (){
var statearr_13139 = [null,null,null,null,null,null,null];
(statearr_13139[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__);

(statearr_13139[(1)] = (1));

return statearr_13139;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1 = (function (state_13126){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13126);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13141){var ex__11910__auto__ = e13141;
var statearr_13142_15519 = state_13126;
(statearr_13142_15519[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13126[(4)]))){
var statearr_13143_15520 = state_13126;
(statearr_13143_15520[(1)] = cljs.core.first((state_13126[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15521 = state_13126;
state_13126 = G__15521;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = function(state_13126){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1.call(this,state_13126);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__;
})()
;})(__15491,switch__11906__auto__,c__12682__auto___15510,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async))
})();
var state__12684__auto__ = (function (){var statearr_13144 = f__12683__auto__();
(statearr_13144[(6)] = c__12682__auto___15510);

return statearr_13144;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
});})(__15491,c__12682__auto___15510,G__13078_15492,G__13078_15493__$1,n__5593__auto___15490,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__13078_15493__$1)].join('')));

}

var G__15522 = (__15491 + (1));
__15491 = G__15522;
continue;
} else {
}
break;
}

var c__12682__auto___15523 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_13167){
var state_val_13168 = (state_13167[(1)]);
if((state_val_13168 === (7))){
var inst_13163 = (state_13167[(2)]);
var state_13167__$1 = state_13167;
var statearr_13169_15524 = state_13167__$1;
(statearr_13169_15524[(2)] = inst_13163);

(statearr_13169_15524[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13168 === (1))){
var state_13167__$1 = state_13167;
var statearr_13171_15528 = state_13167__$1;
(statearr_13171_15528[(2)] = null);

(statearr_13171_15528[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13168 === (4))){
var inst_13147 = (state_13167[(7)]);
var inst_13147__$1 = (state_13167[(2)]);
var inst_13148 = (inst_13147__$1 == null);
var state_13167__$1 = (function (){var statearr_13173 = state_13167;
(statearr_13173[(7)] = inst_13147__$1);

return statearr_13173;
})();
if(cljs.core.truth_(inst_13148)){
var statearr_13177_15530 = state_13167__$1;
(statearr_13177_15530[(1)] = (5));

} else {
var statearr_13178_15531 = state_13167__$1;
(statearr_13178_15531[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13168 === (6))){
var inst_13152 = (state_13167[(8)]);
var inst_13147 = (state_13167[(7)]);
var inst_13152__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_13154 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_13155 = [inst_13147,inst_13152__$1];
var inst_13156 = (new cljs.core.PersistentVector(null,2,(5),inst_13154,inst_13155,null));
var state_13167__$1 = (function (){var statearr_13179 = state_13167;
(statearr_13179[(8)] = inst_13152__$1);

return statearr_13179;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13167__$1,(8),jobs,inst_13156);
} else {
if((state_val_13168 === (3))){
var inst_13165 = (state_13167[(2)]);
var state_13167__$1 = state_13167;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13167__$1,inst_13165);
} else {
if((state_val_13168 === (2))){
var state_13167__$1 = state_13167;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13167__$1,(4),from);
} else {
if((state_val_13168 === (9))){
var inst_13160 = (state_13167[(2)]);
var state_13167__$1 = (function (){var statearr_13180 = state_13167;
(statearr_13180[(9)] = inst_13160);

return statearr_13180;
})();
var statearr_13181_15536 = state_13167__$1;
(statearr_13181_15536[(2)] = null);

(statearr_13181_15536[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13168 === (5))){
var inst_13150 = cljs.core.async.close_BANG_(jobs);
var state_13167__$1 = state_13167;
var statearr_13182_15537 = state_13167__$1;
(statearr_13182_15537[(2)] = inst_13150);

(statearr_13182_15537[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13168 === (8))){
var inst_13152 = (state_13167[(8)]);
var inst_13158 = (state_13167[(2)]);
var state_13167__$1 = (function (){var statearr_13184 = state_13167;
(statearr_13184[(10)] = inst_13158);

return statearr_13184;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13167__$1,(9),results,inst_13152);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0 = (function (){
var statearr_13185 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_13185[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__);

(statearr_13185[(1)] = (1));

return statearr_13185;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1 = (function (state_13167){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13167);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13186){var ex__11910__auto__ = e13186;
var statearr_13187_15539 = state_13167;
(statearr_13187_15539[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13167[(4)]))){
var statearr_13188_15540 = state_13167;
(statearr_13188_15540[(1)] = cljs.core.first((state_13167[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15542 = state_13167;
state_13167 = G__15542;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = function(state_13167){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1.call(this,state_13167);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_13189 = f__12683__auto__();
(statearr_13189[(6)] = c__12682__auto___15523);

return statearr_13189;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


var c__12682__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_13229){
var state_val_13230 = (state_13229[(1)]);
if((state_val_13230 === (7))){
var inst_13225 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
var statearr_13231_15543 = state_13229__$1;
(statearr_13231_15543[(2)] = inst_13225);

(statearr_13231_15543[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (20))){
var state_13229__$1 = state_13229;
var statearr_13232_15545 = state_13229__$1;
(statearr_13232_15545[(2)] = null);

(statearr_13232_15545[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (1))){
var state_13229__$1 = state_13229;
var statearr_13233_15549 = state_13229__$1;
(statearr_13233_15549[(2)] = null);

(statearr_13233_15549[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (4))){
var inst_13194 = (state_13229[(7)]);
var inst_13194__$1 = (state_13229[(2)]);
var inst_13195 = (inst_13194__$1 == null);
var state_13229__$1 = (function (){var statearr_13234 = state_13229;
(statearr_13234[(7)] = inst_13194__$1);

return statearr_13234;
})();
if(cljs.core.truth_(inst_13195)){
var statearr_13239_15556 = state_13229__$1;
(statearr_13239_15556[(1)] = (5));

} else {
var statearr_13240_15558 = state_13229__$1;
(statearr_13240_15558[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (15))){
var inst_13207 = (state_13229[(8)]);
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13229__$1,(18),to,inst_13207);
} else {
if((state_val_13230 === (21))){
var inst_13220 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
var statearr_13243_15564 = state_13229__$1;
(statearr_13243_15564[(2)] = inst_13220);

(statearr_13243_15564[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (13))){
var inst_13222 = (state_13229[(2)]);
var state_13229__$1 = (function (){var statearr_13244 = state_13229;
(statearr_13244[(9)] = inst_13222);

return statearr_13244;
})();
var statearr_13245_15590 = state_13229__$1;
(statearr_13245_15590[(2)] = null);

(statearr_13245_15590[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (6))){
var inst_13194 = (state_13229[(7)]);
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13229__$1,(11),inst_13194);
} else {
if((state_val_13230 === (17))){
var inst_13215 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
if(cljs.core.truth_(inst_13215)){
var statearr_13246_15592 = state_13229__$1;
(statearr_13246_15592[(1)] = (19));

} else {
var statearr_13247_15594 = state_13229__$1;
(statearr_13247_15594[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (3))){
var inst_13227 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13229__$1,inst_13227);
} else {
if((state_val_13230 === (12))){
var inst_13204 = (state_13229[(10)]);
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13229__$1,(14),inst_13204);
} else {
if((state_val_13230 === (2))){
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13229__$1,(4),results);
} else {
if((state_val_13230 === (19))){
var state_13229__$1 = state_13229;
var statearr_13248_15601 = state_13229__$1;
(statearr_13248_15601[(2)] = null);

(statearr_13248_15601[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (11))){
var inst_13204 = (state_13229[(2)]);
var state_13229__$1 = (function (){var statearr_13251 = state_13229;
(statearr_13251[(10)] = inst_13204);

return statearr_13251;
})();
var statearr_13252_15606 = state_13229__$1;
(statearr_13252_15606[(2)] = null);

(statearr_13252_15606[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (9))){
var state_13229__$1 = state_13229;
var statearr_13253_15608 = state_13229__$1;
(statearr_13253_15608[(2)] = null);

(statearr_13253_15608[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (5))){
var state_13229__$1 = state_13229;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13255_15609 = state_13229__$1;
(statearr_13255_15609[(1)] = (8));

} else {
var statearr_13259_15610 = state_13229__$1;
(statearr_13259_15610[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (14))){
var inst_13209 = (state_13229[(11)]);
var inst_13207 = (state_13229[(8)]);
var inst_13207__$1 = (state_13229[(2)]);
var inst_13208 = (inst_13207__$1 == null);
var inst_13209__$1 = cljs.core.not(inst_13208);
var state_13229__$1 = (function (){var statearr_13260 = state_13229;
(statearr_13260[(11)] = inst_13209__$1);

(statearr_13260[(8)] = inst_13207__$1);

return statearr_13260;
})();
if(inst_13209__$1){
var statearr_13261_15614 = state_13229__$1;
(statearr_13261_15614[(1)] = (15));

} else {
var statearr_13262_15615 = state_13229__$1;
(statearr_13262_15615[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (16))){
var inst_13209 = (state_13229[(11)]);
var state_13229__$1 = state_13229;
var statearr_13263_15617 = state_13229__$1;
(statearr_13263_15617[(2)] = inst_13209);

(statearr_13263_15617[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (10))){
var inst_13201 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
var statearr_13264_15619 = state_13229__$1;
(statearr_13264_15619[(2)] = inst_13201);

(statearr_13264_15619[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (18))){
var inst_13212 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
var statearr_13266_15620 = state_13229__$1;
(statearr_13266_15620[(2)] = inst_13212);

(statearr_13266_15620[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (8))){
var inst_13198 = cljs.core.async.close_BANG_(to);
var state_13229__$1 = state_13229;
var statearr_13267_15624 = state_13229__$1;
(statearr_13267_15624[(2)] = inst_13198);

(statearr_13267_15624[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0 = (function (){
var statearr_13268 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13268[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__);

(statearr_13268[(1)] = (1));

return statearr_13268;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1 = (function (state_13229){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13229);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13269){var ex__11910__auto__ = e13269;
var statearr_13270_15625 = state_13229;
(statearr_13270_15625[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13229[(4)]))){
var statearr_13271_15626 = state_13229;
(statearr_13271_15626[(1)] = cljs.core.first((state_13229[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15627 = state_13229;
state_13229 = G__15627;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__ = function(state_13229){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1.call(this,state_13229);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11907__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_13272 = f__12683__auto__();
(statearr_13272[(6)] = c__12682__auto__);

return statearr_13272;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));

return c__12682__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__13275 = arguments.length;
switch (G__13275) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__13278 = arguments.length;
switch (G__13278) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__13287 = arguments.length;
switch (G__13287) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__12682__auto___15638 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_13314){
var state_val_13315 = (state_13314[(1)]);
if((state_val_13315 === (7))){
var inst_13310 = (state_13314[(2)]);
var state_13314__$1 = state_13314;
var statearr_13318_15642 = state_13314__$1;
(statearr_13318_15642[(2)] = inst_13310);

(statearr_13318_15642[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (1))){
var state_13314__$1 = state_13314;
var statearr_13319_15643 = state_13314__$1;
(statearr_13319_15643[(2)] = null);

(statearr_13319_15643[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (4))){
var inst_13291 = (state_13314[(7)]);
var inst_13291__$1 = (state_13314[(2)]);
var inst_13292 = (inst_13291__$1 == null);
var state_13314__$1 = (function (){var statearr_13324 = state_13314;
(statearr_13324[(7)] = inst_13291__$1);

return statearr_13324;
})();
if(cljs.core.truth_(inst_13292)){
var statearr_13326_15644 = state_13314__$1;
(statearr_13326_15644[(1)] = (5));

} else {
var statearr_13327_15645 = state_13314__$1;
(statearr_13327_15645[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (13))){
var state_13314__$1 = state_13314;
var statearr_13328_15646 = state_13314__$1;
(statearr_13328_15646[(2)] = null);

(statearr_13328_15646[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (6))){
var inst_13291 = (state_13314[(7)]);
var inst_13297 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_13291) : p.call(null,inst_13291));
var state_13314__$1 = state_13314;
if(cljs.core.truth_(inst_13297)){
var statearr_13329_15647 = state_13314__$1;
(statearr_13329_15647[(1)] = (9));

} else {
var statearr_13330_15648 = state_13314__$1;
(statearr_13330_15648[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (3))){
var inst_13312 = (state_13314[(2)]);
var state_13314__$1 = state_13314;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13314__$1,inst_13312);
} else {
if((state_val_13315 === (12))){
var state_13314__$1 = state_13314;
var statearr_13332_15653 = state_13314__$1;
(statearr_13332_15653[(2)] = null);

(statearr_13332_15653[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (2))){
var state_13314__$1 = state_13314;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13314__$1,(4),ch);
} else {
if((state_val_13315 === (11))){
var inst_13291 = (state_13314[(7)]);
var inst_13301 = (state_13314[(2)]);
var state_13314__$1 = state_13314;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13314__$1,(8),inst_13301,inst_13291);
} else {
if((state_val_13315 === (9))){
var state_13314__$1 = state_13314;
var statearr_13334_15654 = state_13314__$1;
(statearr_13334_15654[(2)] = tc);

(statearr_13334_15654[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (5))){
var inst_13294 = cljs.core.async.close_BANG_(tc);
var inst_13295 = cljs.core.async.close_BANG_(fc);
var state_13314__$1 = (function (){var statearr_13338 = state_13314;
(statearr_13338[(8)] = inst_13294);

return statearr_13338;
})();
var statearr_13339_15655 = state_13314__$1;
(statearr_13339_15655[(2)] = inst_13295);

(statearr_13339_15655[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (14))){
var inst_13308 = (state_13314[(2)]);
var state_13314__$1 = state_13314;
var statearr_13340_15656 = state_13314__$1;
(statearr_13340_15656[(2)] = inst_13308);

(statearr_13340_15656[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (10))){
var state_13314__$1 = state_13314;
var statearr_13341_15657 = state_13314__$1;
(statearr_13341_15657[(2)] = fc);

(statearr_13341_15657[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13315 === (8))){
var inst_13303 = (state_13314[(2)]);
var state_13314__$1 = state_13314;
if(cljs.core.truth_(inst_13303)){
var statearr_13342_15658 = state_13314__$1;
(statearr_13342_15658[(1)] = (12));

} else {
var statearr_13343_15659 = state_13314__$1;
(statearr_13343_15659[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_13344 = [null,null,null,null,null,null,null,null,null];
(statearr_13344[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_13344[(1)] = (1));

return statearr_13344;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_13314){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13314);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13345){var ex__11910__auto__ = e13345;
var statearr_13346_15661 = state_13314;
(statearr_13346_15661[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13314[(4)]))){
var statearr_13348_15662 = state_13314;
(statearr_13348_15662[(1)] = cljs.core.first((state_13314[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15664 = state_13314;
state_13314 = G__15664;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_13314){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_13314);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_13350 = f__12683__auto__();
(statearr_13350[(6)] = c__12682__auto___15638);

return statearr_13350;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__12682__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_13372){
var state_val_13373 = (state_13372[(1)]);
if((state_val_13373 === (7))){
var inst_13368 = (state_13372[(2)]);
var state_13372__$1 = state_13372;
var statearr_13374_15669 = state_13372__$1;
(statearr_13374_15669[(2)] = inst_13368);

(statearr_13374_15669[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13373 === (1))){
var inst_13351 = init;
var inst_13352 = inst_13351;
var state_13372__$1 = (function (){var statearr_13375 = state_13372;
(statearr_13375[(7)] = inst_13352);

return statearr_13375;
})();
var statearr_13376_15670 = state_13372__$1;
(statearr_13376_15670[(2)] = null);

(statearr_13376_15670[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13373 === (4))){
var inst_13355 = (state_13372[(8)]);
var inst_13355__$1 = (state_13372[(2)]);
var inst_13356 = (inst_13355__$1 == null);
var state_13372__$1 = (function (){var statearr_13378 = state_13372;
(statearr_13378[(8)] = inst_13355__$1);

return statearr_13378;
})();
if(cljs.core.truth_(inst_13356)){
var statearr_13379_15671 = state_13372__$1;
(statearr_13379_15671[(1)] = (5));

} else {
var statearr_13380_15672 = state_13372__$1;
(statearr_13380_15672[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13373 === (6))){
var inst_13359 = (state_13372[(9)]);
var inst_13352 = (state_13372[(7)]);
var inst_13355 = (state_13372[(8)]);
var inst_13359__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_13352,inst_13355) : f.call(null,inst_13352,inst_13355));
var inst_13360 = cljs.core.reduced_QMARK_(inst_13359__$1);
var state_13372__$1 = (function (){var statearr_13384 = state_13372;
(statearr_13384[(9)] = inst_13359__$1);

return statearr_13384;
})();
if(inst_13360){
var statearr_13385_15673 = state_13372__$1;
(statearr_13385_15673[(1)] = (8));

} else {
var statearr_13386_15674 = state_13372__$1;
(statearr_13386_15674[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13373 === (3))){
var inst_13370 = (state_13372[(2)]);
var state_13372__$1 = state_13372;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13372__$1,inst_13370);
} else {
if((state_val_13373 === (2))){
var state_13372__$1 = state_13372;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13372__$1,(4),ch);
} else {
if((state_val_13373 === (9))){
var inst_13359 = (state_13372[(9)]);
var inst_13352 = inst_13359;
var state_13372__$1 = (function (){var statearr_13390 = state_13372;
(statearr_13390[(7)] = inst_13352);

return statearr_13390;
})();
var statearr_13391_15678 = state_13372__$1;
(statearr_13391_15678[(2)] = null);

(statearr_13391_15678[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13373 === (5))){
var inst_13352 = (state_13372[(7)]);
var state_13372__$1 = state_13372;
var statearr_13398_15679 = state_13372__$1;
(statearr_13398_15679[(2)] = inst_13352);

(statearr_13398_15679[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13373 === (10))){
var inst_13366 = (state_13372[(2)]);
var state_13372__$1 = state_13372;
var statearr_13399_15680 = state_13372__$1;
(statearr_13399_15680[(2)] = inst_13366);

(statearr_13399_15680[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13373 === (8))){
var inst_13359 = (state_13372[(9)]);
var inst_13362 = cljs.core.deref(inst_13359);
var state_13372__$1 = state_13372;
var statearr_13401_15681 = state_13372__$1;
(statearr_13401_15681[(2)] = inst_13362);

(statearr_13401_15681[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__11907__auto__ = null;
var cljs$core$async$reduce_$_state_machine__11907__auto____0 = (function (){
var statearr_13406 = [null,null,null,null,null,null,null,null,null,null];
(statearr_13406[(0)] = cljs$core$async$reduce_$_state_machine__11907__auto__);

(statearr_13406[(1)] = (1));

return statearr_13406;
});
var cljs$core$async$reduce_$_state_machine__11907__auto____1 = (function (state_13372){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13372);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13408){var ex__11910__auto__ = e13408;
var statearr_13409_15682 = state_13372;
(statearr_13409_15682[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13372[(4)]))){
var statearr_13410_15683 = state_13372;
(statearr_13410_15683[(1)] = cljs.core.first((state_13372[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15684 = state_13372;
state_13372 = G__15684;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__11907__auto__ = function(state_13372){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__11907__auto____1.call(this,state_13372);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__11907__auto____0;
cljs$core$async$reduce_$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__11907__auto____1;
return cljs$core$async$reduce_$_state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_13420 = f__12683__auto__();
(statearr_13420[(6)] = c__12682__auto__);

return statearr_13420;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));

return c__12682__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__12682__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_13432){
var state_val_13433 = (state_13432[(1)]);
if((state_val_13433 === (1))){
var inst_13425 = cljs.core.async.reduce(f__$1,init,ch);
var state_13432__$1 = state_13432;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13432__$1,(2),inst_13425);
} else {
if((state_val_13433 === (2))){
var inst_13427 = (state_13432[(2)]);
var inst_13429 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_13427) : f__$1.call(null,inst_13427));
var state_13432__$1 = state_13432;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13432__$1,inst_13429);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__11907__auto__ = null;
var cljs$core$async$transduce_$_state_machine__11907__auto____0 = (function (){
var statearr_13440 = [null,null,null,null,null,null,null];
(statearr_13440[(0)] = cljs$core$async$transduce_$_state_machine__11907__auto__);

(statearr_13440[(1)] = (1));

return statearr_13440;
});
var cljs$core$async$transduce_$_state_machine__11907__auto____1 = (function (state_13432){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13432);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13442){var ex__11910__auto__ = e13442;
var statearr_13444_15688 = state_13432;
(statearr_13444_15688[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13432[(4)]))){
var statearr_13451_15692 = state_13432;
(statearr_13451_15692[(1)] = cljs.core.first((state_13432[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15693 = state_13432;
state_13432 = G__15693;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__11907__auto__ = function(state_13432){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__11907__auto____1.call(this,state_13432);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__11907__auto____0;
cljs$core$async$transduce_$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__11907__auto____1;
return cljs$core$async$transduce_$_state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_13453 = f__12683__auto__();
(statearr_13453[(6)] = c__12682__auto__);

return statearr_13453;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));

return c__12682__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__13459 = arguments.length;
switch (G__13459) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__12682__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_13492){
var state_val_13493 = (state_13492[(1)]);
if((state_val_13493 === (7))){
var inst_13473 = (state_13492[(2)]);
var state_13492__$1 = state_13492;
var statearr_13497_15701 = state_13492__$1;
(statearr_13497_15701[(2)] = inst_13473);

(statearr_13497_15701[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (1))){
var inst_13466 = cljs.core.seq(coll);
var inst_13468 = inst_13466;
var state_13492__$1 = (function (){var statearr_13499 = state_13492;
(statearr_13499[(7)] = inst_13468);

return statearr_13499;
})();
var statearr_13500_15702 = state_13492__$1;
(statearr_13500_15702[(2)] = null);

(statearr_13500_15702[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (4))){
var inst_13468 = (state_13492[(7)]);
var inst_13471 = cljs.core.first(inst_13468);
var state_13492__$1 = state_13492;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13492__$1,(7),ch,inst_13471);
} else {
if((state_val_13493 === (13))){
var inst_13486 = (state_13492[(2)]);
var state_13492__$1 = state_13492;
var statearr_13504_15703 = state_13492__$1;
(statearr_13504_15703[(2)] = inst_13486);

(statearr_13504_15703[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (6))){
var inst_13476 = (state_13492[(2)]);
var state_13492__$1 = state_13492;
if(cljs.core.truth_(inst_13476)){
var statearr_13506_15704 = state_13492__$1;
(statearr_13506_15704[(1)] = (8));

} else {
var statearr_13509_15705 = state_13492__$1;
(statearr_13509_15705[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (3))){
var inst_13490 = (state_13492[(2)]);
var state_13492__$1 = state_13492;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13492__$1,inst_13490);
} else {
if((state_val_13493 === (12))){
var state_13492__$1 = state_13492;
var statearr_13511_15706 = state_13492__$1;
(statearr_13511_15706[(2)] = null);

(statearr_13511_15706[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (2))){
var inst_13468 = (state_13492[(7)]);
var state_13492__$1 = state_13492;
if(cljs.core.truth_(inst_13468)){
var statearr_13515_15707 = state_13492__$1;
(statearr_13515_15707[(1)] = (4));

} else {
var statearr_13517_15708 = state_13492__$1;
(statearr_13517_15708[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (11))){
var inst_13482 = cljs.core.async.close_BANG_(ch);
var state_13492__$1 = state_13492;
var statearr_13518_15709 = state_13492__$1;
(statearr_13518_15709[(2)] = inst_13482);

(statearr_13518_15709[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (9))){
var state_13492__$1 = state_13492;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13520_15710 = state_13492__$1;
(statearr_13520_15710[(1)] = (11));

} else {
var statearr_13521_15711 = state_13492__$1;
(statearr_13521_15711[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (5))){
var inst_13468 = (state_13492[(7)]);
var state_13492__$1 = state_13492;
var statearr_13525_15712 = state_13492__$1;
(statearr_13525_15712[(2)] = inst_13468);

(statearr_13525_15712[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (10))){
var inst_13488 = (state_13492[(2)]);
var state_13492__$1 = state_13492;
var statearr_13527_15715 = state_13492__$1;
(statearr_13527_15715[(2)] = inst_13488);

(statearr_13527_15715[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13493 === (8))){
var inst_13468 = (state_13492[(7)]);
var inst_13478 = cljs.core.next(inst_13468);
var inst_13468__$1 = inst_13478;
var state_13492__$1 = (function (){var statearr_13531 = state_13492;
(statearr_13531[(7)] = inst_13468__$1);

return statearr_13531;
})();
var statearr_13533_15717 = state_13492__$1;
(statearr_13533_15717[(2)] = null);

(statearr_13533_15717[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_13538 = [null,null,null,null,null,null,null,null];
(statearr_13538[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_13538[(1)] = (1));

return statearr_13538;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_13492){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13492);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13539){var ex__11910__auto__ = e13539;
var statearr_13542_15719 = state_13492;
(statearr_13542_15719[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13492[(4)]))){
var statearr_13545_15720 = state_13492;
(statearr_13545_15720[(1)] = cljs.core.first((state_13492[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15721 = state_13492;
state_13492 = G__15721;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_13492){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_13492);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_13547 = f__12683__auto__();
(statearr_13547[(6)] = c__12682__auto__);

return statearr_13547;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));

return c__12682__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__13557 = arguments.length;
switch (G__13557) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_15723 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null,_));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_15723(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_15731 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_15731(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_15732 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_15732(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_15733 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_15733(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13602 = (function (ch,cs,meta13603){
this.ch = ch;
this.cs = cs;
this.meta13603 = meta13603;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13602.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13604,meta13603__$1){
var self__ = this;
var _13604__$1 = this;
return (new cljs.core.async.t_cljs$core$async13602(self__.ch,self__.cs,meta13603__$1));
}));

(cljs.core.async.t_cljs$core$async13602.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13604){
var self__ = this;
var _13604__$1 = this;
return self__.meta13603;
}));

(cljs.core.async.t_cljs$core$async13602.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13602.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async13602.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13602.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async13602.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async13602.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async13602.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta13603","meta13603",940196171,null)], null);
}));

(cljs.core.async.t_cljs$core$async13602.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13602.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13602");

(cljs.core.async.t_cljs$core$async13602.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async13602");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13602.
 */
cljs.core.async.__GT_t_cljs$core$async13602 = (function cljs$core$async$__GT_t_cljs$core$async13602(ch,cs,meta13603){
return (new cljs.core.async.t_cljs$core$async13602(ch,cs,meta13603));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async13602(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__12682__auto___15741 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_13789){
var state_val_13790 = (state_13789[(1)]);
if((state_val_13790 === (7))){
var inst_13781 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
var statearr_13795_15746 = state_13789__$1;
(statearr_13795_15746[(2)] = inst_13781);

(statearr_13795_15746[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (20))){
var inst_13678 = (state_13789[(7)]);
var inst_13691 = cljs.core.first(inst_13678);
var inst_13692 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13691,(0),null);
var inst_13693 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13691,(1),null);
var state_13789__$1 = (function (){var statearr_13797 = state_13789;
(statearr_13797[(8)] = inst_13692);

return statearr_13797;
})();
if(cljs.core.truth_(inst_13693)){
var statearr_13800_15747 = state_13789__$1;
(statearr_13800_15747[(1)] = (22));

} else {
var statearr_13802_15748 = state_13789__$1;
(statearr_13802_15748[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (27))){
var inst_13731 = (state_13789[(9)]);
var inst_13726 = (state_13789[(10)]);
var inst_13724 = (state_13789[(11)]);
var inst_13639 = (state_13789[(12)]);
var inst_13731__$1 = cljs.core._nth(inst_13724,inst_13726);
var inst_13733 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_13731__$1,inst_13639,done);
var state_13789__$1 = (function (){var statearr_13804 = state_13789;
(statearr_13804[(9)] = inst_13731__$1);

return statearr_13804;
})();
if(cljs.core.truth_(inst_13733)){
var statearr_13806_15752 = state_13789__$1;
(statearr_13806_15752[(1)] = (30));

} else {
var statearr_13809_15753 = state_13789__$1;
(statearr_13809_15753[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (1))){
var state_13789__$1 = state_13789;
var statearr_13810_15754 = state_13789__$1;
(statearr_13810_15754[(2)] = null);

(statearr_13810_15754[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (24))){
var inst_13678 = (state_13789[(7)]);
var inst_13700 = (state_13789[(2)]);
var inst_13701 = cljs.core.next(inst_13678);
var inst_13656 = inst_13701;
var inst_13657 = null;
var inst_13658 = (0);
var inst_13659 = (0);
var state_13789__$1 = (function (){var statearr_13813 = state_13789;
(statearr_13813[(13)] = inst_13658);

(statearr_13813[(14)] = inst_13656);

(statearr_13813[(15)] = inst_13657);

(statearr_13813[(16)] = inst_13659);

(statearr_13813[(17)] = inst_13700);

return statearr_13813;
})();
var statearr_13816_15755 = state_13789__$1;
(statearr_13816_15755[(2)] = null);

(statearr_13816_15755[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (39))){
var state_13789__$1 = state_13789;
var statearr_13823_15759 = state_13789__$1;
(statearr_13823_15759[(2)] = null);

(statearr_13823_15759[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (4))){
var inst_13639 = (state_13789[(12)]);
var inst_13639__$1 = (state_13789[(2)]);
var inst_13642 = (inst_13639__$1 == null);
var state_13789__$1 = (function (){var statearr_13824 = state_13789;
(statearr_13824[(12)] = inst_13639__$1);

return statearr_13824;
})();
if(cljs.core.truth_(inst_13642)){
var statearr_13825_15763 = state_13789__$1;
(statearr_13825_15763[(1)] = (5));

} else {
var statearr_13826_15764 = state_13789__$1;
(statearr_13826_15764[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (15))){
var inst_13658 = (state_13789[(13)]);
var inst_13656 = (state_13789[(14)]);
var inst_13657 = (state_13789[(15)]);
var inst_13659 = (state_13789[(16)]);
var inst_13674 = (state_13789[(2)]);
var inst_13675 = (inst_13659 + (1));
var tmp13817 = inst_13658;
var tmp13818 = inst_13656;
var tmp13819 = inst_13657;
var inst_13656__$1 = tmp13818;
var inst_13657__$1 = tmp13819;
var inst_13658__$1 = tmp13817;
var inst_13659__$1 = inst_13675;
var state_13789__$1 = (function (){var statearr_13829 = state_13789;
(statearr_13829[(18)] = inst_13674);

(statearr_13829[(13)] = inst_13658__$1);

(statearr_13829[(14)] = inst_13656__$1);

(statearr_13829[(15)] = inst_13657__$1);

(statearr_13829[(16)] = inst_13659__$1);

return statearr_13829;
})();
var statearr_13830_15765 = state_13789__$1;
(statearr_13830_15765[(2)] = null);

(statearr_13830_15765[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (21))){
var inst_13704 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
var statearr_13834_15766 = state_13789__$1;
(statearr_13834_15766[(2)] = inst_13704);

(statearr_13834_15766[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (31))){
var inst_13731 = (state_13789[(9)]);
var inst_13736 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_13731);
var state_13789__$1 = state_13789;
var statearr_13835_15770 = state_13789__$1;
(statearr_13835_15770[(2)] = inst_13736);

(statearr_13835_15770[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (32))){
var inst_13723 = (state_13789[(19)]);
var inst_13726 = (state_13789[(10)]);
var inst_13724 = (state_13789[(11)]);
var inst_13725 = (state_13789[(20)]);
var inst_13738 = (state_13789[(2)]);
var inst_13739 = (inst_13726 + (1));
var tmp13831 = inst_13723;
var tmp13832 = inst_13724;
var tmp13833 = inst_13725;
var inst_13723__$1 = tmp13831;
var inst_13724__$1 = tmp13832;
var inst_13725__$1 = tmp13833;
var inst_13726__$1 = inst_13739;
var state_13789__$1 = (function (){var statearr_13836 = state_13789;
(statearr_13836[(21)] = inst_13738);

(statearr_13836[(19)] = inst_13723__$1);

(statearr_13836[(10)] = inst_13726__$1);

(statearr_13836[(11)] = inst_13724__$1);

(statearr_13836[(20)] = inst_13725__$1);

return statearr_13836;
})();
var statearr_13837_15771 = state_13789__$1;
(statearr_13837_15771[(2)] = null);

(statearr_13837_15771[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (40))){
var inst_13754 = (state_13789[(22)]);
var inst_13758 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_13754);
var state_13789__$1 = state_13789;
var statearr_13838_15772 = state_13789__$1;
(statearr_13838_15772[(2)] = inst_13758);

(statearr_13838_15772[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (33))){
var inst_13742 = (state_13789[(23)]);
var inst_13744 = cljs.core.chunked_seq_QMARK_(inst_13742);
var state_13789__$1 = state_13789;
if(inst_13744){
var statearr_13839_15773 = state_13789__$1;
(statearr_13839_15773[(1)] = (36));

} else {
var statearr_13840_15774 = state_13789__$1;
(statearr_13840_15774[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (13))){
var inst_13668 = (state_13789[(24)]);
var inst_13671 = cljs.core.async.close_BANG_(inst_13668);
var state_13789__$1 = state_13789;
var statearr_13841_15775 = state_13789__$1;
(statearr_13841_15775[(2)] = inst_13671);

(statearr_13841_15775[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (22))){
var inst_13692 = (state_13789[(8)]);
var inst_13697 = cljs.core.async.close_BANG_(inst_13692);
var state_13789__$1 = state_13789;
var statearr_13842_15776 = state_13789__$1;
(statearr_13842_15776[(2)] = inst_13697);

(statearr_13842_15776[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (36))){
var inst_13742 = (state_13789[(23)]);
var inst_13747 = cljs.core.chunk_first(inst_13742);
var inst_13749 = cljs.core.chunk_rest(inst_13742);
var inst_13750 = cljs.core.count(inst_13747);
var inst_13723 = inst_13749;
var inst_13724 = inst_13747;
var inst_13725 = inst_13750;
var inst_13726 = (0);
var state_13789__$1 = (function (){var statearr_13847 = state_13789;
(statearr_13847[(19)] = inst_13723);

(statearr_13847[(10)] = inst_13726);

(statearr_13847[(11)] = inst_13724);

(statearr_13847[(20)] = inst_13725);

return statearr_13847;
})();
var statearr_13848_15781 = state_13789__$1;
(statearr_13848_15781[(2)] = null);

(statearr_13848_15781[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (41))){
var inst_13742 = (state_13789[(23)]);
var inst_13760 = (state_13789[(2)]);
var inst_13761 = cljs.core.next(inst_13742);
var inst_13723 = inst_13761;
var inst_13724 = null;
var inst_13725 = (0);
var inst_13726 = (0);
var state_13789__$1 = (function (){var statearr_13853 = state_13789;
(statearr_13853[(25)] = inst_13760);

(statearr_13853[(19)] = inst_13723);

(statearr_13853[(10)] = inst_13726);

(statearr_13853[(11)] = inst_13724);

(statearr_13853[(20)] = inst_13725);

return statearr_13853;
})();
var statearr_13855_15783 = state_13789__$1;
(statearr_13855_15783[(2)] = null);

(statearr_13855_15783[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (43))){
var state_13789__$1 = state_13789;
var statearr_13856_15784 = state_13789__$1;
(statearr_13856_15784[(2)] = null);

(statearr_13856_15784[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (29))){
var inst_13769 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
var statearr_13857_15787 = state_13789__$1;
(statearr_13857_15787[(2)] = inst_13769);

(statearr_13857_15787[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (44))){
var inst_13778 = (state_13789[(2)]);
var state_13789__$1 = (function (){var statearr_13858 = state_13789;
(statearr_13858[(26)] = inst_13778);

return statearr_13858;
})();
var statearr_13859_15789 = state_13789__$1;
(statearr_13859_15789[(2)] = null);

(statearr_13859_15789[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (6))){
var inst_13715 = (state_13789[(27)]);
var inst_13714 = cljs.core.deref(cs);
var inst_13715__$1 = cljs.core.keys(inst_13714);
var inst_13716 = cljs.core.count(inst_13715__$1);
var inst_13717 = cljs.core.reset_BANG_(dctr,inst_13716);
var inst_13722 = cljs.core.seq(inst_13715__$1);
var inst_13723 = inst_13722;
var inst_13724 = null;
var inst_13725 = (0);
var inst_13726 = (0);
var state_13789__$1 = (function (){var statearr_13867 = state_13789;
(statearr_13867[(28)] = inst_13717);

(statearr_13867[(27)] = inst_13715__$1);

(statearr_13867[(19)] = inst_13723);

(statearr_13867[(10)] = inst_13726);

(statearr_13867[(11)] = inst_13724);

(statearr_13867[(20)] = inst_13725);

return statearr_13867;
})();
var statearr_13869_15791 = state_13789__$1;
(statearr_13869_15791[(2)] = null);

(statearr_13869_15791[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (28))){
var inst_13723 = (state_13789[(19)]);
var inst_13742 = (state_13789[(23)]);
var inst_13742__$1 = cljs.core.seq(inst_13723);
var state_13789__$1 = (function (){var statearr_13871 = state_13789;
(statearr_13871[(23)] = inst_13742__$1);

return statearr_13871;
})();
if(inst_13742__$1){
var statearr_13872_15797 = state_13789__$1;
(statearr_13872_15797[(1)] = (33));

} else {
var statearr_13873_15799 = state_13789__$1;
(statearr_13873_15799[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (25))){
var inst_13726 = (state_13789[(10)]);
var inst_13725 = (state_13789[(20)]);
var inst_13728 = (inst_13726 < inst_13725);
var inst_13729 = inst_13728;
var state_13789__$1 = state_13789;
if(cljs.core.truth_(inst_13729)){
var statearr_13874_15804 = state_13789__$1;
(statearr_13874_15804[(1)] = (27));

} else {
var statearr_13878_15805 = state_13789__$1;
(statearr_13878_15805[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (34))){
var state_13789__$1 = state_13789;
var statearr_13880_15806 = state_13789__$1;
(statearr_13880_15806[(2)] = null);

(statearr_13880_15806[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (17))){
var state_13789__$1 = state_13789;
var statearr_13881_15807 = state_13789__$1;
(statearr_13881_15807[(2)] = null);

(statearr_13881_15807[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (3))){
var inst_13783 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13789__$1,inst_13783);
} else {
if((state_val_13790 === (12))){
var inst_13709 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
var statearr_13887_15808 = state_13789__$1;
(statearr_13887_15808[(2)] = inst_13709);

(statearr_13887_15808[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (2))){
var state_13789__$1 = state_13789;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13789__$1,(4),ch);
} else {
if((state_val_13790 === (23))){
var state_13789__$1 = state_13789;
var statearr_13892_15809 = state_13789__$1;
(statearr_13892_15809[(2)] = null);

(statearr_13892_15809[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (35))){
var inst_13767 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
var statearr_13894_15811 = state_13789__$1;
(statearr_13894_15811[(2)] = inst_13767);

(statearr_13894_15811[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (19))){
var inst_13678 = (state_13789[(7)]);
var inst_13683 = cljs.core.chunk_first(inst_13678);
var inst_13684 = cljs.core.chunk_rest(inst_13678);
var inst_13685 = cljs.core.count(inst_13683);
var inst_13656 = inst_13684;
var inst_13657 = inst_13683;
var inst_13658 = inst_13685;
var inst_13659 = (0);
var state_13789__$1 = (function (){var statearr_13896 = state_13789;
(statearr_13896[(13)] = inst_13658);

(statearr_13896[(14)] = inst_13656);

(statearr_13896[(15)] = inst_13657);

(statearr_13896[(16)] = inst_13659);

return statearr_13896;
})();
var statearr_13897_15823 = state_13789__$1;
(statearr_13897_15823[(2)] = null);

(statearr_13897_15823[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (11))){
var inst_13656 = (state_13789[(14)]);
var inst_13678 = (state_13789[(7)]);
var inst_13678__$1 = cljs.core.seq(inst_13656);
var state_13789__$1 = (function (){var statearr_13906 = state_13789;
(statearr_13906[(7)] = inst_13678__$1);

return statearr_13906;
})();
if(inst_13678__$1){
var statearr_13907_15824 = state_13789__$1;
(statearr_13907_15824[(1)] = (16));

} else {
var statearr_13908_15825 = state_13789__$1;
(statearr_13908_15825[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (9))){
var inst_13711 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
var statearr_13912_15828 = state_13789__$1;
(statearr_13912_15828[(2)] = inst_13711);

(statearr_13912_15828[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (5))){
var inst_13650 = cljs.core.deref(cs);
var inst_13651 = cljs.core.seq(inst_13650);
var inst_13656 = inst_13651;
var inst_13657 = null;
var inst_13658 = (0);
var inst_13659 = (0);
var state_13789__$1 = (function (){var statearr_13914 = state_13789;
(statearr_13914[(13)] = inst_13658);

(statearr_13914[(14)] = inst_13656);

(statearr_13914[(15)] = inst_13657);

(statearr_13914[(16)] = inst_13659);

return statearr_13914;
})();
var statearr_13915_15833 = state_13789__$1;
(statearr_13915_15833[(2)] = null);

(statearr_13915_15833[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (14))){
var state_13789__$1 = state_13789;
var statearr_13919_15838 = state_13789__$1;
(statearr_13919_15838[(2)] = null);

(statearr_13919_15838[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (45))){
var inst_13775 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
var statearr_13921_15844 = state_13789__$1;
(statearr_13921_15844[(2)] = inst_13775);

(statearr_13921_15844[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (26))){
var inst_13715 = (state_13789[(27)]);
var inst_13771 = (state_13789[(2)]);
var inst_13772 = cljs.core.seq(inst_13715);
var state_13789__$1 = (function (){var statearr_13922 = state_13789;
(statearr_13922[(29)] = inst_13771);

return statearr_13922;
})();
if(inst_13772){
var statearr_13926_15845 = state_13789__$1;
(statearr_13926_15845[(1)] = (42));

} else {
var statearr_13927_15846 = state_13789__$1;
(statearr_13927_15846[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (16))){
var inst_13678 = (state_13789[(7)]);
var inst_13681 = cljs.core.chunked_seq_QMARK_(inst_13678);
var state_13789__$1 = state_13789;
if(inst_13681){
var statearr_13930_15847 = state_13789__$1;
(statearr_13930_15847[(1)] = (19));

} else {
var statearr_13931_15851 = state_13789__$1;
(statearr_13931_15851[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (38))){
var inst_13764 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
var statearr_13932_15853 = state_13789__$1;
(statearr_13932_15853[(2)] = inst_13764);

(statearr_13932_15853[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (30))){
var state_13789__$1 = state_13789;
var statearr_13934_15854 = state_13789__$1;
(statearr_13934_15854[(2)] = null);

(statearr_13934_15854[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (10))){
var inst_13657 = (state_13789[(15)]);
var inst_13659 = (state_13789[(16)]);
var inst_13667 = cljs.core._nth(inst_13657,inst_13659);
var inst_13668 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13667,(0),null);
var inst_13669 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13667,(1),null);
var state_13789__$1 = (function (){var statearr_13935 = state_13789;
(statearr_13935[(24)] = inst_13668);

return statearr_13935;
})();
if(cljs.core.truth_(inst_13669)){
var statearr_13936_15855 = state_13789__$1;
(statearr_13936_15855[(1)] = (13));

} else {
var statearr_13937_15856 = state_13789__$1;
(statearr_13937_15856[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (18))){
var inst_13707 = (state_13789[(2)]);
var state_13789__$1 = state_13789;
var statearr_13938_15862 = state_13789__$1;
(statearr_13938_15862[(2)] = inst_13707);

(statearr_13938_15862[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (42))){
var state_13789__$1 = state_13789;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13789__$1,(45),dchan);
} else {
if((state_val_13790 === (37))){
var inst_13742 = (state_13789[(23)]);
var inst_13754 = (state_13789[(22)]);
var inst_13639 = (state_13789[(12)]);
var inst_13754__$1 = cljs.core.first(inst_13742);
var inst_13755 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_13754__$1,inst_13639,done);
var state_13789__$1 = (function (){var statearr_13947 = state_13789;
(statearr_13947[(22)] = inst_13754__$1);

return statearr_13947;
})();
if(cljs.core.truth_(inst_13755)){
var statearr_13948_15864 = state_13789__$1;
(statearr_13948_15864[(1)] = (39));

} else {
var statearr_13949_15865 = state_13789__$1;
(statearr_13949_15865[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13790 === (8))){
var inst_13658 = (state_13789[(13)]);
var inst_13659 = (state_13789[(16)]);
var inst_13661 = (inst_13659 < inst_13658);
var inst_13662 = inst_13661;
var state_13789__$1 = state_13789;
if(cljs.core.truth_(inst_13662)){
var statearr_13950_15866 = state_13789__$1;
(statearr_13950_15866[(1)] = (10));

} else {
var statearr_13951_15867 = state_13789__$1;
(statearr_13951_15867[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__11907__auto__ = null;
var cljs$core$async$mult_$_state_machine__11907__auto____0 = (function (){
var statearr_13962 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13962[(0)] = cljs$core$async$mult_$_state_machine__11907__auto__);

(statearr_13962[(1)] = (1));

return statearr_13962;
});
var cljs$core$async$mult_$_state_machine__11907__auto____1 = (function (state_13789){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_13789);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e13966){var ex__11910__auto__ = e13966;
var statearr_13967_15873 = state_13789;
(statearr_13967_15873[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_13789[(4)]))){
var statearr_13968_15874 = state_13789;
(statearr_13968_15874[(1)] = cljs.core.first((state_13789[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15875 = state_13789;
state_13789 = G__15875;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__11907__auto__ = function(state_13789){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__11907__auto____1.call(this,state_13789);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__11907__auto____0;
cljs$core$async$mult_$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__11907__auto____1;
return cljs$core$async$mult_$_state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_13969 = f__12683__auto__();
(statearr_13969[(6)] = c__12682__auto___15741);

return statearr_13969;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__13972 = arguments.length;
switch (G__13972) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_15877 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_15877(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_15880 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_15880(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_15882 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_15882(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_15887 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null,m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_15887(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_15894 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null,m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_15894(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___15898 = arguments.length;
var i__5727__auto___15899 = (0);
while(true){
if((i__5727__auto___15899 < len__5726__auto___15898)){
args__5732__auto__.push((arguments[i__5727__auto___15899]));

var G__15900 = (i__5727__auto___15899 + (1));
i__5727__auto___15899 = G__15900;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__14014){
var map__14015 = p__14014;
var map__14015__$1 = cljs.core.__destructure_map(map__14015);
var opts = map__14015__$1;
var statearr_14016_15902 = state;
(statearr_14016_15902[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_14017_15903 = state;
(statearr_14017_15903[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_14021_15904 = state;
(statearr_14021_15904[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq14007){
var G__14008 = cljs.core.first(seq14007);
var seq14007__$1 = cljs.core.next(seq14007);
var G__14009 = cljs.core.first(seq14007__$1);
var seq14007__$2 = cljs.core.next(seq14007__$1);
var G__14010 = cljs.core.first(seq14007__$2);
var seq14007__$3 = cljs.core.next(seq14007__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__14008,G__14009,G__14010,seq14007__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14024 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta14025){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta14025 = meta14025;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14026,meta14025__$1){
var self__ = this;
var _14026__$1 = this;
return (new cljs.core.async.t_cljs$core$async14024(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta14025__$1));
}));

(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14026){
var self__ = this;
var _14026__$1 = this;
return self__.meta14025;
}));

(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14024.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14024.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta14025","meta14025",785296561,null)], null);
}));

(cljs.core.async.t_cljs$core$async14024.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14024.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14024");

(cljs.core.async.t_cljs$core$async14024.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14024");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14024.
 */
cljs.core.async.__GT_t_cljs$core$async14024 = (function cljs$core$async$__GT_t_cljs$core$async14024(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta14025){
return (new cljs.core.async.t_cljs$core$async14024(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta14025));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async14024(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__12682__auto___16017 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_14099){
var state_val_14100 = (state_14099[(1)]);
if((state_val_14100 === (7))){
var inst_14059 = (state_14099[(2)]);
var state_14099__$1 = state_14099;
if(cljs.core.truth_(inst_14059)){
var statearr_14103_16021 = state_14099__$1;
(statearr_14103_16021[(1)] = (8));

} else {
var statearr_14104_16022 = state_14099__$1;
(statearr_14104_16022[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (20))){
var inst_14049 = (state_14099[(7)]);
var state_14099__$1 = state_14099;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14099__$1,(23),out,inst_14049);
} else {
if((state_val_14100 === (1))){
var inst_14030 = calc_state();
var inst_14031 = cljs.core.__destructure_map(inst_14030);
var inst_14032 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14031,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_14033 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14031,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_14034 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14031,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_14035 = inst_14030;
var state_14099__$1 = (function (){var statearr_14105 = state_14099;
(statearr_14105[(8)] = inst_14035);

(statearr_14105[(9)] = inst_14034);

(statearr_14105[(10)] = inst_14032);

(statearr_14105[(11)] = inst_14033);

return statearr_14105;
})();
var statearr_14106_16041 = state_14099__$1;
(statearr_14106_16041[(2)] = null);

(statearr_14106_16041[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (24))){
var inst_14039 = (state_14099[(12)]);
var inst_14035 = inst_14039;
var state_14099__$1 = (function (){var statearr_14110 = state_14099;
(statearr_14110[(8)] = inst_14035);

return statearr_14110;
})();
var statearr_14111_16046 = state_14099__$1;
(statearr_14111_16046[(2)] = null);

(statearr_14111_16046[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (4))){
var inst_14051 = (state_14099[(13)]);
var inst_14049 = (state_14099[(7)]);
var inst_14048 = (state_14099[(2)]);
var inst_14049__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14048,(0),null);
var inst_14050 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14048,(1),null);
var inst_14051__$1 = (inst_14049__$1 == null);
var state_14099__$1 = (function (){var statearr_14113 = state_14099;
(statearr_14113[(14)] = inst_14050);

(statearr_14113[(13)] = inst_14051__$1);

(statearr_14113[(7)] = inst_14049__$1);

return statearr_14113;
})();
if(cljs.core.truth_(inst_14051__$1)){
var statearr_14114_16055 = state_14099__$1;
(statearr_14114_16055[(1)] = (5));

} else {
var statearr_14115_16056 = state_14099__$1;
(statearr_14115_16056[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (15))){
var inst_14040 = (state_14099[(15)]);
var inst_14073 = (state_14099[(16)]);
var inst_14073__$1 = cljs.core.empty_QMARK_(inst_14040);
var state_14099__$1 = (function (){var statearr_14116 = state_14099;
(statearr_14116[(16)] = inst_14073__$1);

return statearr_14116;
})();
if(inst_14073__$1){
var statearr_14117_16058 = state_14099__$1;
(statearr_14117_16058[(1)] = (17));

} else {
var statearr_14118_16062 = state_14099__$1;
(statearr_14118_16062[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (21))){
var inst_14039 = (state_14099[(12)]);
var inst_14035 = inst_14039;
var state_14099__$1 = (function (){var statearr_14119 = state_14099;
(statearr_14119[(8)] = inst_14035);

return statearr_14119;
})();
var statearr_14120_16063 = state_14099__$1;
(statearr_14120_16063[(2)] = null);

(statearr_14120_16063[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (13))){
var inst_14066 = (state_14099[(2)]);
var inst_14067 = calc_state();
var inst_14035 = inst_14067;
var state_14099__$1 = (function (){var statearr_14121 = state_14099;
(statearr_14121[(8)] = inst_14035);

(statearr_14121[(17)] = inst_14066);

return statearr_14121;
})();
var statearr_14122_16064 = state_14099__$1;
(statearr_14122_16064[(2)] = null);

(statearr_14122_16064[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (22))){
var inst_14093 = (state_14099[(2)]);
var state_14099__$1 = state_14099;
var statearr_14123_16065 = state_14099__$1;
(statearr_14123_16065[(2)] = inst_14093);

(statearr_14123_16065[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (6))){
var inst_14050 = (state_14099[(14)]);
var inst_14057 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_14050,change);
var state_14099__$1 = state_14099;
var statearr_14124_16066 = state_14099__$1;
(statearr_14124_16066[(2)] = inst_14057);

(statearr_14124_16066[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (25))){
var state_14099__$1 = state_14099;
var statearr_14127_16069 = state_14099__$1;
(statearr_14127_16069[(2)] = null);

(statearr_14127_16069[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (17))){
var inst_14050 = (state_14099[(14)]);
var inst_14041 = (state_14099[(18)]);
var inst_14075 = (inst_14041.cljs$core$IFn$_invoke$arity$1 ? inst_14041.cljs$core$IFn$_invoke$arity$1(inst_14050) : inst_14041.call(null,inst_14050));
var inst_14076 = cljs.core.not(inst_14075);
var state_14099__$1 = state_14099;
var statearr_14130_16070 = state_14099__$1;
(statearr_14130_16070[(2)] = inst_14076);

(statearr_14130_16070[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (3))){
var inst_14097 = (state_14099[(2)]);
var state_14099__$1 = state_14099;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14099__$1,inst_14097);
} else {
if((state_val_14100 === (12))){
var state_14099__$1 = state_14099;
var statearr_14135_16072 = state_14099__$1;
(statearr_14135_16072[(2)] = null);

(statearr_14135_16072[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (2))){
var inst_14035 = (state_14099[(8)]);
var inst_14039 = (state_14099[(12)]);
var inst_14039__$1 = cljs.core.__destructure_map(inst_14035);
var inst_14040 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14039__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_14041 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14039__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_14042 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14039__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_14099__$1 = (function (){var statearr_14160 = state_14099;
(statearr_14160[(18)] = inst_14041);

(statearr_14160[(15)] = inst_14040);

(statearr_14160[(12)] = inst_14039__$1);

return statearr_14160;
})();
return cljs.core.async.ioc_alts_BANG_(state_14099__$1,(4),inst_14042);
} else {
if((state_val_14100 === (23))){
var inst_14084 = (state_14099[(2)]);
var state_14099__$1 = state_14099;
if(cljs.core.truth_(inst_14084)){
var statearr_14162_16087 = state_14099__$1;
(statearr_14162_16087[(1)] = (24));

} else {
var statearr_14163_16088 = state_14099__$1;
(statearr_14163_16088[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (19))){
var inst_14079 = (state_14099[(2)]);
var state_14099__$1 = state_14099;
var statearr_14164_16089 = state_14099__$1;
(statearr_14164_16089[(2)] = inst_14079);

(statearr_14164_16089[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (11))){
var inst_14050 = (state_14099[(14)]);
var inst_14063 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_14050);
var state_14099__$1 = state_14099;
var statearr_14166_16090 = state_14099__$1;
(statearr_14166_16090[(2)] = inst_14063);

(statearr_14166_16090[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (9))){
var inst_14050 = (state_14099[(14)]);
var inst_14040 = (state_14099[(15)]);
var inst_14070 = (state_14099[(19)]);
var inst_14070__$1 = (inst_14040.cljs$core$IFn$_invoke$arity$1 ? inst_14040.cljs$core$IFn$_invoke$arity$1(inst_14050) : inst_14040.call(null,inst_14050));
var state_14099__$1 = (function (){var statearr_14167 = state_14099;
(statearr_14167[(19)] = inst_14070__$1);

return statearr_14167;
})();
if(cljs.core.truth_(inst_14070__$1)){
var statearr_14169_16094 = state_14099__$1;
(statearr_14169_16094[(1)] = (14));

} else {
var statearr_14170_16095 = state_14099__$1;
(statearr_14170_16095[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (5))){
var inst_14051 = (state_14099[(13)]);
var state_14099__$1 = state_14099;
var statearr_14173_16097 = state_14099__$1;
(statearr_14173_16097[(2)] = inst_14051);

(statearr_14173_16097[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (14))){
var inst_14070 = (state_14099[(19)]);
var state_14099__$1 = state_14099;
var statearr_14178_16098 = state_14099__$1;
(statearr_14178_16098[(2)] = inst_14070);

(statearr_14178_16098[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (26))){
var inst_14089 = (state_14099[(2)]);
var state_14099__$1 = state_14099;
var statearr_14179_16099 = state_14099__$1;
(statearr_14179_16099[(2)] = inst_14089);

(statearr_14179_16099[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (16))){
var inst_14081 = (state_14099[(2)]);
var state_14099__$1 = state_14099;
if(cljs.core.truth_(inst_14081)){
var statearr_14180_16100 = state_14099__$1;
(statearr_14180_16100[(1)] = (20));

} else {
var statearr_14181_16101 = state_14099__$1;
(statearr_14181_16101[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (10))){
var inst_14095 = (state_14099[(2)]);
var state_14099__$1 = state_14099;
var statearr_14182_16103 = state_14099__$1;
(statearr_14182_16103[(2)] = inst_14095);

(statearr_14182_16103[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (18))){
var inst_14073 = (state_14099[(16)]);
var state_14099__$1 = state_14099;
var statearr_14186_16105 = state_14099__$1;
(statearr_14186_16105[(2)] = inst_14073);

(statearr_14186_16105[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14100 === (8))){
var inst_14049 = (state_14099[(7)]);
var inst_14061 = (inst_14049 == null);
var state_14099__$1 = state_14099;
if(cljs.core.truth_(inst_14061)){
var statearr_14187_16106 = state_14099__$1;
(statearr_14187_16106[(1)] = (11));

} else {
var statearr_14188_16107 = state_14099__$1;
(statearr_14188_16107[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__11907__auto__ = null;
var cljs$core$async$mix_$_state_machine__11907__auto____0 = (function (){
var statearr_14189 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14189[(0)] = cljs$core$async$mix_$_state_machine__11907__auto__);

(statearr_14189[(1)] = (1));

return statearr_14189;
});
var cljs$core$async$mix_$_state_machine__11907__auto____1 = (function (state_14099){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_14099);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e14192){var ex__11910__auto__ = e14192;
var statearr_14193_16113 = state_14099;
(statearr_14193_16113[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_14099[(4)]))){
var statearr_14194_16118 = state_14099;
(statearr_14194_16118[(1)] = cljs.core.first((state_14099[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16121 = state_14099;
state_14099 = G__16121;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__11907__auto__ = function(state_14099){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__11907__auto____1.call(this,state_14099);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__11907__auto____0;
cljs$core$async$mix_$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__11907__auto____1;
return cljs$core$async$mix_$_state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_14210 = f__12683__auto__();
(statearr_14210[(6)] = c__12682__auto___16017);

return statearr_14210;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_16127 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_16127(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_16135 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null,p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_16135(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_16146 = (function() {
var G__16147 = null;
var G__16147__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null,p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__16147__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null,p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__16147 = function(p,v){
switch(arguments.length){
case 1:
return G__16147__1.call(this,p);
case 2:
return G__16147__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__16147.cljs$core$IFn$_invoke$arity$1 = G__16147__1;
G__16147.cljs$core$IFn$_invoke$arity$2 = G__16147__2;
return G__16147;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__14255 = arguments.length;
switch (G__14255) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_16146(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_16146(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14271 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta14272){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta14272 = meta14272;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14271.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14273,meta14272__$1){
var self__ = this;
var _14273__$1 = this;
return (new cljs.core.async.t_cljs$core$async14271(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta14272__$1));
}));

(cljs.core.async.t_cljs$core$async14271.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14273){
var self__ = this;
var _14273__$1 = this;
return self__.meta14272;
}));

(cljs.core.async.t_cljs$core$async14271.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14271.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async14271.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14271.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async14271.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5804__auto__)){
var m = temp__5804__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async14271.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async14271.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async14271.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta14272","meta14272",1937374623,null)], null);
}));

(cljs.core.async.t_cljs$core$async14271.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14271.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14271");

(cljs.core.async.t_cljs$core$async14271.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14271");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14271.
 */
cljs.core.async.__GT_t_cljs$core$async14271 = (function cljs$core$async$__GT_t_cljs$core$async14271(ch,topic_fn,buf_fn,mults,ensure_mult,meta14272){
return (new cljs.core.async.t_cljs$core$async14271(ch,topic_fn,buf_fn,mults,ensure_mult,meta14272));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__14265 = arguments.length;
switch (G__14265) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__14261_SHARP_){
if(cljs.core.truth_((p1__14261_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__14261_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__14261_SHARP_.call(null,topic)))){
return p1__14261_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__14261_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async14271(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__12682__auto___16168 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_14355){
var state_val_14356 = (state_14355[(1)]);
if((state_val_14356 === (7))){
var inst_14351 = (state_14355[(2)]);
var state_14355__$1 = state_14355;
var statearr_14357_16169 = state_14355__$1;
(statearr_14357_16169[(2)] = inst_14351);

(statearr_14357_16169[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (20))){
var state_14355__$1 = state_14355;
var statearr_14359_16170 = state_14355__$1;
(statearr_14359_16170[(2)] = null);

(statearr_14359_16170[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (1))){
var state_14355__$1 = state_14355;
var statearr_14364_16171 = state_14355__$1;
(statearr_14364_16171[(2)] = null);

(statearr_14364_16171[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (24))){
var inst_14333 = (state_14355[(7)]);
var inst_14343 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_14333);
var state_14355__$1 = state_14355;
var statearr_14365_16176 = state_14355__$1;
(statearr_14365_16176[(2)] = inst_14343);

(statearr_14365_16176[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (4))){
var inst_14281 = (state_14355[(8)]);
var inst_14281__$1 = (state_14355[(2)]);
var inst_14283 = (inst_14281__$1 == null);
var state_14355__$1 = (function (){var statearr_14366 = state_14355;
(statearr_14366[(8)] = inst_14281__$1);

return statearr_14366;
})();
if(cljs.core.truth_(inst_14283)){
var statearr_14369_16182 = state_14355__$1;
(statearr_14369_16182[(1)] = (5));

} else {
var statearr_14370_16183 = state_14355__$1;
(statearr_14370_16183[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (15))){
var inst_14327 = (state_14355[(2)]);
var state_14355__$1 = state_14355;
var statearr_14371_16185 = state_14355__$1;
(statearr_14371_16185[(2)] = inst_14327);

(statearr_14371_16185[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (21))){
var inst_14348 = (state_14355[(2)]);
var state_14355__$1 = (function (){var statearr_14372 = state_14355;
(statearr_14372[(9)] = inst_14348);

return statearr_14372;
})();
var statearr_14373_16187 = state_14355__$1;
(statearr_14373_16187[(2)] = null);

(statearr_14373_16187[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (13))){
var inst_14309 = (state_14355[(10)]);
var inst_14311 = cljs.core.chunked_seq_QMARK_(inst_14309);
var state_14355__$1 = state_14355;
if(inst_14311){
var statearr_14375_16188 = state_14355__$1;
(statearr_14375_16188[(1)] = (16));

} else {
var statearr_14376_16189 = state_14355__$1;
(statearr_14376_16189[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (22))){
var inst_14339 = (state_14355[(2)]);
var state_14355__$1 = state_14355;
if(cljs.core.truth_(inst_14339)){
var statearr_14381_16191 = state_14355__$1;
(statearr_14381_16191[(1)] = (23));

} else {
var statearr_14383_16196 = state_14355__$1;
(statearr_14383_16196[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (6))){
var inst_14333 = (state_14355[(7)]);
var inst_14281 = (state_14355[(8)]);
var inst_14335 = (state_14355[(11)]);
var inst_14333__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_14281) : topic_fn.call(null,inst_14281));
var inst_14334 = cljs.core.deref(mults);
var inst_14335__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14334,inst_14333__$1);
var state_14355__$1 = (function (){var statearr_14388 = state_14355;
(statearr_14388[(7)] = inst_14333__$1);

(statearr_14388[(11)] = inst_14335__$1);

return statearr_14388;
})();
if(cljs.core.truth_(inst_14335__$1)){
var statearr_14389_16205 = state_14355__$1;
(statearr_14389_16205[(1)] = (19));

} else {
var statearr_14390_16206 = state_14355__$1;
(statearr_14390_16206[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (25))){
var inst_14345 = (state_14355[(2)]);
var state_14355__$1 = state_14355;
var statearr_14391_16207 = state_14355__$1;
(statearr_14391_16207[(2)] = inst_14345);

(statearr_14391_16207[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (17))){
var inst_14309 = (state_14355[(10)]);
var inst_14318 = cljs.core.first(inst_14309);
var inst_14319 = cljs.core.async.muxch_STAR_(inst_14318);
var inst_14320 = cljs.core.async.close_BANG_(inst_14319);
var inst_14321 = cljs.core.next(inst_14309);
var inst_14293 = inst_14321;
var inst_14294 = null;
var inst_14295 = (0);
var inst_14296 = (0);
var state_14355__$1 = (function (){var statearr_14392 = state_14355;
(statearr_14392[(12)] = inst_14294);

(statearr_14392[(13)] = inst_14320);

(statearr_14392[(14)] = inst_14293);

(statearr_14392[(15)] = inst_14296);

(statearr_14392[(16)] = inst_14295);

return statearr_14392;
})();
var statearr_14393_16210 = state_14355__$1;
(statearr_14393_16210[(2)] = null);

(statearr_14393_16210[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (3))){
var inst_14353 = (state_14355[(2)]);
var state_14355__$1 = state_14355;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14355__$1,inst_14353);
} else {
if((state_val_14356 === (12))){
var inst_14329 = (state_14355[(2)]);
var state_14355__$1 = state_14355;
var statearr_14394_16211 = state_14355__$1;
(statearr_14394_16211[(2)] = inst_14329);

(statearr_14394_16211[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (2))){
var state_14355__$1 = state_14355;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14355__$1,(4),ch);
} else {
if((state_val_14356 === (23))){
var state_14355__$1 = state_14355;
var statearr_14395_16213 = state_14355__$1;
(statearr_14395_16213[(2)] = null);

(statearr_14395_16213[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (19))){
var inst_14281 = (state_14355[(8)]);
var inst_14335 = (state_14355[(11)]);
var inst_14337 = cljs.core.async.muxch_STAR_(inst_14335);
var state_14355__$1 = state_14355;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14355__$1,(22),inst_14337,inst_14281);
} else {
if((state_val_14356 === (11))){
var inst_14293 = (state_14355[(14)]);
var inst_14309 = (state_14355[(10)]);
var inst_14309__$1 = cljs.core.seq(inst_14293);
var state_14355__$1 = (function (){var statearr_14397 = state_14355;
(statearr_14397[(10)] = inst_14309__$1);

return statearr_14397;
})();
if(inst_14309__$1){
var statearr_14402_16219 = state_14355__$1;
(statearr_14402_16219[(1)] = (13));

} else {
var statearr_14403_16224 = state_14355__$1;
(statearr_14403_16224[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (9))){
var inst_14331 = (state_14355[(2)]);
var state_14355__$1 = state_14355;
var statearr_14404_16225 = state_14355__$1;
(statearr_14404_16225[(2)] = inst_14331);

(statearr_14404_16225[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (5))){
var inst_14289 = cljs.core.deref(mults);
var inst_14290 = cljs.core.vals(inst_14289);
var inst_14291 = cljs.core.seq(inst_14290);
var inst_14293 = inst_14291;
var inst_14294 = null;
var inst_14295 = (0);
var inst_14296 = (0);
var state_14355__$1 = (function (){var statearr_14405 = state_14355;
(statearr_14405[(12)] = inst_14294);

(statearr_14405[(14)] = inst_14293);

(statearr_14405[(15)] = inst_14296);

(statearr_14405[(16)] = inst_14295);

return statearr_14405;
})();
var statearr_14406_16237 = state_14355__$1;
(statearr_14406_16237[(2)] = null);

(statearr_14406_16237[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (14))){
var state_14355__$1 = state_14355;
var statearr_14410_16243 = state_14355__$1;
(statearr_14410_16243[(2)] = null);

(statearr_14410_16243[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (16))){
var inst_14309 = (state_14355[(10)]);
var inst_14313 = cljs.core.chunk_first(inst_14309);
var inst_14314 = cljs.core.chunk_rest(inst_14309);
var inst_14315 = cljs.core.count(inst_14313);
var inst_14293 = inst_14314;
var inst_14294 = inst_14313;
var inst_14295 = inst_14315;
var inst_14296 = (0);
var state_14355__$1 = (function (){var statearr_14415 = state_14355;
(statearr_14415[(12)] = inst_14294);

(statearr_14415[(14)] = inst_14293);

(statearr_14415[(15)] = inst_14296);

(statearr_14415[(16)] = inst_14295);

return statearr_14415;
})();
var statearr_14416_16250 = state_14355__$1;
(statearr_14416_16250[(2)] = null);

(statearr_14416_16250[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (10))){
var inst_14294 = (state_14355[(12)]);
var inst_14293 = (state_14355[(14)]);
var inst_14296 = (state_14355[(15)]);
var inst_14295 = (state_14355[(16)]);
var inst_14303 = cljs.core._nth(inst_14294,inst_14296);
var inst_14304 = cljs.core.async.muxch_STAR_(inst_14303);
var inst_14305 = cljs.core.async.close_BANG_(inst_14304);
var inst_14306 = (inst_14296 + (1));
var tmp14407 = inst_14294;
var tmp14408 = inst_14293;
var tmp14409 = inst_14295;
var inst_14293__$1 = tmp14408;
var inst_14294__$1 = tmp14407;
var inst_14295__$1 = tmp14409;
var inst_14296__$1 = inst_14306;
var state_14355__$1 = (function (){var statearr_14417 = state_14355;
(statearr_14417[(12)] = inst_14294__$1);

(statearr_14417[(14)] = inst_14293__$1);

(statearr_14417[(15)] = inst_14296__$1);

(statearr_14417[(17)] = inst_14305);

(statearr_14417[(16)] = inst_14295__$1);

return statearr_14417;
})();
var statearr_14422_16255 = state_14355__$1;
(statearr_14422_16255[(2)] = null);

(statearr_14422_16255[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (18))){
var inst_14324 = (state_14355[(2)]);
var state_14355__$1 = state_14355;
var statearr_14423_16257 = state_14355__$1;
(statearr_14423_16257[(2)] = inst_14324);

(statearr_14423_16257[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14356 === (8))){
var inst_14296 = (state_14355[(15)]);
var inst_14295 = (state_14355[(16)]);
var inst_14300 = (inst_14296 < inst_14295);
var inst_14301 = inst_14300;
var state_14355__$1 = state_14355;
if(cljs.core.truth_(inst_14301)){
var statearr_14424_16263 = state_14355__$1;
(statearr_14424_16263[(1)] = (10));

} else {
var statearr_14425_16270 = state_14355__$1;
(statearr_14425_16270[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_14426 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14426[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_14426[(1)] = (1));

return statearr_14426;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_14355){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_14355);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e14427){var ex__11910__auto__ = e14427;
var statearr_14428_16280 = state_14355;
(statearr_14428_16280[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_14355[(4)]))){
var statearr_14429_16283 = state_14355;
(statearr_14429_16283[(1)] = cljs.core.first((state_14355[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16291 = state_14355;
state_14355 = G__16291;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_14355){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_14355);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_14430 = f__12683__auto__();
(statearr_14430[(6)] = c__12682__auto___16168);

return statearr_14430;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__14436 = arguments.length;
switch (G__14436) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__14440 = arguments.length;
switch (G__14440) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__14442 = arguments.length;
switch (G__14442) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__12682__auto___16330 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_14499){
var state_val_14500 = (state_14499[(1)]);
if((state_val_14500 === (7))){
var state_14499__$1 = state_14499;
var statearr_14504_16331 = state_14499__$1;
(statearr_14504_16331[(2)] = null);

(statearr_14504_16331[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (1))){
var state_14499__$1 = state_14499;
var statearr_14505_16334 = state_14499__$1;
(statearr_14505_16334[(2)] = null);

(statearr_14505_16334[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (4))){
var inst_14450 = (state_14499[(7)]);
var inst_14449 = (state_14499[(8)]);
var inst_14452 = (inst_14450 < inst_14449);
var state_14499__$1 = state_14499;
if(cljs.core.truth_(inst_14452)){
var statearr_14506_16338 = state_14499__$1;
(statearr_14506_16338[(1)] = (6));

} else {
var statearr_14507_16340 = state_14499__$1;
(statearr_14507_16340[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (15))){
var inst_14485 = (state_14499[(9)]);
var inst_14490 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_14485);
var state_14499__$1 = state_14499;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14499__$1,(17),out,inst_14490);
} else {
if((state_val_14500 === (13))){
var inst_14485 = (state_14499[(9)]);
var inst_14485__$1 = (state_14499[(2)]);
var inst_14486 = cljs.core.some(cljs.core.nil_QMARK_,inst_14485__$1);
var state_14499__$1 = (function (){var statearr_14508 = state_14499;
(statearr_14508[(9)] = inst_14485__$1);

return statearr_14508;
})();
if(cljs.core.truth_(inst_14486)){
var statearr_14509_16341 = state_14499__$1;
(statearr_14509_16341[(1)] = (14));

} else {
var statearr_14510_16342 = state_14499__$1;
(statearr_14510_16342[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (6))){
var state_14499__$1 = state_14499;
var statearr_14511_16343 = state_14499__$1;
(statearr_14511_16343[(2)] = null);

(statearr_14511_16343[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (17))){
var inst_14492 = (state_14499[(2)]);
var state_14499__$1 = (function (){var statearr_14516 = state_14499;
(statearr_14516[(10)] = inst_14492);

return statearr_14516;
})();
var statearr_14517_16345 = state_14499__$1;
(statearr_14517_16345[(2)] = null);

(statearr_14517_16345[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (3))){
var inst_14497 = (state_14499[(2)]);
var state_14499__$1 = state_14499;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14499__$1,inst_14497);
} else {
if((state_val_14500 === (12))){
var _ = (function (){var statearr_14519 = state_14499;
(statearr_14519[(4)] = cljs.core.rest((state_14499[(4)])));

return statearr_14519;
})();
var state_14499__$1 = state_14499;
var ex14515 = (state_14499__$1[(2)]);
var statearr_14521_16351 = state_14499__$1;
(statearr_14521_16351[(5)] = ex14515);


if((ex14515 instanceof Object)){
var statearr_14522_16355 = state_14499__$1;
(statearr_14522_16355[(1)] = (11));

(statearr_14522_16355[(5)] = null);

} else {
throw ex14515;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (2))){
var inst_14448 = cljs.core.reset_BANG_(dctr,cnt);
var inst_14449 = cnt;
var inst_14450 = (0);
var state_14499__$1 = (function (){var statearr_14524 = state_14499;
(statearr_14524[(7)] = inst_14450);

(statearr_14524[(8)] = inst_14449);

(statearr_14524[(11)] = inst_14448);

return statearr_14524;
})();
var statearr_14525_16356 = state_14499__$1;
(statearr_14525_16356[(2)] = null);

(statearr_14525_16356[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (11))){
var inst_14461 = (state_14499[(2)]);
var inst_14462 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_14499__$1 = (function (){var statearr_14529 = state_14499;
(statearr_14529[(12)] = inst_14461);

return statearr_14529;
})();
var statearr_14530_16357 = state_14499__$1;
(statearr_14530_16357[(2)] = inst_14462);

(statearr_14530_16357[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (9))){
var inst_14450 = (state_14499[(7)]);
var _ = (function (){var statearr_14531 = state_14499;
(statearr_14531[(4)] = cljs.core.cons((12),(state_14499[(4)])));

return statearr_14531;
})();
var inst_14471 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_14450) : chs__$1.call(null,inst_14450));
var inst_14472 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_14450) : done.call(null,inst_14450));
var inst_14473 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_14471,inst_14472);
var ___$1 = (function (){var statearr_14532 = state_14499;
(statearr_14532[(4)] = cljs.core.rest((state_14499[(4)])));

return statearr_14532;
})();
var state_14499__$1 = state_14499;
var statearr_14533_16362 = state_14499__$1;
(statearr_14533_16362[(2)] = inst_14473);

(statearr_14533_16362[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (5))){
var inst_14483 = (state_14499[(2)]);
var state_14499__$1 = (function (){var statearr_14534 = state_14499;
(statearr_14534[(13)] = inst_14483);

return statearr_14534;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14499__$1,(13),dchan);
} else {
if((state_val_14500 === (14))){
var inst_14488 = cljs.core.async.close_BANG_(out);
var state_14499__$1 = state_14499;
var statearr_14535_16366 = state_14499__$1;
(statearr_14535_16366[(2)] = inst_14488);

(statearr_14535_16366[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (16))){
var inst_14495 = (state_14499[(2)]);
var state_14499__$1 = state_14499;
var statearr_14536_16368 = state_14499__$1;
(statearr_14536_16368[(2)] = inst_14495);

(statearr_14536_16368[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (10))){
var inst_14450 = (state_14499[(7)]);
var inst_14476 = (state_14499[(2)]);
var inst_14477 = (inst_14450 + (1));
var inst_14450__$1 = inst_14477;
var state_14499__$1 = (function (){var statearr_14541 = state_14499;
(statearr_14541[(7)] = inst_14450__$1);

(statearr_14541[(14)] = inst_14476);

return statearr_14541;
})();
var statearr_14542_16369 = state_14499__$1;
(statearr_14542_16369[(2)] = null);

(statearr_14542_16369[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14500 === (8))){
var inst_14481 = (state_14499[(2)]);
var state_14499__$1 = state_14499;
var statearr_14543_16373 = state_14499__$1;
(statearr_14543_16373[(2)] = inst_14481);

(statearr_14543_16373[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_14545 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14545[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_14545[(1)] = (1));

return statearr_14545;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_14499){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_14499);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e14546){var ex__11910__auto__ = e14546;
var statearr_14547_16374 = state_14499;
(statearr_14547_16374[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_14499[(4)]))){
var statearr_14548_16375 = state_14499;
(statearr_14548_16375[(1)] = cljs.core.first((state_14499[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16376 = state_14499;
state_14499 = G__16376;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_14499){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_14499);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_14549 = f__12683__auto__();
(statearr_14549[(6)] = c__12682__auto___16330);

return statearr_14549;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__14555 = arguments.length;
switch (G__14555) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12682__auto___16388 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_14607){
var state_val_14608 = (state_14607[(1)]);
if((state_val_14608 === (7))){
var inst_14581 = (state_14607[(7)]);
var inst_14580 = (state_14607[(8)]);
var inst_14580__$1 = (state_14607[(2)]);
var inst_14581__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14580__$1,(0),null);
var inst_14582 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14580__$1,(1),null);
var inst_14589 = (inst_14581__$1 == null);
var state_14607__$1 = (function (){var statearr_14623 = state_14607;
(statearr_14623[(7)] = inst_14581__$1);

(statearr_14623[(8)] = inst_14580__$1);

(statearr_14623[(9)] = inst_14582);

return statearr_14623;
})();
if(cljs.core.truth_(inst_14589)){
var statearr_14630_16397 = state_14607__$1;
(statearr_14630_16397[(1)] = (8));

} else {
var statearr_14631_16398 = state_14607__$1;
(statearr_14631_16398[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14608 === (1))){
var inst_14564 = cljs.core.vec(chs);
var inst_14565 = inst_14564;
var state_14607__$1 = (function (){var statearr_14632 = state_14607;
(statearr_14632[(10)] = inst_14565);

return statearr_14632;
})();
var statearr_14633_16404 = state_14607__$1;
(statearr_14633_16404[(2)] = null);

(statearr_14633_16404[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14608 === (4))){
var inst_14565 = (state_14607[(10)]);
var state_14607__$1 = state_14607;
return cljs.core.async.ioc_alts_BANG_(state_14607__$1,(7),inst_14565);
} else {
if((state_val_14608 === (6))){
var inst_14603 = (state_14607[(2)]);
var state_14607__$1 = state_14607;
var statearr_14634_16405 = state_14607__$1;
(statearr_14634_16405[(2)] = inst_14603);

(statearr_14634_16405[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14608 === (3))){
var inst_14605 = (state_14607[(2)]);
var state_14607__$1 = state_14607;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14607__$1,inst_14605);
} else {
if((state_val_14608 === (2))){
var inst_14565 = (state_14607[(10)]);
var inst_14573 = cljs.core.count(inst_14565);
var inst_14574 = (inst_14573 > (0));
var state_14607__$1 = state_14607;
if(cljs.core.truth_(inst_14574)){
var statearr_14638_16410 = state_14607__$1;
(statearr_14638_16410[(1)] = (4));

} else {
var statearr_14639_16411 = state_14607__$1;
(statearr_14639_16411[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14608 === (11))){
var inst_14565 = (state_14607[(10)]);
var inst_14596 = (state_14607[(2)]);
var tmp14635 = inst_14565;
var inst_14565__$1 = tmp14635;
var state_14607__$1 = (function (){var statearr_14640 = state_14607;
(statearr_14640[(11)] = inst_14596);

(statearr_14640[(10)] = inst_14565__$1);

return statearr_14640;
})();
var statearr_14642_16419 = state_14607__$1;
(statearr_14642_16419[(2)] = null);

(statearr_14642_16419[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14608 === (9))){
var inst_14581 = (state_14607[(7)]);
var state_14607__$1 = state_14607;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14607__$1,(11),out,inst_14581);
} else {
if((state_val_14608 === (5))){
var inst_14601 = cljs.core.async.close_BANG_(out);
var state_14607__$1 = state_14607;
var statearr_14643_16428 = state_14607__$1;
(statearr_14643_16428[(2)] = inst_14601);

(statearr_14643_16428[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14608 === (10))){
var inst_14599 = (state_14607[(2)]);
var state_14607__$1 = state_14607;
var statearr_14644_16429 = state_14607__$1;
(statearr_14644_16429[(2)] = inst_14599);

(statearr_14644_16429[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14608 === (8))){
var inst_14565 = (state_14607[(10)]);
var inst_14581 = (state_14607[(7)]);
var inst_14580 = (state_14607[(8)]);
var inst_14582 = (state_14607[(9)]);
var inst_14591 = (function (){var cs = inst_14565;
var vec__14576 = inst_14580;
var v = inst_14581;
var c = inst_14582;
return (function (p1__14553_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__14553_SHARP_);
});
})();
var inst_14592 = cljs.core.filterv(inst_14591,inst_14565);
var inst_14565__$1 = inst_14592;
var state_14607__$1 = (function (){var statearr_14648 = state_14607;
(statearr_14648[(10)] = inst_14565__$1);

return statearr_14648;
})();
var statearr_14649_16430 = state_14607__$1;
(statearr_14649_16430[(2)] = null);

(statearr_14649_16430[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_14650 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14650[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_14650[(1)] = (1));

return statearr_14650;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_14607){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_14607);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e14651){var ex__11910__auto__ = e14651;
var statearr_14652_16444 = state_14607;
(statearr_14652_16444[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_14607[(4)]))){
var statearr_14653_16445 = state_14607;
(statearr_14653_16445[(1)] = cljs.core.first((state_14607[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16450 = state_14607;
state_14607 = G__16450;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_14607){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_14607);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_14654 = f__12683__auto__();
(statearr_14654[(6)] = c__12682__auto___16388);

return statearr_14654;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__14656 = arguments.length;
switch (G__14656) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12682__auto___16462 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_14683){
var state_val_14684 = (state_14683[(1)]);
if((state_val_14684 === (7))){
var inst_14662 = (state_14683[(7)]);
var inst_14662__$1 = (state_14683[(2)]);
var inst_14663 = (inst_14662__$1 == null);
var inst_14664 = cljs.core.not(inst_14663);
var state_14683__$1 = (function (){var statearr_14685 = state_14683;
(statearr_14685[(7)] = inst_14662__$1);

return statearr_14685;
})();
if(inst_14664){
var statearr_14686_16463 = state_14683__$1;
(statearr_14686_16463[(1)] = (8));

} else {
var statearr_14687_16464 = state_14683__$1;
(statearr_14687_16464[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14684 === (1))){
var inst_14657 = (0);
var state_14683__$1 = (function (){var statearr_14688 = state_14683;
(statearr_14688[(8)] = inst_14657);

return statearr_14688;
})();
var statearr_14689_16465 = state_14683__$1;
(statearr_14689_16465[(2)] = null);

(statearr_14689_16465[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14684 === (4))){
var state_14683__$1 = state_14683;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14683__$1,(7),ch);
} else {
if((state_val_14684 === (6))){
var inst_14675 = (state_14683[(2)]);
var state_14683__$1 = state_14683;
var statearr_14690_16466 = state_14683__$1;
(statearr_14690_16466[(2)] = inst_14675);

(statearr_14690_16466[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14684 === (3))){
var inst_14677 = (state_14683[(2)]);
var inst_14678 = cljs.core.async.close_BANG_(out);
var state_14683__$1 = (function (){var statearr_14691 = state_14683;
(statearr_14691[(9)] = inst_14677);

return statearr_14691;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_14683__$1,inst_14678);
} else {
if((state_val_14684 === (2))){
var inst_14657 = (state_14683[(8)]);
var inst_14659 = (inst_14657 < n);
var state_14683__$1 = state_14683;
if(cljs.core.truth_(inst_14659)){
var statearr_14692_16471 = state_14683__$1;
(statearr_14692_16471[(1)] = (4));

} else {
var statearr_14693_16472 = state_14683__$1;
(statearr_14693_16472[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14684 === (11))){
var inst_14657 = (state_14683[(8)]);
var inst_14667 = (state_14683[(2)]);
var inst_14668 = (inst_14657 + (1));
var inst_14657__$1 = inst_14668;
var state_14683__$1 = (function (){var statearr_14694 = state_14683;
(statearr_14694[(10)] = inst_14667);

(statearr_14694[(8)] = inst_14657__$1);

return statearr_14694;
})();
var statearr_14695_16473 = state_14683__$1;
(statearr_14695_16473[(2)] = null);

(statearr_14695_16473[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14684 === (9))){
var state_14683__$1 = state_14683;
var statearr_14696_16477 = state_14683__$1;
(statearr_14696_16477[(2)] = null);

(statearr_14696_16477[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14684 === (5))){
var state_14683__$1 = state_14683;
var statearr_14697_16478 = state_14683__$1;
(statearr_14697_16478[(2)] = null);

(statearr_14697_16478[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14684 === (10))){
var inst_14672 = (state_14683[(2)]);
var state_14683__$1 = state_14683;
var statearr_14698_16479 = state_14683__$1;
(statearr_14698_16479[(2)] = inst_14672);

(statearr_14698_16479[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14684 === (8))){
var inst_14662 = (state_14683[(7)]);
var state_14683__$1 = state_14683;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14683__$1,(11),out,inst_14662);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_14699 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_14699[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_14699[(1)] = (1));

return statearr_14699;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_14683){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_14683);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e14700){var ex__11910__auto__ = e14700;
var statearr_14701_16483 = state_14683;
(statearr_14701_16483[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_14683[(4)]))){
var statearr_14702_16493 = state_14683;
(statearr_14702_16493[(1)] = cljs.core.first((state_14683[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16499 = state_14683;
state_14683 = G__16499;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_14683){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_14683);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_14703 = f__12683__auto__();
(statearr_14703[(6)] = c__12682__auto___16462);

return statearr_14703;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14722 = (function (f,ch,meta14706,_,fn1,meta14723){
this.f = f;
this.ch = ch;
this.meta14706 = meta14706;
this._ = _;
this.fn1 = fn1;
this.meta14723 = meta14723;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14722.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14724,meta14723__$1){
var self__ = this;
var _14724__$1 = this;
return (new cljs.core.async.t_cljs$core$async14722(self__.f,self__.ch,self__.meta14706,self__._,self__.fn1,meta14723__$1));
}));

(cljs.core.async.t_cljs$core$async14722.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14724){
var self__ = this;
var _14724__$1 = this;
return self__.meta14723;
}));

(cljs.core.async.t_cljs$core$async14722.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14722.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async14722.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14722.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__14704_SHARP_){
var G__14725 = (((p1__14704_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__14704_SHARP_) : self__.f.call(null,p1__14704_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__14725) : f1.call(null,G__14725));
});
}));

(cljs.core.async.t_cljs$core$async14722.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14706","meta14706",-1563478731,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async14705","cljs.core.async/t_cljs$core$async14705",-905139863,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta14723","meta14723",-1378286140,null)], null);
}));

(cljs.core.async.t_cljs$core$async14722.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14722.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14722");

(cljs.core.async.t_cljs$core$async14722.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14722");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14722.
 */
cljs.core.async.__GT_t_cljs$core$async14722 = (function cljs$core$async$__GT_t_cljs$core$async14722(f,ch,meta14706,_,fn1,meta14723){
return (new cljs.core.async.t_cljs$core$async14722(f,ch,meta14706,_,fn1,meta14723));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14705 = (function (f,ch,meta14706){
this.f = f;
this.ch = ch;
this.meta14706 = meta14706;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14705.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14707,meta14706__$1){
var self__ = this;
var _14707__$1 = this;
return (new cljs.core.async.t_cljs$core$async14705(self__.f,self__.ch,meta14706__$1));
}));

(cljs.core.async.t_cljs$core$async14705.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14707){
var self__ = this;
var _14707__$1 = this;
return self__.meta14706;
}));

(cljs.core.async.t_cljs$core$async14705.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14705.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14705.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14705.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14705.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async14722(self__.f,self__.ch,self__.meta14706,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__14726 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__14726) : self__.f.call(null,G__14726));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async14705.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14705.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async14705.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14706","meta14706",-1563478731,null)], null);
}));

(cljs.core.async.t_cljs$core$async14705.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14705.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14705");

(cljs.core.async.t_cljs$core$async14705.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14705");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14705.
 */
cljs.core.async.__GT_t_cljs$core$async14705 = (function cljs$core$async$__GT_t_cljs$core$async14705(f,ch,meta14706){
return (new cljs.core.async.t_cljs$core$async14705(f,ch,meta14706));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async14705(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14730 = (function (f,ch,meta14731){
this.f = f;
this.ch = ch;
this.meta14731 = meta14731;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14730.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14732,meta14731__$1){
var self__ = this;
var _14732__$1 = this;
return (new cljs.core.async.t_cljs$core$async14730(self__.f,self__.ch,meta14731__$1));
}));

(cljs.core.async.t_cljs$core$async14730.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14732){
var self__ = this;
var _14732__$1 = this;
return self__.meta14731;
}));

(cljs.core.async.t_cljs$core$async14730.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14730.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14730.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14730.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async14730.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14730.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async14730.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14731","meta14731",188224884,null)], null);
}));

(cljs.core.async.t_cljs$core$async14730.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14730.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14730");

(cljs.core.async.t_cljs$core$async14730.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14730");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14730.
 */
cljs.core.async.__GT_t_cljs$core$async14730 = (function cljs$core$async$__GT_t_cljs$core$async14730(f,ch,meta14731){
return (new cljs.core.async.t_cljs$core$async14730(f,ch,meta14731));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async14730(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14739 = (function (p,ch,meta14740){
this.p = p;
this.ch = ch;
this.meta14740 = meta14740;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14739.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14741,meta14740__$1){
var self__ = this;
var _14741__$1 = this;
return (new cljs.core.async.t_cljs$core$async14739(self__.p,self__.ch,meta14740__$1));
}));

(cljs.core.async.t_cljs$core$async14739.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14741){
var self__ = this;
var _14741__$1 = this;
return self__.meta14740;
}));

(cljs.core.async.t_cljs$core$async14739.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14739.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14739.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14739.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14739.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async14739.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14739.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async14739.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14740","meta14740",1598199416,null)], null);
}));

(cljs.core.async.t_cljs$core$async14739.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14739.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14739");

(cljs.core.async.t_cljs$core$async14739.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14739");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14739.
 */
cljs.core.async.__GT_t_cljs$core$async14739 = (function cljs$core$async$__GT_t_cljs$core$async14739(p,ch,meta14740){
return (new cljs.core.async.t_cljs$core$async14739(p,ch,meta14740));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async14739(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__14764 = arguments.length;
switch (G__14764) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12682__auto___16558 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_14791){
var state_val_14792 = (state_14791[(1)]);
if((state_val_14792 === (7))){
var inst_14787 = (state_14791[(2)]);
var state_14791__$1 = state_14791;
var statearr_14803_16563 = state_14791__$1;
(statearr_14803_16563[(2)] = inst_14787);

(statearr_14803_16563[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14792 === (1))){
var state_14791__$1 = state_14791;
var statearr_14807_16564 = state_14791__$1;
(statearr_14807_16564[(2)] = null);

(statearr_14807_16564[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14792 === (4))){
var inst_14773 = (state_14791[(7)]);
var inst_14773__$1 = (state_14791[(2)]);
var inst_14774 = (inst_14773__$1 == null);
var state_14791__$1 = (function (){var statearr_14808 = state_14791;
(statearr_14808[(7)] = inst_14773__$1);

return statearr_14808;
})();
if(cljs.core.truth_(inst_14774)){
var statearr_14809_16569 = state_14791__$1;
(statearr_14809_16569[(1)] = (5));

} else {
var statearr_14810_16570 = state_14791__$1;
(statearr_14810_16570[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14792 === (6))){
var inst_14773 = (state_14791[(7)]);
var inst_14778 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_14773) : p.call(null,inst_14773));
var state_14791__$1 = state_14791;
if(cljs.core.truth_(inst_14778)){
var statearr_14814_16571 = state_14791__$1;
(statearr_14814_16571[(1)] = (8));

} else {
var statearr_14815_16572 = state_14791__$1;
(statearr_14815_16572[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14792 === (3))){
var inst_14789 = (state_14791[(2)]);
var state_14791__$1 = state_14791;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14791__$1,inst_14789);
} else {
if((state_val_14792 === (2))){
var state_14791__$1 = state_14791;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14791__$1,(4),ch);
} else {
if((state_val_14792 === (11))){
var inst_14781 = (state_14791[(2)]);
var state_14791__$1 = state_14791;
var statearr_14823_16574 = state_14791__$1;
(statearr_14823_16574[(2)] = inst_14781);

(statearr_14823_16574[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14792 === (9))){
var state_14791__$1 = state_14791;
var statearr_14827_16575 = state_14791__$1;
(statearr_14827_16575[(2)] = null);

(statearr_14827_16575[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14792 === (5))){
var inst_14776 = cljs.core.async.close_BANG_(out);
var state_14791__$1 = state_14791;
var statearr_14828_16577 = state_14791__$1;
(statearr_14828_16577[(2)] = inst_14776);

(statearr_14828_16577[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14792 === (10))){
var inst_14784 = (state_14791[(2)]);
var state_14791__$1 = (function (){var statearr_14829 = state_14791;
(statearr_14829[(8)] = inst_14784);

return statearr_14829;
})();
var statearr_14830_16578 = state_14791__$1;
(statearr_14830_16578[(2)] = null);

(statearr_14830_16578[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14792 === (8))){
var inst_14773 = (state_14791[(7)]);
var state_14791__$1 = state_14791;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14791__$1,(11),out,inst_14773);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_14841 = [null,null,null,null,null,null,null,null,null];
(statearr_14841[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_14841[(1)] = (1));

return statearr_14841;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_14791){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_14791);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e14842){var ex__11910__auto__ = e14842;
var statearr_14846_16580 = state_14791;
(statearr_14846_16580[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_14791[(4)]))){
var statearr_14847_16581 = state_14791;
(statearr_14847_16581[(1)] = cljs.core.first((state_14791[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16582 = state_14791;
state_14791 = G__16582;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_14791){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_14791);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_14852 = f__12683__auto__();
(statearr_14852[(6)] = c__12682__auto___16558);

return statearr_14852;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__14859 = arguments.length;
switch (G__14859) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__12682__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_14921){
var state_val_14925 = (state_14921[(1)]);
if((state_val_14925 === (7))){
var inst_14917 = (state_14921[(2)]);
var state_14921__$1 = state_14921;
var statearr_14926_16601 = state_14921__$1;
(statearr_14926_16601[(2)] = inst_14917);

(statearr_14926_16601[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (20))){
var inst_14887 = (state_14921[(7)]);
var inst_14898 = (state_14921[(2)]);
var inst_14899 = cljs.core.next(inst_14887);
var inst_14873 = inst_14899;
var inst_14874 = null;
var inst_14875 = (0);
var inst_14876 = (0);
var state_14921__$1 = (function (){var statearr_14927 = state_14921;
(statearr_14927[(8)] = inst_14898);

(statearr_14927[(9)] = inst_14875);

(statearr_14927[(10)] = inst_14873);

(statearr_14927[(11)] = inst_14874);

(statearr_14927[(12)] = inst_14876);

return statearr_14927;
})();
var statearr_14928_16607 = state_14921__$1;
(statearr_14928_16607[(2)] = null);

(statearr_14928_16607[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (1))){
var state_14921__$1 = state_14921;
var statearr_14929_16610 = state_14921__$1;
(statearr_14929_16610[(2)] = null);

(statearr_14929_16610[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (4))){
var inst_14862 = (state_14921[(13)]);
var inst_14862__$1 = (state_14921[(2)]);
var inst_14863 = (inst_14862__$1 == null);
var state_14921__$1 = (function (){var statearr_14930 = state_14921;
(statearr_14930[(13)] = inst_14862__$1);

return statearr_14930;
})();
if(cljs.core.truth_(inst_14863)){
var statearr_14931_16614 = state_14921__$1;
(statearr_14931_16614[(1)] = (5));

} else {
var statearr_14932_16615 = state_14921__$1;
(statearr_14932_16615[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (15))){
var state_14921__$1 = state_14921;
var statearr_14936_16618 = state_14921__$1;
(statearr_14936_16618[(2)] = null);

(statearr_14936_16618[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (21))){
var state_14921__$1 = state_14921;
var statearr_14937_16621 = state_14921__$1;
(statearr_14937_16621[(2)] = null);

(statearr_14937_16621[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (13))){
var inst_14875 = (state_14921[(9)]);
var inst_14873 = (state_14921[(10)]);
var inst_14874 = (state_14921[(11)]);
var inst_14876 = (state_14921[(12)]);
var inst_14883 = (state_14921[(2)]);
var inst_14884 = (inst_14876 + (1));
var tmp14933 = inst_14875;
var tmp14934 = inst_14873;
var tmp14935 = inst_14874;
var inst_14873__$1 = tmp14934;
var inst_14874__$1 = tmp14935;
var inst_14875__$1 = tmp14933;
var inst_14876__$1 = inst_14884;
var state_14921__$1 = (function (){var statearr_14938 = state_14921;
(statearr_14938[(14)] = inst_14883);

(statearr_14938[(9)] = inst_14875__$1);

(statearr_14938[(10)] = inst_14873__$1);

(statearr_14938[(11)] = inst_14874__$1);

(statearr_14938[(12)] = inst_14876__$1);

return statearr_14938;
})();
var statearr_14939_16622 = state_14921__$1;
(statearr_14939_16622[(2)] = null);

(statearr_14939_16622[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (22))){
var state_14921__$1 = state_14921;
var statearr_14942_16623 = state_14921__$1;
(statearr_14942_16623[(2)] = null);

(statearr_14942_16623[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (6))){
var inst_14862 = (state_14921[(13)]);
var inst_14871 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_14862) : f.call(null,inst_14862));
var inst_14872 = cljs.core.seq(inst_14871);
var inst_14873 = inst_14872;
var inst_14874 = null;
var inst_14875 = (0);
var inst_14876 = (0);
var state_14921__$1 = (function (){var statearr_14943 = state_14921;
(statearr_14943[(9)] = inst_14875);

(statearr_14943[(10)] = inst_14873);

(statearr_14943[(11)] = inst_14874);

(statearr_14943[(12)] = inst_14876);

return statearr_14943;
})();
var statearr_14944_16625 = state_14921__$1;
(statearr_14944_16625[(2)] = null);

(statearr_14944_16625[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (17))){
var inst_14887 = (state_14921[(7)]);
var inst_14891 = cljs.core.chunk_first(inst_14887);
var inst_14892 = cljs.core.chunk_rest(inst_14887);
var inst_14893 = cljs.core.count(inst_14891);
var inst_14873 = inst_14892;
var inst_14874 = inst_14891;
var inst_14875 = inst_14893;
var inst_14876 = (0);
var state_14921__$1 = (function (){var statearr_14945 = state_14921;
(statearr_14945[(9)] = inst_14875);

(statearr_14945[(10)] = inst_14873);

(statearr_14945[(11)] = inst_14874);

(statearr_14945[(12)] = inst_14876);

return statearr_14945;
})();
var statearr_14946_16636 = state_14921__$1;
(statearr_14946_16636[(2)] = null);

(statearr_14946_16636[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (3))){
var inst_14919 = (state_14921[(2)]);
var state_14921__$1 = state_14921;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14921__$1,inst_14919);
} else {
if((state_val_14925 === (12))){
var inst_14907 = (state_14921[(2)]);
var state_14921__$1 = state_14921;
var statearr_14970_16638 = state_14921__$1;
(statearr_14970_16638[(2)] = inst_14907);

(statearr_14970_16638[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (2))){
var state_14921__$1 = state_14921;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14921__$1,(4),in$);
} else {
if((state_val_14925 === (23))){
var inst_14915 = (state_14921[(2)]);
var state_14921__$1 = state_14921;
var statearr_14971_16639 = state_14921__$1;
(statearr_14971_16639[(2)] = inst_14915);

(statearr_14971_16639[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (19))){
var inst_14902 = (state_14921[(2)]);
var state_14921__$1 = state_14921;
var statearr_14972_16640 = state_14921__$1;
(statearr_14972_16640[(2)] = inst_14902);

(statearr_14972_16640[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (11))){
var inst_14887 = (state_14921[(7)]);
var inst_14873 = (state_14921[(10)]);
var inst_14887__$1 = cljs.core.seq(inst_14873);
var state_14921__$1 = (function (){var statearr_14974 = state_14921;
(statearr_14974[(7)] = inst_14887__$1);

return statearr_14974;
})();
if(inst_14887__$1){
var statearr_14975_16645 = state_14921__$1;
(statearr_14975_16645[(1)] = (14));

} else {
var statearr_14976_16652 = state_14921__$1;
(statearr_14976_16652[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (9))){
var inst_14909 = (state_14921[(2)]);
var inst_14910 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_14921__$1 = (function (){var statearr_14978 = state_14921;
(statearr_14978[(15)] = inst_14909);

return statearr_14978;
})();
if(cljs.core.truth_(inst_14910)){
var statearr_14979_16688 = state_14921__$1;
(statearr_14979_16688[(1)] = (21));

} else {
var statearr_14980_16689 = state_14921__$1;
(statearr_14980_16689[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (5))){
var inst_14865 = cljs.core.async.close_BANG_(out);
var state_14921__$1 = state_14921;
var statearr_14981_16692 = state_14921__$1;
(statearr_14981_16692[(2)] = inst_14865);

(statearr_14981_16692[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (14))){
var inst_14887 = (state_14921[(7)]);
var inst_14889 = cljs.core.chunked_seq_QMARK_(inst_14887);
var state_14921__$1 = state_14921;
if(inst_14889){
var statearr_14982_16694 = state_14921__$1;
(statearr_14982_16694[(1)] = (17));

} else {
var statearr_14983_16696 = state_14921__$1;
(statearr_14983_16696[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (16))){
var inst_14905 = (state_14921[(2)]);
var state_14921__$1 = state_14921;
var statearr_14984_16697 = state_14921__$1;
(statearr_14984_16697[(2)] = inst_14905);

(statearr_14984_16697[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14925 === (10))){
var inst_14874 = (state_14921[(11)]);
var inst_14876 = (state_14921[(12)]);
var inst_14881 = cljs.core._nth(inst_14874,inst_14876);
var state_14921__$1 = state_14921;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14921__$1,(13),out,inst_14881);
} else {
if((state_val_14925 === (18))){
var inst_14887 = (state_14921[(7)]);
var inst_14896 = cljs.core.first(inst_14887);
var state_14921__$1 = state_14921;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14921__$1,(20),out,inst_14896);
} else {
if((state_val_14925 === (8))){
var inst_14875 = (state_14921[(9)]);
var inst_14876 = (state_14921[(12)]);
var inst_14878 = (inst_14876 < inst_14875);
var inst_14879 = inst_14878;
var state_14921__$1 = state_14921;
if(cljs.core.truth_(inst_14879)){
var statearr_14985_16701 = state_14921__$1;
(statearr_14985_16701[(1)] = (10));

} else {
var statearr_14986_16702 = state_14921__$1;
(statearr_14986_16702[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__11907__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__11907__auto____0 = (function (){
var statearr_14987 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14987[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__11907__auto__);

(statearr_14987[(1)] = (1));

return statearr_14987;
});
var cljs$core$async$mapcat_STAR__$_state_machine__11907__auto____1 = (function (state_14921){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_14921);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e14988){var ex__11910__auto__ = e14988;
var statearr_14989_16714 = state_14921;
(statearr_14989_16714[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_14921[(4)]))){
var statearr_14990_16715 = state_14921;
(statearr_14990_16715[(1)] = cljs.core.first((state_14921[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16717 = state_14921;
state_14921 = G__16717;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__11907__auto__ = function(state_14921){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__11907__auto____1.call(this,state_14921);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__11907__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__11907__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_14991 = f__12683__auto__();
(statearr_14991[(6)] = c__12682__auto__);

return statearr_14991;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));

return c__12682__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__15005 = arguments.length;
switch (G__15005) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__15023 = arguments.length;
switch (G__15023) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__15026 = arguments.length;
switch (G__15026) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12682__auto___16725 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_15052){
var state_val_15053 = (state_15052[(1)]);
if((state_val_15053 === (7))){
var inst_15047 = (state_15052[(2)]);
var state_15052__$1 = state_15052;
var statearr_15061_16727 = state_15052__$1;
(statearr_15061_16727[(2)] = inst_15047);

(statearr_15061_16727[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15053 === (1))){
var inst_15027 = null;
var state_15052__$1 = (function (){var statearr_15062 = state_15052;
(statearr_15062[(7)] = inst_15027);

return statearr_15062;
})();
var statearr_15064_16732 = state_15052__$1;
(statearr_15064_16732[(2)] = null);

(statearr_15064_16732[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15053 === (4))){
var inst_15032 = (state_15052[(8)]);
var inst_15032__$1 = (state_15052[(2)]);
var inst_15033 = (inst_15032__$1 == null);
var inst_15034 = cljs.core.not(inst_15033);
var state_15052__$1 = (function (){var statearr_15065 = state_15052;
(statearr_15065[(8)] = inst_15032__$1);

return statearr_15065;
})();
if(inst_15034){
var statearr_15066_16742 = state_15052__$1;
(statearr_15066_16742[(1)] = (5));

} else {
var statearr_15067_16745 = state_15052__$1;
(statearr_15067_16745[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15053 === (6))){
var state_15052__$1 = state_15052;
var statearr_15068_16746 = state_15052__$1;
(statearr_15068_16746[(2)] = null);

(statearr_15068_16746[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15053 === (3))){
var inst_15049 = (state_15052[(2)]);
var inst_15050 = cljs.core.async.close_BANG_(out);
var state_15052__$1 = (function (){var statearr_15078 = state_15052;
(statearr_15078[(9)] = inst_15049);

return statearr_15078;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_15052__$1,inst_15050);
} else {
if((state_val_15053 === (2))){
var state_15052__$1 = state_15052;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15052__$1,(4),ch);
} else {
if((state_val_15053 === (11))){
var inst_15032 = (state_15052[(8)]);
var inst_15041 = (state_15052[(2)]);
var inst_15027 = inst_15032;
var state_15052__$1 = (function (){var statearr_15086 = state_15052;
(statearr_15086[(7)] = inst_15027);

(statearr_15086[(10)] = inst_15041);

return statearr_15086;
})();
var statearr_15087_16749 = state_15052__$1;
(statearr_15087_16749[(2)] = null);

(statearr_15087_16749[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15053 === (9))){
var inst_15032 = (state_15052[(8)]);
var state_15052__$1 = state_15052;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15052__$1,(11),out,inst_15032);
} else {
if((state_val_15053 === (5))){
var inst_15027 = (state_15052[(7)]);
var inst_15032 = (state_15052[(8)]);
var inst_15036 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_15032,inst_15027);
var state_15052__$1 = state_15052;
if(inst_15036){
var statearr_15099_16754 = state_15052__$1;
(statearr_15099_16754[(1)] = (8));

} else {
var statearr_15100_16755 = state_15052__$1;
(statearr_15100_16755[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15053 === (10))){
var inst_15044 = (state_15052[(2)]);
var state_15052__$1 = state_15052;
var statearr_15101_16756 = state_15052__$1;
(statearr_15101_16756[(2)] = inst_15044);

(statearr_15101_16756[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15053 === (8))){
var inst_15027 = (state_15052[(7)]);
var tmp15089 = inst_15027;
var inst_15027__$1 = tmp15089;
var state_15052__$1 = (function (){var statearr_15104 = state_15052;
(statearr_15104[(7)] = inst_15027__$1);

return statearr_15104;
})();
var statearr_15107_16757 = state_15052__$1;
(statearr_15107_16757[(2)] = null);

(statearr_15107_16757[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_15118 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_15118[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_15118[(1)] = (1));

return statearr_15118;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_15052){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_15052);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e15119){var ex__11910__auto__ = e15119;
var statearr_15120_16758 = state_15052;
(statearr_15120_16758[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_15052[(4)]))){
var statearr_15121_16759 = state_15052;
(statearr_15121_16759[(1)] = cljs.core.first((state_15052[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16760 = state_15052;
state_15052 = G__16760;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_15052){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_15052);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_15125 = f__12683__auto__();
(statearr_15125[(6)] = c__12682__auto___16725);

return statearr_15125;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__15131 = arguments.length;
switch (G__15131) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12682__auto___16769 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_15186){
var state_val_15187 = (state_15186[(1)]);
if((state_val_15187 === (7))){
var inst_15179 = (state_15186[(2)]);
var state_15186__$1 = state_15186;
var statearr_15189_16771 = state_15186__$1;
(statearr_15189_16771[(2)] = inst_15179);

(statearr_15189_16771[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (1))){
var inst_15145 = (new Array(n));
var inst_15146 = inst_15145;
var inst_15147 = (0);
var state_15186__$1 = (function (){var statearr_15190 = state_15186;
(statearr_15190[(7)] = inst_15146);

(statearr_15190[(8)] = inst_15147);

return statearr_15190;
})();
var statearr_15191_16772 = state_15186__$1;
(statearr_15191_16772[(2)] = null);

(statearr_15191_16772[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (4))){
var inst_15150 = (state_15186[(9)]);
var inst_15150__$1 = (state_15186[(2)]);
var inst_15151 = (inst_15150__$1 == null);
var inst_15152 = cljs.core.not(inst_15151);
var state_15186__$1 = (function (){var statearr_15192 = state_15186;
(statearr_15192[(9)] = inst_15150__$1);

return statearr_15192;
})();
if(inst_15152){
var statearr_15194_16773 = state_15186__$1;
(statearr_15194_16773[(1)] = (5));

} else {
var statearr_15195_16774 = state_15186__$1;
(statearr_15195_16774[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (15))){
var inst_15173 = (state_15186[(2)]);
var state_15186__$1 = state_15186;
var statearr_15196_16775 = state_15186__$1;
(statearr_15196_16775[(2)] = inst_15173);

(statearr_15196_16775[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (13))){
var state_15186__$1 = state_15186;
var statearr_15210_16776 = state_15186__$1;
(statearr_15210_16776[(2)] = null);

(statearr_15210_16776[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (6))){
var inst_15147 = (state_15186[(8)]);
var inst_15169 = (inst_15147 > (0));
var state_15186__$1 = state_15186;
if(cljs.core.truth_(inst_15169)){
var statearr_15211_16777 = state_15186__$1;
(statearr_15211_16777[(1)] = (12));

} else {
var statearr_15213_16778 = state_15186__$1;
(statearr_15213_16778[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (3))){
var inst_15181 = (state_15186[(2)]);
var state_15186__$1 = state_15186;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15186__$1,inst_15181);
} else {
if((state_val_15187 === (12))){
var inst_15146 = (state_15186[(7)]);
var inst_15171 = cljs.core.vec(inst_15146);
var state_15186__$1 = state_15186;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15186__$1,(15),out,inst_15171);
} else {
if((state_val_15187 === (2))){
var state_15186__$1 = state_15186;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15186__$1,(4),ch);
} else {
if((state_val_15187 === (11))){
var inst_15162 = (state_15186[(2)]);
var inst_15163 = (new Array(n));
var inst_15146 = inst_15163;
var inst_15147 = (0);
var state_15186__$1 = (function (){var statearr_15214 = state_15186;
(statearr_15214[(7)] = inst_15146);

(statearr_15214[(8)] = inst_15147);

(statearr_15214[(10)] = inst_15162);

return statearr_15214;
})();
var statearr_15215_16779 = state_15186__$1;
(statearr_15215_16779[(2)] = null);

(statearr_15215_16779[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (9))){
var inst_15146 = (state_15186[(7)]);
var inst_15160 = cljs.core.vec(inst_15146);
var state_15186__$1 = state_15186;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15186__$1,(11),out,inst_15160);
} else {
if((state_val_15187 === (5))){
var inst_15146 = (state_15186[(7)]);
var inst_15147 = (state_15186[(8)]);
var inst_15155 = (state_15186[(11)]);
var inst_15150 = (state_15186[(9)]);
var inst_15154 = (inst_15146[inst_15147] = inst_15150);
var inst_15155__$1 = (inst_15147 + (1));
var inst_15156 = (inst_15155__$1 < n);
var state_15186__$1 = (function (){var statearr_15218 = state_15186;
(statearr_15218[(12)] = inst_15154);

(statearr_15218[(11)] = inst_15155__$1);

return statearr_15218;
})();
if(cljs.core.truth_(inst_15156)){
var statearr_15219_16785 = state_15186__$1;
(statearr_15219_16785[(1)] = (8));

} else {
var statearr_15220_16786 = state_15186__$1;
(statearr_15220_16786[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (14))){
var inst_15176 = (state_15186[(2)]);
var inst_15177 = cljs.core.async.close_BANG_(out);
var state_15186__$1 = (function (){var statearr_15224 = state_15186;
(statearr_15224[(13)] = inst_15176);

return statearr_15224;
})();
var statearr_15225_16787 = state_15186__$1;
(statearr_15225_16787[(2)] = inst_15177);

(statearr_15225_16787[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (10))){
var inst_15166 = (state_15186[(2)]);
var state_15186__$1 = state_15186;
var statearr_15226_16788 = state_15186__$1;
(statearr_15226_16788[(2)] = inst_15166);

(statearr_15226_16788[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15187 === (8))){
var inst_15146 = (state_15186[(7)]);
var inst_15155 = (state_15186[(11)]);
var tmp15223 = inst_15146;
var inst_15146__$1 = tmp15223;
var inst_15147 = inst_15155;
var state_15186__$1 = (function (){var statearr_15227 = state_15186;
(statearr_15227[(7)] = inst_15146__$1);

(statearr_15227[(8)] = inst_15147);

return statearr_15227;
})();
var statearr_15228_16790 = state_15186__$1;
(statearr_15228_16790[(2)] = null);

(statearr_15228_16790[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_15232 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15232[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_15232[(1)] = (1));

return statearr_15232;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_15186){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_15186);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e15233){var ex__11910__auto__ = e15233;
var statearr_15234_16796 = state_15186;
(statearr_15234_16796[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_15186[(4)]))){
var statearr_15236_16797 = state_15186;
(statearr_15236_16797[(1)] = cljs.core.first((state_15186[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16801 = state_15186;
state_15186 = G__16801;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_15186){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_15186);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_15237 = f__12683__auto__();
(statearr_15237[(6)] = c__12682__auto___16769);

return statearr_15237;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__15240 = arguments.length;
switch (G__15240) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12682__auto___16808 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12683__auto__ = (function (){var switch__11906__auto__ = (function (state_15295){
var state_val_15296 = (state_15295[(1)]);
if((state_val_15296 === (7))){
var inst_15291 = (state_15295[(2)]);
var state_15295__$1 = state_15295;
var statearr_15298_16809 = state_15295__$1;
(statearr_15298_16809[(2)] = inst_15291);

(statearr_15298_16809[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (1))){
var inst_15244 = [];
var inst_15245 = inst_15244;
var inst_15246 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_15295__$1 = (function (){var statearr_15302 = state_15295;
(statearr_15302[(7)] = inst_15246);

(statearr_15302[(8)] = inst_15245);

return statearr_15302;
})();
var statearr_15303_16810 = state_15295__$1;
(statearr_15303_16810[(2)] = null);

(statearr_15303_16810[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (4))){
var inst_15249 = (state_15295[(9)]);
var inst_15249__$1 = (state_15295[(2)]);
var inst_15250 = (inst_15249__$1 == null);
var inst_15251 = cljs.core.not(inst_15250);
var state_15295__$1 = (function (){var statearr_15310 = state_15295;
(statearr_15310[(9)] = inst_15249__$1);

return statearr_15310;
})();
if(inst_15251){
var statearr_15314_16812 = state_15295__$1;
(statearr_15314_16812[(1)] = (5));

} else {
var statearr_15315_16813 = state_15295__$1;
(statearr_15315_16813[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (15))){
var inst_15245 = (state_15295[(8)]);
var inst_15283 = cljs.core.vec(inst_15245);
var state_15295__$1 = state_15295;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15295__$1,(18),out,inst_15283);
} else {
if((state_val_15296 === (13))){
var inst_15275 = (state_15295[(2)]);
var state_15295__$1 = state_15295;
var statearr_15317_16818 = state_15295__$1;
(statearr_15317_16818[(2)] = inst_15275);

(statearr_15317_16818[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (6))){
var inst_15245 = (state_15295[(8)]);
var inst_15280 = inst_15245.length;
var inst_15281 = (inst_15280 > (0));
var state_15295__$1 = state_15295;
if(cljs.core.truth_(inst_15281)){
var statearr_15321_16819 = state_15295__$1;
(statearr_15321_16819[(1)] = (15));

} else {
var statearr_15322_16820 = state_15295__$1;
(statearr_15322_16820[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (17))){
var inst_15288 = (state_15295[(2)]);
var inst_15289 = cljs.core.async.close_BANG_(out);
var state_15295__$1 = (function (){var statearr_15323 = state_15295;
(statearr_15323[(10)] = inst_15288);

return statearr_15323;
})();
var statearr_15324_16821 = state_15295__$1;
(statearr_15324_16821[(2)] = inst_15289);

(statearr_15324_16821[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (3))){
var inst_15293 = (state_15295[(2)]);
var state_15295__$1 = state_15295;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15295__$1,inst_15293);
} else {
if((state_val_15296 === (12))){
var inst_15245 = (state_15295[(8)]);
var inst_15268 = cljs.core.vec(inst_15245);
var state_15295__$1 = state_15295;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15295__$1,(14),out,inst_15268);
} else {
if((state_val_15296 === (2))){
var state_15295__$1 = state_15295;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15295__$1,(4),ch);
} else {
if((state_val_15296 === (11))){
var inst_15253 = (state_15295[(11)]);
var inst_15249 = (state_15295[(9)]);
var inst_15245 = (state_15295[(8)]);
var inst_15265 = inst_15245.push(inst_15249);
var tmp15331 = inst_15245;
var inst_15245__$1 = tmp15331;
var inst_15246 = inst_15253;
var state_15295__$1 = (function (){var statearr_15337 = state_15295;
(statearr_15337[(12)] = inst_15265);

(statearr_15337[(7)] = inst_15246);

(statearr_15337[(8)] = inst_15245__$1);

return statearr_15337;
})();
var statearr_15338_16826 = state_15295__$1;
(statearr_15338_16826[(2)] = null);

(statearr_15338_16826[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (9))){
var inst_15246 = (state_15295[(7)]);
var inst_15261 = cljs.core.keyword_identical_QMARK_(inst_15246,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_15295__$1 = state_15295;
var statearr_15350_16828 = state_15295__$1;
(statearr_15350_16828[(2)] = inst_15261);

(statearr_15350_16828[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (5))){
var inst_15258 = (state_15295[(13)]);
var inst_15253 = (state_15295[(11)]);
var inst_15249 = (state_15295[(9)]);
var inst_15246 = (state_15295[(7)]);
var inst_15253__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_15249) : f.call(null,inst_15249));
var inst_15258__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_15253__$1,inst_15246);
var state_15295__$1 = (function (){var statearr_15351 = state_15295;
(statearr_15351[(13)] = inst_15258__$1);

(statearr_15351[(11)] = inst_15253__$1);

return statearr_15351;
})();
if(inst_15258__$1){
var statearr_15352_16832 = state_15295__$1;
(statearr_15352_16832[(1)] = (8));

} else {
var statearr_15353_16833 = state_15295__$1;
(statearr_15353_16833[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (14))){
var inst_15253 = (state_15295[(11)]);
var inst_15249 = (state_15295[(9)]);
var inst_15270 = (state_15295[(2)]);
var inst_15271 = [];
var inst_15272 = inst_15271.push(inst_15249);
var inst_15245 = inst_15271;
var inst_15246 = inst_15253;
var state_15295__$1 = (function (){var statearr_15355 = state_15295;
(statearr_15355[(14)] = inst_15272);

(statearr_15355[(7)] = inst_15246);

(statearr_15355[(8)] = inst_15245);

(statearr_15355[(15)] = inst_15270);

return statearr_15355;
})();
var statearr_15356_16837 = state_15295__$1;
(statearr_15356_16837[(2)] = null);

(statearr_15356_16837[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (16))){
var state_15295__$1 = state_15295;
var statearr_15358_16838 = state_15295__$1;
(statearr_15358_16838[(2)] = null);

(statearr_15358_16838[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (10))){
var inst_15263 = (state_15295[(2)]);
var state_15295__$1 = state_15295;
if(cljs.core.truth_(inst_15263)){
var statearr_15359_16839 = state_15295__$1;
(statearr_15359_16839[(1)] = (11));

} else {
var statearr_15360_16840 = state_15295__$1;
(statearr_15360_16840[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (18))){
var inst_15285 = (state_15295[(2)]);
var state_15295__$1 = state_15295;
var statearr_15373_16841 = state_15295__$1;
(statearr_15373_16841[(2)] = inst_15285);

(statearr_15373_16841[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15296 === (8))){
var inst_15258 = (state_15295[(13)]);
var state_15295__$1 = state_15295;
var statearr_15374_16842 = state_15295__$1;
(statearr_15374_16842[(2)] = inst_15258);

(statearr_15374_16842[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11907__auto__ = null;
var cljs$core$async$state_machine__11907__auto____0 = (function (){
var statearr_15380 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15380[(0)] = cljs$core$async$state_machine__11907__auto__);

(statearr_15380[(1)] = (1));

return statearr_15380;
});
var cljs$core$async$state_machine__11907__auto____1 = (function (state_15295){
while(true){
var ret_value__11908__auto__ = (function (){try{while(true){
var result__11909__auto__ = switch__11906__auto__(state_15295);
if(cljs.core.keyword_identical_QMARK_(result__11909__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11909__auto__;
}
break;
}
}catch (e15381){var ex__11910__auto__ = e15381;
var statearr_15382_16847 = state_15295;
(statearr_15382_16847[(2)] = ex__11910__auto__);


if(cljs.core.seq((state_15295[(4)]))){
var statearr_15388_16848 = state_15295;
(statearr_15388_16848[(1)] = cljs.core.first((state_15295[(4)])));

} else {
throw ex__11910__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11908__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16849 = state_15295;
state_15295 = G__16849;
continue;
} else {
return ret_value__11908__auto__;
}
break;
}
});
cljs$core$async$state_machine__11907__auto__ = function(state_15295){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11907__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11907__auto____1.call(this,state_15295);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11907__auto____0;
cljs$core$async$state_machine__11907__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11907__auto____1;
return cljs$core$async$state_machine__11907__auto__;
})()
})();
var state__12684__auto__ = (function (){var statearr_15389 = f__12683__auto__();
(statearr_15389[(6)] = c__12682__auto___16808);

return statearr_15389;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12684__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
