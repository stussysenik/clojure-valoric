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
cljs.core.async.t_cljs$core$async12855 = (function (f,blockable,meta12856){
this.f = f;
this.blockable = blockable;
this.meta12856 = meta12856;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12855.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12857,meta12856__$1){
var self__ = this;
var _12857__$1 = this;
return (new cljs.core.async.t_cljs$core$async12855(self__.f,self__.blockable,meta12856__$1));
}));

(cljs.core.async.t_cljs$core$async12855.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12857){
var self__ = this;
var _12857__$1 = this;
return self__.meta12856;
}));

(cljs.core.async.t_cljs$core$async12855.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12855.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12855.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async12855.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async12855.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta12856","meta12856",1779504405,null)], null);
}));

(cljs.core.async.t_cljs$core$async12855.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12855.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12855");

(cljs.core.async.t_cljs$core$async12855.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12855");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12855.
 */
cljs.core.async.__GT_t_cljs$core$async12855 = (function cljs$core$async$__GT_t_cljs$core$async12855(f,blockable,meta12856){
return (new cljs.core.async.t_cljs$core$async12855(f,blockable,meta12856));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__12851 = arguments.length;
switch (G__12851) {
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
return (new cljs.core.async.t_cljs$core$async12855(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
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
var G__12882 = arguments.length;
switch (G__12882) {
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
var G__12898 = arguments.length;
switch (G__12898) {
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
var G__12923 = arguments.length;
switch (G__12923) {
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
var G__12933 = arguments.length;
switch (G__12933) {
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
var n__5593__auto___15431 = n;
var x_15432 = (0);
while(true){
if((x_15432 < n__5593__auto___15431)){
(a[x_15432] = x_15432);

var G__15433 = (x_15432 + (1));
x_15432 = G__15433;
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
cljs.core.async.t_cljs$core$async12937 = (function (flag,meta12938){
this.flag = flag;
this.meta12938 = meta12938;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12937.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12939,meta12938__$1){
var self__ = this;
var _12939__$1 = this;
return (new cljs.core.async.t_cljs$core$async12937(self__.flag,meta12938__$1));
}));

(cljs.core.async.t_cljs$core$async12937.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12939){
var self__ = this;
var _12939__$1 = this;
return self__.meta12938;
}));

(cljs.core.async.t_cljs$core$async12937.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12937.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async12937.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12937.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async12937.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta12938","meta12938",189814991,null)], null);
}));

(cljs.core.async.t_cljs$core$async12937.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12937.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12937");

(cljs.core.async.t_cljs$core$async12937.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12937");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12937.
 */
cljs.core.async.__GT_t_cljs$core$async12937 = (function cljs$core$async$__GT_t_cljs$core$async12937(flag,meta12938){
return (new cljs.core.async.t_cljs$core$async12937(flag,meta12938));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async12937(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12942 = (function (flag,cb,meta12943){
this.flag = flag;
this.cb = cb;
this.meta12943 = meta12943;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12942.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12944,meta12943__$1){
var self__ = this;
var _12944__$1 = this;
return (new cljs.core.async.t_cljs$core$async12942(self__.flag,self__.cb,meta12943__$1));
}));

(cljs.core.async.t_cljs$core$async12942.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12944){
var self__ = this;
var _12944__$1 = this;
return self__.meta12943;
}));

(cljs.core.async.t_cljs$core$async12942.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12942.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async12942.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12942.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async12942.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta12943","meta12943",-326935151,null)], null);
}));

(cljs.core.async.t_cljs$core$async12942.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12942.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12942");

(cljs.core.async.t_cljs$core$async12942.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12942");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12942.
 */
cljs.core.async.__GT_t_cljs$core$async12942 = (function cljs$core$async$__GT_t_cljs$core$async12942(flag,cb,meta12943){
return (new cljs.core.async.t_cljs$core$async12942(flag,cb,meta12943));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async12942(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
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
return (function (p1__12951_SHARP_){
var G__12960 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12951_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__12960) : fret.call(null,G__12960));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__12952_SHARP_){
var G__12961 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12952_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__12961) : fret.call(null,G__12961));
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
var G__15443 = (i + (1));
i = G__15443;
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
var len__5726__auto___15448 = arguments.length;
var i__5727__auto___15449 = (0);
while(true){
if((i__5727__auto___15449 < len__5726__auto___15448)){
args__5732__auto__.push((arguments[i__5727__auto___15449]));

var G__15450 = (i__5727__auto___15449 + (1));
i__5727__auto___15449 = G__15450;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__12977){
var map__12978 = p__12977;
var map__12978__$1 = cljs.core.__destructure_map(map__12978);
var opts = map__12978__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq12969){
var G__12970 = cljs.core.first(seq12969);
var seq12969__$1 = cljs.core.next(seq12969);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__12970,seq12969__$1);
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
var c__12775__auto___15456 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_13013){
var state_val_13014 = (state_13013[(1)]);
if((state_val_13014 === (7))){
var inst_13008 = (state_13013[(2)]);
var state_13013__$1 = state_13013;
var statearr_13016_15459 = state_13013__$1;
(statearr_13016_15459[(2)] = inst_13008);

(statearr_13016_15459[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (1))){
var state_13013__$1 = state_13013;
var statearr_13017_15460 = state_13013__$1;
(statearr_13017_15460[(2)] = null);

(statearr_13017_15460[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (4))){
var inst_12988 = (state_13013[(7)]);
var inst_12988__$1 = (state_13013[(2)]);
var inst_12992 = (inst_12988__$1 == null);
var state_13013__$1 = (function (){var statearr_13018 = state_13013;
(statearr_13018[(7)] = inst_12988__$1);

return statearr_13018;
})();
if(cljs.core.truth_(inst_12992)){
var statearr_13019_15465 = state_13013__$1;
(statearr_13019_15465[(1)] = (5));

} else {
var statearr_13020_15466 = state_13013__$1;
(statearr_13020_15466[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (13))){
var state_13013__$1 = state_13013;
var statearr_13023_15468 = state_13013__$1;
(statearr_13023_15468[(2)] = null);

(statearr_13023_15468[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (6))){
var inst_12988 = (state_13013[(7)]);
var state_13013__$1 = state_13013;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13013__$1,(11),to,inst_12988);
} else {
if((state_val_13014 === (3))){
var inst_13011 = (state_13013[(2)]);
var state_13013__$1 = state_13013;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13013__$1,inst_13011);
} else {
if((state_val_13014 === (12))){
var state_13013__$1 = state_13013;
var statearr_13024_15470 = state_13013__$1;
(statearr_13024_15470[(2)] = null);

(statearr_13024_15470[(1)] = (2));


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
var statearr_13025_15471 = state_13013__$1;
(statearr_13025_15471[(1)] = (12));

} else {
var statearr_13026_15472 = state_13013__$1;
(statearr_13026_15472[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (9))){
var state_13013__$1 = state_13013;
var statearr_13027_15473 = state_13013__$1;
(statearr_13027_15473[(2)] = null);

(statearr_13027_15473[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (5))){
var state_13013__$1 = state_13013;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13028_15477 = state_13013__$1;
(statearr_13028_15477[(1)] = (8));

} else {
var statearr_13029_15478 = state_13013__$1;
(statearr_13029_15478[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (14))){
var inst_13006 = (state_13013[(2)]);
var state_13013__$1 = state_13013;
var statearr_13030_15479 = state_13013__$1;
(statearr_13030_15479[(2)] = inst_13006);

(statearr_13030_15479[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (10))){
var inst_12998 = (state_13013[(2)]);
var state_13013__$1 = state_13013;
var statearr_13031_15480 = state_13013__$1;
(statearr_13031_15480[(2)] = inst_12998);

(statearr_13031_15480[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13014 === (8))){
var inst_12995 = cljs.core.async.close_BANG_(to);
var state_13013__$1 = state_13013;
var statearr_13032_15481 = state_13013__$1;
(statearr_13032_15481[(2)] = inst_12995);

(statearr_13032_15481[(1)] = (10));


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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_13038 = [null,null,null,null,null,null,null,null];
(statearr_13038[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_13038[(1)] = (1));

return statearr_13038;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_13013){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13013);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13039){var ex__11860__auto__ = e13039;
var statearr_13040_15483 = state_13013;
(statearr_13040_15483[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13013[(4)]))){
var statearr_13042_15484 = state_13013;
(statearr_13042_15484[(1)] = cljs.core.first((state_13013[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15485 = state_13013;
state_13013 = G__15485;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_13013){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_13013);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_13043 = f__12776__auto__();
(statearr_13043[(6)] = c__12775__auto___15456);

return statearr_13043;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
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
var process__$1 = (function (p__13050){
var vec__13051 = p__13050;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13051,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13051,(1),null);
var job = vec__13051;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__12775__auto___15492 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_13059){
var state_val_13060 = (state_13059[(1)]);
if((state_val_13060 === (1))){
var state_13059__$1 = state_13059;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13059__$1,(2),res,v);
} else {
if((state_val_13060 === (2))){
var inst_13056 = (state_13059[(2)]);
var inst_13057 = cljs.core.async.close_BANG_(res);
var state_13059__$1 = (function (){var statearr_13061 = state_13059;
(statearr_13061[(7)] = inst_13056);

return statearr_13061;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_13059__$1,inst_13057);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0 = (function (){
var statearr_13062 = [null,null,null,null,null,null,null,null];
(statearr_13062[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__);

(statearr_13062[(1)] = (1));

return statearr_13062;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1 = (function (state_13059){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13059);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13063){var ex__11860__auto__ = e13063;
var statearr_13064_15500 = state_13059;
(statearr_13064_15500[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13059[(4)]))){
var statearr_13066_15501 = state_13059;
(statearr_13066_15501[(1)] = cljs.core.first((state_13059[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15502 = state_13059;
state_13059 = G__15502;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = function(state_13059){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1.call(this,state_13059);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_13067 = f__12776__auto__();
(statearr_13067[(6)] = c__12775__auto___15492);

return statearr_13067;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__13068){
var vec__13069 = p__13068;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13069,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13069,(1),null);
var job = vec__13069;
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
var n__5593__auto___15503 = n;
var __15504 = (0);
while(true){
if((__15504 < n__5593__auto___15503)){
var G__13072_15505 = type;
var G__13072_15506__$1 = (((G__13072_15505 instanceof cljs.core.Keyword))?G__13072_15505.fqn:null);
switch (G__13072_15506__$1) {
case "compute":
var c__12775__auto___15508 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__15504,c__12775__auto___15508,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async){
return (function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = ((function (__15504,c__12775__auto___15508,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async){
return (function (state_13090){
var state_val_13091 = (state_13090[(1)]);
if((state_val_13091 === (1))){
var state_13090__$1 = state_13090;
var statearr_13092_15509 = state_13090__$1;
(statearr_13092_15509[(2)] = null);

(statearr_13092_15509[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13091 === (2))){
var state_13090__$1 = state_13090;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13090__$1,(4),jobs);
} else {
if((state_val_13091 === (3))){
var inst_13088 = (state_13090[(2)]);
var state_13090__$1 = state_13090;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13090__$1,inst_13088);
} else {
if((state_val_13091 === (4))){
var inst_13077 = (state_13090[(2)]);
var inst_13078 = process__$1(inst_13077);
var state_13090__$1 = state_13090;
if(cljs.core.truth_(inst_13078)){
var statearr_13094_15510 = state_13090__$1;
(statearr_13094_15510[(1)] = (5));

} else {
var statearr_13095_15511 = state_13090__$1;
(statearr_13095_15511[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13091 === (5))){
var state_13090__$1 = state_13090;
var statearr_13096_15512 = state_13090__$1;
(statearr_13096_15512[(2)] = null);

(statearr_13096_15512[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13091 === (6))){
var state_13090__$1 = state_13090;
var statearr_13097_15513 = state_13090__$1;
(statearr_13097_15513[(2)] = null);

(statearr_13097_15513[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13091 === (7))){
var inst_13083 = (state_13090[(2)]);
var state_13090__$1 = state_13090;
var statearr_13098_15518 = state_13090__$1;
(statearr_13098_15518[(2)] = inst_13083);

(statearr_13098_15518[(1)] = (3));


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
});})(__15504,c__12775__auto___15508,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async))
;
return ((function (__15504,switch__11856__auto__,c__12775__auto___15508,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0 = (function (){
var statearr_13101 = [null,null,null,null,null,null,null];
(statearr_13101[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__);

(statearr_13101[(1)] = (1));

return statearr_13101;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1 = (function (state_13090){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13090);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13102){var ex__11860__auto__ = e13102;
var statearr_13103_15523 = state_13090;
(statearr_13103_15523[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13090[(4)]))){
var statearr_13104_15524 = state_13090;
(statearr_13104_15524[(1)] = cljs.core.first((state_13090[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15525 = state_13090;
state_13090 = G__15525;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = function(state_13090){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1.call(this,state_13090);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__;
})()
;})(__15504,switch__11856__auto__,c__12775__auto___15508,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async))
})();
var state__12779__auto__ = (function (){var statearr_13105 = f__12776__auto__();
(statearr_13105[(6)] = c__12775__auto___15508);

return statearr_13105;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
});})(__15504,c__12775__auto___15508,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async))
);


break;
case "async":
var c__12775__auto___15528 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__15504,c__12775__auto___15528,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async){
return (function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = ((function (__15504,c__12775__auto___15528,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async){
return (function (state_13118){
var state_val_13121 = (state_13118[(1)]);
if((state_val_13121 === (1))){
var state_13118__$1 = state_13118;
var statearr_13126_15533 = state_13118__$1;
(statearr_13126_15533[(2)] = null);

(statearr_13126_15533[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13121 === (2))){
var state_13118__$1 = state_13118;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13118__$1,(4),jobs);
} else {
if((state_val_13121 === (3))){
var inst_13116 = (state_13118[(2)]);
var state_13118__$1 = state_13118;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13118__$1,inst_13116);
} else {
if((state_val_13121 === (4))){
var inst_13108 = (state_13118[(2)]);
var inst_13109 = async(inst_13108);
var state_13118__$1 = state_13118;
if(cljs.core.truth_(inst_13109)){
var statearr_13127_15534 = state_13118__$1;
(statearr_13127_15534[(1)] = (5));

} else {
var statearr_13128_15535 = state_13118__$1;
(statearr_13128_15535[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13121 === (5))){
var state_13118__$1 = state_13118;
var statearr_13130_15536 = state_13118__$1;
(statearr_13130_15536[(2)] = null);

(statearr_13130_15536[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13121 === (6))){
var state_13118__$1 = state_13118;
var statearr_13131_15537 = state_13118__$1;
(statearr_13131_15537[(2)] = null);

(statearr_13131_15537[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13121 === (7))){
var inst_13114 = (state_13118[(2)]);
var state_13118__$1 = state_13118;
var statearr_13133_15538 = state_13118__$1;
(statearr_13133_15538[(2)] = inst_13114);

(statearr_13133_15538[(1)] = (3));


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
});})(__15504,c__12775__auto___15528,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async))
;
return ((function (__15504,switch__11856__auto__,c__12775__auto___15528,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0 = (function (){
var statearr_13138 = [null,null,null,null,null,null,null];
(statearr_13138[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__);

(statearr_13138[(1)] = (1));

return statearr_13138;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1 = (function (state_13118){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13118);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13139){var ex__11860__auto__ = e13139;
var statearr_13140_15540 = state_13118;
(statearr_13140_15540[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13118[(4)]))){
var statearr_13141_15541 = state_13118;
(statearr_13141_15541[(1)] = cljs.core.first((state_13118[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15542 = state_13118;
state_13118 = G__15542;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = function(state_13118){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1.call(this,state_13118);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__;
})()
;})(__15504,switch__11856__auto__,c__12775__auto___15528,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async))
})();
var state__12779__auto__ = (function (){var statearr_13142 = f__12776__auto__();
(statearr_13142[(6)] = c__12775__auto___15528);

return statearr_13142;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
});})(__15504,c__12775__auto___15528,G__13072_15505,G__13072_15506__$1,n__5593__auto___15503,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__13072_15506__$1)].join('')));

}

var G__15543 = (__15504 + (1));
__15504 = G__15543;
continue;
} else {
}
break;
}

var c__12775__auto___15544 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_13165){
var state_val_13166 = (state_13165[(1)]);
if((state_val_13166 === (7))){
var inst_13161 = (state_13165[(2)]);
var state_13165__$1 = state_13165;
var statearr_13168_15548 = state_13165__$1;
(statearr_13168_15548[(2)] = inst_13161);

(statearr_13168_15548[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13166 === (1))){
var state_13165__$1 = state_13165;
var statearr_13169_15549 = state_13165__$1;
(statearr_13169_15549[(2)] = null);

(statearr_13169_15549[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13166 === (4))){
var inst_13146 = (state_13165[(7)]);
var inst_13146__$1 = (state_13165[(2)]);
var inst_13147 = (inst_13146__$1 == null);
var state_13165__$1 = (function (){var statearr_13170 = state_13165;
(statearr_13170[(7)] = inst_13146__$1);

return statearr_13170;
})();
if(cljs.core.truth_(inst_13147)){
var statearr_13172_15550 = state_13165__$1;
(statearr_13172_15550[(1)] = (5));

} else {
var statearr_13174_15551 = state_13165__$1;
(statearr_13174_15551[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13166 === (6))){
var inst_13151 = (state_13165[(8)]);
var inst_13146 = (state_13165[(7)]);
var inst_13151__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_13152 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_13153 = [inst_13146,inst_13151__$1];
var inst_13154 = (new cljs.core.PersistentVector(null,2,(5),inst_13152,inst_13153,null));
var state_13165__$1 = (function (){var statearr_13175 = state_13165;
(statearr_13175[(8)] = inst_13151__$1);

return statearr_13175;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13165__$1,(8),jobs,inst_13154);
} else {
if((state_val_13166 === (3))){
var inst_13163 = (state_13165[(2)]);
var state_13165__$1 = state_13165;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13165__$1,inst_13163);
} else {
if((state_val_13166 === (2))){
var state_13165__$1 = state_13165;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13165__$1,(4),from);
} else {
if((state_val_13166 === (9))){
var inst_13158 = (state_13165[(2)]);
var state_13165__$1 = (function (){var statearr_13177 = state_13165;
(statearr_13177[(9)] = inst_13158);

return statearr_13177;
})();
var statearr_13178_15554 = state_13165__$1;
(statearr_13178_15554[(2)] = null);

(statearr_13178_15554[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13166 === (5))){
var inst_13149 = cljs.core.async.close_BANG_(jobs);
var state_13165__$1 = state_13165;
var statearr_13179_15555 = state_13165__$1;
(statearr_13179_15555[(2)] = inst_13149);

(statearr_13179_15555[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13166 === (8))){
var inst_13151 = (state_13165[(8)]);
var inst_13156 = (state_13165[(2)]);
var state_13165__$1 = (function (){var statearr_13181 = state_13165;
(statearr_13181[(10)] = inst_13156);

return statearr_13181;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13165__$1,(9),results,inst_13151);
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
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0 = (function (){
var statearr_13185 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_13185[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__);

(statearr_13185[(1)] = (1));

return statearr_13185;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1 = (function (state_13165){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13165);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13187){var ex__11860__auto__ = e13187;
var statearr_13188_15556 = state_13165;
(statearr_13188_15556[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13165[(4)]))){
var statearr_13189_15557 = state_13165;
(statearr_13189_15557[(1)] = cljs.core.first((state_13165[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15558 = state_13165;
state_13165 = G__15558;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = function(state_13165){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1.call(this,state_13165);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_13190 = f__12776__auto__();
(statearr_13190[(6)] = c__12775__auto___15544);

return statearr_13190;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));


var c__12775__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_13229){
var state_val_13230 = (state_13229[(1)]);
if((state_val_13230 === (7))){
var inst_13225 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
var statearr_13232_15559 = state_13229__$1;
(statearr_13232_15559[(2)] = inst_13225);

(statearr_13232_15559[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (20))){
var state_13229__$1 = state_13229;
var statearr_13233_15560 = state_13229__$1;
(statearr_13233_15560[(2)] = null);

(statearr_13233_15560[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (1))){
var state_13229__$1 = state_13229;
var statearr_13234_15561 = state_13229__$1;
(statearr_13234_15561[(2)] = null);

(statearr_13234_15561[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (4))){
var inst_13193 = (state_13229[(7)]);
var inst_13193__$1 = (state_13229[(2)]);
var inst_13194 = (inst_13193__$1 == null);
var state_13229__$1 = (function (){var statearr_13235 = state_13229;
(statearr_13235[(7)] = inst_13193__$1);

return statearr_13235;
})();
if(cljs.core.truth_(inst_13194)){
var statearr_13236_15565 = state_13229__$1;
(statearr_13236_15565[(1)] = (5));

} else {
var statearr_13237_15566 = state_13229__$1;
(statearr_13237_15566[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (15))){
var inst_13206 = (state_13229[(8)]);
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13229__$1,(18),to,inst_13206);
} else {
if((state_val_13230 === (21))){
var inst_13219 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
var statearr_13243_15567 = state_13229__$1;
(statearr_13243_15567[(2)] = inst_13219);

(statearr_13243_15567[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (13))){
var inst_13221 = (state_13229[(2)]);
var state_13229__$1 = (function (){var statearr_13245 = state_13229;
(statearr_13245[(9)] = inst_13221);

return statearr_13245;
})();
var statearr_13246_15568 = state_13229__$1;
(statearr_13246_15568[(2)] = null);

(statearr_13246_15568[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (6))){
var inst_13193 = (state_13229[(7)]);
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13229__$1,(11),inst_13193);
} else {
if((state_val_13230 === (17))){
var inst_13214 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
if(cljs.core.truth_(inst_13214)){
var statearr_13247_15572 = state_13229__$1;
(statearr_13247_15572[(1)] = (19));

} else {
var statearr_13249_15573 = state_13229__$1;
(statearr_13249_15573[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (3))){
var inst_13227 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13229__$1,inst_13227);
} else {
if((state_val_13230 === (12))){
var inst_13203 = (state_13229[(10)]);
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13229__$1,(14),inst_13203);
} else {
if((state_val_13230 === (2))){
var state_13229__$1 = state_13229;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13229__$1,(4),results);
} else {
if((state_val_13230 === (19))){
var state_13229__$1 = state_13229;
var statearr_13255_15578 = state_13229__$1;
(statearr_13255_15578[(2)] = null);

(statearr_13255_15578[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (11))){
var inst_13203 = (state_13229[(2)]);
var state_13229__$1 = (function (){var statearr_13256 = state_13229;
(statearr_13256[(10)] = inst_13203);

return statearr_13256;
})();
var statearr_13257_15579 = state_13229__$1;
(statearr_13257_15579[(2)] = null);

(statearr_13257_15579[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (9))){
var state_13229__$1 = state_13229;
var statearr_13258_15580 = state_13229__$1;
(statearr_13258_15580[(2)] = null);

(statearr_13258_15580[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (5))){
var state_13229__$1 = state_13229;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13259_15581 = state_13229__$1;
(statearr_13259_15581[(1)] = (8));

} else {
var statearr_13261_15582 = state_13229__$1;
(statearr_13261_15582[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (14))){
var inst_13208 = (state_13229[(11)]);
var inst_13206 = (state_13229[(8)]);
var inst_13206__$1 = (state_13229[(2)]);
var inst_13207 = (inst_13206__$1 == null);
var inst_13208__$1 = cljs.core.not(inst_13207);
var state_13229__$1 = (function (){var statearr_13262 = state_13229;
(statearr_13262[(11)] = inst_13208__$1);

(statearr_13262[(8)] = inst_13206__$1);

return statearr_13262;
})();
if(inst_13208__$1){
var statearr_13263_15583 = state_13229__$1;
(statearr_13263_15583[(1)] = (15));

} else {
var statearr_13264_15584 = state_13229__$1;
(statearr_13264_15584[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (16))){
var inst_13208 = (state_13229[(11)]);
var state_13229__$1 = state_13229;
var statearr_13265_15585 = state_13229__$1;
(statearr_13265_15585[(2)] = inst_13208);

(statearr_13265_15585[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (10))){
var inst_13200 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
var statearr_13266_15586 = state_13229__$1;
(statearr_13266_15586[(2)] = inst_13200);

(statearr_13266_15586[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (18))){
var inst_13211 = (state_13229[(2)]);
var state_13229__$1 = state_13229;
var statearr_13267_15587 = state_13229__$1;
(statearr_13267_15587[(2)] = inst_13211);

(statearr_13267_15587[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13230 === (8))){
var inst_13197 = cljs.core.async.close_BANG_(to);
var state_13229__$1 = state_13229;
var statearr_13269_15588 = state_13229__$1;
(statearr_13269_15588[(2)] = inst_13197);

(statearr_13269_15588[(1)] = (10));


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
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0 = (function (){
var statearr_13270 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13270[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__);

(statearr_13270[(1)] = (1));

return statearr_13270;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1 = (function (state_13229){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13229);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13271){var ex__11860__auto__ = e13271;
var statearr_13272_15596 = state_13229;
(statearr_13272_15596[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13229[(4)]))){
var statearr_13273_15600 = state_13229;
(statearr_13273_15600[(1)] = cljs.core.first((state_13229[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15604 = state_13229;
state_13229 = G__15604;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__ = function(state_13229){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1.call(this,state_13229);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11857__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_13275 = f__12776__auto__();
(statearr_13275[(6)] = c__12775__auto__);

return statearr_13275;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));

return c__12775__auto__;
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
var G__13278 = arguments.length;
switch (G__13278) {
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
var G__13285 = arguments.length;
switch (G__13285) {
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
var G__13290 = arguments.length;
switch (G__13290) {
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
var c__12775__auto___15644 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_13321){
var state_val_13322 = (state_13321[(1)]);
if((state_val_13322 === (7))){
var inst_13317 = (state_13321[(2)]);
var state_13321__$1 = state_13321;
var statearr_13324_15645 = state_13321__$1;
(statearr_13324_15645[(2)] = inst_13317);

(statearr_13324_15645[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (1))){
var state_13321__$1 = state_13321;
var statearr_13325_15646 = state_13321__$1;
(statearr_13325_15646[(2)] = null);

(statearr_13325_15646[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (4))){
var inst_13298 = (state_13321[(7)]);
var inst_13298__$1 = (state_13321[(2)]);
var inst_13299 = (inst_13298__$1 == null);
var state_13321__$1 = (function (){var statearr_13330 = state_13321;
(statearr_13330[(7)] = inst_13298__$1);

return statearr_13330;
})();
if(cljs.core.truth_(inst_13299)){
var statearr_13331_15647 = state_13321__$1;
(statearr_13331_15647[(1)] = (5));

} else {
var statearr_13332_15648 = state_13321__$1;
(statearr_13332_15648[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (13))){
var state_13321__$1 = state_13321;
var statearr_13333_15649 = state_13321__$1;
(statearr_13333_15649[(2)] = null);

(statearr_13333_15649[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (6))){
var inst_13298 = (state_13321[(7)]);
var inst_13304 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_13298) : p.call(null,inst_13298));
var state_13321__$1 = state_13321;
if(cljs.core.truth_(inst_13304)){
var statearr_13334_15654 = state_13321__$1;
(statearr_13334_15654[(1)] = (9));

} else {
var statearr_13335_15655 = state_13321__$1;
(statearr_13335_15655[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (3))){
var inst_13319 = (state_13321[(2)]);
var state_13321__$1 = state_13321;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13321__$1,inst_13319);
} else {
if((state_val_13322 === (12))){
var state_13321__$1 = state_13321;
var statearr_13336_15656 = state_13321__$1;
(statearr_13336_15656[(2)] = null);

(statearr_13336_15656[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (2))){
var state_13321__$1 = state_13321;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13321__$1,(4),ch);
} else {
if((state_val_13322 === (11))){
var inst_13298 = (state_13321[(7)]);
var inst_13308 = (state_13321[(2)]);
var state_13321__$1 = state_13321;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13321__$1,(8),inst_13308,inst_13298);
} else {
if((state_val_13322 === (9))){
var state_13321__$1 = state_13321;
var statearr_13337_15657 = state_13321__$1;
(statearr_13337_15657[(2)] = tc);

(statearr_13337_15657[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (5))){
var inst_13301 = cljs.core.async.close_BANG_(tc);
var inst_13302 = cljs.core.async.close_BANG_(fc);
var state_13321__$1 = (function (){var statearr_13338 = state_13321;
(statearr_13338[(8)] = inst_13301);

return statearr_13338;
})();
var statearr_13339_15658 = state_13321__$1;
(statearr_13339_15658[(2)] = inst_13302);

(statearr_13339_15658[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (14))){
var inst_13315 = (state_13321[(2)]);
var state_13321__$1 = state_13321;
var statearr_13341_15659 = state_13321__$1;
(statearr_13341_15659[(2)] = inst_13315);

(statearr_13341_15659[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (10))){
var state_13321__$1 = state_13321;
var statearr_13343_15660 = state_13321__$1;
(statearr_13343_15660[(2)] = fc);

(statearr_13343_15660[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13322 === (8))){
var inst_13310 = (state_13321[(2)]);
var state_13321__$1 = state_13321;
if(cljs.core.truth_(inst_13310)){
var statearr_13344_15661 = state_13321__$1;
(statearr_13344_15661[(1)] = (12));

} else {
var statearr_13345_15662 = state_13321__$1;
(statearr_13345_15662[(1)] = (13));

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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_13346 = [null,null,null,null,null,null,null,null,null];
(statearr_13346[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_13346[(1)] = (1));

return statearr_13346;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_13321){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13321);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13347){var ex__11860__auto__ = e13347;
var statearr_13348_15665 = state_13321;
(statearr_13348_15665[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13321[(4)]))){
var statearr_13349_15666 = state_13321;
(statearr_13349_15666[(1)] = cljs.core.first((state_13321[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15667 = state_13321;
state_13321 = G__15667;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_13321){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_13321);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_13350 = f__12776__auto__();
(statearr_13350[(6)] = c__12775__auto___15644);

return statearr_13350;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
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
var c__12775__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_13376){
var state_val_13377 = (state_13376[(1)]);
if((state_val_13377 === (7))){
var inst_13372 = (state_13376[(2)]);
var state_13376__$1 = state_13376;
var statearr_13381_15673 = state_13376__$1;
(statearr_13381_15673[(2)] = inst_13372);

(statearr_13381_15673[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13377 === (1))){
var inst_13352 = init;
var inst_13353 = inst_13352;
var state_13376__$1 = (function (){var statearr_13382 = state_13376;
(statearr_13382[(7)] = inst_13353);

return statearr_13382;
})();
var statearr_13383_15674 = state_13376__$1;
(statearr_13383_15674[(2)] = null);

(statearr_13383_15674[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13377 === (4))){
var inst_13359 = (state_13376[(8)]);
var inst_13359__$1 = (state_13376[(2)]);
var inst_13360 = (inst_13359__$1 == null);
var state_13376__$1 = (function (){var statearr_13387 = state_13376;
(statearr_13387[(8)] = inst_13359__$1);

return statearr_13387;
})();
if(cljs.core.truth_(inst_13360)){
var statearr_13388_15675 = state_13376__$1;
(statearr_13388_15675[(1)] = (5));

} else {
var statearr_13389_15676 = state_13376__$1;
(statearr_13389_15676[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13377 === (6))){
var inst_13359 = (state_13376[(8)]);
var inst_13363 = (state_13376[(9)]);
var inst_13353 = (state_13376[(7)]);
var inst_13363__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_13353,inst_13359) : f.call(null,inst_13353,inst_13359));
var inst_13364 = cljs.core.reduced_QMARK_(inst_13363__$1);
var state_13376__$1 = (function (){var statearr_13393 = state_13376;
(statearr_13393[(9)] = inst_13363__$1);

return statearr_13393;
})();
if(inst_13364){
var statearr_13394_15681 = state_13376__$1;
(statearr_13394_15681[(1)] = (8));

} else {
var statearr_13395_15682 = state_13376__$1;
(statearr_13395_15682[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13377 === (3))){
var inst_13374 = (state_13376[(2)]);
var state_13376__$1 = state_13376;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13376__$1,inst_13374);
} else {
if((state_val_13377 === (2))){
var state_13376__$1 = state_13376;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13376__$1,(4),ch);
} else {
if((state_val_13377 === (9))){
var inst_13363 = (state_13376[(9)]);
var inst_13353 = inst_13363;
var state_13376__$1 = (function (){var statearr_13396 = state_13376;
(statearr_13396[(7)] = inst_13353);

return statearr_13396;
})();
var statearr_13397_15686 = state_13376__$1;
(statearr_13397_15686[(2)] = null);

(statearr_13397_15686[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13377 === (5))){
var inst_13353 = (state_13376[(7)]);
var state_13376__$1 = state_13376;
var statearr_13399_15687 = state_13376__$1;
(statearr_13399_15687[(2)] = inst_13353);

(statearr_13399_15687[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13377 === (10))){
var inst_13370 = (state_13376[(2)]);
var state_13376__$1 = state_13376;
var statearr_13402_15688 = state_13376__$1;
(statearr_13402_15688[(2)] = inst_13370);

(statearr_13402_15688[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13377 === (8))){
var inst_13363 = (state_13376[(9)]);
var inst_13366 = cljs.core.deref(inst_13363);
var state_13376__$1 = state_13376;
var statearr_13404_15689 = state_13376__$1;
(statearr_13404_15689[(2)] = inst_13366);

(statearr_13404_15689[(1)] = (10));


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
var cljs$core$async$reduce_$_state_machine__11857__auto__ = null;
var cljs$core$async$reduce_$_state_machine__11857__auto____0 = (function (){
var statearr_13406 = [null,null,null,null,null,null,null,null,null,null];
(statearr_13406[(0)] = cljs$core$async$reduce_$_state_machine__11857__auto__);

(statearr_13406[(1)] = (1));

return statearr_13406;
});
var cljs$core$async$reduce_$_state_machine__11857__auto____1 = (function (state_13376){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13376);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13409){var ex__11860__auto__ = e13409;
var statearr_13411_15690 = state_13376;
(statearr_13411_15690[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13376[(4)]))){
var statearr_13412_15691 = state_13376;
(statearr_13412_15691[(1)] = cljs.core.first((state_13376[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15692 = state_13376;
state_13376 = G__15692;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__11857__auto__ = function(state_13376){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__11857__auto____1.call(this,state_13376);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__11857__auto____0;
cljs$core$async$reduce_$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__11857__auto____1;
return cljs$core$async$reduce_$_state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_13415 = f__12776__auto__();
(statearr_13415[(6)] = c__12775__auto__);

return statearr_13415;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));

return c__12775__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__12775__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_13428){
var state_val_13429 = (state_13428[(1)]);
if((state_val_13429 === (1))){
var inst_13422 = cljs.core.async.reduce(f__$1,init,ch);
var state_13428__$1 = state_13428;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13428__$1,(2),inst_13422);
} else {
if((state_val_13429 === (2))){
var inst_13424 = (state_13428[(2)]);
var inst_13426 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_13424) : f__$1.call(null,inst_13424));
var state_13428__$1 = state_13428;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13428__$1,inst_13426);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__11857__auto__ = null;
var cljs$core$async$transduce_$_state_machine__11857__auto____0 = (function (){
var statearr_13431 = [null,null,null,null,null,null,null];
(statearr_13431[(0)] = cljs$core$async$transduce_$_state_machine__11857__auto__);

(statearr_13431[(1)] = (1));

return statearr_13431;
});
var cljs$core$async$transduce_$_state_machine__11857__auto____1 = (function (state_13428){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13428);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13434){var ex__11860__auto__ = e13434;
var statearr_13436_15697 = state_13428;
(statearr_13436_15697[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13428[(4)]))){
var statearr_13437_15698 = state_13428;
(statearr_13437_15698[(1)] = cljs.core.first((state_13428[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15700 = state_13428;
state_13428 = G__15700;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__11857__auto__ = function(state_13428){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__11857__auto____1.call(this,state_13428);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__11857__auto____0;
cljs$core$async$transduce_$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__11857__auto____1;
return cljs$core$async$transduce_$_state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_13439 = f__12776__auto__();
(statearr_13439[(6)] = c__12775__auto__);

return statearr_13439;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));

return c__12775__auto__;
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
var G__13448 = arguments.length;
switch (G__13448) {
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
var c__12775__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_13482){
var state_val_13483 = (state_13482[(1)]);
if((state_val_13483 === (7))){
var inst_13464 = (state_13482[(2)]);
var state_13482__$1 = state_13482;
var statearr_13488_15706 = state_13482__$1;
(statearr_13488_15706[(2)] = inst_13464);

(statearr_13488_15706[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (1))){
var inst_13457 = cljs.core.seq(coll);
var inst_13458 = inst_13457;
var state_13482__$1 = (function (){var statearr_13489 = state_13482;
(statearr_13489[(7)] = inst_13458);

return statearr_13489;
})();
var statearr_13491_15707 = state_13482__$1;
(statearr_13491_15707[(2)] = null);

(statearr_13491_15707[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (4))){
var inst_13458 = (state_13482[(7)]);
var inst_13461 = cljs.core.first(inst_13458);
var state_13482__$1 = state_13482;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13482__$1,(7),ch,inst_13461);
} else {
if((state_val_13483 === (13))){
var inst_13476 = (state_13482[(2)]);
var state_13482__$1 = state_13482;
var statearr_13496_15708 = state_13482__$1;
(statearr_13496_15708[(2)] = inst_13476);

(statearr_13496_15708[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (6))){
var inst_13467 = (state_13482[(2)]);
var state_13482__$1 = state_13482;
if(cljs.core.truth_(inst_13467)){
var statearr_13500_15709 = state_13482__$1;
(statearr_13500_15709[(1)] = (8));

} else {
var statearr_13502_15710 = state_13482__$1;
(statearr_13502_15710[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (3))){
var inst_13480 = (state_13482[(2)]);
var state_13482__$1 = state_13482;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13482__$1,inst_13480);
} else {
if((state_val_13483 === (12))){
var state_13482__$1 = state_13482;
var statearr_13511_15714 = state_13482__$1;
(statearr_13511_15714[(2)] = null);

(statearr_13511_15714[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (2))){
var inst_13458 = (state_13482[(7)]);
var state_13482__$1 = state_13482;
if(cljs.core.truth_(inst_13458)){
var statearr_13512_15715 = state_13482__$1;
(statearr_13512_15715[(1)] = (4));

} else {
var statearr_13513_15716 = state_13482__$1;
(statearr_13513_15716[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (11))){
var inst_13473 = cljs.core.async.close_BANG_(ch);
var state_13482__$1 = state_13482;
var statearr_13515_15717 = state_13482__$1;
(statearr_13515_15717[(2)] = inst_13473);

(statearr_13515_15717[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (9))){
var state_13482__$1 = state_13482;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13518_15721 = state_13482__$1;
(statearr_13518_15721[(1)] = (11));

} else {
var statearr_13520_15722 = state_13482__$1;
(statearr_13520_15722[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (5))){
var inst_13458 = (state_13482[(7)]);
var state_13482__$1 = state_13482;
var statearr_13521_15723 = state_13482__$1;
(statearr_13521_15723[(2)] = inst_13458);

(statearr_13521_15723[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (10))){
var inst_13478 = (state_13482[(2)]);
var state_13482__$1 = state_13482;
var statearr_13523_15724 = state_13482__$1;
(statearr_13523_15724[(2)] = inst_13478);

(statearr_13523_15724[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13483 === (8))){
var inst_13458 = (state_13482[(7)]);
var inst_13469 = cljs.core.next(inst_13458);
var inst_13458__$1 = inst_13469;
var state_13482__$1 = (function (){var statearr_13524 = state_13482;
(statearr_13524[(7)] = inst_13458__$1);

return statearr_13524;
})();
var statearr_13527_15725 = state_13482__$1;
(statearr_13527_15725[(2)] = null);

(statearr_13527_15725[(1)] = (2));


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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_13529 = [null,null,null,null,null,null,null,null];
(statearr_13529[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_13529[(1)] = (1));

return statearr_13529;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_13482){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13482);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13531){var ex__11860__auto__ = e13531;
var statearr_13532_15726 = state_13482;
(statearr_13532_15726[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13482[(4)]))){
var statearr_13537_15727 = state_13482;
(statearr_13537_15727[(1)] = cljs.core.first((state_13482[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15728 = state_13482;
state_13482 = G__15728;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_13482){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_13482);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_13541 = f__12776__auto__();
(statearr_13541[(6)] = c__12775__auto__);

return statearr_13541;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));

return c__12775__auto__;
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
var G__13556 = arguments.length;
switch (G__13556) {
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

var cljs$core$async$Mux$muxch_STAR_$dyn_15734 = (function (_){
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
return cljs$core$async$Mux$muxch_STAR_$dyn_15734(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_15743 = (function (m,ch,close_QMARK_){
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
return cljs$core$async$Mult$tap_STAR_$dyn_15743(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_15746 = (function (m,ch){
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
return cljs$core$async$Mult$untap_STAR_$dyn_15746(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_15751 = (function (m){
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
return cljs$core$async$Mult$untap_all_STAR_$dyn_15751(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13623 = (function (ch,cs,meta13624){
this.ch = ch;
this.cs = cs;
this.meta13624 = meta13624;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13623.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13625,meta13624__$1){
var self__ = this;
var _13625__$1 = this;
return (new cljs.core.async.t_cljs$core$async13623(self__.ch,self__.cs,meta13624__$1));
}));

(cljs.core.async.t_cljs$core$async13623.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13625){
var self__ = this;
var _13625__$1 = this;
return self__.meta13624;
}));

(cljs.core.async.t_cljs$core$async13623.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13623.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async13623.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13623.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async13623.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async13623.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async13623.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta13624","meta13624",1343736036,null)], null);
}));

(cljs.core.async.t_cljs$core$async13623.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13623.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13623");

(cljs.core.async.t_cljs$core$async13623.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async13623");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13623.
 */
cljs.core.async.__GT_t_cljs$core$async13623 = (function cljs$core$async$__GT_t_cljs$core$async13623(ch,cs,meta13624){
return (new cljs.core.async.t_cljs$core$async13623(ch,cs,meta13624));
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
var m = (new cljs.core.async.t_cljs$core$async13623(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__12775__auto___15758 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_13786){
var state_val_13787 = (state_13786[(1)]);
if((state_val_13787 === (7))){
var inst_13781 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
var statearr_13796_15760 = state_13786__$1;
(statearr_13796_15760[(2)] = inst_13781);

(statearr_13796_15760[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (20))){
var inst_13684 = (state_13786[(7)]);
var inst_13696 = cljs.core.first(inst_13684);
var inst_13697 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13696,(0),null);
var inst_13698 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13696,(1),null);
var state_13786__$1 = (function (){var statearr_13797 = state_13786;
(statearr_13797[(8)] = inst_13697);

return statearr_13797;
})();
if(cljs.core.truth_(inst_13698)){
var statearr_13798_15762 = state_13786__$1;
(statearr_13798_15762[(1)] = (22));

} else {
var statearr_13799_15763 = state_13786__$1;
(statearr_13799_15763[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (27))){
var inst_13730 = (state_13786[(9)]);
var inst_13644 = (state_13786[(10)]);
var inst_13728 = (state_13786[(11)]);
var inst_13735 = (state_13786[(12)]);
var inst_13735__$1 = cljs.core._nth(inst_13728,inst_13730);
var inst_13736 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_13735__$1,inst_13644,done);
var state_13786__$1 = (function (){var statearr_13803 = state_13786;
(statearr_13803[(12)] = inst_13735__$1);

return statearr_13803;
})();
if(cljs.core.truth_(inst_13736)){
var statearr_13805_15764 = state_13786__$1;
(statearr_13805_15764[(1)] = (30));

} else {
var statearr_13806_15765 = state_13786__$1;
(statearr_13806_15765[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (1))){
var state_13786__$1 = state_13786;
var statearr_13810_15768 = state_13786__$1;
(statearr_13810_15768[(2)] = null);

(statearr_13810_15768[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (24))){
var inst_13684 = (state_13786[(7)]);
var inst_13703 = (state_13786[(2)]);
var inst_13704 = cljs.core.next(inst_13684);
var inst_13654 = inst_13704;
var inst_13655 = null;
var inst_13656 = (0);
var inst_13657 = (0);
var state_13786__$1 = (function (){var statearr_13812 = state_13786;
(statearr_13812[(13)] = inst_13655);

(statearr_13812[(14)] = inst_13656);

(statearr_13812[(15)] = inst_13657);

(statearr_13812[(16)] = inst_13703);

(statearr_13812[(17)] = inst_13654);

return statearr_13812;
})();
var statearr_13816_15771 = state_13786__$1;
(statearr_13816_15771[(2)] = null);

(statearr_13816_15771[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (39))){
var state_13786__$1 = state_13786;
var statearr_13823_15773 = state_13786__$1;
(statearr_13823_15773[(2)] = null);

(statearr_13823_15773[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (4))){
var inst_13644 = (state_13786[(10)]);
var inst_13644__$1 = (state_13786[(2)]);
var inst_13645 = (inst_13644__$1 == null);
var state_13786__$1 = (function (){var statearr_13824 = state_13786;
(statearr_13824[(10)] = inst_13644__$1);

return statearr_13824;
})();
if(cljs.core.truth_(inst_13645)){
var statearr_13825_15775 = state_13786__$1;
(statearr_13825_15775[(1)] = (5));

} else {
var statearr_13826_15776 = state_13786__$1;
(statearr_13826_15776[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (15))){
var inst_13655 = (state_13786[(13)]);
var inst_13656 = (state_13786[(14)]);
var inst_13657 = (state_13786[(15)]);
var inst_13654 = (state_13786[(17)]);
var inst_13677 = (state_13786[(2)]);
var inst_13678 = (inst_13657 + (1));
var tmp13819 = inst_13655;
var tmp13820 = inst_13656;
var tmp13821 = inst_13654;
var inst_13654__$1 = tmp13821;
var inst_13655__$1 = tmp13819;
var inst_13656__$1 = tmp13820;
var inst_13657__$1 = inst_13678;
var state_13786__$1 = (function (){var statearr_13827 = state_13786;
(statearr_13827[(13)] = inst_13655__$1);

(statearr_13827[(14)] = inst_13656__$1);

(statearr_13827[(15)] = inst_13657__$1);

(statearr_13827[(18)] = inst_13677);

(statearr_13827[(17)] = inst_13654__$1);

return statearr_13827;
})();
var statearr_13828_15782 = state_13786__$1;
(statearr_13828_15782[(2)] = null);

(statearr_13828_15782[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (21))){
var inst_13708 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
var statearr_13832_15783 = state_13786__$1;
(statearr_13832_15783[(2)] = inst_13708);

(statearr_13832_15783[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (31))){
var inst_13735 = (state_13786[(12)]);
var inst_13739 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_13735);
var state_13786__$1 = state_13786;
var statearr_13833_15786 = state_13786__$1;
(statearr_13833_15786[(2)] = inst_13739);

(statearr_13833_15786[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (32))){
var inst_13727 = (state_13786[(19)]);
var inst_13730 = (state_13786[(9)]);
var inst_13729 = (state_13786[(20)]);
var inst_13728 = (state_13786[(11)]);
var inst_13741 = (state_13786[(2)]);
var inst_13742 = (inst_13730 + (1));
var tmp13829 = inst_13727;
var tmp13830 = inst_13729;
var tmp13831 = inst_13728;
var inst_13727__$1 = tmp13829;
var inst_13728__$1 = tmp13831;
var inst_13729__$1 = tmp13830;
var inst_13730__$1 = inst_13742;
var state_13786__$1 = (function (){var statearr_13834 = state_13786;
(statearr_13834[(21)] = inst_13741);

(statearr_13834[(19)] = inst_13727__$1);

(statearr_13834[(9)] = inst_13730__$1);

(statearr_13834[(20)] = inst_13729__$1);

(statearr_13834[(11)] = inst_13728__$1);

return statearr_13834;
})();
var statearr_13835_15788 = state_13786__$1;
(statearr_13835_15788[(2)] = null);

(statearr_13835_15788[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (40))){
var inst_13754 = (state_13786[(22)]);
var inst_13758 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_13754);
var state_13786__$1 = state_13786;
var statearr_13836_15789 = state_13786__$1;
(statearr_13836_15789[(2)] = inst_13758);

(statearr_13836_15789[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (33))){
var inst_13745 = (state_13786[(23)]);
var inst_13747 = cljs.core.chunked_seq_QMARK_(inst_13745);
var state_13786__$1 = state_13786;
if(inst_13747){
var statearr_13837_15794 = state_13786__$1;
(statearr_13837_15794[(1)] = (36));

} else {
var statearr_13838_15795 = state_13786__$1;
(statearr_13838_15795[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (13))){
var inst_13667 = (state_13786[(24)]);
var inst_13674 = cljs.core.async.close_BANG_(inst_13667);
var state_13786__$1 = state_13786;
var statearr_13839_15796 = state_13786__$1;
(statearr_13839_15796[(2)] = inst_13674);

(statearr_13839_15796[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (22))){
var inst_13697 = (state_13786[(8)]);
var inst_13700 = cljs.core.async.close_BANG_(inst_13697);
var state_13786__$1 = state_13786;
var statearr_13840_15797 = state_13786__$1;
(statearr_13840_15797[(2)] = inst_13700);

(statearr_13840_15797[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (36))){
var inst_13745 = (state_13786[(23)]);
var inst_13749 = cljs.core.chunk_first(inst_13745);
var inst_13750 = cljs.core.chunk_rest(inst_13745);
var inst_13751 = cljs.core.count(inst_13749);
var inst_13727 = inst_13750;
var inst_13728 = inst_13749;
var inst_13729 = inst_13751;
var inst_13730 = (0);
var state_13786__$1 = (function (){var statearr_13841 = state_13786;
(statearr_13841[(19)] = inst_13727);

(statearr_13841[(9)] = inst_13730);

(statearr_13841[(20)] = inst_13729);

(statearr_13841[(11)] = inst_13728);

return statearr_13841;
})();
var statearr_13842_15805 = state_13786__$1;
(statearr_13842_15805[(2)] = null);

(statearr_13842_15805[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (41))){
var inst_13745 = (state_13786[(23)]);
var inst_13760 = (state_13786[(2)]);
var inst_13761 = cljs.core.next(inst_13745);
var inst_13727 = inst_13761;
var inst_13728 = null;
var inst_13729 = (0);
var inst_13730 = (0);
var state_13786__$1 = (function (){var statearr_13843 = state_13786;
(statearr_13843[(25)] = inst_13760);

(statearr_13843[(19)] = inst_13727);

(statearr_13843[(9)] = inst_13730);

(statearr_13843[(20)] = inst_13729);

(statearr_13843[(11)] = inst_13728);

return statearr_13843;
})();
var statearr_13844_15806 = state_13786__$1;
(statearr_13844_15806[(2)] = null);

(statearr_13844_15806[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (43))){
var state_13786__$1 = state_13786;
var statearr_13845_15807 = state_13786__$1;
(statearr_13845_15807[(2)] = null);

(statearr_13845_15807[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (29))){
var inst_13769 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
var statearr_13846_15808 = state_13786__$1;
(statearr_13846_15808[(2)] = inst_13769);

(statearr_13846_15808[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (44))){
var inst_13778 = (state_13786[(2)]);
var state_13786__$1 = (function (){var statearr_13849 = state_13786;
(statearr_13849[(26)] = inst_13778);

return statearr_13849;
})();
var statearr_13850_15811 = state_13786__$1;
(statearr_13850_15811[(2)] = null);

(statearr_13850_15811[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (6))){
var inst_13719 = (state_13786[(27)]);
var inst_13718 = cljs.core.deref(cs);
var inst_13719__$1 = cljs.core.keys(inst_13718);
var inst_13720 = cljs.core.count(inst_13719__$1);
var inst_13721 = cljs.core.reset_BANG_(dctr,inst_13720);
var inst_13726 = cljs.core.seq(inst_13719__$1);
var inst_13727 = inst_13726;
var inst_13728 = null;
var inst_13729 = (0);
var inst_13730 = (0);
var state_13786__$1 = (function (){var statearr_13851 = state_13786;
(statearr_13851[(27)] = inst_13719__$1);

(statearr_13851[(28)] = inst_13721);

(statearr_13851[(19)] = inst_13727);

(statearr_13851[(9)] = inst_13730);

(statearr_13851[(20)] = inst_13729);

(statearr_13851[(11)] = inst_13728);

return statearr_13851;
})();
var statearr_13852_15813 = state_13786__$1;
(statearr_13852_15813[(2)] = null);

(statearr_13852_15813[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (28))){
var inst_13745 = (state_13786[(23)]);
var inst_13727 = (state_13786[(19)]);
var inst_13745__$1 = cljs.core.seq(inst_13727);
var state_13786__$1 = (function (){var statearr_13857 = state_13786;
(statearr_13857[(23)] = inst_13745__$1);

return statearr_13857;
})();
if(inst_13745__$1){
var statearr_13858_15815 = state_13786__$1;
(statearr_13858_15815[(1)] = (33));

} else {
var statearr_13859_15816 = state_13786__$1;
(statearr_13859_15816[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (25))){
var inst_13730 = (state_13786[(9)]);
var inst_13729 = (state_13786[(20)]);
var inst_13732 = (inst_13730 < inst_13729);
var inst_13733 = inst_13732;
var state_13786__$1 = state_13786;
if(cljs.core.truth_(inst_13733)){
var statearr_13860_15821 = state_13786__$1;
(statearr_13860_15821[(1)] = (27));

} else {
var statearr_13861_15827 = state_13786__$1;
(statearr_13861_15827[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (34))){
var state_13786__$1 = state_13786;
var statearr_13863_15831 = state_13786__$1;
(statearr_13863_15831[(2)] = null);

(statearr_13863_15831[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (17))){
var state_13786__$1 = state_13786;
var statearr_13864_15836 = state_13786__$1;
(statearr_13864_15836[(2)] = null);

(statearr_13864_15836[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (3))){
var inst_13783 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13786__$1,inst_13783);
} else {
if((state_val_13787 === (12))){
var inst_13714 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
var statearr_13865_15837 = state_13786__$1;
(statearr_13865_15837[(2)] = inst_13714);

(statearr_13865_15837[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (2))){
var state_13786__$1 = state_13786;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13786__$1,(4),ch);
} else {
if((state_val_13787 === (23))){
var state_13786__$1 = state_13786;
var statearr_13870_15838 = state_13786__$1;
(statearr_13870_15838[(2)] = null);

(statearr_13870_15838[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (35))){
var inst_13767 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
var statearr_13871_15844 = state_13786__$1;
(statearr_13871_15844[(2)] = inst_13767);

(statearr_13871_15844[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (19))){
var inst_13684 = (state_13786[(7)]);
var inst_13688 = cljs.core.chunk_first(inst_13684);
var inst_13689 = cljs.core.chunk_rest(inst_13684);
var inst_13690 = cljs.core.count(inst_13688);
var inst_13654 = inst_13689;
var inst_13655 = inst_13688;
var inst_13656 = inst_13690;
var inst_13657 = (0);
var state_13786__$1 = (function (){var statearr_13872 = state_13786;
(statearr_13872[(13)] = inst_13655);

(statearr_13872[(14)] = inst_13656);

(statearr_13872[(15)] = inst_13657);

(statearr_13872[(17)] = inst_13654);

return statearr_13872;
})();
var statearr_13874_15846 = state_13786__$1;
(statearr_13874_15846[(2)] = null);

(statearr_13874_15846[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (11))){
var inst_13684 = (state_13786[(7)]);
var inst_13654 = (state_13786[(17)]);
var inst_13684__$1 = cljs.core.seq(inst_13654);
var state_13786__$1 = (function (){var statearr_13875 = state_13786;
(statearr_13875[(7)] = inst_13684__$1);

return statearr_13875;
})();
if(inst_13684__$1){
var statearr_13876_15852 = state_13786__$1;
(statearr_13876_15852[(1)] = (16));

} else {
var statearr_13877_15856 = state_13786__$1;
(statearr_13877_15856[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (9))){
var inst_13716 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
var statearr_13878_15857 = state_13786__$1;
(statearr_13878_15857[(2)] = inst_13716);

(statearr_13878_15857[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (5))){
var inst_13652 = cljs.core.deref(cs);
var inst_13653 = cljs.core.seq(inst_13652);
var inst_13654 = inst_13653;
var inst_13655 = null;
var inst_13656 = (0);
var inst_13657 = (0);
var state_13786__$1 = (function (){var statearr_13880 = state_13786;
(statearr_13880[(13)] = inst_13655);

(statearr_13880[(14)] = inst_13656);

(statearr_13880[(15)] = inst_13657);

(statearr_13880[(17)] = inst_13654);

return statearr_13880;
})();
var statearr_13882_15858 = state_13786__$1;
(statearr_13882_15858[(2)] = null);

(statearr_13882_15858[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (14))){
var state_13786__$1 = state_13786;
var statearr_13883_15863 = state_13786__$1;
(statearr_13883_15863[(2)] = null);

(statearr_13883_15863[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (45))){
var inst_13775 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
var statearr_13884_15864 = state_13786__$1;
(statearr_13884_15864[(2)] = inst_13775);

(statearr_13884_15864[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (26))){
var inst_13719 = (state_13786[(27)]);
var inst_13771 = (state_13786[(2)]);
var inst_13772 = cljs.core.seq(inst_13719);
var state_13786__$1 = (function (){var statearr_13885 = state_13786;
(statearr_13885[(29)] = inst_13771);

return statearr_13885;
})();
if(inst_13772){
var statearr_13886_15865 = state_13786__$1;
(statearr_13886_15865[(1)] = (42));

} else {
var statearr_13887_15866 = state_13786__$1;
(statearr_13887_15866[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (16))){
var inst_13684 = (state_13786[(7)]);
var inst_13686 = cljs.core.chunked_seq_QMARK_(inst_13684);
var state_13786__$1 = state_13786;
if(inst_13686){
var statearr_13888_15867 = state_13786__$1;
(statearr_13888_15867[(1)] = (19));

} else {
var statearr_13889_15868 = state_13786__$1;
(statearr_13889_15868[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (38))){
var inst_13764 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
var statearr_13890_15869 = state_13786__$1;
(statearr_13890_15869[(2)] = inst_13764);

(statearr_13890_15869[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (30))){
var state_13786__$1 = state_13786;
var statearr_13895_15874 = state_13786__$1;
(statearr_13895_15874[(2)] = null);

(statearr_13895_15874[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (10))){
var inst_13655 = (state_13786[(13)]);
var inst_13657 = (state_13786[(15)]);
var inst_13666 = cljs.core._nth(inst_13655,inst_13657);
var inst_13667 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13666,(0),null);
var inst_13669 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13666,(1),null);
var state_13786__$1 = (function (){var statearr_13900 = state_13786;
(statearr_13900[(24)] = inst_13667);

return statearr_13900;
})();
if(cljs.core.truth_(inst_13669)){
var statearr_13901_15876 = state_13786__$1;
(statearr_13901_15876[(1)] = (13));

} else {
var statearr_13902_15880 = state_13786__$1;
(statearr_13902_15880[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (18))){
var inst_13712 = (state_13786[(2)]);
var state_13786__$1 = state_13786;
var statearr_13904_15885 = state_13786__$1;
(statearr_13904_15885[(2)] = inst_13712);

(statearr_13904_15885[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (42))){
var state_13786__$1 = state_13786;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13786__$1,(45),dchan);
} else {
if((state_val_13787 === (37))){
var inst_13745 = (state_13786[(23)]);
var inst_13644 = (state_13786[(10)]);
var inst_13754 = (state_13786[(22)]);
var inst_13754__$1 = cljs.core.first(inst_13745);
var inst_13755 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_13754__$1,inst_13644,done);
var state_13786__$1 = (function (){var statearr_13905 = state_13786;
(statearr_13905[(22)] = inst_13754__$1);

return statearr_13905;
})();
if(cljs.core.truth_(inst_13755)){
var statearr_13915_15903 = state_13786__$1;
(statearr_13915_15903[(1)] = (39));

} else {
var statearr_13917_15904 = state_13786__$1;
(statearr_13917_15904[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13787 === (8))){
var inst_13656 = (state_13786[(14)]);
var inst_13657 = (state_13786[(15)]);
var inst_13660 = (inst_13657 < inst_13656);
var inst_13661 = inst_13660;
var state_13786__$1 = state_13786;
if(cljs.core.truth_(inst_13661)){
var statearr_13918_15905 = state_13786__$1;
(statearr_13918_15905[(1)] = (10));

} else {
var statearr_13919_15906 = state_13786__$1;
(statearr_13919_15906[(1)] = (11));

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
var cljs$core$async$mult_$_state_machine__11857__auto__ = null;
var cljs$core$async$mult_$_state_machine__11857__auto____0 = (function (){
var statearr_13924 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13924[(0)] = cljs$core$async$mult_$_state_machine__11857__auto__);

(statearr_13924[(1)] = (1));

return statearr_13924;
});
var cljs$core$async$mult_$_state_machine__11857__auto____1 = (function (state_13786){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_13786);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e13929){var ex__11860__auto__ = e13929;
var statearr_13930_15907 = state_13786;
(statearr_13930_15907[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_13786[(4)]))){
var statearr_13931_15908 = state_13786;
(statearr_13931_15908[(1)] = cljs.core.first((state_13786[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15913 = state_13786;
state_13786 = G__15913;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__11857__auto__ = function(state_13786){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__11857__auto____1.call(this,state_13786);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__11857__auto____0;
cljs$core$async$mult_$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__11857__auto____1;
return cljs$core$async$mult_$_state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_13933 = f__12776__auto__();
(statearr_13933[(6)] = c__12775__auto___15758);

return statearr_13933;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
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
var G__13935 = arguments.length;
switch (G__13935) {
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

var cljs$core$async$Mix$admix_STAR_$dyn_15919 = (function (m,ch){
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
return cljs$core$async$Mix$admix_STAR_$dyn_15919(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_15942 = (function (m,ch){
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
return cljs$core$async$Mix$unmix_STAR_$dyn_15942(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_15952 = (function (m){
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
return cljs$core$async$Mix$unmix_all_STAR_$dyn_15952(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_15977 = (function (m,state_map){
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
return cljs$core$async$Mix$toggle_STAR_$dyn_15977(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_15979 = (function (m,mode){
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
return cljs$core$async$Mix$solo_mode_STAR_$dyn_15979(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___15984 = arguments.length;
var i__5727__auto___15989 = (0);
while(true){
if((i__5727__auto___15989 < len__5726__auto___15984)){
args__5732__auto__.push((arguments[i__5727__auto___15989]));

var G__15993 = (i__5727__auto___15989 + (1));
i__5727__auto___15989 = G__15993;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__13994){
var map__13995 = p__13994;
var map__13995__$1 = cljs.core.__destructure_map(map__13995);
var opts = map__13995__$1;
var statearr_13996_16002 = state;
(statearr_13996_16002[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_14001_16003 = state;
(statearr_14001_16003[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_14005_16005 = state;
(statearr_14005_16005[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq13982){
var G__13983 = cljs.core.first(seq13982);
var seq13982__$1 = cljs.core.next(seq13982);
var G__13984 = cljs.core.first(seq13982__$1);
var seq13982__$2 = cljs.core.next(seq13982__$1);
var G__13985 = cljs.core.first(seq13982__$2);
var seq13982__$3 = cljs.core.next(seq13982__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__13983,G__13984,G__13985,seq13982__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14022 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta14023){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta14023 = meta14023;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14024,meta14023__$1){
var self__ = this;
var _14024__$1 = this;
return (new cljs.core.async.t_cljs$core$async14022(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta14023__$1));
}));

(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14024){
var self__ = this;
var _14024__$1 = this;
return self__.meta14023;
}));

(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14022.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async14022.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta14023","meta14023",1615531633,null)], null);
}));

(cljs.core.async.t_cljs$core$async14022.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14022.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14022");

(cljs.core.async.t_cljs$core$async14022.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14022");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14022.
 */
cljs.core.async.__GT_t_cljs$core$async14022 = (function cljs$core$async$__GT_t_cljs$core$async14022(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta14023){
return (new cljs.core.async.t_cljs$core$async14022(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta14023));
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
var m = (new cljs.core.async.t_cljs$core$async14022(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__12775__auto___16079 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_14094){
var state_val_14095 = (state_14094[(1)]);
if((state_val_14095 === (7))){
var inst_14054 = (state_14094[(2)]);
var state_14094__$1 = state_14094;
if(cljs.core.truth_(inst_14054)){
var statearr_14096_16094 = state_14094__$1;
(statearr_14096_16094[(1)] = (8));

} else {
var statearr_14097_16095 = state_14094__$1;
(statearr_14097_16095[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (20))){
var inst_14047 = (state_14094[(7)]);
var state_14094__$1 = state_14094;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14094__$1,(23),out,inst_14047);
} else {
if((state_val_14095 === (1))){
var inst_14030 = calc_state();
var inst_14031 = cljs.core.__destructure_map(inst_14030);
var inst_14032 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14031,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_14033 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14031,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_14034 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14031,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_14035 = inst_14030;
var state_14094__$1 = (function (){var statearr_14098 = state_14094;
(statearr_14098[(8)] = inst_14035);

(statearr_14098[(9)] = inst_14034);

(statearr_14098[(10)] = inst_14032);

(statearr_14098[(11)] = inst_14033);

return statearr_14098;
})();
var statearr_14102_16110 = state_14094__$1;
(statearr_14102_16110[(2)] = null);

(statearr_14102_16110[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (24))){
var inst_14038 = (state_14094[(12)]);
var inst_14035 = inst_14038;
var state_14094__$1 = (function (){var statearr_14103 = state_14094;
(statearr_14103[(8)] = inst_14035);

return statearr_14103;
})();
var statearr_14104_16111 = state_14094__$1;
(statearr_14104_16111[(2)] = null);

(statearr_14104_16111[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (4))){
var inst_14049 = (state_14094[(13)]);
var inst_14047 = (state_14094[(7)]);
var inst_14046 = (state_14094[(2)]);
var inst_14047__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14046,(0),null);
var inst_14048 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14046,(1),null);
var inst_14049__$1 = (inst_14047__$1 == null);
var state_14094__$1 = (function (){var statearr_14105 = state_14094;
(statearr_14105[(13)] = inst_14049__$1);

(statearr_14105[(14)] = inst_14048);

(statearr_14105[(7)] = inst_14047__$1);

return statearr_14105;
})();
if(cljs.core.truth_(inst_14049__$1)){
var statearr_14106_16117 = state_14094__$1;
(statearr_14106_16117[(1)] = (5));

} else {
var statearr_14107_16118 = state_14094__$1;
(statearr_14107_16118[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (15))){
var inst_14068 = (state_14094[(15)]);
var inst_14039 = (state_14094[(16)]);
var inst_14068__$1 = cljs.core.empty_QMARK_(inst_14039);
var state_14094__$1 = (function (){var statearr_14108 = state_14094;
(statearr_14108[(15)] = inst_14068__$1);

return statearr_14108;
})();
if(inst_14068__$1){
var statearr_14109_16120 = state_14094__$1;
(statearr_14109_16120[(1)] = (17));

} else {
var statearr_14110_16121 = state_14094__$1;
(statearr_14110_16121[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (21))){
var inst_14038 = (state_14094[(12)]);
var inst_14035 = inst_14038;
var state_14094__$1 = (function (){var statearr_14111 = state_14094;
(statearr_14111[(8)] = inst_14035);

return statearr_14111;
})();
var statearr_14112_16122 = state_14094__$1;
(statearr_14112_16122[(2)] = null);

(statearr_14112_16122[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (13))){
var inst_14061 = (state_14094[(2)]);
var inst_14062 = calc_state();
var inst_14035 = inst_14062;
var state_14094__$1 = (function (){var statearr_14115 = state_14094;
(statearr_14115[(8)] = inst_14035);

(statearr_14115[(17)] = inst_14061);

return statearr_14115;
})();
var statearr_14116_16123 = state_14094__$1;
(statearr_14116_16123[(2)] = null);

(statearr_14116_16123[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (22))){
var inst_14088 = (state_14094[(2)]);
var state_14094__$1 = state_14094;
var statearr_14117_16124 = state_14094__$1;
(statearr_14117_16124[(2)] = inst_14088);

(statearr_14117_16124[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (6))){
var inst_14048 = (state_14094[(14)]);
var inst_14052 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_14048,change);
var state_14094__$1 = state_14094;
var statearr_14118_16129 = state_14094__$1;
(statearr_14118_16129[(2)] = inst_14052);

(statearr_14118_16129[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (25))){
var state_14094__$1 = state_14094;
var statearr_14119_16130 = state_14094__$1;
(statearr_14119_16130[(2)] = null);

(statearr_14119_16130[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (17))){
var inst_14040 = (state_14094[(18)]);
var inst_14048 = (state_14094[(14)]);
var inst_14070 = (inst_14040.cljs$core$IFn$_invoke$arity$1 ? inst_14040.cljs$core$IFn$_invoke$arity$1(inst_14048) : inst_14040.call(null,inst_14048));
var inst_14071 = cljs.core.not(inst_14070);
var state_14094__$1 = state_14094;
var statearr_14121_16131 = state_14094__$1;
(statearr_14121_16131[(2)] = inst_14071);

(statearr_14121_16131[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (3))){
var inst_14092 = (state_14094[(2)]);
var state_14094__$1 = state_14094;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14094__$1,inst_14092);
} else {
if((state_val_14095 === (12))){
var state_14094__$1 = state_14094;
var statearr_14123_16134 = state_14094__$1;
(statearr_14123_16134[(2)] = null);

(statearr_14123_16134[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (2))){
var inst_14038 = (state_14094[(12)]);
var inst_14035 = (state_14094[(8)]);
var inst_14038__$1 = cljs.core.__destructure_map(inst_14035);
var inst_14039 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14038__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_14040 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14038__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_14041 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14038__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_14094__$1 = (function (){var statearr_14126 = state_14094;
(statearr_14126[(12)] = inst_14038__$1);

(statearr_14126[(18)] = inst_14040);

(statearr_14126[(16)] = inst_14039);

return statearr_14126;
})();
return cljs.core.async.ioc_alts_BANG_(state_14094__$1,(4),inst_14041);
} else {
if((state_val_14095 === (23))){
var inst_14079 = (state_14094[(2)]);
var state_14094__$1 = state_14094;
if(cljs.core.truth_(inst_14079)){
var statearr_14129_16157 = state_14094__$1;
(statearr_14129_16157[(1)] = (24));

} else {
var statearr_14130_16158 = state_14094__$1;
(statearr_14130_16158[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (19))){
var inst_14074 = (state_14094[(2)]);
var state_14094__$1 = state_14094;
var statearr_14131_16160 = state_14094__$1;
(statearr_14131_16160[(2)] = inst_14074);

(statearr_14131_16160[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (11))){
var inst_14048 = (state_14094[(14)]);
var inst_14058 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_14048);
var state_14094__$1 = state_14094;
var statearr_14132_16161 = state_14094__$1;
(statearr_14132_16161[(2)] = inst_14058);

(statearr_14132_16161[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (9))){
var inst_14039 = (state_14094[(16)]);
var inst_14048 = (state_14094[(14)]);
var inst_14065 = (state_14094[(19)]);
var inst_14065__$1 = (inst_14039.cljs$core$IFn$_invoke$arity$1 ? inst_14039.cljs$core$IFn$_invoke$arity$1(inst_14048) : inst_14039.call(null,inst_14048));
var state_14094__$1 = (function (){var statearr_14133 = state_14094;
(statearr_14133[(19)] = inst_14065__$1);

return statearr_14133;
})();
if(cljs.core.truth_(inst_14065__$1)){
var statearr_14134_16162 = state_14094__$1;
(statearr_14134_16162[(1)] = (14));

} else {
var statearr_14135_16163 = state_14094__$1;
(statearr_14135_16163[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (5))){
var inst_14049 = (state_14094[(13)]);
var state_14094__$1 = state_14094;
var statearr_14138_16170 = state_14094__$1;
(statearr_14138_16170[(2)] = inst_14049);

(statearr_14138_16170[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (14))){
var inst_14065 = (state_14094[(19)]);
var state_14094__$1 = state_14094;
var statearr_14139_16181 = state_14094__$1;
(statearr_14139_16181[(2)] = inst_14065);

(statearr_14139_16181[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (26))){
var inst_14084 = (state_14094[(2)]);
var state_14094__$1 = state_14094;
var statearr_14140_16188 = state_14094__$1;
(statearr_14140_16188[(2)] = inst_14084);

(statearr_14140_16188[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (16))){
var inst_14076 = (state_14094[(2)]);
var state_14094__$1 = state_14094;
if(cljs.core.truth_(inst_14076)){
var statearr_14141_16195 = state_14094__$1;
(statearr_14141_16195[(1)] = (20));

} else {
var statearr_14142_16197 = state_14094__$1;
(statearr_14142_16197[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (10))){
var inst_14090 = (state_14094[(2)]);
var state_14094__$1 = state_14094;
var statearr_14143_16204 = state_14094__$1;
(statearr_14143_16204[(2)] = inst_14090);

(statearr_14143_16204[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (18))){
var inst_14068 = (state_14094[(15)]);
var state_14094__$1 = state_14094;
var statearr_14168_16211 = state_14094__$1;
(statearr_14168_16211[(2)] = inst_14068);

(statearr_14168_16211[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14095 === (8))){
var inst_14047 = (state_14094[(7)]);
var inst_14056 = (inst_14047 == null);
var state_14094__$1 = state_14094;
if(cljs.core.truth_(inst_14056)){
var statearr_14169_16212 = state_14094__$1;
(statearr_14169_16212[(1)] = (11));

} else {
var statearr_14170_16217 = state_14094__$1;
(statearr_14170_16217[(1)] = (12));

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
var cljs$core$async$mix_$_state_machine__11857__auto__ = null;
var cljs$core$async$mix_$_state_machine__11857__auto____0 = (function (){
var statearr_14173 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14173[(0)] = cljs$core$async$mix_$_state_machine__11857__auto__);

(statearr_14173[(1)] = (1));

return statearr_14173;
});
var cljs$core$async$mix_$_state_machine__11857__auto____1 = (function (state_14094){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_14094);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e14174){var ex__11860__auto__ = e14174;
var statearr_14175_16220 = state_14094;
(statearr_14175_16220[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_14094[(4)]))){
var statearr_14176_16221 = state_14094;
(statearr_14176_16221[(1)] = cljs.core.first((state_14094[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16226 = state_14094;
state_14094 = G__16226;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__11857__auto__ = function(state_14094){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__11857__auto____1.call(this,state_14094);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__11857__auto____0;
cljs$core$async$mix_$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__11857__auto____1;
return cljs$core$async$mix_$_state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_14181 = f__12776__auto__();
(statearr_14181[(6)] = c__12775__auto___16079);

return statearr_14181;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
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

var cljs$core$async$Pub$sub_STAR_$dyn_16246 = (function (p,v,ch,close_QMARK_){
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
return cljs$core$async$Pub$sub_STAR_$dyn_16246(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_16247 = (function (p,v,ch){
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
return cljs$core$async$Pub$unsub_STAR_$dyn_16247(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_16257 = (function() {
var G__16258 = null;
var G__16258__1 = (function (p){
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
var G__16258__2 = (function (p,v){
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
G__16258 = function(p,v){
switch(arguments.length){
case 1:
return G__16258__1.call(this,p);
case 2:
return G__16258__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__16258.cljs$core$IFn$_invoke$arity$1 = G__16258__1;
G__16258.cljs$core$IFn$_invoke$arity$2 = G__16258__2;
return G__16258;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__14216 = arguments.length;
switch (G__14216) {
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
return cljs$core$async$Pub$unsub_all_STAR_$dyn_16257(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_16257(p,v);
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
cljs.core.async.t_cljs$core$async14242 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta14243){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta14243 = meta14243;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14242.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14244,meta14243__$1){
var self__ = this;
var _14244__$1 = this;
return (new cljs.core.async.t_cljs$core$async14242(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta14243__$1));
}));

(cljs.core.async.t_cljs$core$async14242.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14244){
var self__ = this;
var _14244__$1 = this;
return self__.meta14243;
}));

(cljs.core.async.t_cljs$core$async14242.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14242.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async14242.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14242.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async14242.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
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

(cljs.core.async.t_cljs$core$async14242.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async14242.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async14242.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta14243","meta14243",-1746669448,null)], null);
}));

(cljs.core.async.t_cljs$core$async14242.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14242.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14242");

(cljs.core.async.t_cljs$core$async14242.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14242");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14242.
 */
cljs.core.async.__GT_t_cljs$core$async14242 = (function cljs$core$async$__GT_t_cljs$core$async14242(ch,topic_fn,buf_fn,mults,ensure_mult,meta14243){
return (new cljs.core.async.t_cljs$core$async14242(ch,topic_fn,buf_fn,mults,ensure_mult,meta14243));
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
var G__14239 = arguments.length;
switch (G__14239) {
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
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__14233_SHARP_){
if(cljs.core.truth_((p1__14233_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__14233_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__14233_SHARP_.call(null,topic)))){
return p1__14233_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__14233_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async14242(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__12775__auto___16293 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_14337){
var state_val_14338 = (state_14337[(1)]);
if((state_val_14338 === (7))){
var inst_14332 = (state_14337[(2)]);
var state_14337__$1 = state_14337;
var statearr_14340_16294 = state_14337__$1;
(statearr_14340_16294[(2)] = inst_14332);

(statearr_14340_16294[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (20))){
var state_14337__$1 = state_14337;
var statearr_14341_16295 = state_14337__$1;
(statearr_14341_16295[(2)] = null);

(statearr_14341_16295[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (1))){
var state_14337__$1 = state_14337;
var statearr_14342_16300 = state_14337__$1;
(statearr_14342_16300[(2)] = null);

(statearr_14342_16300[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (24))){
var inst_14315 = (state_14337[(7)]);
var inst_14324 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_14315);
var state_14337__$1 = state_14337;
var statearr_14343_16302 = state_14337__$1;
(statearr_14343_16302[(2)] = inst_14324);

(statearr_14343_16302[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (4))){
var inst_14258 = (state_14337[(8)]);
var inst_14258__$1 = (state_14337[(2)]);
var inst_14259 = (inst_14258__$1 == null);
var state_14337__$1 = (function (){var statearr_14344 = state_14337;
(statearr_14344[(8)] = inst_14258__$1);

return statearr_14344;
})();
if(cljs.core.truth_(inst_14259)){
var statearr_14345_16303 = state_14337__$1;
(statearr_14345_16303[(1)] = (5));

} else {
var statearr_14346_16304 = state_14337__$1;
(statearr_14346_16304[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (15))){
var inst_14309 = (state_14337[(2)]);
var state_14337__$1 = state_14337;
var statearr_14347_16305 = state_14337__$1;
(statearr_14347_16305[(2)] = inst_14309);

(statearr_14347_16305[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (21))){
var inst_14329 = (state_14337[(2)]);
var state_14337__$1 = (function (){var statearr_14348 = state_14337;
(statearr_14348[(9)] = inst_14329);

return statearr_14348;
})();
var statearr_14349_16307 = state_14337__$1;
(statearr_14349_16307[(2)] = null);

(statearr_14349_16307[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (13))){
var inst_14289 = (state_14337[(10)]);
var inst_14291 = cljs.core.chunked_seq_QMARK_(inst_14289);
var state_14337__$1 = state_14337;
if(inst_14291){
var statearr_14350_16312 = state_14337__$1;
(statearr_14350_16312[(1)] = (16));

} else {
var statearr_14351_16313 = state_14337__$1;
(statearr_14351_16313[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (22))){
var inst_14321 = (state_14337[(2)]);
var state_14337__$1 = state_14337;
if(cljs.core.truth_(inst_14321)){
var statearr_14352_16318 = state_14337__$1;
(statearr_14352_16318[(1)] = (23));

} else {
var statearr_14353_16319 = state_14337__$1;
(statearr_14353_16319[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (6))){
var inst_14258 = (state_14337[(8)]);
var inst_14317 = (state_14337[(11)]);
var inst_14315 = (state_14337[(7)]);
var inst_14315__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_14258) : topic_fn.call(null,inst_14258));
var inst_14316 = cljs.core.deref(mults);
var inst_14317__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14316,inst_14315__$1);
var state_14337__$1 = (function (){var statearr_14356 = state_14337;
(statearr_14356[(11)] = inst_14317__$1);

(statearr_14356[(7)] = inst_14315__$1);

return statearr_14356;
})();
if(cljs.core.truth_(inst_14317__$1)){
var statearr_14358_16324 = state_14337__$1;
(statearr_14358_16324[(1)] = (19));

} else {
var statearr_14359_16325 = state_14337__$1;
(statearr_14359_16325[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (25))){
var inst_14326 = (state_14337[(2)]);
var state_14337__$1 = state_14337;
var statearr_14363_16327 = state_14337__$1;
(statearr_14363_16327[(2)] = inst_14326);

(statearr_14363_16327[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (17))){
var inst_14289 = (state_14337[(10)]);
var inst_14300 = cljs.core.first(inst_14289);
var inst_14301 = cljs.core.async.muxch_STAR_(inst_14300);
var inst_14302 = cljs.core.async.close_BANG_(inst_14301);
var inst_14303 = cljs.core.next(inst_14289);
var inst_14272 = inst_14303;
var inst_14273 = null;
var inst_14274 = (0);
var inst_14275 = (0);
var state_14337__$1 = (function (){var statearr_14364 = state_14337;
(statearr_14364[(12)] = inst_14273);

(statearr_14364[(13)] = inst_14272);

(statearr_14364[(14)] = inst_14275);

(statearr_14364[(15)] = inst_14302);

(statearr_14364[(16)] = inst_14274);

return statearr_14364;
})();
var statearr_14365_16328 = state_14337__$1;
(statearr_14365_16328[(2)] = null);

(statearr_14365_16328[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (3))){
var inst_14334 = (state_14337[(2)]);
var state_14337__$1 = state_14337;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14337__$1,inst_14334);
} else {
if((state_val_14338 === (12))){
var inst_14311 = (state_14337[(2)]);
var state_14337__$1 = state_14337;
var statearr_14367_16333 = state_14337__$1;
(statearr_14367_16333[(2)] = inst_14311);

(statearr_14367_16333[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (2))){
var state_14337__$1 = state_14337;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14337__$1,(4),ch);
} else {
if((state_val_14338 === (23))){
var state_14337__$1 = state_14337;
var statearr_14368_16334 = state_14337__$1;
(statearr_14368_16334[(2)] = null);

(statearr_14368_16334[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (19))){
var inst_14258 = (state_14337[(8)]);
var inst_14317 = (state_14337[(11)]);
var inst_14319 = cljs.core.async.muxch_STAR_(inst_14317);
var state_14337__$1 = state_14337;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14337__$1,(22),inst_14319,inst_14258);
} else {
if((state_val_14338 === (11))){
var inst_14272 = (state_14337[(13)]);
var inst_14289 = (state_14337[(10)]);
var inst_14289__$1 = cljs.core.seq(inst_14272);
var state_14337__$1 = (function (){var statearr_14373 = state_14337;
(statearr_14373[(10)] = inst_14289__$1);

return statearr_14373;
})();
if(inst_14289__$1){
var statearr_14374_16336 = state_14337__$1;
(statearr_14374_16336[(1)] = (13));

} else {
var statearr_14375_16337 = state_14337__$1;
(statearr_14375_16337[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (9))){
var inst_14313 = (state_14337[(2)]);
var state_14337__$1 = state_14337;
var statearr_14377_16341 = state_14337__$1;
(statearr_14377_16341[(2)] = inst_14313);

(statearr_14377_16341[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (5))){
var inst_14268 = cljs.core.deref(mults);
var inst_14269 = cljs.core.vals(inst_14268);
var inst_14270 = cljs.core.seq(inst_14269);
var inst_14272 = inst_14270;
var inst_14273 = null;
var inst_14274 = (0);
var inst_14275 = (0);
var state_14337__$1 = (function (){var statearr_14378 = state_14337;
(statearr_14378[(12)] = inst_14273);

(statearr_14378[(13)] = inst_14272);

(statearr_14378[(14)] = inst_14275);

(statearr_14378[(16)] = inst_14274);

return statearr_14378;
})();
var statearr_14379_16342 = state_14337__$1;
(statearr_14379_16342[(2)] = null);

(statearr_14379_16342[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (14))){
var state_14337__$1 = state_14337;
var statearr_14383_16344 = state_14337__$1;
(statearr_14383_16344[(2)] = null);

(statearr_14383_16344[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (16))){
var inst_14289 = (state_14337[(10)]);
var inst_14293 = cljs.core.chunk_first(inst_14289);
var inst_14294 = cljs.core.chunk_rest(inst_14289);
var inst_14295 = cljs.core.count(inst_14293);
var inst_14272 = inst_14294;
var inst_14273 = inst_14293;
var inst_14274 = inst_14295;
var inst_14275 = (0);
var state_14337__$1 = (function (){var statearr_14384 = state_14337;
(statearr_14384[(12)] = inst_14273);

(statearr_14384[(13)] = inst_14272);

(statearr_14384[(14)] = inst_14275);

(statearr_14384[(16)] = inst_14274);

return statearr_14384;
})();
var statearr_14385_16347 = state_14337__$1;
(statearr_14385_16347[(2)] = null);

(statearr_14385_16347[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (10))){
var inst_14273 = (state_14337[(12)]);
var inst_14272 = (state_14337[(13)]);
var inst_14275 = (state_14337[(14)]);
var inst_14274 = (state_14337[(16)]);
var inst_14283 = cljs.core._nth(inst_14273,inst_14275);
var inst_14284 = cljs.core.async.muxch_STAR_(inst_14283);
var inst_14285 = cljs.core.async.close_BANG_(inst_14284);
var inst_14286 = (inst_14275 + (1));
var tmp14380 = inst_14273;
var tmp14381 = inst_14272;
var tmp14382 = inst_14274;
var inst_14272__$1 = tmp14381;
var inst_14273__$1 = tmp14380;
var inst_14274__$1 = tmp14382;
var inst_14275__$1 = inst_14286;
var state_14337__$1 = (function (){var statearr_14386 = state_14337;
(statearr_14386[(12)] = inst_14273__$1);

(statearr_14386[(13)] = inst_14272__$1);

(statearr_14386[(14)] = inst_14275__$1);

(statearr_14386[(17)] = inst_14285);

(statearr_14386[(16)] = inst_14274__$1);

return statearr_14386;
})();
var statearr_14387_16353 = state_14337__$1;
(statearr_14387_16353[(2)] = null);

(statearr_14387_16353[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (18))){
var inst_14306 = (state_14337[(2)]);
var state_14337__$1 = state_14337;
var statearr_14388_16355 = state_14337__$1;
(statearr_14388_16355[(2)] = inst_14306);

(statearr_14388_16355[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14338 === (8))){
var inst_14275 = (state_14337[(14)]);
var inst_14274 = (state_14337[(16)]);
var inst_14280 = (inst_14275 < inst_14274);
var inst_14281 = inst_14280;
var state_14337__$1 = state_14337;
if(cljs.core.truth_(inst_14281)){
var statearr_14392_16360 = state_14337__$1;
(statearr_14392_16360[(1)] = (10));

} else {
var statearr_14393_16361 = state_14337__$1;
(statearr_14393_16361[(1)] = (11));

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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_14394 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14394[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_14394[(1)] = (1));

return statearr_14394;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_14337){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_14337);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e14397){var ex__11860__auto__ = e14397;
var statearr_14398_16366 = state_14337;
(statearr_14398_16366[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_14337[(4)]))){
var statearr_14399_16371 = state_14337;
(statearr_14399_16371[(1)] = cljs.core.first((state_14337[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16373 = state_14337;
state_14337 = G__16373;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_14337){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_14337);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_14400 = f__12776__auto__();
(statearr_14400[(6)] = c__12775__auto___16293);

return statearr_14400;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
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
var G__14412 = arguments.length;
switch (G__14412) {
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
var G__14423 = arguments.length;
switch (G__14423) {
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
var G__14428 = arguments.length;
switch (G__14428) {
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
var c__12775__auto___16378 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_14476){
var state_val_14477 = (state_14476[(1)]);
if((state_val_14477 === (7))){
var state_14476__$1 = state_14476;
var statearr_14485_16379 = state_14476__$1;
(statearr_14485_16379[(2)] = null);

(statearr_14485_16379[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (1))){
var state_14476__$1 = state_14476;
var statearr_14486_16383 = state_14476__$1;
(statearr_14486_16383[(2)] = null);

(statearr_14486_16383[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (4))){
var inst_14432 = (state_14476[(7)]);
var inst_14431 = (state_14476[(8)]);
var inst_14434 = (inst_14432 < inst_14431);
var state_14476__$1 = state_14476;
if(cljs.core.truth_(inst_14434)){
var statearr_14487_16384 = state_14476__$1;
(statearr_14487_16384[(1)] = (6));

} else {
var statearr_14488_16385 = state_14476__$1;
(statearr_14488_16385[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (15))){
var inst_14461 = (state_14476[(9)]);
var inst_14466 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_14461);
var state_14476__$1 = state_14476;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14476__$1,(17),out,inst_14466);
} else {
if((state_val_14477 === (13))){
var inst_14461 = (state_14476[(9)]);
var inst_14461__$1 = (state_14476[(2)]);
var inst_14462 = cljs.core.some(cljs.core.nil_QMARK_,inst_14461__$1);
var state_14476__$1 = (function (){var statearr_14489 = state_14476;
(statearr_14489[(9)] = inst_14461__$1);

return statearr_14489;
})();
if(cljs.core.truth_(inst_14462)){
var statearr_14491_16387 = state_14476__$1;
(statearr_14491_16387[(1)] = (14));

} else {
var statearr_14492_16388 = state_14476__$1;
(statearr_14492_16388[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (6))){
var state_14476__$1 = state_14476;
var statearr_14493_16393 = state_14476__$1;
(statearr_14493_16393[(2)] = null);

(statearr_14493_16393[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (17))){
var inst_14469 = (state_14476[(2)]);
var state_14476__$1 = (function (){var statearr_14503 = state_14476;
(statearr_14503[(10)] = inst_14469);

return statearr_14503;
})();
var statearr_14505_16394 = state_14476__$1;
(statearr_14505_16394[(2)] = null);

(statearr_14505_16394[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (3))){
var inst_14474 = (state_14476[(2)]);
var state_14476__$1 = state_14476;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14476__$1,inst_14474);
} else {
if((state_val_14477 === (12))){
var _ = (function (){var statearr_14509 = state_14476;
(statearr_14509[(4)] = cljs.core.rest((state_14476[(4)])));

return statearr_14509;
})();
var state_14476__$1 = state_14476;
var ex14494 = (state_14476__$1[(2)]);
var statearr_14510_16395 = state_14476__$1;
(statearr_14510_16395[(5)] = ex14494);


if((ex14494 instanceof Object)){
var statearr_14511_16396 = state_14476__$1;
(statearr_14511_16396[(1)] = (11));

(statearr_14511_16396[(5)] = null);

} else {
throw ex14494;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (2))){
var inst_14430 = cljs.core.reset_BANG_(dctr,cnt);
var inst_14431 = cnt;
var inst_14432 = (0);
var state_14476__$1 = (function (){var statearr_14518 = state_14476;
(statearr_14518[(11)] = inst_14430);

(statearr_14518[(7)] = inst_14432);

(statearr_14518[(8)] = inst_14431);

return statearr_14518;
})();
var statearr_14519_16397 = state_14476__$1;
(statearr_14519_16397[(2)] = null);

(statearr_14519_16397[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (11))){
var inst_14436 = (state_14476[(2)]);
var inst_14438 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_14476__$1 = (function (){var statearr_14520 = state_14476;
(statearr_14520[(12)] = inst_14436);

return statearr_14520;
})();
var statearr_14521_16400 = state_14476__$1;
(statearr_14521_16400[(2)] = inst_14438);

(statearr_14521_16400[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (9))){
var inst_14432 = (state_14476[(7)]);
var _ = (function (){var statearr_14522 = state_14476;
(statearr_14522[(4)] = cljs.core.cons((12),(state_14476[(4)])));

return statearr_14522;
})();
var inst_14447 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_14432) : chs__$1.call(null,inst_14432));
var inst_14448 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_14432) : done.call(null,inst_14432));
var inst_14449 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_14447,inst_14448);
var ___$1 = (function (){var statearr_14523 = state_14476;
(statearr_14523[(4)] = cljs.core.rest((state_14476[(4)])));

return statearr_14523;
})();
var state_14476__$1 = state_14476;
var statearr_14524_16403 = state_14476__$1;
(statearr_14524_16403[(2)] = inst_14449);

(statearr_14524_16403[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (5))){
var inst_14459 = (state_14476[(2)]);
var state_14476__$1 = (function (){var statearr_14525 = state_14476;
(statearr_14525[(13)] = inst_14459);

return statearr_14525;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14476__$1,(13),dchan);
} else {
if((state_val_14477 === (14))){
var inst_14464 = cljs.core.async.close_BANG_(out);
var state_14476__$1 = state_14476;
var statearr_14526_16404 = state_14476__$1;
(statearr_14526_16404[(2)] = inst_14464);

(statearr_14526_16404[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (16))){
var inst_14472 = (state_14476[(2)]);
var state_14476__$1 = state_14476;
var statearr_14527_16405 = state_14476__$1;
(statearr_14527_16405[(2)] = inst_14472);

(statearr_14527_16405[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (10))){
var inst_14432 = (state_14476[(7)]);
var inst_14452 = (state_14476[(2)]);
var inst_14453 = (inst_14432 + (1));
var inst_14432__$1 = inst_14453;
var state_14476__$1 = (function (){var statearr_14531 = state_14476;
(statearr_14531[(14)] = inst_14452);

(statearr_14531[(7)] = inst_14432__$1);

return statearr_14531;
})();
var statearr_14532_16410 = state_14476__$1;
(statearr_14532_16410[(2)] = null);

(statearr_14532_16410[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14477 === (8))){
var inst_14457 = (state_14476[(2)]);
var state_14476__$1 = state_14476;
var statearr_14533_16411 = state_14476__$1;
(statearr_14533_16411[(2)] = inst_14457);

(statearr_14533_16411[(1)] = (5));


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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_14534 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14534[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_14534[(1)] = (1));

return statearr_14534;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_14476){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_14476);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e14535){var ex__11860__auto__ = e14535;
var statearr_14536_16416 = state_14476;
(statearr_14536_16416[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_14476[(4)]))){
var statearr_14538_16418 = state_14476;
(statearr_14538_16418[(1)] = cljs.core.first((state_14476[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16419 = state_14476;
state_14476 = G__16419;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_14476){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_14476);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_14539 = f__12776__auto__();
(statearr_14539[(6)] = c__12775__auto___16378);

return statearr_14539;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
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
var G__14543 = arguments.length;
switch (G__14543) {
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
var c__12775__auto___16433 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_14579){
var state_val_14580 = (state_14579[(1)]);
if((state_val_14580 === (7))){
var inst_14556 = (state_14579[(7)]);
var inst_14555 = (state_14579[(8)]);
var inst_14555__$1 = (state_14579[(2)]);
var inst_14556__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14555__$1,(0),null);
var inst_14557 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14555__$1,(1),null);
var inst_14558 = (inst_14556__$1 == null);
var state_14579__$1 = (function (){var statearr_14582 = state_14579;
(statearr_14582[(9)] = inst_14557);

(statearr_14582[(7)] = inst_14556__$1);

(statearr_14582[(8)] = inst_14555__$1);

return statearr_14582;
})();
if(cljs.core.truth_(inst_14558)){
var statearr_14583_16434 = state_14579__$1;
(statearr_14583_16434[(1)] = (8));

} else {
var statearr_14584_16435 = state_14579__$1;
(statearr_14584_16435[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14580 === (1))){
var inst_14545 = cljs.core.vec(chs);
var inst_14546 = inst_14545;
var state_14579__$1 = (function (){var statearr_14585 = state_14579;
(statearr_14585[(10)] = inst_14546);

return statearr_14585;
})();
var statearr_14586_16439 = state_14579__$1;
(statearr_14586_16439[(2)] = null);

(statearr_14586_16439[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14580 === (4))){
var inst_14546 = (state_14579[(10)]);
var state_14579__$1 = state_14579;
return cljs.core.async.ioc_alts_BANG_(state_14579__$1,(7),inst_14546);
} else {
if((state_val_14580 === (6))){
var inst_14572 = (state_14579[(2)]);
var state_14579__$1 = state_14579;
var statearr_14587_16444 = state_14579__$1;
(statearr_14587_16444[(2)] = inst_14572);

(statearr_14587_16444[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14580 === (3))){
var inst_14577 = (state_14579[(2)]);
var state_14579__$1 = state_14579;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14579__$1,inst_14577);
} else {
if((state_val_14580 === (2))){
var inst_14546 = (state_14579[(10)]);
var inst_14548 = cljs.core.count(inst_14546);
var inst_14549 = (inst_14548 > (0));
var state_14579__$1 = state_14579;
if(cljs.core.truth_(inst_14549)){
var statearr_14589_16448 = state_14579__$1;
(statearr_14589_16448[(1)] = (4));

} else {
var statearr_14590_16449 = state_14579__$1;
(statearr_14590_16449[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14580 === (11))){
var inst_14546 = (state_14579[(10)]);
var inst_14565 = (state_14579[(2)]);
var tmp14588 = inst_14546;
var inst_14546__$1 = tmp14588;
var state_14579__$1 = (function (){var statearr_14591 = state_14579;
(statearr_14591[(11)] = inst_14565);

(statearr_14591[(10)] = inst_14546__$1);

return statearr_14591;
})();
var statearr_14595_16454 = state_14579__$1;
(statearr_14595_16454[(2)] = null);

(statearr_14595_16454[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14580 === (9))){
var inst_14556 = (state_14579[(7)]);
var state_14579__$1 = state_14579;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14579__$1,(11),out,inst_14556);
} else {
if((state_val_14580 === (5))){
var inst_14570 = cljs.core.async.close_BANG_(out);
var state_14579__$1 = state_14579;
var statearr_14596_16462 = state_14579__$1;
(statearr_14596_16462[(2)] = inst_14570);

(statearr_14596_16462[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14580 === (10))){
var inst_14568 = (state_14579[(2)]);
var state_14579__$1 = state_14579;
var statearr_14597_16464 = state_14579__$1;
(statearr_14597_16464[(2)] = inst_14568);

(statearr_14597_16464[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14580 === (8))){
var inst_14557 = (state_14579[(9)]);
var inst_14556 = (state_14579[(7)]);
var inst_14555 = (state_14579[(8)]);
var inst_14546 = (state_14579[(10)]);
var inst_14560 = (function (){var cs = inst_14546;
var vec__14551 = inst_14555;
var v = inst_14556;
var c = inst_14557;
return (function (p1__14541_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__14541_SHARP_);
});
})();
var inst_14561 = cljs.core.filterv(inst_14560,inst_14546);
var inst_14546__$1 = inst_14561;
var state_14579__$1 = (function (){var statearr_14598 = state_14579;
(statearr_14598[(10)] = inst_14546__$1);

return statearr_14598;
})();
var statearr_14599_16465 = state_14579__$1;
(statearr_14599_16465[(2)] = null);

(statearr_14599_16465[(1)] = (2));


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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_14604 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14604[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_14604[(1)] = (1));

return statearr_14604;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_14579){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_14579);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e14605){var ex__11860__auto__ = e14605;
var statearr_14606_16467 = state_14579;
(statearr_14606_16467[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_14579[(4)]))){
var statearr_14607_16469 = state_14579;
(statearr_14607_16469[(1)] = cljs.core.first((state_14579[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16470 = state_14579;
state_14579 = G__16470;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_14579){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_14579);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_14608 = f__12776__auto__();
(statearr_14608[(6)] = c__12775__auto___16433);

return statearr_14608;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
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
var G__14610 = arguments.length;
switch (G__14610) {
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
var c__12775__auto___16472 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_14634){
var state_val_14635 = (state_14634[(1)]);
if((state_val_14635 === (7))){
var inst_14616 = (state_14634[(7)]);
var inst_14616__$1 = (state_14634[(2)]);
var inst_14617 = (inst_14616__$1 == null);
var inst_14618 = cljs.core.not(inst_14617);
var state_14634__$1 = (function (){var statearr_14650 = state_14634;
(statearr_14650[(7)] = inst_14616__$1);

return statearr_14650;
})();
if(inst_14618){
var statearr_14651_16474 = state_14634__$1;
(statearr_14651_16474[(1)] = (8));

} else {
var statearr_14658_16475 = state_14634__$1;
(statearr_14658_16475[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14635 === (1))){
var inst_14611 = (0);
var state_14634__$1 = (function (){var statearr_14659 = state_14634;
(statearr_14659[(8)] = inst_14611);

return statearr_14659;
})();
var statearr_14660_16489 = state_14634__$1;
(statearr_14660_16489[(2)] = null);

(statearr_14660_16489[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14635 === (4))){
var state_14634__$1 = state_14634;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14634__$1,(7),ch);
} else {
if((state_val_14635 === (6))){
var inst_14629 = (state_14634[(2)]);
var state_14634__$1 = state_14634;
var statearr_14661_16493 = state_14634__$1;
(statearr_14661_16493[(2)] = inst_14629);

(statearr_14661_16493[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14635 === (3))){
var inst_14631 = (state_14634[(2)]);
var inst_14632 = cljs.core.async.close_BANG_(out);
var state_14634__$1 = (function (){var statearr_14662 = state_14634;
(statearr_14662[(9)] = inst_14631);

return statearr_14662;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_14634__$1,inst_14632);
} else {
if((state_val_14635 === (2))){
var inst_14611 = (state_14634[(8)]);
var inst_14613 = (inst_14611 < n);
var state_14634__$1 = state_14634;
if(cljs.core.truth_(inst_14613)){
var statearr_14663_16510 = state_14634__$1;
(statearr_14663_16510[(1)] = (4));

} else {
var statearr_14681_16511 = state_14634__$1;
(statearr_14681_16511[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14635 === (11))){
var inst_14611 = (state_14634[(8)]);
var inst_14621 = (state_14634[(2)]);
var inst_14622 = (inst_14611 + (1));
var inst_14611__$1 = inst_14622;
var state_14634__$1 = (function (){var statearr_14682 = state_14634;
(statearr_14682[(8)] = inst_14611__$1);

(statearr_14682[(10)] = inst_14621);

return statearr_14682;
})();
var statearr_14689_16513 = state_14634__$1;
(statearr_14689_16513[(2)] = null);

(statearr_14689_16513[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14635 === (9))){
var state_14634__$1 = state_14634;
var statearr_14690_16514 = state_14634__$1;
(statearr_14690_16514[(2)] = null);

(statearr_14690_16514[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14635 === (5))){
var state_14634__$1 = state_14634;
var statearr_14691_16517 = state_14634__$1;
(statearr_14691_16517[(2)] = null);

(statearr_14691_16517[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14635 === (10))){
var inst_14626 = (state_14634[(2)]);
var state_14634__$1 = state_14634;
var statearr_14692_16519 = state_14634__$1;
(statearr_14692_16519[(2)] = inst_14626);

(statearr_14692_16519[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14635 === (8))){
var inst_14616 = (state_14634[(7)]);
var state_14634__$1 = state_14634;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14634__$1,(11),out,inst_14616);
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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_14693 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_14693[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_14693[(1)] = (1));

return statearr_14693;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_14634){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_14634);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e14694){var ex__11860__auto__ = e14694;
var statearr_14695_16520 = state_14634;
(statearr_14695_16520[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_14634[(4)]))){
var statearr_14696_16521 = state_14634;
(statearr_14696_16521[(1)] = cljs.core.first((state_14634[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16522 = state_14634;
state_14634 = G__16522;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_14634){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_14634);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_14699 = f__12776__auto__();
(statearr_14699[(6)] = c__12775__auto___16472);

return statearr_14699;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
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
cljs.core.async.t_cljs$core$async14708 = (function (f,ch,meta14703,_,fn1,meta14709){
this.f = f;
this.ch = ch;
this.meta14703 = meta14703;
this._ = _;
this.fn1 = fn1;
this.meta14709 = meta14709;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14708.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14710,meta14709__$1){
var self__ = this;
var _14710__$1 = this;
return (new cljs.core.async.t_cljs$core$async14708(self__.f,self__.ch,self__.meta14703,self__._,self__.fn1,meta14709__$1));
}));

(cljs.core.async.t_cljs$core$async14708.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14710){
var self__ = this;
var _14710__$1 = this;
return self__.meta14709;
}));

(cljs.core.async.t_cljs$core$async14708.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14708.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async14708.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14708.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__14700_SHARP_){
var G__14711 = (((p1__14700_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__14700_SHARP_) : self__.f.call(null,p1__14700_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__14711) : f1.call(null,G__14711));
});
}));

(cljs.core.async.t_cljs$core$async14708.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14703","meta14703",1401054587,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async14702","cljs.core.async/t_cljs$core$async14702",711694196,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta14709","meta14709",885171195,null)], null);
}));

(cljs.core.async.t_cljs$core$async14708.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14708.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14708");

(cljs.core.async.t_cljs$core$async14708.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14708");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14708.
 */
cljs.core.async.__GT_t_cljs$core$async14708 = (function cljs$core$async$__GT_t_cljs$core$async14708(f,ch,meta14703,_,fn1,meta14709){
return (new cljs.core.async.t_cljs$core$async14708(f,ch,meta14703,_,fn1,meta14709));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14702 = (function (f,ch,meta14703){
this.f = f;
this.ch = ch;
this.meta14703 = meta14703;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14702.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14704,meta14703__$1){
var self__ = this;
var _14704__$1 = this;
return (new cljs.core.async.t_cljs$core$async14702(self__.f,self__.ch,meta14703__$1));
}));

(cljs.core.async.t_cljs$core$async14702.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14704){
var self__ = this;
var _14704__$1 = this;
return self__.meta14703;
}));

(cljs.core.async.t_cljs$core$async14702.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14702.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14702.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14702.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14702.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async14708(self__.f,self__.ch,self__.meta14703,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__14715 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__14715) : self__.f.call(null,G__14715));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async14702.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14702.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async14702.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14703","meta14703",1401054587,null)], null);
}));

(cljs.core.async.t_cljs$core$async14702.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14702.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14702");

(cljs.core.async.t_cljs$core$async14702.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14702");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14702.
 */
cljs.core.async.__GT_t_cljs$core$async14702 = (function cljs$core$async$__GT_t_cljs$core$async14702(f,ch,meta14703){
return (new cljs.core.async.t_cljs$core$async14702(f,ch,meta14703));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async14702(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14716 = (function (f,ch,meta14717){
this.f = f;
this.ch = ch;
this.meta14717 = meta14717;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14716.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14718,meta14717__$1){
var self__ = this;
var _14718__$1 = this;
return (new cljs.core.async.t_cljs$core$async14716(self__.f,self__.ch,meta14717__$1));
}));

(cljs.core.async.t_cljs$core$async14716.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14718){
var self__ = this;
var _14718__$1 = this;
return self__.meta14717;
}));

(cljs.core.async.t_cljs$core$async14716.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14716.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14716.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14716.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async14716.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14716.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async14716.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14717","meta14717",319829295,null)], null);
}));

(cljs.core.async.t_cljs$core$async14716.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14716.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14716");

(cljs.core.async.t_cljs$core$async14716.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14716");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14716.
 */
cljs.core.async.__GT_t_cljs$core$async14716 = (function cljs$core$async$__GT_t_cljs$core$async14716(f,ch,meta14717){
return (new cljs.core.async.t_cljs$core$async14716(f,ch,meta14717));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async14716(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14733 = (function (p,ch,meta14734){
this.p = p;
this.ch = ch;
this.meta14734 = meta14734;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14733.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14735,meta14734__$1){
var self__ = this;
var _14735__$1 = this;
return (new cljs.core.async.t_cljs$core$async14733(self__.p,self__.ch,meta14734__$1));
}));

(cljs.core.async.t_cljs$core$async14733.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14735){
var self__ = this;
var _14735__$1 = this;
return self__.meta14734;
}));

(cljs.core.async.t_cljs$core$async14733.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14733.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14733.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14733.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14733.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async14733.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14733.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async14733.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14734","meta14734",399996709,null)], null);
}));

(cljs.core.async.t_cljs$core$async14733.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14733.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14733");

(cljs.core.async.t_cljs$core$async14733.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14733");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14733.
 */
cljs.core.async.__GT_t_cljs$core$async14733 = (function cljs$core$async$__GT_t_cljs$core$async14733(p,ch,meta14734){
return (new cljs.core.async.t_cljs$core$async14733(p,ch,meta14734));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async14733(p,ch,cljs.core.PersistentArrayMap.EMPTY));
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
var G__14750 = arguments.length;
switch (G__14750) {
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
var c__12775__auto___16543 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_14776){
var state_val_14777 = (state_14776[(1)]);
if((state_val_14777 === (7))){
var inst_14772 = (state_14776[(2)]);
var state_14776__$1 = state_14776;
var statearr_14780_16544 = state_14776__$1;
(statearr_14780_16544[(2)] = inst_14772);

(statearr_14780_16544[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14777 === (1))){
var state_14776__$1 = state_14776;
var statearr_14787_16554 = state_14776__$1;
(statearr_14787_16554[(2)] = null);

(statearr_14787_16554[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14777 === (4))){
var inst_14758 = (state_14776[(7)]);
var inst_14758__$1 = (state_14776[(2)]);
var inst_14759 = (inst_14758__$1 == null);
var state_14776__$1 = (function (){var statearr_14788 = state_14776;
(statearr_14788[(7)] = inst_14758__$1);

return statearr_14788;
})();
if(cljs.core.truth_(inst_14759)){
var statearr_14789_16556 = state_14776__$1;
(statearr_14789_16556[(1)] = (5));

} else {
var statearr_14791_16557 = state_14776__$1;
(statearr_14791_16557[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14777 === (6))){
var inst_14758 = (state_14776[(7)]);
var inst_14763 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_14758) : p.call(null,inst_14758));
var state_14776__$1 = state_14776;
if(cljs.core.truth_(inst_14763)){
var statearr_14793_16562 = state_14776__$1;
(statearr_14793_16562[(1)] = (8));

} else {
var statearr_14794_16563 = state_14776__$1;
(statearr_14794_16563[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14777 === (3))){
var inst_14774 = (state_14776[(2)]);
var state_14776__$1 = state_14776;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14776__$1,inst_14774);
} else {
if((state_val_14777 === (2))){
var state_14776__$1 = state_14776;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14776__$1,(4),ch);
} else {
if((state_val_14777 === (11))){
var inst_14766 = (state_14776[(2)]);
var state_14776__$1 = state_14776;
var statearr_14795_16564 = state_14776__$1;
(statearr_14795_16564[(2)] = inst_14766);

(statearr_14795_16564[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14777 === (9))){
var state_14776__$1 = state_14776;
var statearr_14797_16565 = state_14776__$1;
(statearr_14797_16565[(2)] = null);

(statearr_14797_16565[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14777 === (5))){
var inst_14761 = cljs.core.async.close_BANG_(out);
var state_14776__$1 = state_14776;
var statearr_14799_16566 = state_14776__$1;
(statearr_14799_16566[(2)] = inst_14761);

(statearr_14799_16566[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14777 === (10))){
var inst_14769 = (state_14776[(2)]);
var state_14776__$1 = (function (){var statearr_14800 = state_14776;
(statearr_14800[(8)] = inst_14769);

return statearr_14800;
})();
var statearr_14801_16571 = state_14776__$1;
(statearr_14801_16571[(2)] = null);

(statearr_14801_16571[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14777 === (8))){
var inst_14758 = (state_14776[(7)]);
var state_14776__$1 = state_14776;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14776__$1,(11),out,inst_14758);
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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_14802 = [null,null,null,null,null,null,null,null,null];
(statearr_14802[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_14802[(1)] = (1));

return statearr_14802;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_14776){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_14776);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e14806){var ex__11860__auto__ = e14806;
var statearr_14807_16573 = state_14776;
(statearr_14807_16573[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_14776[(4)]))){
var statearr_14808_16574 = state_14776;
(statearr_14808_16574[(1)] = cljs.core.first((state_14776[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16575 = state_14776;
state_14776 = G__16575;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_14776){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_14776);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_14809 = f__12776__auto__();
(statearr_14809[(6)] = c__12775__auto___16543);

return statearr_14809;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__14811 = arguments.length;
switch (G__14811) {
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
var c__12775__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_14879){
var state_val_14880 = (state_14879[(1)]);
if((state_val_14880 === (7))){
var inst_14875 = (state_14879[(2)]);
var state_14879__$1 = state_14879;
var statearr_14881_16597 = state_14879__$1;
(statearr_14881_16597[(2)] = inst_14875);

(statearr_14881_16597[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (20))){
var inst_14842 = (state_14879[(7)]);
var inst_14856 = (state_14879[(2)]);
var inst_14857 = cljs.core.next(inst_14842);
var inst_14828 = inst_14857;
var inst_14829 = null;
var inst_14830 = (0);
var inst_14831 = (0);
var state_14879__$1 = (function (){var statearr_14882 = state_14879;
(statearr_14882[(8)] = inst_14831);

(statearr_14882[(9)] = inst_14830);

(statearr_14882[(10)] = inst_14828);

(statearr_14882[(11)] = inst_14829);

(statearr_14882[(12)] = inst_14856);

return statearr_14882;
})();
var statearr_14893_16611 = state_14879__$1;
(statearr_14893_16611[(2)] = null);

(statearr_14893_16611[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (1))){
var state_14879__$1 = state_14879;
var statearr_14900_16616 = state_14879__$1;
(statearr_14900_16616[(2)] = null);

(statearr_14900_16616[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (4))){
var inst_14817 = (state_14879[(13)]);
var inst_14817__$1 = (state_14879[(2)]);
var inst_14818 = (inst_14817__$1 == null);
var state_14879__$1 = (function (){var statearr_14901 = state_14879;
(statearr_14901[(13)] = inst_14817__$1);

return statearr_14901;
})();
if(cljs.core.truth_(inst_14818)){
var statearr_14902_16629 = state_14879__$1;
(statearr_14902_16629[(1)] = (5));

} else {
var statearr_14903_16631 = state_14879__$1;
(statearr_14903_16631[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (15))){
var state_14879__$1 = state_14879;
var statearr_14907_16636 = state_14879__$1;
(statearr_14907_16636[(2)] = null);

(statearr_14907_16636[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (21))){
var state_14879__$1 = state_14879;
var statearr_14908_16639 = state_14879__$1;
(statearr_14908_16639[(2)] = null);

(statearr_14908_16639[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (13))){
var inst_14831 = (state_14879[(8)]);
var inst_14830 = (state_14879[(9)]);
var inst_14828 = (state_14879[(10)]);
var inst_14829 = (state_14879[(11)]);
var inst_14838 = (state_14879[(2)]);
var inst_14839 = (inst_14831 + (1));
var tmp14904 = inst_14830;
var tmp14905 = inst_14828;
var tmp14906 = inst_14829;
var inst_14828__$1 = tmp14905;
var inst_14829__$1 = tmp14906;
var inst_14830__$1 = tmp14904;
var inst_14831__$1 = inst_14839;
var state_14879__$1 = (function (){var statearr_14916 = state_14879;
(statearr_14916[(8)] = inst_14831__$1);

(statearr_14916[(9)] = inst_14830__$1);

(statearr_14916[(10)] = inst_14828__$1);

(statearr_14916[(11)] = inst_14829__$1);

(statearr_14916[(14)] = inst_14838);

return statearr_14916;
})();
var statearr_14920_16643 = state_14879__$1;
(statearr_14920_16643[(2)] = null);

(statearr_14920_16643[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (22))){
var state_14879__$1 = state_14879;
var statearr_14921_16644 = state_14879__$1;
(statearr_14921_16644[(2)] = null);

(statearr_14921_16644[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (6))){
var inst_14817 = (state_14879[(13)]);
var inst_14826 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_14817) : f.call(null,inst_14817));
var inst_14827 = cljs.core.seq(inst_14826);
var inst_14828 = inst_14827;
var inst_14829 = null;
var inst_14830 = (0);
var inst_14831 = (0);
var state_14879__$1 = (function (){var statearr_14922 = state_14879;
(statearr_14922[(8)] = inst_14831);

(statearr_14922[(9)] = inst_14830);

(statearr_14922[(10)] = inst_14828);

(statearr_14922[(11)] = inst_14829);

return statearr_14922;
})();
var statearr_14926_16645 = state_14879__$1;
(statearr_14926_16645[(2)] = null);

(statearr_14926_16645[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (17))){
var inst_14842 = (state_14879[(7)]);
var inst_14849 = cljs.core.chunk_first(inst_14842);
var inst_14850 = cljs.core.chunk_rest(inst_14842);
var inst_14851 = cljs.core.count(inst_14849);
var inst_14828 = inst_14850;
var inst_14829 = inst_14849;
var inst_14830 = inst_14851;
var inst_14831 = (0);
var state_14879__$1 = (function (){var statearr_14934 = state_14879;
(statearr_14934[(8)] = inst_14831);

(statearr_14934[(9)] = inst_14830);

(statearr_14934[(10)] = inst_14828);

(statearr_14934[(11)] = inst_14829);

return statearr_14934;
})();
var statearr_14935_16650 = state_14879__$1;
(statearr_14935_16650[(2)] = null);

(statearr_14935_16650[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (3))){
var inst_14877 = (state_14879[(2)]);
var state_14879__$1 = state_14879;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14879__$1,inst_14877);
} else {
if((state_val_14880 === (12))){
var inst_14865 = (state_14879[(2)]);
var state_14879__$1 = state_14879;
var statearr_14943_16652 = state_14879__$1;
(statearr_14943_16652[(2)] = inst_14865);

(statearr_14943_16652[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (2))){
var state_14879__$1 = state_14879;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14879__$1,(4),in$);
} else {
if((state_val_14880 === (23))){
var inst_14873 = (state_14879[(2)]);
var state_14879__$1 = state_14879;
var statearr_14944_16655 = state_14879__$1;
(statearr_14944_16655[(2)] = inst_14873);

(statearr_14944_16655[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (19))){
var inst_14860 = (state_14879[(2)]);
var state_14879__$1 = state_14879;
var statearr_14947_16662 = state_14879__$1;
(statearr_14947_16662[(2)] = inst_14860);

(statearr_14947_16662[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (11))){
var inst_14828 = (state_14879[(10)]);
var inst_14842 = (state_14879[(7)]);
var inst_14842__$1 = cljs.core.seq(inst_14828);
var state_14879__$1 = (function (){var statearr_14948 = state_14879;
(statearr_14948[(7)] = inst_14842__$1);

return statearr_14948;
})();
if(inst_14842__$1){
var statearr_14949_16668 = state_14879__$1;
(statearr_14949_16668[(1)] = (14));

} else {
var statearr_14950_16670 = state_14879__$1;
(statearr_14950_16670[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (9))){
var inst_14867 = (state_14879[(2)]);
var inst_14868 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_14879__$1 = (function (){var statearr_14951 = state_14879;
(statearr_14951[(15)] = inst_14867);

return statearr_14951;
})();
if(cljs.core.truth_(inst_14868)){
var statearr_14952_16671 = state_14879__$1;
(statearr_14952_16671[(1)] = (21));

} else {
var statearr_14953_16672 = state_14879__$1;
(statearr_14953_16672[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (5))){
var inst_14820 = cljs.core.async.close_BANG_(out);
var state_14879__$1 = state_14879;
var statearr_14954_16673 = state_14879__$1;
(statearr_14954_16673[(2)] = inst_14820);

(statearr_14954_16673[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (14))){
var inst_14842 = (state_14879[(7)]);
var inst_14844 = cljs.core.chunked_seq_QMARK_(inst_14842);
var state_14879__$1 = state_14879;
if(inst_14844){
var statearr_14955_16676 = state_14879__$1;
(statearr_14955_16676[(1)] = (17));

} else {
var statearr_14956_16678 = state_14879__$1;
(statearr_14956_16678[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (16))){
var inst_14863 = (state_14879[(2)]);
var state_14879__$1 = state_14879;
var statearr_14969_16683 = state_14879__$1;
(statearr_14969_16683[(2)] = inst_14863);

(statearr_14969_16683[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14880 === (10))){
var inst_14831 = (state_14879[(8)]);
var inst_14829 = (state_14879[(11)]);
var inst_14836 = cljs.core._nth(inst_14829,inst_14831);
var state_14879__$1 = state_14879;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14879__$1,(13),out,inst_14836);
} else {
if((state_val_14880 === (18))){
var inst_14842 = (state_14879[(7)]);
var inst_14854 = cljs.core.first(inst_14842);
var state_14879__$1 = state_14879;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14879__$1,(20),out,inst_14854);
} else {
if((state_val_14880 === (8))){
var inst_14831 = (state_14879[(8)]);
var inst_14830 = (state_14879[(9)]);
var inst_14833 = (inst_14831 < inst_14830);
var inst_14834 = inst_14833;
var state_14879__$1 = state_14879;
if(cljs.core.truth_(inst_14834)){
var statearr_14970_16688 = state_14879__$1;
(statearr_14970_16688[(1)] = (10));

} else {
var statearr_14971_16689 = state_14879__$1;
(statearr_14971_16689[(1)] = (11));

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
var cljs$core$async$mapcat_STAR__$_state_machine__11857__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__11857__auto____0 = (function (){
var statearr_14972 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14972[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__11857__auto__);

(statearr_14972[(1)] = (1));

return statearr_14972;
});
var cljs$core$async$mapcat_STAR__$_state_machine__11857__auto____1 = (function (state_14879){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_14879);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e14973){var ex__11860__auto__ = e14973;
var statearr_14974_16691 = state_14879;
(statearr_14974_16691[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_14879[(4)]))){
var statearr_14975_16692 = state_14879;
(statearr_14975_16692[(1)] = cljs.core.first((state_14879[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16693 = state_14879;
state_14879 = G__16693;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__11857__auto__ = function(state_14879){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__11857__auto____1.call(this,state_14879);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__11857__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__11857__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_14976 = f__12776__auto__();
(statearr_14976[(6)] = c__12775__auto__);

return statearr_14976;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));

return c__12775__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__14978 = arguments.length;
switch (G__14978) {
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
var G__14980 = arguments.length;
switch (G__14980) {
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
var G__14985 = arguments.length;
switch (G__14985) {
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
var c__12775__auto___16708 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_15033){
var state_val_15037 = (state_15033[(1)]);
if((state_val_15037 === (7))){
var inst_15028 = (state_15033[(2)]);
var state_15033__$1 = state_15033;
var statearr_15039_16714 = state_15033__$1;
(statearr_15039_16714[(2)] = inst_15028);

(statearr_15039_16714[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15037 === (1))){
var inst_15006 = null;
var state_15033__$1 = (function (){var statearr_15040 = state_15033;
(statearr_15040[(7)] = inst_15006);

return statearr_15040;
})();
var statearr_15041_16716 = state_15033__$1;
(statearr_15041_16716[(2)] = null);

(statearr_15041_16716[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15037 === (4))){
var inst_15009 = (state_15033[(8)]);
var inst_15009__$1 = (state_15033[(2)]);
var inst_15014 = (inst_15009__$1 == null);
var inst_15015 = cljs.core.not(inst_15014);
var state_15033__$1 = (function (){var statearr_15042 = state_15033;
(statearr_15042[(8)] = inst_15009__$1);

return statearr_15042;
})();
if(inst_15015){
var statearr_15043_16725 = state_15033__$1;
(statearr_15043_16725[(1)] = (5));

} else {
var statearr_15044_16731 = state_15033__$1;
(statearr_15044_16731[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15037 === (6))){
var state_15033__$1 = state_15033;
var statearr_15045_16732 = state_15033__$1;
(statearr_15045_16732[(2)] = null);

(statearr_15045_16732[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15037 === (3))){
var inst_15030 = (state_15033[(2)]);
var inst_15031 = cljs.core.async.close_BANG_(out);
var state_15033__$1 = (function (){var statearr_15046 = state_15033;
(statearr_15046[(9)] = inst_15030);

return statearr_15046;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_15033__$1,inst_15031);
} else {
if((state_val_15037 === (2))){
var state_15033__$1 = state_15033;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15033__$1,(4),ch);
} else {
if((state_val_15037 === (11))){
var inst_15009 = (state_15033[(8)]);
var inst_15022 = (state_15033[(2)]);
var inst_15006 = inst_15009;
var state_15033__$1 = (function (){var statearr_15047 = state_15033;
(statearr_15047[(10)] = inst_15022);

(statearr_15047[(7)] = inst_15006);

return statearr_15047;
})();
var statearr_15048_16742 = state_15033__$1;
(statearr_15048_16742[(2)] = null);

(statearr_15048_16742[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15037 === (9))){
var inst_15009 = (state_15033[(8)]);
var state_15033__$1 = state_15033;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15033__$1,(11),out,inst_15009);
} else {
if((state_val_15037 === (5))){
var inst_15009 = (state_15033[(8)]);
var inst_15006 = (state_15033[(7)]);
var inst_15017 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_15009,inst_15006);
var state_15033__$1 = state_15033;
if(inst_15017){
var statearr_15050_16750 = state_15033__$1;
(statearr_15050_16750[(1)] = (8));

} else {
var statearr_15051_16751 = state_15033__$1;
(statearr_15051_16751[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15037 === (10))){
var inst_15025 = (state_15033[(2)]);
var state_15033__$1 = state_15033;
var statearr_15052_16755 = state_15033__$1;
(statearr_15052_16755[(2)] = inst_15025);

(statearr_15052_16755[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15037 === (8))){
var inst_15006 = (state_15033[(7)]);
var tmp15049 = inst_15006;
var inst_15006__$1 = tmp15049;
var state_15033__$1 = (function (){var statearr_15053 = state_15033;
(statearr_15053[(7)] = inst_15006__$1);

return statearr_15053;
})();
var statearr_15054_16756 = state_15033__$1;
(statearr_15054_16756[(2)] = null);

(statearr_15054_16756[(1)] = (2));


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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_15057 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_15057[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_15057[(1)] = (1));

return statearr_15057;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_15033){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_15033);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e15058){var ex__11860__auto__ = e15058;
var statearr_15059_16759 = state_15033;
(statearr_15059_16759[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_15033[(4)]))){
var statearr_15060_16760 = state_15033;
(statearr_15060_16760[(1)] = cljs.core.first((state_15033[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16761 = state_15033;
state_15033 = G__16761;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_15033){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_15033);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_15062 = f__12776__auto__();
(statearr_15062[(6)] = c__12775__auto___16708);

return statearr_15062;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__15064 = arguments.length;
switch (G__15064) {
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
var c__12775__auto___16766 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_15112){
var state_val_15113 = (state_15112[(1)]);
if((state_val_15113 === (7))){
var inst_15108 = (state_15112[(2)]);
var state_15112__$1 = state_15112;
var statearr_15120_16767 = state_15112__$1;
(statearr_15120_16767[(2)] = inst_15108);

(statearr_15120_16767[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (1))){
var inst_15074 = (new Array(n));
var inst_15075 = inst_15074;
var inst_15076 = (0);
var state_15112__$1 = (function (){var statearr_15121 = state_15112;
(statearr_15121[(7)] = inst_15076);

(statearr_15121[(8)] = inst_15075);

return statearr_15121;
})();
var statearr_15122_16768 = state_15112__$1;
(statearr_15122_16768[(2)] = null);

(statearr_15122_16768[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (4))){
var inst_15079 = (state_15112[(9)]);
var inst_15079__$1 = (state_15112[(2)]);
var inst_15080 = (inst_15079__$1 == null);
var inst_15081 = cljs.core.not(inst_15080);
var state_15112__$1 = (function (){var statearr_15123 = state_15112;
(statearr_15123[(9)] = inst_15079__$1);

return statearr_15123;
})();
if(inst_15081){
var statearr_15124_16769 = state_15112__$1;
(statearr_15124_16769[(1)] = (5));

} else {
var statearr_15125_16770 = state_15112__$1;
(statearr_15125_16770[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (15))){
var inst_15102 = (state_15112[(2)]);
var state_15112__$1 = state_15112;
var statearr_15126_16772 = state_15112__$1;
(statearr_15126_16772[(2)] = inst_15102);

(statearr_15126_16772[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (13))){
var state_15112__$1 = state_15112;
var statearr_15127_16773 = state_15112__$1;
(statearr_15127_16773[(2)] = null);

(statearr_15127_16773[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (6))){
var inst_15076 = (state_15112[(7)]);
var inst_15097 = (inst_15076 > (0));
var state_15112__$1 = state_15112;
if(cljs.core.truth_(inst_15097)){
var statearr_15128_16776 = state_15112__$1;
(statearr_15128_16776[(1)] = (12));

} else {
var statearr_15129_16783 = state_15112__$1;
(statearr_15129_16783[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (3))){
var inst_15110 = (state_15112[(2)]);
var state_15112__$1 = state_15112;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15112__$1,inst_15110);
} else {
if((state_val_15113 === (12))){
var inst_15075 = (state_15112[(8)]);
var inst_15100 = cljs.core.vec(inst_15075);
var state_15112__$1 = state_15112;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15112__$1,(15),out,inst_15100);
} else {
if((state_val_15113 === (2))){
var state_15112__$1 = state_15112;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15112__$1,(4),ch);
} else {
if((state_val_15113 === (11))){
var inst_15091 = (state_15112[(2)]);
var inst_15092 = (new Array(n));
var inst_15075 = inst_15092;
var inst_15076 = (0);
var state_15112__$1 = (function (){var statearr_15130 = state_15112;
(statearr_15130[(7)] = inst_15076);

(statearr_15130[(8)] = inst_15075);

(statearr_15130[(10)] = inst_15091);

return statearr_15130;
})();
var statearr_15140_16790 = state_15112__$1;
(statearr_15140_16790[(2)] = null);

(statearr_15140_16790[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (9))){
var inst_15075 = (state_15112[(8)]);
var inst_15089 = cljs.core.vec(inst_15075);
var state_15112__$1 = state_15112;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15112__$1,(11),out,inst_15089);
} else {
if((state_val_15113 === (5))){
var inst_15079 = (state_15112[(9)]);
var inst_15076 = (state_15112[(7)]);
var inst_15084 = (state_15112[(11)]);
var inst_15075 = (state_15112[(8)]);
var inst_15083 = (inst_15075[inst_15076] = inst_15079);
var inst_15084__$1 = (inst_15076 + (1));
var inst_15085 = (inst_15084__$1 < n);
var state_15112__$1 = (function (){var statearr_15141 = state_15112;
(statearr_15141[(12)] = inst_15083);

(statearr_15141[(11)] = inst_15084__$1);

return statearr_15141;
})();
if(cljs.core.truth_(inst_15085)){
var statearr_15142_16795 = state_15112__$1;
(statearr_15142_16795[(1)] = (8));

} else {
var statearr_15143_16800 = state_15112__$1;
(statearr_15143_16800[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (14))){
var inst_15105 = (state_15112[(2)]);
var inst_15106 = cljs.core.async.close_BANG_(out);
var state_15112__$1 = (function (){var statearr_15149 = state_15112;
(statearr_15149[(13)] = inst_15105);

return statearr_15149;
})();
var statearr_15153_16801 = state_15112__$1;
(statearr_15153_16801[(2)] = inst_15106);

(statearr_15153_16801[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (10))){
var inst_15095 = (state_15112[(2)]);
var state_15112__$1 = state_15112;
var statearr_15157_16806 = state_15112__$1;
(statearr_15157_16806[(2)] = inst_15095);

(statearr_15157_16806[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15113 === (8))){
var inst_15084 = (state_15112[(11)]);
var inst_15075 = (state_15112[(8)]);
var tmp15147 = inst_15075;
var inst_15075__$1 = tmp15147;
var inst_15076 = inst_15084;
var state_15112__$1 = (function (){var statearr_15184 = state_15112;
(statearr_15184[(7)] = inst_15076);

(statearr_15184[(8)] = inst_15075__$1);

return statearr_15184;
})();
var statearr_15187_16807 = state_15112__$1;
(statearr_15187_16807[(2)] = null);

(statearr_15187_16807[(1)] = (2));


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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_15190 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15190[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_15190[(1)] = (1));

return statearr_15190;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_15112){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_15112);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e15198){var ex__11860__auto__ = e15198;
var statearr_15199_16808 = state_15112;
(statearr_15199_16808[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_15112[(4)]))){
var statearr_15200_16809 = state_15112;
(statearr_15200_16809[(1)] = cljs.core.first((state_15112[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16810 = state_15112;
state_15112 = G__16810;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_15112){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_15112);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_15202 = f__12776__auto__();
(statearr_15202[(6)] = c__12775__auto___16766);

return statearr_15202;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__15204 = arguments.length;
switch (G__15204) {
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
var c__12775__auto___16833 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12776__auto__ = (function (){var switch__11856__auto__ = (function (state_15263){
var state_val_15267 = (state_15263[(1)]);
if((state_val_15267 === (7))){
var inst_15253 = (state_15263[(2)]);
var state_15263__$1 = state_15263;
var statearr_15269_16838 = state_15263__$1;
(statearr_15269_16838[(2)] = inst_15253);

(statearr_15269_16838[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (1))){
var inst_15212 = [];
var inst_15213 = inst_15212;
var inst_15214 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_15263__$1 = (function (){var statearr_15270 = state_15263;
(statearr_15270[(7)] = inst_15213);

(statearr_15270[(8)] = inst_15214);

return statearr_15270;
})();
var statearr_15271_16845 = state_15263__$1;
(statearr_15271_16845[(2)] = null);

(statearr_15271_16845[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (4))){
var inst_15217 = (state_15263[(9)]);
var inst_15217__$1 = (state_15263[(2)]);
var inst_15218 = (inst_15217__$1 == null);
var inst_15219 = cljs.core.not(inst_15218);
var state_15263__$1 = (function (){var statearr_15272 = state_15263;
(statearr_15272[(9)] = inst_15217__$1);

return statearr_15272;
})();
if(inst_15219){
var statearr_15273_16860 = state_15263__$1;
(statearr_15273_16860[(1)] = (5));

} else {
var statearr_15274_16862 = state_15263__$1;
(statearr_15274_16862[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (15))){
var inst_15213 = (state_15263[(7)]);
var inst_15245 = cljs.core.vec(inst_15213);
var state_15263__$1 = state_15263;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15263__$1,(18),out,inst_15245);
} else {
if((state_val_15267 === (13))){
var inst_15240 = (state_15263[(2)]);
var state_15263__$1 = state_15263;
var statearr_15276_16869 = state_15263__$1;
(statearr_15276_16869[(2)] = inst_15240);

(statearr_15276_16869[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (6))){
var inst_15213 = (state_15263[(7)]);
var inst_15242 = inst_15213.length;
var inst_15243 = (inst_15242 > (0));
var state_15263__$1 = state_15263;
if(cljs.core.truth_(inst_15243)){
var statearr_15278_16870 = state_15263__$1;
(statearr_15278_16870[(1)] = (15));

} else {
var statearr_15285_16871 = state_15263__$1;
(statearr_15285_16871[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (17))){
var inst_15250 = (state_15263[(2)]);
var inst_15251 = cljs.core.async.close_BANG_(out);
var state_15263__$1 = (function (){var statearr_15286 = state_15263;
(statearr_15286[(10)] = inst_15250);

return statearr_15286;
})();
var statearr_15287_16872 = state_15263__$1;
(statearr_15287_16872[(2)] = inst_15251);

(statearr_15287_16872[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (3))){
var inst_15255 = (state_15263[(2)]);
var state_15263__$1 = state_15263;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15263__$1,inst_15255);
} else {
if((state_val_15267 === (12))){
var inst_15213 = (state_15263[(7)]);
var inst_15233 = cljs.core.vec(inst_15213);
var state_15263__$1 = state_15263;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15263__$1,(14),out,inst_15233);
} else {
if((state_val_15267 === (2))){
var state_15263__$1 = state_15263;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15263__$1,(4),ch);
} else {
if((state_val_15267 === (11))){
var inst_15213 = (state_15263[(7)]);
var inst_15217 = (state_15263[(9)]);
var inst_15221 = (state_15263[(11)]);
var inst_15229 = inst_15213.push(inst_15217);
var tmp15289 = inst_15213;
var inst_15213__$1 = tmp15289;
var inst_15214 = inst_15221;
var state_15263__$1 = (function (){var statearr_15290 = state_15263;
(statearr_15290[(7)] = inst_15213__$1);

(statearr_15290[(12)] = inst_15229);

(statearr_15290[(8)] = inst_15214);

return statearr_15290;
})();
var statearr_15291_16877 = state_15263__$1;
(statearr_15291_16877[(2)] = null);

(statearr_15291_16877[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (9))){
var inst_15214 = (state_15263[(8)]);
var inst_15225 = cljs.core.keyword_identical_QMARK_(inst_15214,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_15263__$1 = state_15263;
var statearr_15294_16878 = state_15263__$1;
(statearr_15294_16878[(2)] = inst_15225);

(statearr_15294_16878[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (5))){
var inst_15217 = (state_15263[(9)]);
var inst_15222 = (state_15263[(13)]);
var inst_15214 = (state_15263[(8)]);
var inst_15221 = (state_15263[(11)]);
var inst_15221__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_15217) : f.call(null,inst_15217));
var inst_15222__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_15221__$1,inst_15214);
var state_15263__$1 = (function (){var statearr_15297 = state_15263;
(statearr_15297[(13)] = inst_15222__$1);

(statearr_15297[(11)] = inst_15221__$1);

return statearr_15297;
})();
if(inst_15222__$1){
var statearr_15301_16879 = state_15263__$1;
(statearr_15301_16879[(1)] = (8));

} else {
var statearr_15303_16883 = state_15263__$1;
(statearr_15303_16883[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (14))){
var inst_15217 = (state_15263[(9)]);
var inst_15221 = (state_15263[(11)]);
var inst_15235 = (state_15263[(2)]);
var inst_15236 = [];
var inst_15237 = inst_15236.push(inst_15217);
var inst_15213 = inst_15236;
var inst_15214 = inst_15221;
var state_15263__$1 = (function (){var statearr_15305 = state_15263;
(statearr_15305[(7)] = inst_15213);

(statearr_15305[(14)] = inst_15237);

(statearr_15305[(15)] = inst_15235);

(statearr_15305[(8)] = inst_15214);

return statearr_15305;
})();
var statearr_15306_16884 = state_15263__$1;
(statearr_15306_16884[(2)] = null);

(statearr_15306_16884[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (16))){
var state_15263__$1 = state_15263;
var statearr_15314_16887 = state_15263__$1;
(statearr_15314_16887[(2)] = null);

(statearr_15314_16887[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (10))){
var inst_15227 = (state_15263[(2)]);
var state_15263__$1 = state_15263;
if(cljs.core.truth_(inst_15227)){
var statearr_15315_16889 = state_15263__$1;
(statearr_15315_16889[(1)] = (11));

} else {
var statearr_15316_16890 = state_15263__$1;
(statearr_15316_16890[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (18))){
var inst_15247 = (state_15263[(2)]);
var state_15263__$1 = state_15263;
var statearr_15317_16891 = state_15263__$1;
(statearr_15317_16891[(2)] = inst_15247);

(statearr_15317_16891[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15267 === (8))){
var inst_15222 = (state_15263[(13)]);
var state_15263__$1 = state_15263;
var statearr_15322_16892 = state_15263__$1;
(statearr_15322_16892[(2)] = inst_15222);

(statearr_15322_16892[(1)] = (10));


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
var cljs$core$async$state_machine__11857__auto__ = null;
var cljs$core$async$state_machine__11857__auto____0 = (function (){
var statearr_15332 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15332[(0)] = cljs$core$async$state_machine__11857__auto__);

(statearr_15332[(1)] = (1));

return statearr_15332;
});
var cljs$core$async$state_machine__11857__auto____1 = (function (state_15263){
while(true){
var ret_value__11858__auto__ = (function (){try{while(true){
var result__11859__auto__ = switch__11856__auto__(state_15263);
if(cljs.core.keyword_identical_QMARK_(result__11859__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11859__auto__;
}
break;
}
}catch (e15333){var ex__11860__auto__ = e15333;
var statearr_15337_16897 = state_15263;
(statearr_15337_16897[(2)] = ex__11860__auto__);


if(cljs.core.seq((state_15263[(4)]))){
var statearr_15338_16901 = state_15263;
(statearr_15338_16901[(1)] = cljs.core.first((state_15263[(4)])));

} else {
throw ex__11860__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11858__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16905 = state_15263;
state_15263 = G__16905;
continue;
} else {
return ret_value__11858__auto__;
}
break;
}
});
cljs$core$async$state_machine__11857__auto__ = function(state_15263){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11857__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11857__auto____1.call(this,state_15263);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11857__auto____0;
cljs$core$async$state_machine__11857__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11857__auto____1;
return cljs$core$async$state_machine__11857__auto__;
})()
})();
var state__12779__auto__ = (function (){var statearr_15343 = f__12776__auto__();
(statearr_15343[(6)] = c__12775__auto___16833);

return statearr_15343;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12779__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
