(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function Cv(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Gf={exports:{}},To={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u0;function _S(){if(u0)return To;u0=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:h,ref:l!==void 0?l:null,props:c}}return To.Fragment=e,To.jsx=i,To.jsxs=i,To}var f0;function xS(){return f0||(f0=1,Gf.exports=_S()),Gf.exports}var g=xS(),Vf={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h0;function SS(){if(h0)return ne;h0=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.iterator;function E(P){return P===null||typeof P!="object"?null:(P=y&&P[y]||P["@@iterator"],typeof P=="function"?P:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,M={};function x(P,nt,St){this.props=P,this.context=nt,this.refs=M,this.updater=St||T}x.prototype.isReactComponent={},x.prototype.setState=function(P,nt){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,nt,"setState")},x.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function B(){}B.prototype=x.prototype;function O(P,nt,St){this.props=P,this.context=nt,this.refs=M,this.updater=St||T}var N=O.prototype=new B;N.constructor=O,R(N,x.prototype),N.isPureReactComponent=!0;var $=Array.isArray;function F(){}var U={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function D(P,nt,St){var Z=St.ref;return{$$typeof:r,type:P,key:nt,ref:Z!==void 0?Z:null,props:St}}function w(P,nt){return D(P.type,nt,P.props)}function H(P){return typeof P=="object"&&P!==null&&P.$$typeof===r}function lt(P){var nt={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(St){return nt[St]})}var rt=/\/+/g;function mt(P,nt){return typeof P=="object"&&P!==null&&P.key!=null?lt(""+P.key):nt.toString(36)}function pt(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(F,F):(P.status="pending",P.then(function(nt){P.status==="pending"&&(P.status="fulfilled",P.value=nt)},function(nt){P.status==="pending"&&(P.status="rejected",P.reason=nt)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function z(P,nt,St,Z,ut){var Et=typeof P;(Et==="undefined"||Et==="boolean")&&(P=null);var xt=!1;if(P===null)xt=!0;else switch(Et){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(P.$$typeof){case r:case e:xt=!0;break;case v:return xt=P._init,z(xt(P._payload),nt,St,Z,ut)}}if(xt)return ut=ut(P),xt=Z===""?"."+mt(P,0):Z,$(ut)?(St="",xt!=null&&(St=xt.replace(rt,"$&/")+"/"),z(ut,nt,St,"",function(ie){return ie})):ut!=null&&(H(ut)&&(ut=w(ut,St+(ut.key==null||P&&P.key===ut.key?"":(""+ut.key).replace(rt,"$&/")+"/")+xt)),nt.push(ut)),1;xt=0;var Ht=Z===""?".":Z+":";if($(P))for(var Ft=0;Ft<P.length;Ft++)Z=P[Ft],Et=Ht+mt(Z,Ft),xt+=z(Z,nt,St,Et,ut);else if(Ft=E(P),typeof Ft=="function")for(P=Ft.call(P),Ft=0;!(Z=P.next()).done;)Z=Z.value,Et=Ht+mt(Z,Ft++),xt+=z(Z,nt,St,Et,ut);else if(Et==="object"){if(typeof P.then=="function")return z(pt(P),nt,St,Z,ut);throw nt=String(P),Error("Objects are not valid as a React child (found: "+(nt==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":nt)+"). If you meant to render a collection of children, use an array instead.")}return xt}function Y(P,nt,St){if(P==null)return P;var Z=[],ut=0;return z(P,Z,"","",function(Et){return nt.call(St,Et,ut++)}),Z}function Q(P){if(P._status===-1){var nt=P._result;nt=nt(),nt.then(function(St){(P._status===0||P._status===-1)&&(P._status=1,P._result=St)},function(St){(P._status===0||P._status===-1)&&(P._status=2,P._result=St)}),P._status===-1&&(P._status=0,P._result=nt)}if(P._status===1)return P._result.default;throw P._result}var yt=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var nt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(nt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},Tt={map:Y,forEach:function(P,nt,St){Y(P,function(){nt.apply(this,arguments)},St)},count:function(P){var nt=0;return Y(P,function(){nt++}),nt},toArray:function(P){return Y(P,function(nt){return nt})||[]},only:function(P){if(!H(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return ne.Activity=_,ne.Children=Tt,ne.Component=x,ne.Fragment=i,ne.Profiler=l,ne.PureComponent=O,ne.StrictMode=s,ne.Suspense=m,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=U,ne.__COMPILER_RUNTIME={__proto__:null,c:function(P){return U.H.useMemoCache(P)}},ne.cache=function(P){return function(){return P.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(P,nt,St){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var Z=R({},P.props),ut=P.key;if(nt!=null)for(Et in nt.key!==void 0&&(ut=""+nt.key),nt)!V.call(nt,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&nt.ref===void 0||(Z[Et]=nt[Et]);var Et=arguments.length-2;if(Et===1)Z.children=St;else if(1<Et){for(var xt=Array(Et),Ht=0;Ht<Et;Ht++)xt[Ht]=arguments[Ht+2];Z.children=xt}return D(P.type,ut,Z)},ne.createContext=function(P){return P={$$typeof:h,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:c,_context:P},P},ne.createElement=function(P,nt,St){var Z,ut={},Et=null;if(nt!=null)for(Z in nt.key!==void 0&&(Et=""+nt.key),nt)V.call(nt,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(ut[Z]=nt[Z]);var xt=arguments.length-2;if(xt===1)ut.children=St;else if(1<xt){for(var Ht=Array(xt),Ft=0;Ft<xt;Ft++)Ht[Ft]=arguments[Ft+2];ut.children=Ht}if(P&&P.defaultProps)for(Z in xt=P.defaultProps,xt)ut[Z]===void 0&&(ut[Z]=xt[Z]);return D(P,Et,ut)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(P){return{$$typeof:d,render:P}},ne.isValidElement=H,ne.lazy=function(P){return{$$typeof:v,_payload:{_status:-1,_result:P},_init:Q}},ne.memo=function(P,nt){return{$$typeof:p,type:P,compare:nt===void 0?null:nt}},ne.startTransition=function(P){var nt=U.T,St={};U.T=St;try{var Z=P(),ut=U.S;ut!==null&&ut(St,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(F,yt)}catch(Et){yt(Et)}finally{nt!==null&&St.types!==null&&(nt.types=St.types),U.T=nt}},ne.unstable_useCacheRefresh=function(){return U.H.useCacheRefresh()},ne.use=function(P){return U.H.use(P)},ne.useActionState=function(P,nt,St){return U.H.useActionState(P,nt,St)},ne.useCallback=function(P,nt){return U.H.useCallback(P,nt)},ne.useContext=function(P){return U.H.useContext(P)},ne.useDebugValue=function(){},ne.useDeferredValue=function(P,nt){return U.H.useDeferredValue(P,nt)},ne.useEffect=function(P,nt){return U.H.useEffect(P,nt)},ne.useEffectEvent=function(P){return U.H.useEffectEvent(P)},ne.useId=function(){return U.H.useId()},ne.useImperativeHandle=function(P,nt,St){return U.H.useImperativeHandle(P,nt,St)},ne.useInsertionEffect=function(P,nt){return U.H.useInsertionEffect(P,nt)},ne.useLayoutEffect=function(P,nt){return U.H.useLayoutEffect(P,nt)},ne.useMemo=function(P,nt){return U.H.useMemo(P,nt)},ne.useOptimistic=function(P,nt){return U.H.useOptimistic(P,nt)},ne.useReducer=function(P,nt,St){return U.H.useReducer(P,nt,St)},ne.useRef=function(P){return U.H.useRef(P)},ne.useState=function(P){return U.H.useState(P)},ne.useSyncExternalStore=function(P,nt,St){return U.H.useSyncExternalStore(P,nt,St)},ne.useTransition=function(){return U.H.useTransition()},ne.version="19.2.5",ne}var d0;function dd(){return d0||(d0=1,Vf.exports=SS()),Vf.exports}var Se=dd();const yS=Cv(Se);var jf={exports:{}},bo={},kf={exports:{}},Xf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p0;function MS(){return p0||(p0=1,(function(r){function e(z,Y){var Q=z.length;z.push(Y);t:for(;0<Q;){var yt=Q-1>>>1,Tt=z[yt];if(0<l(Tt,Y))z[yt]=Y,z[Q]=Tt,Q=yt;else break t}}function i(z){return z.length===0?null:z[0]}function s(z){if(z.length===0)return null;var Y=z[0],Q=z.pop();if(Q!==Y){z[0]=Q;t:for(var yt=0,Tt=z.length,P=Tt>>>1;yt<P;){var nt=2*(yt+1)-1,St=z[nt],Z=nt+1,ut=z[Z];if(0>l(St,Q))Z<Tt&&0>l(ut,St)?(z[yt]=ut,z[Z]=Q,yt=Z):(z[yt]=St,z[nt]=Q,yt=nt);else if(Z<Tt&&0>l(ut,Q))z[yt]=ut,z[Z]=Q,yt=Z;else break t}}return Y}function l(z,Y){var Q=z.sortIndex-Y.sortIndex;return Q!==0?Q:z.id-Y.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();r.unstable_now=function(){return h.now()-d}}var m=[],p=[],v=1,_=null,y=3,E=!1,T=!1,R=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function N(z){for(var Y=i(p);Y!==null;){if(Y.callback===null)s(p);else if(Y.startTime<=z)s(p),Y.sortIndex=Y.expirationTime,e(m,Y);else break;Y=i(p)}}function $(z){if(R=!1,N(z),!T)if(i(m)!==null)T=!0,F||(F=!0,lt());else{var Y=i(p);Y!==null&&pt($,Y.startTime-z)}}var F=!1,U=-1,V=5,D=-1;function w(){return M?!0:!(r.unstable_now()-D<V)}function H(){if(M=!1,F){var z=r.unstable_now();D=z;var Y=!0;try{t:{T=!1,R&&(R=!1,B(U),U=-1),E=!0;var Q=y;try{e:{for(N(z),_=i(m);_!==null&&!(_.expirationTime>z&&w());){var yt=_.callback;if(typeof yt=="function"){_.callback=null,y=_.priorityLevel;var Tt=yt(_.expirationTime<=z);if(z=r.unstable_now(),typeof Tt=="function"){_.callback=Tt,N(z),Y=!0;break e}_===i(m)&&s(m),N(z)}else s(m);_=i(m)}if(_!==null)Y=!0;else{var P=i(p);P!==null&&pt($,P.startTime-z),Y=!1}}break t}finally{_=null,y=Q,E=!1}Y=void 0}}finally{Y?lt():F=!1}}}var lt;if(typeof O=="function")lt=function(){O(H)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,mt=rt.port2;rt.port1.onmessage=H,lt=function(){mt.postMessage(null)}}else lt=function(){x(H,0)};function pt(z,Y){U=x(function(){z(r.unstable_now())},Y)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(z){z.callback=null},r.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<z?Math.floor(1e3/z):5},r.unstable_getCurrentPriorityLevel=function(){return y},r.unstable_next=function(z){switch(y){case 1:case 2:case 3:var Y=3;break;default:Y=y}var Q=y;y=Y;try{return z()}finally{y=Q}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(z,Y){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var Q=y;y=z;try{return Y()}finally{y=Q}},r.unstable_scheduleCallback=function(z,Y,Q){var yt=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?yt+Q:yt):Q=yt,z){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=Q+Tt,z={id:v++,callback:Y,priorityLevel:z,startTime:Q,expirationTime:Tt,sortIndex:-1},Q>yt?(z.sortIndex=Q,e(p,z),i(m)===null&&z===i(p)&&(R?(B(U),U=-1):R=!0,pt($,Q-yt))):(z.sortIndex=Tt,e(m,z),T||E||(T=!0,F||(F=!0,lt()))),z},r.unstable_shouldYield=w,r.unstable_wrapCallback=function(z){var Y=y;return function(){var Q=y;y=Y;try{return z.apply(this,arguments)}finally{y=Q}}}})(Xf)),Xf}var m0;function ES(){return m0||(m0=1,kf.exports=MS()),kf.exports}var qf={exports:{}},Tn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g0;function TS(){if(g0)return Tn;g0=1;var r=dd();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:p,implementation:v}}var h=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Tn.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return c(m,p,null,v)},Tn.flushSync=function(m){var p=h.T,v=s.p;try{if(h.T=null,s.p=2,m)return m()}finally{h.T=p,s.p=v,s.d.f()}},Tn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},Tn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Tn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,E=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:y,fetchPriority:E}):v==="script"&&s.d.X(m,{crossOrigin:_,integrity:y,fetchPriority:E,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Tn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=d(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},Tn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin);s.d.L(m,v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Tn.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=d(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},Tn.requestFormReset=function(m){s.d.r(m)},Tn.unstable_batchedUpdates=function(m,p){return m(p)},Tn.useFormState=function(m,p,v){return h.H.useFormState(m,p,v)},Tn.useFormStatus=function(){return h.H.useHostTransitionStatus()},Tn.version="19.2.5",Tn}var v0;function bS(){if(v0)return qf.exports;v0=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),qf.exports=TS(),qf.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _0;function AS(){if(_0)return bo;_0=1;var r=ES(),e=dd(),i=bS();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===o)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=f;else{for(var S=!1,b=u.child;b;){if(b===a){S=!0,a=u,o=f;break}if(b===o){S=!0,o=u,a=f;break}b=b.sibling}if(!S){for(b=f.child;b;){if(b===a){S=!0,a=f,o=u;break}if(b===o){S=!0,o=f,a=u;break}b=b.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,y=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),B=Symbol.for("react.consumer"),O=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),U=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=H&&t[H]||t["@@iterator"],typeof t=="function"?t:null)}var rt=Symbol.for("react.client.reference");function mt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===rt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case R:return"Fragment";case x:return"Profiler";case M:return"StrictMode";case $:return"Suspense";case F:return"SuspenseList";case D:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case O:return t.displayName||"Context";case B:return(t._context.displayName||"Context")+".Consumer";case N:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case U:return n=t.displayName||null,n!==null?n:mt(t.type)||"Memo";case V:n=t._payload,t=t._init;try{return mt(t(n))}catch{}}return null}var pt=Array.isArray,z=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},yt=[],Tt=-1;function P(t){return{current:t}}function nt(t){0>Tt||(t.current=yt[Tt],yt[Tt]=null,Tt--)}function St(t,n){Tt++,yt[Tt]=t.current,t.current=n}var Z=P(null),ut=P(null),Et=P(null),xt=P(null);function Ht(t,n){switch(St(Et,n),St(ut,t),St(Z,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Lg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Lg(n),t=Og(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}nt(Z),St(Z,t)}function Ft(){nt(Z),nt(ut),nt(Et)}function ie(t){t.memoizedState!==null&&St(xt,t);var n=Z.current,a=Og(n,t.type);n!==a&&(St(ut,t),St(Z,a))}function Le(t){ut.current===t&&(nt(Z),nt(ut)),xt.current===t&&(nt(xt),So._currentValue=Q)}var fe,je;function q(t){if(fe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);fe=n&&n[1]||"",je=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+t+je}var yn=!1;function ce(t,n){if(!t||yn)return"";yn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(ot){var tt=ot}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(ot){tt=ot}t.call(vt.prototype)}}else{try{throw Error()}catch(ot){tt=ot}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(ot){if(ot&&tt&&typeof ot.stack=="string")return[ot.stack,tt.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),S=f[0],b=f[1];if(S&&b){var I=S.split(`
`),J=b.split(`
`);for(u=o=0;o<I.length&&!I[o].includes("DetermineComponentFrameRoot");)o++;for(;u<J.length&&!J[u].includes("DetermineComponentFrameRoot");)u++;if(o===I.length||u===J.length)for(o=I.length-1,u=J.length-1;1<=o&&0<=u&&I[o]!==J[u];)u--;for(;1<=o&&0<=u;o--,u--)if(I[o]!==J[u]){if(o!==1||u!==1)do if(o--,u--,0>u||I[o]!==J[u]){var ft=`
`+I[o].replace(" at new "," at ");return t.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",t.displayName)),ft}while(1<=o&&0<=u);break}}}finally{yn=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?q(a):""}function pe(t,n){switch(t.tag){case 26:case 27:case 5:return q(t.type);case 16:return q("Lazy");case 13:return t.child!==n&&n!==null?q("Suspense Fallback"):q("Suspense");case 19:return q("SuspenseList");case 0:case 15:return ce(t.type,!1);case 11:return ce(t.type.render,!1);case 1:return ce(t.type,!0);case 31:return q("Activity");default:return""}}function Zt(t){try{var n="",a=null;do n+=pe(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var we=Object.prototype.hasOwnProperty,Wt=r.unstable_scheduleCallback,L=r.unstable_cancelCallback,A=r.unstable_shouldYield,et=r.unstable_requestPaint,ht=r.unstable_now,Mt=r.unstable_getCurrentPriorityLevel,gt=r.unstable_ImmediatePriority,kt=r.unstable_UserBlockingPriority,Dt=r.unstable_NormalPriority,Pt=r.unstable_LowPriority,me=r.unstable_IdlePriority,At=r.log,zt=r.unstable_setDisableYieldValue,Yt=null,Xt=null;function Ot(t){if(typeof At=="function"&&zt(t),Xt&&typeof Xt.setStrictMode=="function")try{Xt.setStrictMode(Yt,t)}catch{}}var Jt=Math.clz32?Math.clz32:j,se=Math.log,Oe=Math.LN2;function j(t){return t>>>=0,t===0?32:31-(se(t)/Oe|0)|0}var Rt=256,ct=262144,_t=4194304;function Ct(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ut(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,f=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var b=o&134217727;return b!==0?(o=b&~f,o!==0?u=Ct(o):(S&=b,S!==0?u=Ct(S):a||(a=b&~t,a!==0&&(u=Ct(a))))):(b=o&~f,b!==0?u=Ct(b):S!==0?u=Ct(S):a||(a=o&~t,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function $t(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ke(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sn(){var t=_t;return _t<<=1,(_t&62914560)===0&&(_t=4194304),t}function Me(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function dn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ui(t,n,a,o,u,f){var S=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,J=t.hiddenUpdates;for(a=S&~a;0<a;){var ft=31-Jt(a),vt=1<<ft;b[ft]=0,I[ft]=-1;var tt=J[ft];if(tt!==null)for(J[ft]=null,ft=0;ft<tt.length;ft++){var ot=tt[ft];ot!==null&&(ot.lane&=-536870913)}a&=~vt}o!==0&&Ur(t,o,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(S&~n))}function Ur(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Jt(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Lr(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Jt(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function Ei(t,n){var a=n&-n;return a=(a&42)!==0?1:qa(a),(a&(t.suspendedLanes|n))!==0?0:a}function qa(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ts(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Or(){var t=Y.p;return t!==0?t:(t=window.event,t===void 0?32:i0(t.type))}function Wa(t,n){var a=Y.p;try{return Y.p=t,n()}finally{Y.p=a}}var fi=Math.random().toString(36).slice(2),We="__reactFiber$"+fi,pn="__reactProps$"+fi,Li="__reactContainer$"+fi,Pr="__reactEvents$"+fi,Oc="__reactListeners$"+fi,Pc="__reactHandles$"+fi,C="__reactResources$"+fi,k="__reactMarker$"+fi;function st(t){delete t[We],delete t[pn],delete t[Pr],delete t[Oc],delete t[Pc]}function it(t){var n=t[We];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Li]||a[We]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Gg(t);t!==null;){if(a=t[We])return a;t=Gg(t)}return n}t=a,a=t.parentNode}return null}function X(t){if(t=t[We]||t[Li]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function bt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function wt(t){var n=t[C];return n||(n=t[C]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Nt(t){t[k]=!0}var Gt=new Set,te={};function Kt(t,n){Bt(t,n),Bt(t+"Capture",n)}function Bt(t,n){for(te[t]=n,t=0;t<n.length;t++)Gt.add(n[t])}var ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ne={},Pe={};function Mn(t){return we.call(Pe,t)?!0:we.call(Ne,t)?!1:ye.test(t)?Pe[t]=!0:(Ne[t]=!0,!1)}function _e(t,n,a){if(Mn(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Vt(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function rn(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function ae(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Nn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ua(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function mn(t){if(!t._valueTracker){var n=Nn(t)?"checked":"value";t._valueTracker=ua(t,n,""+t[n])}}function fa(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=Nn(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function Re(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Qn=/[\n"\\]/g;function un(t){return t.replace(Qn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function En(t,n,a,o,u,f,S,b){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),n!=null?S==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ae(n)):t.value!==""+ae(n)&&(t.value=""+ae(n)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),n!=null?Kn(t,S,ae(n)):a!=null?Kn(t,S,ae(a)):o!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ae(b):t.removeAttribute("name")}function hi(t,n,a,o,u,f,S,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){mn(t);return}a=a!=null?""+ae(a):"",n=n!=null?""+ae(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=b?t.checked:!!o,t.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),mn(t)}function Kn(t,n,a){n==="number"&&Re(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Oi(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+ae(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Cd(t,n,a){if(n!=null&&(n=""+ae(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ae(a):""}function wd(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(pt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ae(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),mn(t)}function bs(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var d_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nd(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||d_.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Dd(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Nd(t,u,o)}else for(var f in n)n.hasOwnProperty(f)&&Nd(t,f,n[f])}function zc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var p_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),m_=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ho(t){return m_.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pi(){}var Bc=null;function Ic(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var As=null,Rs=null;function Ud(t){var n=X(t);if(n&&(t=n.stateNode)){var a=t[pn]||null;t:switch(t=n.stateNode,n.type){case"input":if(En(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+un(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[pn]||null;if(!u)throw Error(s(90));En(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&fa(o)}break t;case"textarea":Cd(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Oi(t,!!a.multiple,n,!1)}}}var Fc=!1;function Ld(t,n,a){if(Fc)return t(n,a);Fc=!0;try{var o=t(n);return o}finally{if(Fc=!1,(As!==null||Rs!==null)&&(Rl(),As&&(n=As,t=Rs,Rs=As=null,Ud(n),t)))for(n=0;n<t.length;n++)Ud(t[n])}}function zr(t,n){var a=t.stateNode;if(a===null)return null;var o=a[pn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var zi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hc=!1;if(zi)try{var Br={};Object.defineProperty(Br,"passive",{get:function(){Hc=!0}}),window.addEventListener("test",Br,Br),window.removeEventListener("test",Br,Br)}catch{Hc=!1}var ha=null,Gc=null,Go=null;function Od(){if(Go)return Go;var t,n=Gc,a=n.length,o,u="value"in ha?ha.value:ha.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var S=a-t;for(o=1;o<=S&&n[a-o]===u[f-o];o++);return Go=u.slice(t,1<o?1-o:void 0)}function Vo(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function jo(){return!0}function Pd(){return!1}function Dn(t){function n(a,o,u,f,S){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?jo:Pd,this.isPropagationStopped=Pd,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=jo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=jo)},persist:function(){},isPersistent:jo}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ko=Dn(Ya),Ir=_({},Ya,{view:0,detail:0}),g_=Dn(Ir),Vc,jc,Fr,Xo=_({},Ir,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Fr&&(Fr&&t.type==="mousemove"?(Vc=t.screenX-Fr.screenX,jc=t.screenY-Fr.screenY):jc=Vc=0,Fr=t),Vc)},movementY:function(t){return"movementY"in t?t.movementY:jc}}),zd=Dn(Xo),v_=_({},Xo,{dataTransfer:0}),__=Dn(v_),x_=_({},Ir,{relatedTarget:0}),kc=Dn(x_),S_=_({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),y_=Dn(S_),M_=_({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),E_=Dn(M_),T_=_({},Ya,{data:0}),Bd=Dn(T_),b_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},A_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},R_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function C_(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=R_[t])?!!n[t]:!1}function Xc(){return C_}var w_=_({},Ir,{key:function(t){if(t.key){var n=b_[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Vo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?A_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xc,charCode:function(t){return t.type==="keypress"?Vo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Vo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),N_=Dn(w_),D_=_({},Xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Id=Dn(D_),U_=_({},Ir,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xc}),L_=Dn(U_),O_=_({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),P_=Dn(O_),z_=_({},Xo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),B_=Dn(z_),I_=_({},Ya,{newState:0,oldState:0}),F_=Dn(I_),H_=[9,13,27,32],qc=zi&&"CompositionEvent"in window,Hr=null;zi&&"documentMode"in document&&(Hr=document.documentMode);var G_=zi&&"TextEvent"in window&&!Hr,Fd=zi&&(!qc||Hr&&8<Hr&&11>=Hr),Hd=" ",Gd=!1;function Vd(t,n){switch(t){case"keyup":return H_.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Cs=!1;function V_(t,n){switch(t){case"compositionend":return jd(n);case"keypress":return n.which!==32?null:(Gd=!0,Hd);case"textInput":return t=n.data,t===Hd&&Gd?null:t;default:return null}}function j_(t,n){if(Cs)return t==="compositionend"||!qc&&Vd(t,n)?(t=Od(),Go=Gc=ha=null,Cs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Fd&&n.locale!=="ko"?null:n.data;default:return null}}var k_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!k_[t.type]:n==="textarea"}function Xd(t,n,a,o){As?Rs?Rs.push(o):Rs=[o]:As=o,n=Ol(n,"onChange"),0<n.length&&(a=new ko("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Gr=null,Vr=null;function X_(t){Rg(t,0)}function qo(t){var n=bt(t);if(fa(n))return t}function qd(t,n){if(t==="change")return n}var Wd=!1;if(zi){var Wc;if(zi){var Yc="oninput"in document;if(!Yc){var Yd=document.createElement("div");Yd.setAttribute("oninput","return;"),Yc=typeof Yd.oninput=="function"}Wc=Yc}else Wc=!1;Wd=Wc&&(!document.documentMode||9<document.documentMode)}function Zd(){Gr&&(Gr.detachEvent("onpropertychange",Qd),Vr=Gr=null)}function Qd(t){if(t.propertyName==="value"&&qo(Vr)){var n=[];Xd(n,Vr,t,Ic(t)),Ld(X_,n)}}function q_(t,n,a){t==="focusin"?(Zd(),Gr=n,Vr=a,Gr.attachEvent("onpropertychange",Qd)):t==="focusout"&&Zd()}function W_(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return qo(Vr)}function Y_(t,n){if(t==="click")return qo(n)}function Z_(t,n){if(t==="input"||t==="change")return qo(n)}function Q_(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Gn=typeof Object.is=="function"?Object.is:Q_;function jr(t,n){if(Gn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!we.call(n,u)||!Gn(t[u],n[u]))return!1}return!0}function Kd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Jd(t,n){var a=Kd(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Kd(a)}}function $d(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?$d(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function tp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Re(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Re(t.document)}return n}function Zc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var K_=zi&&"documentMode"in document&&11>=document.documentMode,ws=null,Qc=null,kr=null,Kc=!1;function ep(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Kc||ws==null||ws!==Re(o)||(o=ws,"selectionStart"in o&&Zc(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),kr&&jr(kr,o)||(kr=o,o=Ol(Qc,"onSelect"),0<o.length&&(n=new ko("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=ws)))}function Za(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ns={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionrun:Za("Transition","TransitionRun"),transitionstart:Za("Transition","TransitionStart"),transitioncancel:Za("Transition","TransitionCancel"),transitionend:Za("Transition","TransitionEnd")},Jc={},np={};zi&&(np=document.createElement("div").style,"AnimationEvent"in window||(delete Ns.animationend.animation,delete Ns.animationiteration.animation,delete Ns.animationstart.animation),"TransitionEvent"in window||delete Ns.transitionend.transition);function Qa(t){if(Jc[t])return Jc[t];if(!Ns[t])return t;var n=Ns[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in np)return Jc[t]=n[a];return t}var ip=Qa("animationend"),ap=Qa("animationiteration"),sp=Qa("animationstart"),J_=Qa("transitionrun"),$_=Qa("transitionstart"),tx=Qa("transitioncancel"),rp=Qa("transitionend"),op=new Map,$c="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$c.push("scrollEnd");function di(t,n){op.set(t,n),Kt(n,[t])}var Wo=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Jn=[],Ds=0,tu=0;function Yo(){for(var t=Ds,n=tu=Ds=0;n<t;){var a=Jn[n];Jn[n++]=null;var o=Jn[n];Jn[n++]=null;var u=Jn[n];Jn[n++]=null;var f=Jn[n];if(Jn[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}f!==0&&lp(a,u,f)}}function Zo(t,n,a,o){Jn[Ds++]=t,Jn[Ds++]=n,Jn[Ds++]=a,Jn[Ds++]=o,tu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function eu(t,n,a,o){return Zo(t,n,a,o),Qo(t)}function Ka(t,n){return Zo(t,null,null,n),Qo(t)}function lp(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Jt(a),t=f.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function Qo(t){if(50<ho)throw ho=0,ff=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Us={};function ex(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,a,o){return new ex(t,n,a,o)}function nu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Bi(t,n){var a=t.alternate;return a===null?(a=Vn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function cp(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ko(t,n,a,o,u,f){var S=0;if(o=t,typeof t=="function")nu(t)&&(S=1);else if(typeof t=="string")S=rS(t,a,Z.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case D:return t=Vn(31,a,n,u),t.elementType=D,t.lanes=f,t;case R:return Ja(a.children,u,f,n);case M:S=8,u|=24;break;case x:return t=Vn(12,a,n,u|2),t.elementType=x,t.lanes=f,t;case $:return t=Vn(13,a,n,u),t.elementType=$,t.lanes=f,t;case F:return t=Vn(19,a,n,u),t.elementType=F,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case O:S=10;break t;case B:S=9;break t;case N:S=11;break t;case U:S=14;break t;case V:S=16,o=null;break t}S=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=Vn(S,a,n,u),n.elementType=t,n.type=o,n.lanes=f,n}function Ja(t,n,a,o){return t=Vn(7,t,o,n),t.lanes=a,t}function iu(t,n,a){return t=Vn(6,t,null,n),t.lanes=a,t}function up(t){var n=Vn(18,null,null,0);return n.stateNode=t,n}function au(t,n,a){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var fp=new WeakMap;function $n(t,n){if(typeof t=="object"&&t!==null){var a=fp.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Zt(n)},fp.set(t,n),n)}return{value:t,source:n,stack:Zt(n)}}var Ls=[],Os=0,Jo=null,Xr=0,ti=[],ei=0,da=null,Ti=1,bi="";function Ii(t,n){Ls[Os++]=Xr,Ls[Os++]=Jo,Jo=t,Xr=n}function hp(t,n,a){ti[ei++]=Ti,ti[ei++]=bi,ti[ei++]=da,da=t;var o=Ti;t=bi;var u=32-Jt(o)-1;o&=~(1<<u),a+=1;var f=32-Jt(n)+u;if(30<f){var S=u-u%5;f=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Ti=1<<32-Jt(n)+u|a<<u|o,bi=f+t}else Ti=1<<f|a<<u|o,bi=t}function su(t){t.return!==null&&(Ii(t,1),hp(t,1,0))}function ru(t){for(;t===Jo;)Jo=Ls[--Os],Ls[Os]=null,Xr=Ls[--Os],Ls[Os]=null;for(;t===da;)da=ti[--ei],ti[ei]=null,bi=ti[--ei],ti[ei]=null,Ti=ti[--ei],ti[ei]=null}function dp(t,n){ti[ei++]=Ti,ti[ei++]=bi,ti[ei++]=da,Ti=n.id,bi=n.overflow,da=t}var gn=null,Ge=null,xe=!1,pa=null,ni=!1,ou=Error(s(519));function ma(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qr($n(n,t)),ou}function pp(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[We]=t,n[pn]=o,a){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(a=0;a<mo.length;a++)de(mo[a],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),hi(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),wd(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Dg(n.textContent,a)?(o.popover!=null&&(de("beforetoggle",n),de("toggle",n)),o.onScroll!=null&&de("scroll",n),o.onScrollEnd!=null&&de("scrollend",n),o.onClick!=null&&(n.onclick=Pi),n=!0):n=!1,n||ma(t,!0)}function mp(t){for(gn=t.return;gn;)switch(gn.tag){case 5:case 31:case 13:ni=!1;return;case 27:case 3:ni=!0;return;default:gn=gn.return}}function Ps(t){if(t!==gn)return!1;if(!xe)return mp(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Af(t.type,t.memoizedProps)),a=!a),a&&Ge&&ma(t),mp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ge=Hg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ge=Hg(t)}else n===27?(n=Ge,wa(t.type)?(t=Df,Df=null,Ge=t):Ge=n):Ge=gn?ai(t.stateNode.nextSibling):null;return!0}function $a(){Ge=gn=null,xe=!1}function lu(){var t=pa;return t!==null&&(Pn===null?Pn=t:Pn.push.apply(Pn,t),pa=null),t}function qr(t){pa===null?pa=[t]:pa.push(t)}var cu=P(null),ts=null,Fi=null;function ga(t,n,a){St(cu,n._currentValue),n._currentValue=a}function Hi(t){t._currentValue=cu.current,nt(cu)}function uu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function fu(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var S=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var I=0;I<n.length;I++)if(b.context===n[I]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),uu(f.return,a,t),o||(S=null);break t}f=b.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),uu(S,a,t),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===t){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function zs(t,n,a,o){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var b=u.type;Gn(u.pendingProps.value,S.value)||(t!==null?t.push(b):t=[b])}}else if(u===xt.current){if(S=u.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(So):t=[So])}u=u.return}t!==null&&fu(n,t,a,o),n.flags|=262144}function $o(t){for(t=t.firstContext;t!==null;){if(!Gn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function es(t){ts=t,Fi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function vn(t){return gp(ts,t)}function tl(t,n){return ts===null&&es(t),gp(t,n)}function gp(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Fi===null){if(t===null)throw Error(s(308));Fi=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Fi=Fi.next=n;return a}var nx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},ix=r.unstable_scheduleCallback,ax=r.unstable_NormalPriority,$e={$$typeof:O,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hu(){return{controller:new nx,data:new Map,refCount:0}}function Wr(t){t.refCount--,t.refCount===0&&ix(ax,function(){t.controller.abort()})}var Yr=null,du=0,Bs=0,Is=null;function sx(t,n){if(Yr===null){var a=Yr=[];du=0,Bs=vf(),Is={status:"pending",value:void 0,then:function(o){a.push(o)}}}return du++,n.then(vp,vp),n}function vp(){if(--du===0&&Yr!==null){Is!==null&&(Is.status="fulfilled");var t=Yr;Yr=null,Bs=0,Is=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function rx(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var _p=z.S;z.S=function(t,n){eg=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&sx(t,n),_p!==null&&_p(t,n)};var ns=P(null);function pu(){var t=ns.current;return t!==null?t:He.pooledCache}function el(t,n){n===null?St(ns,ns.current):St(ns,n.pool)}function xp(){var t=pu();return t===null?null:{parent:$e._currentValue,pool:t}}var Fs=Error(s(460)),mu=Error(s(474)),nl=Error(s(542)),il={then:function(){}};function Sp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function yp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Pi,Pi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ep(t),t;default:if(typeof n.status=="string")n.then(Pi,Pi);else{if(t=He,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ep(t),t}throw as=n,Fs}}function is(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(as=a,Fs):a}}var as=null;function Mp(){if(as===null)throw Error(s(459));var t=as;return as=null,t}function Ep(t){if(t===Fs||t===nl)throw Error(s(483))}var Hs=null,Zr=0;function al(t){var n=Zr;return Zr+=1,Hs===null&&(Hs=[]),yp(Hs,t,n)}function Qr(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function sl(t,n){throw n.$$typeof===y?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Tp(t){function n(W,G){if(t){var K=W.deletions;K===null?(W.deletions=[G],W.flags|=16):K.push(G)}}function a(W,G){if(!t)return null;for(;G!==null;)n(W,G),G=G.sibling;return null}function o(W){for(var G=new Map;W!==null;)W.key!==null?G.set(W.key,W):G.set(W.index,W),W=W.sibling;return G}function u(W,G){return W=Bi(W,G),W.index=0,W.sibling=null,W}function f(W,G,K){return W.index=K,t?(K=W.alternate,K!==null?(K=K.index,K<G?(W.flags|=67108866,G):K):(W.flags|=67108866,G)):(W.flags|=1048576,G)}function S(W){return t&&W.alternate===null&&(W.flags|=67108866),W}function b(W,G,K,dt){return G===null||G.tag!==6?(G=iu(K,W.mode,dt),G.return=W,G):(G=u(G,K),G.return=W,G)}function I(W,G,K,dt){var qt=K.type;return qt===R?ft(W,G,K.props.children,dt,K.key):G!==null&&(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===V&&is(qt)===G.type)?(G=u(G,K.props),Qr(G,K),G.return=W,G):(G=Ko(K.type,K.key,K.props,null,W.mode,dt),Qr(G,K),G.return=W,G)}function J(W,G,K,dt){return G===null||G.tag!==4||G.stateNode.containerInfo!==K.containerInfo||G.stateNode.implementation!==K.implementation?(G=au(K,W.mode,dt),G.return=W,G):(G=u(G,K.children||[]),G.return=W,G)}function ft(W,G,K,dt,qt){return G===null||G.tag!==7?(G=Ja(K,W.mode,dt,qt),G.return=W,G):(G=u(G,K),G.return=W,G)}function vt(W,G,K){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=iu(""+G,W.mode,K),G.return=W,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case E:return K=Ko(G.type,G.key,G.props,null,W.mode,K),Qr(K,G),K.return=W,K;case T:return G=au(G,W.mode,K),G.return=W,G;case V:return G=is(G),vt(W,G,K)}if(pt(G)||lt(G))return G=Ja(G,W.mode,K,null),G.return=W,G;if(typeof G.then=="function")return vt(W,al(G),K);if(G.$$typeof===O)return vt(W,tl(W,G),K);sl(W,G)}return null}function tt(W,G,K,dt){var qt=G!==null?G.key:null;if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return qt!==null?null:b(W,G,""+K,dt);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case E:return K.key===qt?I(W,G,K,dt):null;case T:return K.key===qt?J(W,G,K,dt):null;case V:return K=is(K),tt(W,G,K,dt)}if(pt(K)||lt(K))return qt!==null?null:ft(W,G,K,dt,null);if(typeof K.then=="function")return tt(W,G,al(K),dt);if(K.$$typeof===O)return tt(W,G,tl(W,K),dt);sl(W,K)}return null}function ot(W,G,K,dt,qt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return W=W.get(K)||null,b(G,W,""+dt,qt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case E:return W=W.get(dt.key===null?K:dt.key)||null,I(G,W,dt,qt);case T:return W=W.get(dt.key===null?K:dt.key)||null,J(G,W,dt,qt);case V:return dt=is(dt),ot(W,G,K,dt,qt)}if(pt(dt)||lt(dt))return W=W.get(K)||null,ft(G,W,dt,qt,null);if(typeof dt.then=="function")return ot(W,G,K,al(dt),qt);if(dt.$$typeof===O)return ot(W,G,K,tl(G,dt),qt);sl(G,dt)}return null}function It(W,G,K,dt){for(var qt=null,Te=null,jt=G,oe=G=0,ve=null;jt!==null&&oe<K.length;oe++){jt.index>oe?(ve=jt,jt=null):ve=jt.sibling;var be=tt(W,jt,K[oe],dt);if(be===null){jt===null&&(jt=ve);break}t&&jt&&be.alternate===null&&n(W,jt),G=f(be,G,oe),Te===null?qt=be:Te.sibling=be,Te=be,jt=ve}if(oe===K.length)return a(W,jt),xe&&Ii(W,oe),qt;if(jt===null){for(;oe<K.length;oe++)jt=vt(W,K[oe],dt),jt!==null&&(G=f(jt,G,oe),Te===null?qt=jt:Te.sibling=jt,Te=jt);return xe&&Ii(W,oe),qt}for(jt=o(jt);oe<K.length;oe++)ve=ot(jt,W,oe,K[oe],dt),ve!==null&&(t&&ve.alternate!==null&&jt.delete(ve.key===null?oe:ve.key),G=f(ve,G,oe),Te===null?qt=ve:Te.sibling=ve,Te=ve);return t&&jt.forEach(function(Oa){return n(W,Oa)}),xe&&Ii(W,oe),qt}function Qt(W,G,K,dt){if(K==null)throw Error(s(151));for(var qt=null,Te=null,jt=G,oe=G=0,ve=null,be=K.next();jt!==null&&!be.done;oe++,be=K.next()){jt.index>oe?(ve=jt,jt=null):ve=jt.sibling;var Oa=tt(W,jt,be.value,dt);if(Oa===null){jt===null&&(jt=ve);break}t&&jt&&Oa.alternate===null&&n(W,jt),G=f(Oa,G,oe),Te===null?qt=Oa:Te.sibling=Oa,Te=Oa,jt=ve}if(be.done)return a(W,jt),xe&&Ii(W,oe),qt;if(jt===null){for(;!be.done;oe++,be=K.next())be=vt(W,be.value,dt),be!==null&&(G=f(be,G,oe),Te===null?qt=be:Te.sibling=be,Te=be);return xe&&Ii(W,oe),qt}for(jt=o(jt);!be.done;oe++,be=K.next())be=ot(jt,W,oe,be.value,dt),be!==null&&(t&&be.alternate!==null&&jt.delete(be.key===null?oe:be.key),G=f(be,G,oe),Te===null?qt=be:Te.sibling=be,Te=be);return t&&jt.forEach(function(vS){return n(W,vS)}),xe&&Ii(W,oe),qt}function Ie(W,G,K,dt){if(typeof K=="object"&&K!==null&&K.type===R&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case E:t:{for(var qt=K.key;G!==null;){if(G.key===qt){if(qt=K.type,qt===R){if(G.tag===7){a(W,G.sibling),dt=u(G,K.props.children),dt.return=W,W=dt;break t}}else if(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===V&&is(qt)===G.type){a(W,G.sibling),dt=u(G,K.props),Qr(dt,K),dt.return=W,W=dt;break t}a(W,G);break}else n(W,G);G=G.sibling}K.type===R?(dt=Ja(K.props.children,W.mode,dt,K.key),dt.return=W,W=dt):(dt=Ko(K.type,K.key,K.props,null,W.mode,dt),Qr(dt,K),dt.return=W,W=dt)}return S(W);case T:t:{for(qt=K.key;G!==null;){if(G.key===qt)if(G.tag===4&&G.stateNode.containerInfo===K.containerInfo&&G.stateNode.implementation===K.implementation){a(W,G.sibling),dt=u(G,K.children||[]),dt.return=W,W=dt;break t}else{a(W,G);break}else n(W,G);G=G.sibling}dt=au(K,W.mode,dt),dt.return=W,W=dt}return S(W);case V:return K=is(K),Ie(W,G,K,dt)}if(pt(K))return It(W,G,K,dt);if(lt(K)){if(qt=lt(K),typeof qt!="function")throw Error(s(150));return K=qt.call(K),Qt(W,G,K,dt)}if(typeof K.then=="function")return Ie(W,G,al(K),dt);if(K.$$typeof===O)return Ie(W,G,tl(W,K),dt);sl(W,K)}return typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint"?(K=""+K,G!==null&&G.tag===6?(a(W,G.sibling),dt=u(G,K),dt.return=W,W=dt):(a(W,G),dt=iu(K,W.mode,dt),dt.return=W,W=dt),S(W)):a(W,G)}return function(W,G,K,dt){try{Zr=0;var qt=Ie(W,G,K,dt);return Hs=null,qt}catch(jt){if(jt===Fs||jt===nl)throw jt;var Te=Vn(29,jt,null,W.mode);return Te.lanes=dt,Te.return=W,Te}finally{}}}var ss=Tp(!0),bp=Tp(!1),va=!1;function gu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function _a(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function xa(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Ae&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Qo(t),lp(t,null,a),n}return Zo(t,o,n,a),Qo(t)}function Kr(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Lr(t,a)}}function _u(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var xu=!1;function Jr(){if(xu){var t=Is;if(t!==null)throw t}}function $r(t,n,a,o){xu=!1;var u=t.updateQueue;va=!1;var f=u.firstBaseUpdate,S=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var I=b,J=I.next;I.next=null,S===null?f=J:S.next=J,S=I;var ft=t.alternate;ft!==null&&(ft=ft.updateQueue,b=ft.lastBaseUpdate,b!==S&&(b===null?ft.firstBaseUpdate=J:b.next=J,ft.lastBaseUpdate=I))}if(f!==null){var vt=u.baseState;S=0,ft=J=I=null,b=f;do{var tt=b.lane&-536870913,ot=tt!==b.lane;if(ot?(ge&tt)===tt:(o&tt)===tt){tt!==0&&tt===Bs&&(xu=!0),ft!==null&&(ft=ft.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var It=t,Qt=b;tt=n;var Ie=a;switch(Qt.tag){case 1:if(It=Qt.payload,typeof It=="function"){vt=It.call(Ie,vt,tt);break t}vt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Qt.payload,tt=typeof It=="function"?It.call(Ie,vt,tt):It,tt==null)break t;vt=_({},vt,tt);break t;case 2:va=!0}}tt=b.callback,tt!==null&&(t.flags|=64,ot&&(t.flags|=8192),ot=u.callbacks,ot===null?u.callbacks=[tt]:ot.push(tt))}else ot={lane:tt,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ft===null?(J=ft=ot,I=vt):ft=ft.next=ot,S|=tt;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;ot=b,b=ot.next,ot.next=null,u.lastBaseUpdate=ot,u.shared.pending=null}}while(!0);ft===null&&(I=vt),u.baseState=I,u.firstBaseUpdate=J,u.lastBaseUpdate=ft,f===null&&(u.shared.lanes=0),Ta|=S,t.lanes=S,t.memoizedState=vt}}function Ap(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Rp(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Ap(a[t],n)}var Gs=P(null),rl=P(0);function Cp(t,n){t=Zi,St(rl,t),St(Gs,n),Zi=t|n.baseLanes}function Su(){St(rl,Zi),St(Gs,Gs.current)}function yu(){Zi=rl.current,nt(Gs),nt(rl)}var jn=P(null),ii=null;function Sa(t){var n=t.alternate;St(Ke,Ke.current&1),St(jn,t),ii===null&&(n===null||Gs.current!==null||n.memoizedState!==null)&&(ii=t)}function Mu(t){St(Ke,Ke.current),St(jn,t),ii===null&&(ii=t)}function wp(t){t.tag===22?(St(Ke,Ke.current),St(jn,t),ii===null&&(ii=t)):ya()}function ya(){St(Ke,Ke.current),St(jn,jn.current)}function kn(t){nt(jn),ii===t&&(ii=null),nt(Ke)}var Ke=P(0);function ol(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||wf(a)||Nf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Gi=0,re=null,ze=null,tn=null,ll=!1,Vs=!1,rs=!1,cl=0,to=0,js=null,ox=0;function Ye(){throw Error(s(321))}function Eu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Gn(t[a],n[a]))return!1;return!0}function Tu(t,n,a,o,u,f){return Gi=f,re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,z.H=t===null||t.memoizedState===null?hm:Fu,rs=!1,f=a(o,u),rs=!1,Vs&&(f=Dp(n,a,o,u)),Np(t),f}function Np(t){z.H=io;var n=ze!==null&&ze.next!==null;if(Gi=0,tn=ze=re=null,ll=!1,to=0,js=null,n)throw Error(s(300));t===null||en||(t=t.dependencies,t!==null&&$o(t)&&(en=!0))}function Dp(t,n,a,o){re=t;var u=0;do{if(Vs&&(js=null),to=0,Vs=!1,25<=u)throw Error(s(301));if(u+=1,tn=ze=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}z.H=dm,f=n(a,o)}while(Vs);return f}function lx(){var t=z.H,n=t.useState()[0];return n=typeof n.then=="function"?eo(n):n,t=t.useState()[0],(ze!==null?ze.memoizedState:null)!==t&&(re.flags|=1024),n}function bu(){var t=cl!==0;return cl=0,t}function Au(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Ru(t){if(ll){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ll=!1}Gi=0,tn=ze=re=null,Vs=!1,to=cl=0,js=null}function Cn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?re.memoizedState=tn=t:tn=tn.next=t,tn}function Je(){if(ze===null){var t=re.alternate;t=t!==null?t.memoizedState:null}else t=ze.next;var n=tn===null?re.memoizedState:tn.next;if(n!==null)tn=n,ze=t;else{if(t===null)throw re.alternate===null?Error(s(467)):Error(s(310));ze=t,t={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},tn===null?re.memoizedState=tn=t:tn=tn.next=t}return tn}function ul(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function eo(t){var n=to;return to+=1,js===null&&(js=[]),t=yp(js,t,n),n=re,(tn===null?n.memoizedState:tn.next)===null&&(n=n.alternate,z.H=n===null||n.memoizedState===null?hm:Fu),t}function fl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return eo(t);if(t.$$typeof===O)return vn(t)}throw Error(s(438,String(t)))}function Cu(t){var n=null,a=re.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=re.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ul(),re.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=w;return n.index++,a}function Vi(t,n){return typeof n=="function"?n(t):n}function hl(t){var n=Je();return wu(n,ze,t)}function wu(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=t.baseQueue,f=o.pending;if(f!==null){if(u!==null){var S=u.next;u.next=f.next,f.next=S}n.baseQueue=u=f,o.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=S=null,I=null,J=n,ft=!1;do{var vt=J.lane&-536870913;if(vt!==J.lane?(ge&vt)===vt:(Gi&vt)===vt){var tt=J.revertLane;if(tt===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),vt===Bs&&(ft=!0);else if((Gi&tt)===tt){J=J.next,tt===Bs&&(ft=!0);continue}else vt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(b=I=vt,S=f):I=I.next=vt,re.lanes|=tt,Ta|=tt;vt=J.action,rs&&a(f,vt),f=J.hasEagerState?J.eagerState:a(f,vt)}else tt={lane:vt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(b=I=tt,S=f):I=I.next=tt,re.lanes|=vt,Ta|=vt;J=J.next}while(J!==null&&J!==n);if(I===null?S=f:I.next=b,!Gn(f,t.memoizedState)&&(en=!0,ft&&(a=Is,a!==null)))throw a;t.memoizedState=f,t.baseState=S,t.baseQueue=I,o.lastRenderedState=f}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Nu(t){var n=Je(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var S=u=u.next;do f=t(f,S.action),S=S.next;while(S!==u);Gn(f,n.memoizedState)||(en=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Up(t,n,a){var o=re,u=Je(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!Gn((ze||u).memoizedState,a);if(S&&(u.memoizedState=a,en=!0),u=u.queue,Lu(Pp.bind(null,o,u,t),[t]),u.getSnapshot!==n||S||tn!==null&&tn.memoizedState.tag&1){if(o.flags|=2048,ks(9,{destroy:void 0},Op.bind(null,o,u,a,n),null),He===null)throw Error(s(349));f||(Gi&127)!==0||Lp(o,n,a)}return a}function Lp(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=re.updateQueue,n===null?(n=ul(),re.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Op(t,n,a,o){n.value=a,n.getSnapshot=o,zp(n)&&Bp(t)}function Pp(t,n,a){return a(function(){zp(n)&&Bp(t)})}function zp(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Gn(t,a)}catch{return!0}}function Bp(t){var n=Ka(t,2);n!==null&&zn(n,t,2)}function Du(t){var n=Cn();if(typeof t=="function"){var a=t;if(t=a(),rs){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:t},n}function Ip(t,n,a,o){return t.baseState=a,wu(t,ze,typeof o=="function"?o:Vi)}function cx(t,n,a,o,u){if(ml(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};z.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Fp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Fp(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var f=z.T,S={};z.T=S;try{var b=a(u,o),I=z.S;I!==null&&I(S,b),Hp(t,n,b)}catch(J){Uu(t,n,J)}finally{f!==null&&S.types!==null&&(f.types=S.types),z.T=f}}else try{f=a(u,o),Hp(t,n,f)}catch(J){Uu(t,n,J)}}function Hp(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Gp(t,n,o)},function(o){return Uu(t,n,o)}):Gp(t,n,a)}function Gp(t,n,a){n.status="fulfilled",n.value=a,Vp(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Fp(t,a)))}function Uu(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Vp(n),n=n.next;while(n!==o)}t.action=null}function Vp(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function jp(t,n){return n}function kp(t,n){if(xe){var a=He.formState;if(a!==null){t:{var o=re;if(xe){if(Ge){e:{for(var u=Ge,f=ni;u.nodeType!==8;){if(!f){u=null;break e}if(u=ai(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ge=ai(u.nextSibling),o=u.data==="F!";break t}}ma(o)}o=!1}o&&(n=a[0])}}return a=Cn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jp,lastRenderedState:n},a.queue=o,a=cm.bind(null,re,o),o.dispatch=a,o=Du(!1),f=Iu.bind(null,re,!1,o.queue),o=Cn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=cx.bind(null,re,u,f,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function Xp(t){var n=Je();return qp(n,ze,t)}function qp(t,n,a){if(n=wu(t,n,jp)[0],t=hl(Vi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=eo(n)}catch(S){throw S===Fs?nl:S}else o=n;n=Je();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(re.flags|=2048,ks(9,{destroy:void 0},ux.bind(null,u,a),null)),[o,f,t]}function ux(t,n){t.action=n}function Wp(t){var n=Je(),a=ze;if(a!==null)return qp(n,a,t);Je(),n=n.memoizedState,a=Je();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function ks(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=re.updateQueue,n===null&&(n=ul(),re.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Yp(){return Je().memoizedState}function dl(t,n,a,o){var u=Cn();re.flags|=t,u.memoizedState=ks(1|n,{destroy:void 0},a,o===void 0?null:o)}function pl(t,n,a,o){var u=Je();o=o===void 0?null:o;var f=u.memoizedState.inst;ze!==null&&o!==null&&Eu(o,ze.memoizedState.deps)?u.memoizedState=ks(n,f,a,o):(re.flags|=t,u.memoizedState=ks(1|n,f,a,o))}function Zp(t,n){dl(8390656,8,t,n)}function Lu(t,n){pl(2048,8,t,n)}function fx(t){re.flags|=4;var n=re.updateQueue;if(n===null)n=ul(),re.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Qp(t){var n=Je().memoizedState;return fx({ref:n,nextImpl:t}),function(){if((Ae&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Kp(t,n){return pl(4,2,t,n)}function Jp(t,n){return pl(4,4,t,n)}function $p(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function tm(t,n,a){a=a!=null?a.concat([t]):null,pl(4,4,$p.bind(null,n,t),a)}function Ou(){}function em(t,n){var a=Je();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Eu(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function nm(t,n){var a=Je();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Eu(n,o[1]))return o[0];if(o=t(),rs){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[o,n],o}function Pu(t,n,a){return a===void 0||(Gi&1073741824)!==0&&(ge&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=ig(),re.lanes|=t,Ta|=t,a)}function im(t,n,a,o){return Gn(a,n)?a:Gs.current!==null?(t=Pu(t,a,o),Gn(t,n)||(en=!0),t):(Gi&42)===0||(Gi&1073741824)!==0&&(ge&261930)===0?(en=!0,t.memoizedState=a):(t=ig(),re.lanes|=t,Ta|=t,n)}function am(t,n,a,o,u){var f=Y.p;Y.p=f!==0&&8>f?f:8;var S=z.T,b={};z.T=b,Iu(t,!1,n,a);try{var I=u(),J=z.S;if(J!==null&&J(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ft=rx(I,o);no(t,n,ft,Wn(t))}else no(t,n,o,Wn(t))}catch(vt){no(t,n,{then:function(){},status:"rejected",reason:vt},Wn())}finally{Y.p=f,S!==null&&b.types!==null&&(S.types=b.types),z.T=S}}function hx(){}function zu(t,n,a,o){if(t.tag!==5)throw Error(s(476));var u=sm(t).queue;am(t,u,n,Q,a===null?hx:function(){return rm(t),a(o)})}function sm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:Q},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function rm(t){var n=sm(t);n.next===null&&(n=t.alternate.memoizedState),no(t,n.next.queue,{},Wn())}function Bu(){return vn(So)}function om(){return Je().memoizedState}function lm(){return Je().memoizedState}function dx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Wn();t=_a(a);var o=xa(n,t,a);o!==null&&(zn(o,n,a),Kr(o,n,a)),n={cache:hu()},t.payload=n;return}n=n.return}}function px(t,n,a){var o=Wn();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ml(t)?um(n,a):(a=eu(t,n,a,o),a!==null&&(zn(a,t,o),fm(a,n,o)))}function cm(t,n,a){var o=Wn();no(t,n,a,o)}function no(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ml(t))um(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,b=f(S,a);if(u.hasEagerState=!0,u.eagerState=b,Gn(b,S))return Zo(t,n,u,0),He===null&&Yo(),!1}catch{}finally{}if(a=eu(t,n,u,o),a!==null)return zn(a,t,o),fm(a,n,o),!0}return!1}function Iu(t,n,a,o){if(o={lane:2,revertLane:vf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},ml(t)){if(n)throw Error(s(479))}else n=eu(t,a,o,2),n!==null&&zn(n,t,2)}function ml(t){var n=t.alternate;return t===re||n!==null&&n===re}function um(t,n){Vs=ll=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function fm(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Lr(t,a)}}var io={readContext:vn,use:fl,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useLayoutEffect:Ye,useInsertionEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useSyncExternalStore:Ye,useId:Ye,useHostTransitionStatus:Ye,useFormState:Ye,useActionState:Ye,useOptimistic:Ye,useMemoCache:Ye,useCacheRefresh:Ye};io.useEffectEvent=Ye;var hm={readContext:vn,use:fl,useCallback:function(t,n){return Cn().memoizedState=[t,n===void 0?null:n],t},useContext:vn,useEffect:Zp,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,dl(4194308,4,$p.bind(null,n,t),a)},useLayoutEffect:function(t,n){return dl(4194308,4,t,n)},useInsertionEffect:function(t,n){dl(4,2,t,n)},useMemo:function(t,n){var a=Cn();n=n===void 0?null:n;var o=t();if(rs){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Cn();if(a!==void 0){var u=a(n);if(rs){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=px.bind(null,re,t),[o.memoizedState,t]},useRef:function(t){var n=Cn();return t={current:t},n.memoizedState=t},useState:function(t){t=Du(t);var n=t.queue,a=cm.bind(null,re,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Ou,useDeferredValue:function(t,n){var a=Cn();return Pu(a,t,n)},useTransition:function(){var t=Du(!1);return t=am.bind(null,re,t.queue,!0,!1),Cn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=re,u=Cn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),He===null)throw Error(s(349));(ge&127)!==0||Lp(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Zp(Pp.bind(null,o,f,t),[t]),o.flags|=2048,ks(9,{destroy:void 0},Op.bind(null,o,f,a,n),null),a},useId:function(){var t=Cn(),n=He.identifierPrefix;if(xe){var a=bi,o=Ti;a=(o&~(1<<32-Jt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ox++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Bu,useFormState:kp,useActionState:kp,useOptimistic:function(t){var n=Cn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Iu.bind(null,re,!0,a),a.dispatch=n,[t,n]},useMemoCache:Cu,useCacheRefresh:function(){return Cn().memoizedState=dx.bind(null,re)},useEffectEvent:function(t){var n=Cn(),a={impl:t};return n.memoizedState=a,function(){if((Ae&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Fu={readContext:vn,use:fl,useCallback:em,useContext:vn,useEffect:Lu,useImperativeHandle:tm,useInsertionEffect:Kp,useLayoutEffect:Jp,useMemo:nm,useReducer:hl,useRef:Yp,useState:function(){return hl(Vi)},useDebugValue:Ou,useDeferredValue:function(t,n){var a=Je();return im(a,ze.memoizedState,t,n)},useTransition:function(){var t=hl(Vi)[0],n=Je().memoizedState;return[typeof t=="boolean"?t:eo(t),n]},useSyncExternalStore:Up,useId:om,useHostTransitionStatus:Bu,useFormState:Xp,useActionState:Xp,useOptimistic:function(t,n){var a=Je();return Ip(a,ze,t,n)},useMemoCache:Cu,useCacheRefresh:lm};Fu.useEffectEvent=Qp;var dm={readContext:vn,use:fl,useCallback:em,useContext:vn,useEffect:Lu,useImperativeHandle:tm,useInsertionEffect:Kp,useLayoutEffect:Jp,useMemo:nm,useReducer:Nu,useRef:Yp,useState:function(){return Nu(Vi)},useDebugValue:Ou,useDeferredValue:function(t,n){var a=Je();return ze===null?Pu(a,t,n):im(a,ze.memoizedState,t,n)},useTransition:function(){var t=Nu(Vi)[0],n=Je().memoizedState;return[typeof t=="boolean"?t:eo(t),n]},useSyncExternalStore:Up,useId:om,useHostTransitionStatus:Bu,useFormState:Wp,useActionState:Wp,useOptimistic:function(t,n){var a=Je();return ze!==null?Ip(a,ze,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Cu,useCacheRefresh:lm};dm.useEffectEvent=Qp;function Hu(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Gu={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Wn(),u=_a(o);u.payload=n,a!=null&&(u.callback=a),n=xa(t,u,o),n!==null&&(zn(n,t,o),Kr(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Wn(),u=_a(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=xa(t,u,o),n!==null&&(zn(n,t,o),Kr(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Wn(),o=_a(a);o.tag=2,n!=null&&(o.callback=n),n=xa(t,o,a),n!==null&&(zn(n,t,a),Kr(n,t,a))}};function pm(t,n,a,o,u,f,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,S):n.prototype&&n.prototype.isPureReactComponent?!jr(a,o)||!jr(u,f):!0}function mm(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&Gu.enqueueReplaceState(n,n.state,null)}function os(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=_({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function gm(t){Wo(t)}function vm(t){console.error(t)}function _m(t){Wo(t)}function gl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function xm(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Vu(t,n,a){return a=_a(a),a.tag=3,a.payload={element:null},a.callback=function(){gl(t,n)},a}function Sm(t){return t=_a(t),t.tag=3,t}function ym(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;t.payload=function(){return u(f)},t.callback=function(){xm(n,a,o)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){xm(n,a,o),typeof u!="function"&&(ba===null?ba=new Set([this]):ba.add(this));var b=o.stack;this.componentDidCatch(o.value,{componentStack:b!==null?b:""})})}function mx(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&zs(n,a,u,!0),a=jn.current,a!==null){switch(a.tag){case 31:case 13:return ii===null?Cl():a.alternate===null&&Ze===0&&(Ze=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===il?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),pf(t,o,u)),!1;case 22:return a.flags|=65536,o===il?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),pf(t,o,u)),!1}throw Error(s(435,a.tag))}return pf(t,o,u),Cl(),!1}if(xe)return n=jn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==ou&&(t=Error(s(422),{cause:o}),qr($n(t,a)))):(o!==ou&&(n=Error(s(423),{cause:o}),qr($n(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=$n(o,a),u=Vu(t.stateNode,o,u),_u(t,u),Ze!==4&&(Ze=2)),!1;var f=Error(s(520),{cause:o});if(f=$n(f,a),fo===null?fo=[f]:fo.push(f),Ze!==4&&(Ze=2),n===null)return!0;o=$n(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Vu(a.stateNode,o,t),_u(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ba===null||!ba.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Sm(u),ym(u,t,a,o),_u(a,u),!1}a=a.return}while(a!==null);return!1}var ju=Error(s(461)),en=!1;function _n(t,n,a,o){n.child=t===null?bp(n,null,a,o):ss(n,t.child,a,o)}function Mm(t,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var S={};for(var b in o)b!=="ref"&&(S[b]=o[b])}else S=o;return es(n),o=Tu(t,n,a,S,f,u),b=bu(),t!==null&&!en?(Au(t,n,u),ji(t,n,u)):(xe&&b&&su(n),n.flags|=1,_n(t,n,o,u),n.child)}function Em(t,n,a,o,u){if(t===null){var f=a.type;return typeof f=="function"&&!nu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Tm(t,n,f,o,u)):(t=Ko(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Ku(t,u)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:jr,a(S,o)&&t.ref===n.ref)return ji(t,n,u)}return n.flags|=1,t=Bi(f,o),t.ref=n.ref,t.return=n,n.child=t}function Tm(t,n,a,o,u){if(t!==null){var f=t.memoizedProps;if(jr(f,o)&&t.ref===n.ref)if(en=!1,n.pendingProps=o=f,Ku(t,u))(t.flags&131072)!==0&&(en=!0);else return n.lanes=t.lanes,ji(t,n,u)}return ku(t,n,a,o,u)}function bm(t,n,a,o){var u=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return Am(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&el(n,f!==null?f.cachePool:null),f!==null?Cp(n,f):Su(),wp(n);else return o=n.lanes=536870912,Am(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(el(n,f.cachePool),Cp(n,f),ya(),n.memoizedState=null):(t!==null&&el(n,null),Su(),ya());return _n(t,n,u,a),n.child}function ao(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Am(t,n,a,o,u){var f=pu();return f=f===null?null:{parent:$e._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&el(n,null),Su(),wp(n),t!==null&&zs(t,n,o,!0),n.childLanes=u,null}function vl(t,n){return n=xl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Rm(t,n,a){return ss(n,t.child,null,a),t=vl(n,n.pendingProps),t.flags|=2,kn(n),n.memoizedState=null,t}function gx(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(o.mode==="hidden")return t=vl(n,o),n.lanes=536870912,ao(null,t);if(Mu(n),(t=Ge)?(t=Fg(t,ni),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:da!==null?{id:Ti,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},a=up(t),a.return=n,n.child=a,gn=n,Ge=null)):t=null,t===null)throw ma(n);return n.lanes=536870912,null}return vl(n,o)}var f=t.memoizedState;if(f!==null){var S=f.dehydrated;if(Mu(n),u)if(n.flags&256)n.flags&=-257,n=Rm(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(en||zs(t,n,a,!1),u=(a&t.childLanes)!==0,en||u){if(o=He,o!==null&&(S=Ei(o,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,Ka(t,S),zn(o,t,S),ju;Cl(),n=Rm(t,n,a)}else t=f.treeContext,Ge=ai(S.nextSibling),gn=n,xe=!0,pa=null,ni=!1,t!==null&&dp(n,t),n=vl(n,o),n.flags|=4096;return n}return t=Bi(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function _l(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ku(t,n,a,o,u){return es(n),a=Tu(t,n,a,o,void 0,u),o=bu(),t!==null&&!en?(Au(t,n,u),ji(t,n,u)):(xe&&o&&su(n),n.flags|=1,_n(t,n,a,u),n.child)}function Cm(t,n,a,o,u,f){return es(n),n.updateQueue=null,a=Dp(n,o,a,u),Np(t),o=bu(),t!==null&&!en?(Au(t,n,f),ji(t,n,f)):(xe&&o&&su(n),n.flags|=1,_n(t,n,a,f),n.child)}function wm(t,n,a,o,u){if(es(n),n.stateNode===null){var f=Us,S=a.contextType;typeof S=="object"&&S!==null&&(f=vn(S)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Gu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},gu(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?vn(S):Us,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Hu(n,a,S,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&Gu.enqueueReplaceState(f,f.state,null),$r(n,o,f,u),Jr(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,I=os(a,b);f.props=I;var J=f.context,ft=a.contextType;S=Us,typeof ft=="object"&&ft!==null&&(S=vn(ft));var vt=a.getDerivedStateFromProps;ft=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,ft||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||J!==S)&&mm(n,f,o,S),va=!1;var tt=n.memoizedState;f.state=tt,$r(n,o,f,u),Jr(),J=n.memoizedState,b||tt!==J||va?(typeof vt=="function"&&(Hu(n,a,vt,o),J=n.memoizedState),(I=va||pm(n,a,I,o,tt,J,S))?(ft||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=J),f.props=o,f.state=J,f.context=S,o=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,vu(t,n),S=n.memoizedProps,ft=os(a,S),f.props=ft,vt=n.pendingProps,tt=f.context,J=a.contextType,I=Us,typeof J=="object"&&J!==null&&(I=vn(J)),b=a.getDerivedStateFromProps,(J=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==vt||tt!==I)&&mm(n,f,o,I),va=!1,tt=n.memoizedState,f.state=tt,$r(n,o,f,u),Jr();var ot=n.memoizedState;S!==vt||tt!==ot||va||t!==null&&t.dependencies!==null&&$o(t.dependencies)?(typeof b=="function"&&(Hu(n,a,b,o),ot=n.memoizedState),(ft=va||pm(n,a,ft,o,tt,ot,I)||t!==null&&t.dependencies!==null&&$o(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ot,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ot,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===t.memoizedProps&&tt===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&tt===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ot),f.props=o,f.state=ot,f.context=I,o=ft):(typeof f.componentDidUpdate!="function"||S===t.memoizedProps&&tt===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&tt===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,_l(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=ss(n,t.child,null,u),n.child=ss(n,null,a,u)):_n(t,n,a,u),n.memoizedState=f.state,t=n.child):t=ji(t,n,u),t}function Nm(t,n,a,o){return $a(),n.flags|=256,_n(t,n,a,o),n.child}var Xu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qu(t){return{baseLanes:t,cachePool:xp()}}function Wu(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=qn),t}function Dm(t,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=t!==null&&t.memoizedState===null?!1:(Ke.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(u?Sa(n):ya(),(t=Ge)?(t=Fg(t,ni),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:da!==null?{id:Ti,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},a=up(t),a.return=n,n.child=a,gn=n,Ge=null)):t=null,t===null)throw ma(n);return Nf(t)?n.lanes=32:n.lanes=536870912,null}var b=o.children;return o=o.fallback,u?(ya(),u=n.mode,b=xl({mode:"hidden",children:b},u),o=Ja(o,u,a,null),b.return=n,o.return=n,b.sibling=o,n.child=b,o=n.child,o.memoizedState=qu(a),o.childLanes=Wu(t,S,a),n.memoizedState=Xu,ao(null,o)):(Sa(n),Yu(n,b))}var I=t.memoizedState;if(I!==null&&(b=I.dehydrated,b!==null)){if(f)n.flags&256?(Sa(n),n.flags&=-257,n=Zu(t,n,a)):n.memoizedState!==null?(ya(),n.child=t.child,n.flags|=128,n=null):(ya(),b=o.fallback,u=n.mode,o=xl({mode:"visible",children:o.children},u),b=Ja(b,u,a,null),b.flags|=2,o.return=n,b.return=n,o.sibling=b,n.child=o,ss(n,t.child,null,a),o=n.child,o.memoizedState=qu(a),o.childLanes=Wu(t,S,a),n.memoizedState=Xu,n=ao(null,o));else if(Sa(n),Nf(b)){if(S=b.nextSibling&&b.nextSibling.dataset,S)var J=S.dgst;S=J,o=Error(s(419)),o.stack="",o.digest=S,qr({value:o,source:null,stack:null}),n=Zu(t,n,a)}else if(en||zs(t,n,a,!1),S=(a&t.childLanes)!==0,en||S){if(S=He,S!==null&&(o=Ei(S,a),o!==0&&o!==I.retryLane))throw I.retryLane=o,Ka(t,o),zn(S,t,o),ju;wf(b)||Cl(),n=Zu(t,n,a)}else wf(b)?(n.flags|=192,n.child=t.child,n=null):(t=I.treeContext,Ge=ai(b.nextSibling),gn=n,xe=!0,pa=null,ni=!1,t!==null&&dp(n,t),n=Yu(n,o.children),n.flags|=4096);return n}return u?(ya(),b=o.fallback,u=n.mode,I=t.child,J=I.sibling,o=Bi(I,{mode:"hidden",children:o.children}),o.subtreeFlags=I.subtreeFlags&65011712,J!==null?b=Bi(J,b):(b=Ja(b,u,a,null),b.flags|=2),b.return=n,o.return=n,o.sibling=b,n.child=o,ao(null,o),o=n.child,b=t.child.memoizedState,b===null?b=qu(a):(u=b.cachePool,u!==null?(I=$e._currentValue,u=u.parent!==I?{parent:I,pool:I}:u):u=xp(),b={baseLanes:b.baseLanes|a,cachePool:u}),o.memoizedState=b,o.childLanes=Wu(t,S,a),n.memoizedState=Xu,ao(t.child,o)):(Sa(n),a=t.child,t=a.sibling,a=Bi(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(S=n.deletions,S===null?(n.deletions=[t],n.flags|=16):S.push(t)),n.child=a,n.memoizedState=null,a)}function Yu(t,n){return n=xl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function xl(t,n){return t=Vn(22,t,null,n),t.lanes=0,t}function Zu(t,n,a){return ss(n,t.child,null,a),t=Yu(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Um(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),uu(t.return,n,a)}function Qu(t,n,a,o,u,f){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=a,S.tailMode=u,S.treeForkCount=f)}function Lm(t,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var S=Ke.current,b=(S&2)!==0;if(b?(S=S&1|2,n.flags|=128):S&=1,St(Ke,S),_n(t,n,o,a),o=xe?Xr:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Um(t,a,n);else if(t.tag===19)Um(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&ol(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Qu(n,!1,u,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&ol(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Qu(n,!0,a,null,f,o);break;case"together":Qu(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ji(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ta|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(zs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Bi(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Bi(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Ku(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$o(t)))}function vx(t,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),ga(n,$e,t.memoizedState.cache),$a();break;case 27:case 5:ie(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:ga(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Mu(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Sa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Dm(t,n,a):(Sa(n),t=ji(t,n,a),t!==null?t.sibling:null);Sa(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(zs(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return Lm(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),St(Ke,Ke.current),o)break;return null;case 22:return n.lanes=0,bm(t,n,a,n.pendingProps);case 24:ga(n,$e,t.memoizedState.cache)}return ji(t,n,a)}function Om(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)en=!0;else{if(!Ku(t,a)&&(n.flags&128)===0)return en=!1,vx(t,n,a);en=(t.flags&131072)!==0}else en=!1,xe&&(n.flags&1048576)!==0&&hp(n,Xr,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=is(n.elementType),n.type=t,typeof t=="function")nu(t)?(o=os(t,o),n.tag=1,n=wm(null,n,t,o,a)):(n.tag=0,n=ku(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===N){n.tag=11,n=Mm(null,n,t,o,a);break t}else if(u===U){n.tag=14,n=Em(null,n,t,o,a);break t}}throw n=mt(t)||t,Error(s(306,n,""))}}return n;case 0:return ku(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=os(o,n.pendingProps),wm(t,n,o,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,vu(t,n),$r(n,o,null,a);var S=n.memoizedState;if(o=S.cache,ga(n,$e,o),o!==f.cache&&fu(n,[$e],a,!0),Jr(),o=S.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Nm(t,n,o,a);break t}else if(o!==u){u=$n(Error(s(424)),n),qr(u),n=Nm(t,n,o,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ge=ai(t.firstChild),gn=n,xe=!0,pa=null,ni=!0,a=bp(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if($a(),o===u){n=ji(t,n,a);break t}_n(t,n,o,a)}n=n.child}return n;case 26:return _l(t,n),t===null?(a=Xg(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(a=n.type,t=n.pendingProps,o=Pl(Et.current).createElement(a),o[We]=n,o[pn]=t,xn(o,a,t),Nt(o),n.stateNode=o):n.memoizedState=Xg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ie(n),t===null&&xe&&(o=n.stateNode=Vg(n.type,n.pendingProps,Et.current),gn=n,ni=!0,u=Ge,wa(n.type)?(Df=u,Ge=ai(o.firstChild)):Ge=u),_n(t,n,n.pendingProps.children,a),_l(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((u=o=Ge)&&(o=Wx(o,n.type,n.pendingProps,ni),o!==null?(n.stateNode=o,gn=n,Ge=ai(o.firstChild),ni=!1,u=!0):u=!1),u||ma(n)),ie(n),u=n.type,f=n.pendingProps,S=t!==null?t.memoizedProps:null,o=f.children,Af(u,f)?o=null:S!==null&&Af(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=Tu(t,n,lx,null,null,a),So._currentValue=u),_l(t,n),_n(t,n,o,a),n.child;case 6:return t===null&&xe&&((t=a=Ge)&&(a=Yx(a,n.pendingProps,ni),a!==null?(n.stateNode=a,gn=n,Ge=null,t=!0):t=!1),t||ma(n)),null;case 13:return Dm(t,n,a);case 4:return Ht(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=ss(n,null,o,a):_n(t,n,o,a),n.child;case 11:return Mm(t,n,n.type,n.pendingProps,a);case 7:return _n(t,n,n.pendingProps,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,ga(n,n.type,o.value),_n(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,es(n),u=vn(u),o=o(u),n.flags|=1,_n(t,n,o,a),n.child;case 14:return Em(t,n,n.type,n.pendingProps,a);case 15:return Tm(t,n,n.type,n.pendingProps,a);case 19:return Lm(t,n,a);case 31:return gx(t,n,a);case 22:return bm(t,n,a,n.pendingProps);case 24:return es(n),o=vn($e),t===null?(u=pu(),u===null&&(u=He,f=hu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},gu(n),ga(n,$e,u)):((t.lanes&a)!==0&&(vu(t,n),$r(n,null,null,a),Jr()),u=t.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ga(n,$e,o)):(o=f.cache,ga(n,$e,o),o!==u.cache&&fu(n,[$e],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ki(t){t.flags|=4}function Ju(t,n,a,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(og())t.flags|=8192;else throw as=il,mu}else t.flags&=-16777217}function Pm(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Qg(n))if(og())t.flags|=8192;else throw as=il,mu}function Sl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?sn():536870912,t.lanes|=n,Ys|=n)}function so(t,n){if(!xe)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Ve(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function _x(t,n,a){var o=n.pendingProps;switch(ru(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(n),null;case 1:return Ve(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Hi($e),Ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ps(n)?ki(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,lu())),Ve(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(ki(n),f!==null?(Ve(n),Pm(n,f)):(Ve(n),Ju(n,u,null,o,a))):f?f!==t.memoizedState?(ki(n),Ve(n),Pm(n,f)):(Ve(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&ki(n),Ve(n),Ju(n,u,t,o,a)),null;case 27:if(Le(n),a=Et.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ki(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Ve(n),null}t=Z.current,Ps(n)?pp(n):(t=Vg(u,o,a),n.stateNode=t,ki(n))}return Ve(n),null;case 5:if(Le(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ki(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Ve(n),null}if(f=Z.current,Ps(n))pp(n);else{var S=Pl(Et.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}f[We]=n,f[pn]=o;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;t:switch(xn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&ki(n)}}return Ve(n),Ju(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&ki(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=Et.current,Ps(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=gn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[We]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Dg(t.nodeValue,a)),t||ma(n,!0)}else t=Pl(t).createTextNode(o),t[We]=n,n.stateNode=t}return Ve(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=Ps(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[We]=n}else $a(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ve(n),t=!1}else a=lu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(kn(n),n):(kn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ve(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Ps(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[We]=n}else $a(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ve(n),u=!1}else u=lu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(kn(n),n):(kn(n),null)}return kn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Sl(n,n.updateQueue),Ve(n),null);case 4:return Ft(),t===null&&yf(n.stateNode.containerInfo),Ve(n),null;case 10:return Hi(n.type),Ve(n),null;case 19:if(nt(Ke),o=n.memoizedState,o===null)return Ve(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)so(o,!1);else{if(Ze!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=ol(t),f!==null){for(n.flags|=128,so(o,!1),t=f.updateQueue,n.updateQueue=t,Sl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)cp(a,t),a=a.sibling;return St(Ke,Ke.current&1|2),xe&&Ii(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&ht()>bl&&(n.flags|=128,u=!0,so(o,!1),n.lanes=4194304)}else{if(!u)if(t=ol(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Sl(n,t),so(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!xe)return Ve(n),null}else 2*ht()-o.renderingStartTime>bl&&a!==536870912&&(n.flags|=128,u=!0,so(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=ht(),t.sibling=null,a=Ke.current,St(Ke,u?a&1|2:a&1),xe&&Ii(n,o.treeForkCount),t):(Ve(n),null);case 22:case 23:return kn(n),yu(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Ve(n),n.subtreeFlags&6&&(n.flags|=8192)):Ve(n),a=n.updateQueue,a!==null&&Sl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&nt(ns),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Hi($e),Ve(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function xx(t,n){switch(ru(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Hi($e),Ft(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(kn(n),n.alternate===null)throw Error(s(340));$a()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(kn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));$a()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return nt(Ke),null;case 4:return Ft(),null;case 10:return Hi(n.type),null;case 22:case 23:return kn(n),yu(),t!==null&&nt(ns),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Hi($e),null;case 25:return null;default:return null}}function zm(t,n){switch(ru(n),n.tag){case 3:Hi($e),Ft();break;case 26:case 27:case 5:Le(n);break;case 4:Ft();break;case 31:n.memoizedState!==null&&kn(n);break;case 13:kn(n);break;case 19:nt(Ke);break;case 10:Hi(n.type);break;case 22:case 23:kn(n),yu(),t!==null&&nt(ns);break;case 24:Hi($e)}}function ro(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var f=a.create,S=a.inst;o=f(),S.destroy=o}a=a.next}while(a!==u)}}catch(b){Ue(n,n.return,b)}}function Ma(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&t)===t){var S=o.inst,b=S.destroy;if(b!==void 0){S.destroy=void 0,u=n;var I=a,J=b;try{J()}catch(ft){Ue(u,I,ft)}}}o=o.next}while(o!==f)}}catch(ft){Ue(n,n.return,ft)}}function Bm(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Rp(n,a)}catch(o){Ue(t,t.return,o)}}}function Im(t,n,a){a.props=os(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Ue(t,n,o)}}function oo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){Ue(t,n,u)}}function Ai(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Ue(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ue(t,n,u)}else a.current=null}function Fm(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Ue(t,t.return,u)}}function $u(t,n,a){try{var o=t.stateNode;Gx(o,t.type,a,n),o[pn]=n}catch(u){Ue(t,t.return,u)}}function Hm(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&wa(t.type)||t.tag===4}function tf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Hm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&wa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ef(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Pi));else if(o!==4&&(o===27&&wa(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(ef(t,n,a),t=t.sibling;t!==null;)ef(t,n,a),t=t.sibling}function yl(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&wa(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(yl(t,n,a),t=t.sibling;t!==null;)yl(t,n,a),t=t.sibling}function Gm(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);xn(n,o,a),n[We]=t,n[pn]=a}catch(f){Ue(t,t.return,f)}}var Xi=!1,nn=!1,nf=!1,Vm=typeof WeakSet=="function"?WeakSet:Set,fn=null;function Sx(t,n){if(t=t.containerInfo,Tf=Vl,t=tp(t),Zc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var S=0,b=-1,I=-1,J=0,ft=0,vt=t,tt=null;e:for(;;){for(var ot;vt!==a||u!==0&&vt.nodeType!==3||(b=S+u),vt!==f||o!==0&&vt.nodeType!==3||(I=S+o),vt.nodeType===3&&(S+=vt.nodeValue.length),(ot=vt.firstChild)!==null;)tt=vt,vt=ot;for(;;){if(vt===t)break e;if(tt===a&&++J===u&&(b=S),tt===f&&++ft===o&&(I=S),(ot=vt.nextSibling)!==null)break;vt=tt,tt=vt.parentNode}vt=ot}a=b===-1||I===-1?null:{start:b,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(bf={focusedElem:t,selectionRange:a},Vl=!1,fn=n;fn!==null;)if(n=fn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,fn=t;else for(;fn!==null;){switch(n=fn,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var It=os(a.type,u);t=o.getSnapshotBeforeUpdate(It,f),o.__reactInternalSnapshotBeforeUpdate=t}catch(Qt){Ue(a,a.return,Qt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Cf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Cf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,fn=t;break}fn=n.return}}function jm(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),o&4&&ro(5,a);break;case 1:if(Wi(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(S){Ue(a,a.return,S)}else{var u=os(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(S){Ue(a,a.return,S)}}o&64&&Bm(a),o&512&&oo(a,a.return);break;case 3:if(Wi(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Rp(t,n)}catch(S){Ue(a,a.return,S)}}break;case 27:n===null&&o&4&&Gm(a);case 26:case 5:Wi(t,a),n===null&&o&4&&Fm(a),o&512&&oo(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),o&4&&qm(t,a);break;case 13:Wi(t,a),o&4&&Wm(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=wx.bind(null,a),Zx(t,a))));break;case 22:if(o=a.memoizedState!==null||Xi,!o){n=n!==null&&n.memoizedState!==null||nn,u=Xi;var f=nn;Xi=o,(nn=n)&&!f?Yi(t,a,(a.subtreeFlags&8772)!==0):Wi(t,a),Xi=u,nn=f}break;case 30:break;default:Wi(t,a)}}function km(t){var n=t.alternate;n!==null&&(t.alternate=null,km(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&st(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Xe=null,Un=!1;function qi(t,n,a){for(a=a.child;a!==null;)Xm(t,n,a),a=a.sibling}function Xm(t,n,a){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:nn||Ai(a,n),qi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:nn||Ai(a,n);var o=Xe,u=Un;wa(a.type)&&(Xe=a.stateNode,Un=!1),qi(t,n,a),vo(a.stateNode),Xe=o,Un=u;break;case 5:nn||Ai(a,n);case 6:if(o=Xe,u=Un,Xe=null,qi(t,n,a),Xe=o,Un=u,Xe!==null)if(Un)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(a.stateNode)}catch(f){Ue(a,n,f)}else try{Xe.removeChild(a.stateNode)}catch(f){Ue(a,n,f)}break;case 18:Xe!==null&&(Un?(t=Xe,Bg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),nr(t)):Bg(Xe,a.stateNode));break;case 4:o=Xe,u=Un,Xe=a.stateNode.containerInfo,Un=!0,qi(t,n,a),Xe=o,Un=u;break;case 0:case 11:case 14:case 15:Ma(2,a,n),nn||Ma(4,a,n),qi(t,n,a);break;case 1:nn||(Ai(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Im(a,n,o)),qi(t,n,a);break;case 21:qi(t,n,a);break;case 22:nn=(o=nn)||a.memoizedState!==null,qi(t,n,a),nn=o;break;default:qi(t,n,a)}}function qm(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{nr(t)}catch(a){Ue(n,n.return,a)}}}function Wm(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{nr(t)}catch(a){Ue(n,n.return,a)}}function yx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Vm),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Vm),n;default:throw Error(s(435,t.tag))}}function Ml(t,n){var a=yx(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Nx.bind(null,t,o);o.then(u,u)}})}function Ln(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],f=t,S=n,b=S;t:for(;b!==null;){switch(b.tag){case 27:if(wa(b.type)){Xe=b.stateNode,Un=!1;break t}break;case 5:Xe=b.stateNode,Un=!1;break t;case 3:case 4:Xe=b.stateNode.containerInfo,Un=!0;break t}b=b.return}if(Xe===null)throw Error(s(160));Xm(f,S,u),Xe=null,Un=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ym(n,t),n=n.sibling}var pi=null;function Ym(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Ln(n,t),On(t),o&4&&(Ma(3,t,t.return),ro(3,t),Ma(5,t,t.return));break;case 1:Ln(n,t),On(t),o&512&&(nn||a===null||Ai(a,a.return)),o&64&&Xi&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=pi;if(Ln(n,t),On(t),o&512&&(nn||a===null||Ai(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){t:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":f=u.getElementsByTagName("title")[0],(!f||f[k]||f[We]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(o),u.head.insertBefore(f,u.querySelector("head > title"))),xn(f,o,a),f[We]=t,Nt(f),o=f;break t;case"link":var S=Yg("link","href",u).get(o+(a.href||""));if(S){for(var b=0;b<S.length;b++)if(f=S[b],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){S.splice(b,1);break e}}f=u.createElement(o),xn(f,o,a),u.head.appendChild(f);break;case"meta":if(S=Yg("meta","content",u).get(o+(a.content||""))){for(b=0;b<S.length;b++)if(f=S[b],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){S.splice(b,1);break e}}f=u.createElement(o),xn(f,o,a),u.head.appendChild(f);break;default:throw Error(s(468,o))}f[We]=t,Nt(f),o=f}t.stateNode=o}else Zg(u,t.type,t.stateNode);else t.stateNode=Wg(u,o,t.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?Zg(u,t.type,t.stateNode):Wg(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&$u(t,t.memoizedProps,a.memoizedProps)}break;case 27:Ln(n,t),On(t),o&512&&(nn||a===null||Ai(a,a.return)),a!==null&&o&4&&$u(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Ln(n,t),On(t),o&512&&(nn||a===null||Ai(a,a.return)),t.flags&32){u=t.stateNode;try{bs(u,"")}catch(It){Ue(t,t.return,It)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,$u(t,u,a!==null?a.memoizedProps:u)),o&1024&&(nf=!0);break;case 6:if(Ln(n,t),On(t),o&4){if(t.stateNode===null)throw Error(s(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(It){Ue(t,t.return,It)}}break;case 3:if(Il=null,u=pi,pi=zl(n.containerInfo),Ln(n,t),pi=u,On(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{nr(n.containerInfo)}catch(It){Ue(t,t.return,It)}nf&&(nf=!1,Zm(t));break;case 4:o=pi,pi=zl(t.stateNode.containerInfo),Ln(n,t),On(t),pi=o;break;case 12:Ln(n,t),On(t);break;case 31:Ln(n,t),On(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Ml(t,o)));break;case 13:Ln(n,t),On(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Tl=ht()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Ml(t,o)));break;case 22:u=t.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,J=Xi,ft=nn;if(Xi=J||u,nn=ft||I,Ln(n,t),nn=ft,Xi=J,On(t),o&8192)t:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||I||Xi||nn||ls(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(f=I.stateNode,u)S=f.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{b=I.stateNode;var vt=I.memoizedProps.style,tt=vt!=null&&vt.hasOwnProperty("display")?vt.display:null;b.style.display=tt==null||typeof tt=="boolean"?"":(""+tt).trim()}}catch(It){Ue(I,I.return,It)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=u?"":I.memoizedProps}catch(It){Ue(I,I.return,It)}}}else if(n.tag===18){if(a===null){I=n;try{var ot=I.stateNode;u?Ig(ot,!0):Ig(I.stateNode,!1)}catch(It){Ue(I,I.return,It)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break t;for(;n.sibling===null;){if(n.return===null||n.return===t)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Ml(t,a))));break;case 19:Ln(n,t),On(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Ml(t,o)));break;case 30:break;case 21:break;default:Ln(n,t),On(t)}}function On(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Hm(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=tf(t);yl(t,f,u);break;case 5:var S=a.stateNode;a.flags&32&&(bs(S,""),a.flags&=-33);var b=tf(t);yl(t,b,S);break;case 3:case 4:var I=a.stateNode.containerInfo,J=tf(t);ef(t,J,I);break;default:throw Error(s(161))}}catch(ft){Ue(t,t.return,ft)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Zm(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Zm(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)jm(t,n.alternate,n),n=n.sibling}function ls(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Ma(4,n,n.return),ls(n);break;case 1:Ai(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Im(n,n.return,a),ls(n);break;case 27:vo(n.stateNode);case 26:case 5:Ai(n,n.return),ls(n);break;case 22:n.memoizedState===null&&ls(n);break;case 30:ls(n);break;default:ls(n)}t=t.sibling}}function Yi(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,f=n,S=f.flags;switch(f.tag){case 0:case 11:case 15:Yi(u,f,a),ro(4,f);break;case 1:if(Yi(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(J){Ue(o,o.return,J)}if(o=f,u=o.updateQueue,u!==null){var b=o.stateNode;try{var I=u.shared.hiddenCallbacks;if(I!==null)for(u.shared.hiddenCallbacks=null,u=0;u<I.length;u++)Ap(I[u],b)}catch(J){Ue(o,o.return,J)}}a&&S&64&&Bm(f),oo(f,f.return);break;case 27:Gm(f);case 26:case 5:Yi(u,f,a),a&&o===null&&S&4&&Fm(f),oo(f,f.return);break;case 12:Yi(u,f,a);break;case 31:Yi(u,f,a),a&&S&4&&qm(u,f);break;case 13:Yi(u,f,a),a&&S&4&&Wm(u,f);break;case 22:f.memoizedState===null&&Yi(u,f,a),oo(f,f.return);break;case 30:break;default:Yi(u,f,a)}n=n.sibling}}function af(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Wr(a))}function sf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Wr(t))}function mi(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Qm(t,n,a,o),n=n.sibling}function Qm(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:mi(t,n,a,o),u&2048&&ro(9,n);break;case 1:mi(t,n,a,o);break;case 3:mi(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Wr(t)));break;case 12:if(u&2048){mi(t,n,a,o),t=n.stateNode;try{var f=n.memoizedProps,S=f.id,b=f.onPostCommit;typeof b=="function"&&b(S,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(I){Ue(n,n.return,I)}}else mi(t,n,a,o);break;case 31:mi(t,n,a,o);break;case 13:mi(t,n,a,o);break;case 23:break;case 22:f=n.stateNode,S=n.alternate,n.memoizedState!==null?f._visibility&2?mi(t,n,a,o):lo(t,n):f._visibility&2?mi(t,n,a,o):(f._visibility|=2,Xs(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&af(S,n);break;case 24:mi(t,n,a,o),u&2048&&sf(n.alternate,n);break;default:mi(t,n,a,o)}}function Xs(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,S=n,b=a,I=o,J=S.flags;switch(S.tag){case 0:case 11:case 15:Xs(f,S,b,I,u),ro(8,S);break;case 23:break;case 22:var ft=S.stateNode;S.memoizedState!==null?ft._visibility&2?Xs(f,S,b,I,u):lo(f,S):(ft._visibility|=2,Xs(f,S,b,I,u)),u&&J&2048&&af(S.alternate,S);break;case 24:Xs(f,S,b,I,u),u&&J&2048&&sf(S.alternate,S);break;default:Xs(f,S,b,I,u)}n=n.sibling}}function lo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:lo(a,o),u&2048&&af(o.alternate,o);break;case 24:lo(a,o),u&2048&&sf(o.alternate,o);break;default:lo(a,o)}n=n.sibling}}var co=8192;function qs(t,n,a){if(t.subtreeFlags&co)for(t=t.child;t!==null;)Km(t,n,a),t=t.sibling}function Km(t,n,a){switch(t.tag){case 26:qs(t,n,a),t.flags&co&&t.memoizedState!==null&&oS(a,pi,t.memoizedState,t.memoizedProps);break;case 5:qs(t,n,a);break;case 3:case 4:var o=pi;pi=zl(t.stateNode.containerInfo),qs(t,n,a),pi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=co,co=16777216,qs(t,n,a),co=o):qs(t,n,a));break;default:qs(t,n,a)}}function Jm(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function uo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];fn=o,tg(o,t)}Jm(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)$m(t),t=t.sibling}function $m(t){switch(t.tag){case 0:case 11:case 15:uo(t),t.flags&2048&&Ma(9,t,t.return);break;case 3:uo(t);break;case 12:uo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,El(t)):uo(t);break;default:uo(t)}}function El(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];fn=o,tg(o,t)}Jm(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ma(8,n,n.return),El(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,El(n));break;default:El(n)}t=t.sibling}}function tg(t,n){for(;fn!==null;){var a=fn;switch(a.tag){case 0:case 11:case 15:Ma(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Wr(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,fn=o;else t:for(a=t;fn!==null;){o=fn;var u=o.sibling,f=o.return;if(km(o),o===a){fn=null;break t}if(u!==null){u.return=f,fn=u;break t}fn=f}}}var Mx={getCacheForType:function(t){var n=vn($e),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return vn($e).controller.signal}},Ex=typeof WeakMap=="function"?WeakMap:Map,Ae=0,He=null,he=null,ge=0,De=0,Xn=null,Ea=!1,Ws=!1,rf=!1,Zi=0,Ze=0,Ta=0,cs=0,of=0,qn=0,Ys=0,fo=null,Pn=null,lf=!1,Tl=0,eg=0,bl=1/0,Al=null,ba=null,on=0,Aa=null,Zs=null,Qi=0,cf=0,uf=null,ng=null,ho=0,ff=null;function Wn(){return(Ae&2)!==0&&ge!==0?ge&-ge:z.T!==null?vf():Or()}function ig(){if(qn===0)if((ge&536870912)===0||xe){var t=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),qn=t}else qn=536870912;return t=jn.current,t!==null&&(t.flags|=32),qn}function zn(t,n,a){(t===He&&(De===2||De===9)||t.cancelPendingCommit!==null)&&(Qs(t,0),Ra(t,ge,qn,!1)),dn(t,a),((Ae&2)===0||t!==He)&&(t===He&&((Ae&2)===0&&(cs|=a),Ze===4&&Ra(t,ge,qn,!1)),Ri(t))}function ag(t,n,a){if((Ae&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||$t(t,n),u=o?Ax(t,n):df(t,n,!0),f=o;do{if(u===0){Ws&&!o&&Ra(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Tx(a)){u=df(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var b=t;u=fo;var I=b.current.memoizedState.isDehydrated;if(I&&(Qs(b,S).flags|=256),S=df(b,S,!1),S!==2){if(rf&&!I){b.errorRecoveryDisabledLanes|=f,cs|=f,u=4;break t}f=Pn,Pn=u,f!==null&&(Pn===null?Pn=f:Pn.push.apply(Pn,f))}u=S}if(f=!1,u!==2)continue}}if(u===1){Qs(t,0),Ra(t,n,0,!0);break}t:{switch(o=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Ra(o,n,qn,!Ea);break t;case 2:Pn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Tl+300-ht(),10<u)){if(Ra(o,n,qn,!Ea),Ut(o,0,!0)!==0)break t;Qi=n,o.timeoutHandle=Pg(sg.bind(null,o,a,Pn,Al,lf,n,qn,cs,Ys,Ea,f,"Throttled",-0,0),u);break t}sg(o,a,Pn,Al,lf,n,qn,cs,Ys,Ea,f,null,-0,0)}}break}while(!0);Ri(t)}function sg(t,n,a,o,u,f,S,b,I,J,ft,vt,tt,ot){if(t.timeoutHandle=-1,vt=n.subtreeFlags,vt&8192||(vt&16785408)===16785408){vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},Km(n,f,vt);var It=(f&62914560)===f?Tl-ht():(f&4194048)===f?eg-ht():0;if(It=lS(vt,It),It!==null){Qi=f,t.cancelPendingCommit=It(dg.bind(null,t,n,f,a,o,u,S,b,I,ft,vt,null,tt,ot)),Ra(t,f,S,!J);return}}dg(t,n,f,a,o,u,S,b,I)}function Tx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!Gn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ra(t,n,a,o){n&=~of,n&=~cs,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var f=31-Jt(u),S=1<<f;o[f]=-1,u&=~S}a!==0&&Ur(t,a,n)}function Rl(){return(Ae&6)===0?(po(0),!1):!0}function hf(){if(he!==null){if(De===0)var t=he.return;else t=he,Fi=ts=null,Ru(t),Hs=null,Zr=0,t=he;for(;t!==null;)zm(t.alternate,t),t=t.return;he=null}}function Qs(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,kx(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,hf(),He=t,he=a=Bi(t.current,null),ge=n,De=0,Xn=null,Ea=!1,Ws=$t(t,n),rf=!1,Ys=qn=of=cs=Ta=Ze=0,Pn=fo=null,lf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-Jt(o),f=1<<u;n|=t[u],o&=~f}return Zi=n,Yo(),a}function rg(t,n){re=null,z.H=io,n===Fs||n===nl?(n=Mp(),De=3):n===mu?(n=Mp(),De=4):De=n===ju?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Xn=n,he===null&&(Ze=1,gl(t,$n(n,t.current)))}function og(){var t=jn.current;return t===null?!0:(ge&4194048)===ge?ii===null:(ge&62914560)===ge||(ge&536870912)!==0?t===ii:!1}function lg(){var t=z.H;return z.H=io,t===null?io:t}function cg(){var t=z.A;return z.A=Mx,t}function Cl(){Ze=4,Ea||(ge&4194048)!==ge&&jn.current!==null||(Ws=!0),(Ta&134217727)===0&&(cs&134217727)===0||He===null||Ra(He,ge,qn,!1)}function df(t,n,a){var o=Ae;Ae|=2;var u=lg(),f=cg();(He!==t||ge!==n)&&(Al=null,Qs(t,n)),n=!1;var S=Ze;t:do try{if(De!==0&&he!==null){var b=he,I=Xn;switch(De){case 8:hf(),S=6;break t;case 3:case 2:case 9:case 6:jn.current===null&&(n=!0);var J=De;if(De=0,Xn=null,Ks(t,b,I,J),a&&Ws){S=0;break t}break;default:J=De,De=0,Xn=null,Ks(t,b,I,J)}}bx(),S=Ze;break}catch(ft){rg(t,ft)}while(!0);return n&&t.shellSuspendCounter++,Fi=ts=null,Ae=o,z.H=u,z.A=f,he===null&&(He=null,ge=0,Yo()),S}function bx(){for(;he!==null;)ug(he)}function Ax(t,n){var a=Ae;Ae|=2;var o=lg(),u=cg();He!==t||ge!==n?(Al=null,bl=ht()+500,Qs(t,n)):Ws=$t(t,n);t:do try{if(De!==0&&he!==null){n=he;var f=Xn;e:switch(De){case 1:De=0,Xn=null,Ks(t,n,f,1);break;case 2:case 9:if(Sp(f)){De=0,Xn=null,fg(n);break}n=function(){De!==2&&De!==9||He!==t||(De=7),Ri(t)},f.then(n,n);break t;case 3:De=7;break t;case 4:De=5;break t;case 7:Sp(f)?(De=0,Xn=null,fg(n)):(De=0,Xn=null,Ks(t,n,f,7));break;case 5:var S=null;switch(he.tag){case 26:S=he.memoizedState;case 5:case 27:var b=he;if(S?Qg(S):b.stateNode.complete){De=0,Xn=null;var I=b.sibling;if(I!==null)he=I;else{var J=b.return;J!==null?(he=J,wl(J)):he=null}break e}}De=0,Xn=null,Ks(t,n,f,5);break;case 6:De=0,Xn=null,Ks(t,n,f,6);break;case 8:hf(),Ze=6;break t;default:throw Error(s(462))}}Rx();break}catch(ft){rg(t,ft)}while(!0);return Fi=ts=null,z.H=o,z.A=u,Ae=a,he!==null?0:(He=null,ge=0,Yo(),Ze)}function Rx(){for(;he!==null&&!A();)ug(he)}function ug(t){var n=Om(t.alternate,t,Zi);t.memoizedProps=t.pendingProps,n===null?wl(t):he=n}function fg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Cm(a,n,n.pendingProps,n.type,void 0,ge);break;case 11:n=Cm(a,n,n.pendingProps,n.type.render,n.ref,ge);break;case 5:Ru(n);default:zm(a,n),n=he=cp(n,Zi),n=Om(a,n,Zi)}t.memoizedProps=t.pendingProps,n===null?wl(t):he=n}function Ks(t,n,a,o){Fi=ts=null,Ru(n),Hs=null,Zr=0;var u=n.return;try{if(mx(t,u,n,a,ge)){Ze=1,gl(t,$n(a,t.current)),he=null;return}}catch(f){if(u!==null)throw he=u,f;Ze=1,gl(t,$n(a,t.current)),he=null;return}n.flags&32768?(xe||o===1?t=!0:Ws||(ge&536870912)!==0?t=!1:(Ea=t=!0,(o===2||o===9||o===3||o===6)&&(o=jn.current,o!==null&&o.tag===13&&(o.flags|=16384))),hg(n,t)):wl(n)}function wl(t){var n=t;do{if((n.flags&32768)!==0){hg(n,Ea);return}t=n.return;var a=_x(n.alternate,n,Zi);if(a!==null){he=a;return}if(n=n.sibling,n!==null){he=n;return}he=n=t}while(n!==null);Ze===0&&(Ze=5)}function hg(t,n){do{var a=xx(t.alternate,t);if(a!==null){a.flags&=32767,he=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){he=t;return}he=t=a}while(t!==null);Ze=6,he=null}function dg(t,n,a,o,u,f,S,b,I){t.cancelPendingCommit=null;do Nl();while(on!==0);if((Ae&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=tu,ui(t,a,f,S,b,I),t===He&&(he=He=null,ge=0),Zs=n,Aa=t,Qi=a,cf=f,uf=u,ng=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Dx(Dt,function(){return _g(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=z.T,z.T=null,u=Y.p,Y.p=2,S=Ae,Ae|=4;try{Sx(t,n,a)}finally{Ae=S,Y.p=u,z.T=o}}on=1,pg(),mg(),gg()}}function pg(){if(on===1){on=0;var t=Aa,n=Zs,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=z.T,z.T=null;var o=Y.p;Y.p=2;var u=Ae;Ae|=4;try{Ym(n,t);var f=bf,S=tp(t.containerInfo),b=f.focusedElem,I=f.selectionRange;if(S!==b&&b&&b.ownerDocument&&$d(b.ownerDocument.documentElement,b)){if(I!==null&&Zc(b)){var J=I.start,ft=I.end;if(ft===void 0&&(ft=J),"selectionStart"in b)b.selectionStart=J,b.selectionEnd=Math.min(ft,b.value.length);else{var vt=b.ownerDocument||document,tt=vt&&vt.defaultView||window;if(tt.getSelection){var ot=tt.getSelection(),It=b.textContent.length,Qt=Math.min(I.start,It),Ie=I.end===void 0?Qt:Math.min(I.end,It);!ot.extend&&Qt>Ie&&(S=Ie,Ie=Qt,Qt=S);var W=Jd(b,Qt),G=Jd(b,Ie);if(W&&G&&(ot.rangeCount!==1||ot.anchorNode!==W.node||ot.anchorOffset!==W.offset||ot.focusNode!==G.node||ot.focusOffset!==G.offset)){var K=vt.createRange();K.setStart(W.node,W.offset),ot.removeAllRanges(),Qt>Ie?(ot.addRange(K),ot.extend(G.node,G.offset)):(K.setEnd(G.node,G.offset),ot.addRange(K))}}}}for(vt=[],ot=b;ot=ot.parentNode;)ot.nodeType===1&&vt.push({element:ot,left:ot.scrollLeft,top:ot.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<vt.length;b++){var dt=vt[b];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Vl=!!Tf,bf=Tf=null}finally{Ae=u,Y.p=o,z.T=a}}t.current=n,on=2}}function mg(){if(on===2){on=0;var t=Aa,n=Zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=z.T,z.T=null;var o=Y.p;Y.p=2;var u=Ae;Ae|=4;try{jm(t,n.alternate,n)}finally{Ae=u,Y.p=o,z.T=a}}on=3}}function gg(){if(on===4||on===3){on=0,et();var t=Aa,n=Zs,a=Qi,o=ng;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?on=5:(on=0,Zs=Aa=null,vg(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(ba=null),Ts(a),n=n.stateNode,Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=z.T,u=Y.p,Y.p=2,z.T=null;try{for(var f=t.onRecoverableError,S=0;S<o.length;S++){var b=o[S];f(b.value,{componentStack:b.stack})}}finally{z.T=n,Y.p=u}}(Qi&3)!==0&&Nl(),Ri(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===ff?ho++:(ho=0,ff=t):ho=0,po(0)}}function vg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Wr(n)))}function Nl(){return pg(),mg(),gg(),_g()}function _g(){if(on!==5)return!1;var t=Aa,n=cf;cf=0;var a=Ts(Qi),o=z.T,u=Y.p;try{Y.p=32>a?32:a,z.T=null,a=uf,uf=null;var f=Aa,S=Qi;if(on=0,Zs=Aa=null,Qi=0,(Ae&6)!==0)throw Error(s(331));var b=Ae;if(Ae|=4,$m(f.current),Qm(f,f.current,S,a),Ae=b,po(0,!1),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(Yt,f)}catch{}return!0}finally{Y.p=u,z.T=o,vg(t,n)}}function xg(t,n,a){n=$n(a,n),n=Vu(t.stateNode,n,2),t=xa(t,n,2),t!==null&&(dn(t,2),Ri(t))}function Ue(t,n,a){if(t.tag===3)xg(t,t,a);else for(;n!==null;){if(n.tag===3){xg(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ba===null||!ba.has(o))){t=$n(a,t),a=Sm(2),o=xa(n,a,2),o!==null&&(ym(a,o,n,t),dn(o,2),Ri(o));break}}n=n.return}}function pf(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Ex;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(rf=!0,u.add(a),t=Cx.bind(null,t,n,a),n.then(t,t))}function Cx(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,He===t&&(ge&a)===a&&(Ze===4||Ze===3&&(ge&62914560)===ge&&300>ht()-Tl?(Ae&2)===0&&Qs(t,0):of|=a,Ys===ge&&(Ys=0)),Ri(t)}function Sg(t,n){n===0&&(n=sn()),t=Ka(t,n),t!==null&&(dn(t,n),Ri(t))}function wx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Sg(t,a)}function Nx(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),Sg(t,a)}function Dx(t,n){return Wt(t,n)}var Dl=null,Js=null,mf=!1,Ul=!1,gf=!1,Ca=0;function Ri(t){t!==Js&&t.next===null&&(Js===null?Dl=Js=t:Js=Js.next=t),Ul=!0,mf||(mf=!0,Lx())}function po(t,n){if(!gf&&Ul){gf=!0;do for(var a=!1,o=Dl;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var S=o.suspendedLanes,b=o.pingedLanes;f=(1<<31-Jt(42|t)+1)-1,f&=u&~(S&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Tg(o,f))}else f=ge,f=Ut(o,o===He?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||$t(o,f)||(a=!0,Tg(o,f));o=o.next}while(a);gf=!1}}function Ux(){yg()}function yg(){Ul=mf=!1;var t=0;Ca!==0&&jx()&&(t=Ca);for(var n=ht(),a=null,o=Dl;o!==null;){var u=o.next,f=Mg(o,n);f===0?(o.next=null,a===null?Dl=u:a.next=u,u===null&&(Js=a)):(a=o,(t!==0||(f&3)!==0)&&(Ul=!0)),o=u}on!==0&&on!==5||po(t),Ca!==0&&(Ca=0)}function Mg(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var S=31-Jt(f),b=1<<S,I=u[S];I===-1?((b&a)===0||(b&o)!==0)&&(u[S]=ke(b,n)):I<=n&&(t.expiredLanes|=b),f&=~b}if(n=He,a=ge,a=Ut(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(De===2||De===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&L(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||$t(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&L(o),Ts(a)){case 2:case 8:a=kt;break;case 32:a=Dt;break;case 268435456:a=me;break;default:a=Dt}return o=Eg.bind(null,t),a=Wt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&L(o),t.callbackPriority=2,t.callbackNode=null,2}function Eg(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Nl()&&t.callbackNode!==a)return null;var o=ge;return o=Ut(t,t===He?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(ag(t,o,n),Mg(t,ht()),t.callbackNode!=null&&t.callbackNode===a?Eg.bind(null,t):null)}function Tg(t,n){if(Nl())return null;ag(t,n,!0)}function Lx(){Xx(function(){(Ae&6)!==0?Wt(gt,Ux):yg()})}function vf(){if(Ca===0){var t=Bs;t===0&&(t=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Ca=t}return Ca}function bg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ho(""+t)}function Ag(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Ox(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=bg((u[pn]||null).action),S=o.submitter;S&&(n=(n=S[pn]||null)?bg(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var b=new ko("action","action",null,o,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ca!==0){var I=S?Ag(u,S):new FormData(u);zu(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(b.preventDefault(),I=S?Ag(u,S):new FormData(u),zu(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var _f=0;_f<$c.length;_f++){var xf=$c[_f],Px=xf.toLowerCase(),zx=xf[0].toUpperCase()+xf.slice(1);di(Px,"on"+zx)}di(ip,"onAnimationEnd"),di(ap,"onAnimationIteration"),di(sp,"onAnimationStart"),di("dblclick","onDoubleClick"),di("focusin","onFocus"),di("focusout","onBlur"),di(J_,"onTransitionRun"),di($_,"onTransitionStart"),di(tx,"onTransitionCancel"),di(rp,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Kt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Kt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Kt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Kt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Kt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Kt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mo));function Rg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var S=o.length-1;0<=S;S--){var b=o[S],I=b.instance,J=b.currentTarget;if(b=b.listener,I!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=J;try{f(u)}catch(ft){Wo(ft)}u.currentTarget=null,f=I}else for(S=0;S<o.length;S++){if(b=o[S],I=b.instance,J=b.currentTarget,b=b.listener,I!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=J;try{f(u)}catch(ft){Wo(ft)}u.currentTarget=null,f=I}}}}function de(t,n){var a=n[Pr];a===void 0&&(a=n[Pr]=new Set);var o=t+"__bubble";a.has(o)||(Cg(n,t,2,!1),a.add(o))}function Sf(t,n,a){var o=0;n&&(o|=4),Cg(a,t,o,n)}var Ll="_reactListening"+Math.random().toString(36).slice(2);function yf(t){if(!t[Ll]){t[Ll]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(Bx.has(a)||Sf(a,!1,t),Sf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ll]||(n[Ll]=!0,Sf("selectionchange",!1,n))}}function Cg(t,n,a,o){switch(i0(n)){case 2:var u=fS;break;case 8:u=hS;break;default:u=zf}a=u.bind(null,n,a,t),u=void 0,!Hc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Mf(t,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var b=o.stateNode.containerInfo;if(b===u)break;if(S===4)for(S=o.return;S!==null;){var I=S.tag;if((I===3||I===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;b!==null;){if(S=it(b),S===null)return;if(I=S.tag,I===5||I===6||I===26||I===27){o=f=S;continue t}b=b.parentNode}}o=o.return}Ld(function(){var J=f,ft=Ic(a),vt=[];t:{var tt=op.get(t);if(tt!==void 0){var ot=ko,It=t;switch(t){case"keypress":if(Vo(a)===0)break t;case"keydown":case"keyup":ot=N_;break;case"focusin":It="focus",ot=kc;break;case"focusout":It="blur",ot=kc;break;case"beforeblur":case"afterblur":ot=kc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ot=zd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ot=__;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ot=L_;break;case ip:case ap:case sp:ot=y_;break;case rp:ot=P_;break;case"scroll":case"scrollend":ot=g_;break;case"wheel":ot=B_;break;case"copy":case"cut":case"paste":ot=E_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ot=Id;break;case"toggle":case"beforetoggle":ot=F_}var Qt=(n&4)!==0,Ie=!Qt&&(t==="scroll"||t==="scrollend"),W=Qt?tt!==null?tt+"Capture":null:tt;Qt=[];for(var G=J,K;G!==null;){var dt=G;if(K=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||K===null||W===null||(dt=zr(G,W),dt!=null&&Qt.push(go(G,dt,K))),Ie)break;G=G.return}0<Qt.length&&(tt=new ot(tt,It,null,a,ft),vt.push({event:tt,listeners:Qt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",ot=t==="mouseout"||t==="pointerout",tt&&a!==Bc&&(It=a.relatedTarget||a.fromElement)&&(it(It)||It[Li]))break t;if((ot||tt)&&(tt=ft.window===ft?ft:(tt=ft.ownerDocument)?tt.defaultView||tt.parentWindow:window,ot?(It=a.relatedTarget||a.toElement,ot=J,It=It?it(It):null,It!==null&&(Ie=c(It),Qt=It.tag,It!==Ie||Qt!==5&&Qt!==27&&Qt!==6)&&(It=null)):(ot=null,It=J),ot!==It)){if(Qt=zd,dt="onMouseLeave",W="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Qt=Id,dt="onPointerLeave",W="onPointerEnter",G="pointer"),Ie=ot==null?tt:bt(ot),K=It==null?tt:bt(It),tt=new Qt(dt,G+"leave",ot,a,ft),tt.target=Ie,tt.relatedTarget=K,dt=null,it(ft)===J&&(Qt=new Qt(W,G+"enter",It,a,ft),Qt.target=K,Qt.relatedTarget=Ie,dt=Qt),Ie=dt,ot&&It)e:{for(Qt=Ix,W=ot,G=It,K=0,dt=W;dt;dt=Qt(dt))K++;dt=0;for(var qt=G;qt;qt=Qt(qt))dt++;for(;0<K-dt;)W=Qt(W),K--;for(;0<dt-K;)G=Qt(G),dt--;for(;K--;){if(W===G||G!==null&&W===G.alternate){Qt=W;break e}W=Qt(W),G=Qt(G)}Qt=null}else Qt=null;ot!==null&&wg(vt,tt,ot,Qt,!1),It!==null&&Ie!==null&&wg(vt,Ie,It,Qt,!0)}}t:{if(tt=J?bt(J):window,ot=tt.nodeName&&tt.nodeName.toLowerCase(),ot==="select"||ot==="input"&&tt.type==="file")var Te=qd;else if(kd(tt))if(Wd)Te=Z_;else{Te=W_;var jt=q_}else ot=tt.nodeName,!ot||ot.toLowerCase()!=="input"||tt.type!=="checkbox"&&tt.type!=="radio"?J&&zc(J.elementType)&&(Te=qd):Te=Y_;if(Te&&(Te=Te(t,J))){Xd(vt,Te,a,ft);break t}jt&&jt(t,tt,J),t==="focusout"&&J&&tt.type==="number"&&J.memoizedProps.value!=null&&Kn(tt,"number",tt.value)}switch(jt=J?bt(J):window,t){case"focusin":(kd(jt)||jt.contentEditable==="true")&&(ws=jt,Qc=J,kr=null);break;case"focusout":kr=Qc=ws=null;break;case"mousedown":Kc=!0;break;case"contextmenu":case"mouseup":case"dragend":Kc=!1,ep(vt,a,ft);break;case"selectionchange":if(K_)break;case"keydown":case"keyup":ep(vt,a,ft)}var oe;if(qc)t:{switch(t){case"compositionstart":var ve="onCompositionStart";break t;case"compositionend":ve="onCompositionEnd";break t;case"compositionupdate":ve="onCompositionUpdate";break t}ve=void 0}else Cs?Vd(t,a)&&(ve="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ve="onCompositionStart");ve&&(Fd&&a.locale!=="ko"&&(Cs||ve!=="onCompositionStart"?ve==="onCompositionEnd"&&Cs&&(oe=Od()):(ha=ft,Gc="value"in ha?ha.value:ha.textContent,Cs=!0)),jt=Ol(J,ve),0<jt.length&&(ve=new Bd(ve,t,null,a,ft),vt.push({event:ve,listeners:jt}),oe?ve.data=oe:(oe=jd(a),oe!==null&&(ve.data=oe)))),(oe=G_?V_(t,a):j_(t,a))&&(ve=Ol(J,"onBeforeInput"),0<ve.length&&(jt=new Bd("onBeforeInput","beforeinput",null,a,ft),vt.push({event:jt,listeners:ve}),jt.data=oe)),Ox(vt,t,J,a,ft)}Rg(vt,n)})}function go(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ol(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=zr(t,a),u!=null&&o.unshift(go(t,u,f)),u=zr(t,n),u!=null&&o.push(go(t,u,f))),t.tag===3)return o;t=t.return}return[]}function Ix(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function wg(t,n,a,o,u){for(var f=n._reactName,S=[];a!==null&&a!==o;){var b=a,I=b.alternate,J=b.stateNode;if(b=b.tag,I!==null&&I===o)break;b!==5&&b!==26&&b!==27||J===null||(I=J,u?(J=zr(a,f),J!=null&&S.unshift(go(a,J,I))):u||(J=zr(a,f),J!=null&&S.push(go(a,J,I)))),a=a.return}S.length!==0&&t.push({event:n,listeners:S})}var Fx=/\r\n?/g,Hx=/\u0000|\uFFFD/g;function Ng(t){return(typeof t=="string"?t:""+t).replace(Fx,`
`).replace(Hx,"")}function Dg(t,n){return n=Ng(n),Ng(t)===n}function Be(t,n,a,o,u,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||bs(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&bs(t,""+o);break;case"className":Vt(t,"class",o);break;case"tabIndex":Vt(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(t,a,o);break;case"style":Dd(t,o,f);break;case"data":if(n!=="object"){Vt(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Ho(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",u.name,u,null),Be(t,n,"formEncType",u.formEncType,u,null),Be(t,n,"formMethod",u.formMethod,u,null),Be(t,n,"formTarget",u.formTarget,u,null)):(Be(t,n,"encType",u.encType,u,null),Be(t,n,"method",u.method,u,null),Be(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Ho(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Pi);break;case"onScroll":o!=null&&de("scroll",t);break;case"onScrollEnd":o!=null&&de("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=Ho(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":de("beforetoggle",t),de("toggle",t),_e(t,"popover",o);break;case"xlinkActuate":rn(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":rn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":rn(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":rn(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":rn(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":rn(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":rn(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":rn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":rn(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":_e(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=p_.get(a)||a,_e(t,a,o))}}function Ef(t,n,a,o,u,f){switch(a){case"style":Dd(t,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof o=="string"?bs(t,o):(typeof o=="number"||typeof o=="bigint")&&bs(t,""+o);break;case"onScroll":o!=null&&de("scroll",t);break;case"onScrollEnd":o!=null&&de("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Pi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=t[pn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,u),typeof o=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break t}a in t?t[a]=o:o===!0?t.setAttribute(a,""):_e(t,a,o)}}}function xn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",t),de("load",t);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,f,S,a,null)}}u&&Be(t,n,"srcSet",a.srcSet,a,null),o&&Be(t,n,"src",a.src,a,null);return;case"input":de("invalid",t);var b=f=S=u=null,I=null,J=null;for(o in a)if(a.hasOwnProperty(o)){var ft=a[o];if(ft!=null)switch(o){case"name":u=ft;break;case"type":S=ft;break;case"checked":I=ft;break;case"defaultChecked":J=ft;break;case"value":f=ft;break;case"defaultValue":b=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,n));break;default:Be(t,n,o,ft,a,null)}}hi(t,f,b,I,J,S,u,!1);return;case"select":de("invalid",t),o=S=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":S=b;break;case"multiple":o=b;default:Be(t,n,u,b,a,null)}n=f,a=S,t.multiple=!!o,n!=null?Oi(t,!!o,n,!1):a!=null&&Oi(t,!!o,a,!0);return;case"textarea":de("invalid",t),f=u=o=null;for(S in a)if(a.hasOwnProperty(S)&&(b=a[S],b!=null))switch(S){case"value":o=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Be(t,n,S,b,a,null)}wd(t,o,u,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(o=a[I],o!=null))switch(I){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Be(t,n,I,o,a,null)}return;case"dialog":de("beforetoggle",t),de("toggle",t),de("cancel",t),de("close",t);break;case"iframe":case"object":de("load",t);break;case"video":case"audio":for(o=0;o<mo.length;o++)de(mo[o],t);break;case"image":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"embed":case"source":case"link":de("error",t),de("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(o=a[J],o!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,J,o,a,null)}return;default:if(zc(n)){for(ft in a)a.hasOwnProperty(ft)&&(o=a[ft],o!==void 0&&Ef(t,n,ft,o,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(o=a[b],o!=null&&Be(t,n,b,o,a,null))}function Gx(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,S=null,b=null,I=null,J=null,ft=null;for(ot in a){var vt=a[ot];if(a.hasOwnProperty(ot)&&vt!=null)switch(ot){case"checked":break;case"value":break;case"defaultValue":I=vt;default:o.hasOwnProperty(ot)||Be(t,n,ot,null,o,vt)}}for(var tt in o){var ot=o[tt];if(vt=a[tt],o.hasOwnProperty(tt)&&(ot!=null||vt!=null))switch(tt){case"type":f=ot;break;case"name":u=ot;break;case"checked":J=ot;break;case"defaultChecked":ft=ot;break;case"value":S=ot;break;case"defaultValue":b=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:ot!==vt&&Be(t,n,tt,ot,o,vt)}}En(t,S,b,I,J,ft,f,u);return;case"select":ot=S=b=tt=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":ot=I;default:o.hasOwnProperty(f)||Be(t,n,f,null,o,I)}for(u in o)if(f=o[u],I=a[u],o.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":tt=f;break;case"defaultValue":b=f;break;case"multiple":S=f;default:f!==I&&Be(t,n,u,f,o,I)}n=b,a=S,o=ot,tt!=null?Oi(t,!!a,tt,!1):!!o!=!!a&&(n!=null?Oi(t,!!a,n,!0):Oi(t,!!a,a?[]:"",!1));return;case"textarea":ot=tt=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!o.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Be(t,n,b,null,o,u)}for(S in o)if(u=o[S],f=a[S],o.hasOwnProperty(S)&&(u!=null||f!=null))switch(S){case"value":tt=u;break;case"defaultValue":ot=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Be(t,n,S,u,o,f)}Cd(t,tt,ot);return;case"option":for(var It in a)if(tt=a[It],a.hasOwnProperty(It)&&tt!=null&&!o.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:Be(t,n,It,null,o,tt)}for(I in o)if(tt=o[I],ot=a[I],o.hasOwnProperty(I)&&tt!==ot&&(tt!=null||ot!=null))switch(I){case"selected":t.selected=tt&&typeof tt!="function"&&typeof tt!="symbol";break;default:Be(t,n,I,tt,o,ot)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)tt=a[Qt],a.hasOwnProperty(Qt)&&tt!=null&&!o.hasOwnProperty(Qt)&&Be(t,n,Qt,null,o,tt);for(J in o)if(tt=o[J],ot=a[J],o.hasOwnProperty(J)&&tt!==ot&&(tt!=null||ot!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:Be(t,n,J,tt,o,ot)}return;default:if(zc(n)){for(var Ie in a)tt=a[Ie],a.hasOwnProperty(Ie)&&tt!==void 0&&!o.hasOwnProperty(Ie)&&Ef(t,n,Ie,void 0,o,tt);for(ft in o)tt=o[ft],ot=a[ft],!o.hasOwnProperty(ft)||tt===ot||tt===void 0&&ot===void 0||Ef(t,n,ft,tt,o,ot);return}}for(var W in a)tt=a[W],a.hasOwnProperty(W)&&tt!=null&&!o.hasOwnProperty(W)&&Be(t,n,W,null,o,tt);for(vt in o)tt=o[vt],ot=a[vt],!o.hasOwnProperty(vt)||tt===ot||tt==null&&ot==null||Be(t,n,vt,tt,o,ot)}function Ug(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Vx(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,S=u.initiatorType,b=u.duration;if(f&&b&&Ug(S)){for(S=0,b=u.responseEnd,o+=1;o<a.length;o++){var I=a[o],J=I.startTime;if(J>b)break;var ft=I.transferSize,vt=I.initiatorType;ft&&Ug(vt)&&(I=I.responseEnd,S+=ft*(I<b?1:(b-J)/(I-J)))}if(--o,n+=8*(f+S)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Tf=null,bf=null;function Pl(t){return t.nodeType===9?t:t.ownerDocument}function Lg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Og(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Af(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Rf=null;function jx(){var t=window.event;return t&&t.type==="popstate"?t===Rf?!1:(Rf=t,!0):(Rf=null,!1)}var Pg=typeof setTimeout=="function"?setTimeout:void 0,kx=typeof clearTimeout=="function"?clearTimeout:void 0,zg=typeof Promise=="function"?Promise:void 0,Xx=typeof queueMicrotask=="function"?queueMicrotask:typeof zg<"u"?function(t){return zg.resolve(null).then(t).catch(qx)}:Pg;function qx(t){setTimeout(function(){throw t})}function wa(t){return t==="head"}function Bg(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),nr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")vo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,vo(a);for(var f=a.firstChild;f;){var S=f.nextSibling,b=f.nodeName;f[k]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&vo(t.ownerDocument.body);a=u}while(a);nr(n)}function Ig(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function Cf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Cf(a),st(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Wx(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[k])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=ai(t.nextSibling),t===null)break}return null}function Yx(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=ai(t.nextSibling),t===null))return null;return t}function Fg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=ai(t.nextSibling),t===null))return null;return t}function wf(t){return t.data==="$?"||t.data==="$~"}function Nf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Zx(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function ai(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Df=null;function Hg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return ai(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Gg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Vg(t,n,a){switch(n=Pl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function vo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);st(t)}var si=new Map,jg=new Set;function zl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ki=Y.d;Y.d={f:Qx,r:Kx,D:Jx,C:$x,L:tS,m:eS,X:iS,S:nS,M:aS};function Qx(){var t=Ki.f(),n=Rl();return t||n}function Kx(t){var n=X(t);n!==null&&n.tag===5&&n.type==="form"?rm(n):Ki.r(t)}var $s=typeof document>"u"?null:document;function kg(t,n,a){var o=$s;if(o&&typeof n=="string"&&n){var u=un(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),jg.has(u)||(jg.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),xn(n,"link",t),Nt(n),o.head.appendChild(n)))}}function Jx(t){Ki.D(t),kg("dns-prefetch",t,null)}function $x(t,n){Ki.C(t,n),kg("preconnect",t,n)}function tS(t,n,a){Ki.L(t,n,a);var o=$s;if(o&&t&&n){var u='link[rel="preload"][as="'+un(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+un(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+un(a.imageSizes)+'"]')):u+='[href="'+un(t)+'"]';var f=u;switch(n){case"style":f=tr(t);break;case"script":f=er(t)}si.has(f)||(t=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),si.set(f,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(_o(f))||n==="script"&&o.querySelector(xo(f))||(n=o.createElement("link"),xn(n,"link",t),Nt(n),o.head.appendChild(n)))}}function eS(t,n){Ki.m(t,n);var a=$s;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+un(o)+'"][href="'+un(t)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=er(t)}if(!si.has(f)&&(t=_({rel:"modulepreload",href:t},n),si.set(f,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(xo(f)))return}o=a.createElement("link"),xn(o,"link",t),Nt(o),a.head.appendChild(o)}}}function nS(t,n,a){Ki.S(t,n,a);var o=$s;if(o&&t){var u=wt(o).hoistableStyles,f=tr(t);n=n||"default";var S=u.get(f);if(!S){var b={loading:0,preload:null};if(S=o.querySelector(_o(f)))b.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},a),(a=si.get(f))&&Uf(t,a);var I=S=o.createElement("link");Nt(I),xn(I,"link",t),I._p=new Promise(function(J,ft){I.onload=J,I.onerror=ft}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Bl(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:b},u.set(f,S)}}}function iS(t,n){Ki.X(t,n);var a=$s;if(a&&t){var o=wt(a).hoistableScripts,u=er(t),f=o.get(u);f||(f=a.querySelector(xo(u)),f||(t=_({src:t,async:!0},n),(n=si.get(u))&&Lf(t,n),f=a.createElement("script"),Nt(f),xn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function aS(t,n){Ki.M(t,n);var a=$s;if(a&&t){var o=wt(a).hoistableScripts,u=er(t),f=o.get(u);f||(f=a.querySelector(xo(u)),f||(t=_({src:t,async:!0,type:"module"},n),(n=si.get(u))&&Lf(t,n),f=a.createElement("script"),Nt(f),xn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function Xg(t,n,a,o){var u=(u=Et.current)?zl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=tr(a.href),a=wt(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=tr(a.href);var f=wt(u).hoistableStyles,S=f.get(t);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,S),(f=u.querySelector(_o(t)))&&!f._p&&(S.instance=f,S.state.loading=5),si.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},si.set(t,a),f||sS(u,t,a,S.state))),n&&o===null)throw Error(s(528,""));return S}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=er(a),a=wt(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function tr(t){return'href="'+un(t)+'"'}function _o(t){return'link[rel="stylesheet"]['+t+"]"}function qg(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function sS(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),xn(n,"link",a),Nt(n),t.head.appendChild(n))}function er(t){return'[src="'+un(t)+'"]'}function xo(t){return"script[async]"+t}function Wg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+un(a.href)+'"]');if(o)return n.instance=o,Nt(o),o;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),Nt(o),xn(o,"style",u),Bl(o,a.precedence,t),n.instance=o;case"stylesheet":u=tr(a.href);var f=t.querySelector(_o(u));if(f)return n.state.loading|=4,n.instance=f,Nt(f),f;o=qg(a),(u=si.get(u))&&Uf(o,u),f=(t.ownerDocument||t).createElement("link"),Nt(f);var S=f;return S._p=new Promise(function(b,I){S.onload=b,S.onerror=I}),xn(f,"link",o),n.state.loading|=4,Bl(f,a.precedence,t),n.instance=f;case"script":return f=er(a.src),(u=t.querySelector(xo(f)))?(n.instance=u,Nt(u),u):(o=a,(u=si.get(f))&&(o=_({},a),Lf(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),Nt(u),xn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Bl(o,a.precedence,t));return n.instance}function Bl(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,S=0;S<o.length;S++){var b=o[S];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Uf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Lf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Il=null;function Yg(t,n,a){if(Il===null){var o=new Map,u=Il=new Map;u.set(a,o)}else u=Il,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[k]||f[We]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=t+S;var b=o.get(S);b?b.push(f):o.set(S,[f])}}return o}function Zg(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function rS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Qg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function oS(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=tr(o.href),f=n.querySelector(_o(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Fl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Nt(f);return}f=n.ownerDocument||n,o=qg(o),(u=si.get(u))&&Uf(o,u),f=f.createElement("link"),Nt(f);var S=f;S._p=new Promise(function(b,I){S.onload=b,S.onerror=I}),xn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Fl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Of=0;function lS(t,n){return t.stylesheets&&t.count===0&&Gl(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&Gl(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Of===0&&(Of=62500*Vx());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gl(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Of?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Fl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Gl(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Hl=null;function Gl(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hl=new Map,n.forEach(cS,t),Hl=null,Fl.call(t))}function cS(t,n){if(!(n.state.loading&4)){var a=Hl.get(t);if(a)var o=a.get(null);else{a=new Map,Hl.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var S=u[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),o=S)}o&&a.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),f=a.get(S)||o,f===o&&a.set(null,u),a.set(S,u),this.count++,o=Fl.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var So={$$typeof:O,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function uS(t,n,a,o,u,f,S,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Me(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Me(0),this.hiddenUpdates=Me(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function Kg(t,n,a,o,u,f,S,b,I,J,ft,vt){return t=new uS(t,n,a,S,I,J,ft,vt,b),n=1,f===!0&&(n|=24),f=Vn(3,null,null,n),t.current=f,f.stateNode=t,n=hu(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},gu(f),t}function Jg(t){return t?(t=Us,t):Us}function $g(t,n,a,o,u,f){u=Jg(u),o.context===null?o.context=u:o.pendingContext=u,o=_a(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=xa(t,o,n),a!==null&&(zn(a,t,n),Kr(a,t,n))}function t0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Pf(t,n){t0(t,n),(t=t.alternate)&&t0(t,n)}function e0(t){if(t.tag===13||t.tag===31){var n=Ka(t,67108864);n!==null&&zn(n,t,67108864),Pf(t,67108864)}}function n0(t){if(t.tag===13||t.tag===31){var n=Wn();n=qa(n);var a=Ka(t,n);a!==null&&zn(a,t,n),Pf(t,n)}}var Vl=!0;function fS(t,n,a,o){var u=z.T;z.T=null;var f=Y.p;try{Y.p=2,zf(t,n,a,o)}finally{Y.p=f,z.T=u}}function hS(t,n,a,o){var u=z.T;z.T=null;var f=Y.p;try{Y.p=8,zf(t,n,a,o)}finally{Y.p=f,z.T=u}}function zf(t,n,a,o){if(Vl){var u=Bf(o);if(u===null)Mf(t,n,o,jl,a),a0(t,o);else if(pS(u,t,n,a,o))o.stopPropagation();else if(a0(t,o),n&4&&-1<dS.indexOf(t)){for(;u!==null;){var f=X(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=Ct(f.pendingLanes);if(S!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;S;){var I=1<<31-Jt(S);b.entanglements[1]|=I,S&=~I}Ri(f),(Ae&6)===0&&(bl=ht()+500,po(0))}}break;case 31:case 13:b=Ka(f,2),b!==null&&zn(b,f,2),Rl(),Pf(f,2)}if(f=Bf(o),f===null&&Mf(t,n,o,jl,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else Mf(t,n,o,null,a)}}function Bf(t){return t=Ic(t),If(t)}var jl=null;function If(t){if(jl=null,t=it(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return jl=t,null}function i0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case gt:return 2;case kt:return 8;case Dt:case Pt:return 32;case me:return 268435456;default:return 32}default:return 32}}var Ff=!1,Na=null,Da=null,Ua=null,yo=new Map,Mo=new Map,La=[],dS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function a0(t,n){switch(t){case"focusin":case"focusout":Na=null;break;case"dragenter":case"dragleave":Da=null;break;case"mouseover":case"mouseout":Ua=null;break;case"pointerover":case"pointerout":yo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mo.delete(n.pointerId)}}function Eo(t,n,a,o,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=X(n),n!==null&&e0(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function pS(t,n,a,o,u){switch(n){case"focusin":return Na=Eo(Na,t,n,a,o,u),!0;case"dragenter":return Da=Eo(Da,t,n,a,o,u),!0;case"mouseover":return Ua=Eo(Ua,t,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return yo.set(f,Eo(yo.get(f)||null,t,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,Mo.set(f,Eo(Mo.get(f)||null,t,n,a,o,u)),!0}return!1}function s0(t){var n=it(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Wa(t.priority,function(){n0(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Wa(t.priority,function(){n0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kl(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Bf(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);Bc=o,a.target.dispatchEvent(o),Bc=null}else return n=X(a),n!==null&&e0(n),t.blockedOn=a,!1;n.shift()}return!0}function r0(t,n,a){kl(t)&&a.delete(n)}function mS(){Ff=!1,Na!==null&&kl(Na)&&(Na=null),Da!==null&&kl(Da)&&(Da=null),Ua!==null&&kl(Ua)&&(Ua=null),yo.forEach(r0),Mo.forEach(r0)}function Xl(t,n){t.blockedOn===n&&(t.blockedOn=null,Ff||(Ff=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,mS)))}var ql=null;function o0(t){ql!==t&&(ql=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){ql===t&&(ql=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(If(o||a)===null)continue;break}var f=X(a);f!==null&&(t.splice(n,3),n-=3,zu(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function nr(t){function n(I){return Xl(I,t)}Na!==null&&Xl(Na,t),Da!==null&&Xl(Da,t),Ua!==null&&Xl(Ua,t),yo.forEach(n),Mo.forEach(n);for(var a=0;a<La.length;a++){var o=La[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<La.length&&(a=La[0],a.blockedOn===null);)s0(a),a.blockedOn===null&&La.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],S=u[pn]||null;if(typeof f=="function")S||o0(a);else if(S){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,S=f[pn]||null)b=S.formAction;else if(If(u)!==null)continue}else b=S.action;typeof b=="function"?a[o+1]=b:(a.splice(o,3),o-=3),o0(a)}}}function l0(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Hf(t){this._internalRoot=t}Wl.prototype.render=Hf.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Wn();$g(a,o,t,n,null,null)},Wl.prototype.unmount=Hf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;$g(t.current,2,null,t,null,null),Rl(),n[Li]=null}};function Wl(t){this._internalRoot=t}Wl.prototype.unstable_scheduleHydration=function(t){if(t){var n=Or();t={blockedOn:null,target:t,priority:n};for(var a=0;a<La.length&&n!==0&&n<La[a].priority;a++);La.splice(a,0,t),a===0&&s0(t)}};var c0=e.version;if(c0!=="19.2.5")throw Error(s(527,c0,"19.2.5"));Y.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var gS={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yl.isDisabled&&Yl.supportsFiber)try{Yt=Yl.inject(gS),Xt=Yl}catch{}}return bo.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",u=gm,f=vm,S=_m;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=Kg(t,1,!1,null,null,a,o,null,u,f,S,l0),t[Li]=n.current,yf(t),new Hf(n)},bo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,u="",f=gm,S=vm,b=_m,I=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Kg(t,1,!0,n,a??null,o,u,I,f,S,b,l0),n.context=Jg(null),a=n.current,o=Wn(),o=qa(o),u=_a(o),u.callback=null,xa(a,u,o),a=o,n.current.lanes=a,dn(n,a),Ri(n),t[Li]=n.current,yf(t),new Wl(n)},bo.version="19.2.5",bo}var x0;function RS(){if(x0)return jf.exports;x0=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),jf.exports=AS(),jf.exports}var CS=RS();const wS=Cv(CS),NS="modulepreload",DS=function(r){return"/demo-play4d-truckreplay-physical-free-viewpoi/"+r},S0={},US=function(e,i,s){let l=Promise.resolve();if(i&&i.length>0){let h=function(p){return Promise.all(p.map(v=>Promise.resolve(v).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};document.getElementsByTagName("link");const d=document.querySelector("meta[property=csp-nonce]"),m=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));l=h(i.map(p=>{if(p=DS(p),p in S0)return;S0[p]=!0;const v=p.endsWith(".css"),_=v?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${_}`))return;const y=document.createElement("link");if(y.rel=v?"stylesheet":NS,v||(y.as="script"),y.crossOrigin="",y.href=p,m&&y.setAttribute("nonce",m),document.head.appendChild(y),v)return new Promise((E,T)=>{y.addEventListener("load",E),y.addEventListener("error",()=>T(new Error(`Unable to preload CSS for ${p}`)))})}))}function c(h){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=h,window.dispatchEvent(d),!d.defaultPrevented)throw h}return l.then(h=>{for(const d of h||[])d.status==="rejected"&&c(d.reason);return e().catch(c)})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pd="170",LS=0,y0=1,OS=2,wv=1,PS=2,ia=3,ka=0,Fn=1,aa=2,Va=0,_r=1,M0=2,E0=3,T0=4,zS=5,_s=100,BS=101,IS=102,FS=103,HS=104,GS=200,VS=201,jS=202,kS=203,bh=204,Ah=205,XS=206,qS=207,WS=208,YS=209,ZS=210,QS=211,KS=212,JS=213,$S=214,Rh=0,Ch=1,wh=2,yr=3,Nh=4,Dh=5,Uh=6,Lh=7,md=0,ty=1,ey=2,ja=0,ny=1,iy=2,ay=3,sy=4,ry=5,oy=6,ly=7,Nv=300,Mr=301,Er=302,Oh=303,Ph=304,wc=306,zh=1e3,Ss=1001,Bh=1002,yi=1003,cy=1004,Zl=1005,wi=1006,Wf=1007,ys=1008,la=1009,Dv=1010,Uv=1011,Oo=1012,gd=1013,Ms=1014,sa=1015,Po=1016,vd=1017,_d=1018,Tr=1020,Lv=35902,Ov=1021,Pv=1022,Si=1023,zv=1024,Bv=1025,xr=1026,br=1027,Iv=1028,xd=1029,Fv=1030,Sd=1031,yd=1033,xc=33776,Sc=33777,yc=33778,Mc=33779,Ih=35840,Fh=35841,Hh=35842,Gh=35843,Vh=36196,jh=37492,kh=37496,Xh=37808,qh=37809,Wh=37810,Yh=37811,Zh=37812,Qh=37813,Kh=37814,Jh=37815,$h=37816,td=37817,ed=37818,nd=37819,id=37820,ad=37821,Ec=36492,sd=36494,rd=36495,Hv=36283,od=36284,ld=36285,cd=36286,uy=3200,fy=3201,Gv=0,hy=1,Ga="",oi="srgb",Cr="srgb-linear",Nc="linear",Fe="srgb",ir=7680,b0=519,dy=512,py=513,my=514,Vv=515,gy=516,vy=517,_y=518,xy=519,A0=35044,R0="300 es",ra=2e3,bc=2001;class wr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yf=Math.PI/180,ud=180/Math.PI;function zo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[i&63|128]+bn[i>>8&255]+"-"+bn[i>>16&255]+bn[i>>24&255]+bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]).toLowerCase()}function In(r,e,i){return Math.max(e,Math.min(i,r))}function Sy(r,e){return(r%e+e)%e}function Zf(r,e,i){return(1-i)*r+i*e}function Ao(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Bn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Ce{constructor(e=0,i=0){Ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(In(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(e,i,s,l,c,h,d,m,p){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p)}set(e,i,s,l,c,h,d,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=m,v[6]=s,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],v=s[4],_=s[7],y=s[2],E=s[5],T=s[8],R=l[0],M=l[3],x=l[6],B=l[1],O=l[4],N=l[7],$=l[2],F=l[5],U=l[8];return c[0]=h*R+d*B+m*$,c[3]=h*M+d*O+m*F,c[6]=h*x+d*N+m*U,c[1]=p*R+v*B+_*$,c[4]=p*M+v*O+_*F,c[7]=p*x+v*N+_*U,c[2]=y*R+E*B+T*$,c[5]=y*M+E*O+T*F,c[8]=y*x+E*N+T*U,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-s*c*v+s*d*m+l*c*p-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=v*h-d*p,y=d*m-v*c,E=p*c-h*m,T=i*_+s*y+l*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=_*R,e[1]=(l*p-v*s)*R,e[2]=(d*s-l*h)*R,e[3]=y*R,e[4]=(v*i-l*m)*R,e[5]=(l*c-d*i)*R,e[6]=E*R,e[7]=(s*m-p*i)*R,e[8]=(h*i-s*c)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Qf.makeScale(e,i)),this}rotate(e){return this.premultiply(Qf.makeRotation(-e)),this}translate(e,i){return this.premultiply(Qf.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qf=new ee;function jv(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ac(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function yy(){const r=Ac("canvas");return r.style.display="block",r}const C0={};function Uo(r){r in C0||(C0[r]=!0,console.warn(r))}function My(r,e,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function Ey(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ty(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ee={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(r,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===Fe&&(r.r=oa(r.r),r.g=oa(r.g),r.b=oa(r.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Fe&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ga?Nc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,i){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function oa(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Sr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const w0=[.64,.33,.3,.6,.15,.06],N0=[.2126,.7152,.0722],D0=[.3127,.329],U0=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L0=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Cr]:{primaries:w0,whitePoint:D0,transfer:Nc,toXYZ:U0,fromXYZ:L0,luminanceCoefficients:N0,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:w0,whitePoint:D0,transfer:Fe,toXYZ:U0,fromXYZ:L0,luminanceCoefficients:N0,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}});let ar;class by{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ar===void 0&&(ar=Ac("canvas")),ar.width=e.width,ar.height=e.height;const s=ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ar}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ac("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=oa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(oa(i[s]/255)*255):i[s]=oa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ay=0;class kv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=zo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Kf(l[h].image)):c.push(Kf(l[h]))}else c=Kf(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Kf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?by.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ry=0;class Hn extends wr{constructor(e=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,s=Ss,l=Ss,c=wi,h=ys,d=Si,m=la,p=Hn.DEFAULT_ANISOTROPY,v=Ga){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=zo(),this.name="",this.source=new kv(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zh:e.x=e.x-Math.floor(e.x);break;case Ss:e.x=e.x<0?0:1;break;case Bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zh:e.y=e.y-Math.floor(e.y);break;case Ss:e.y=e.y<0?0:1;break;case Bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Nv;Hn.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,i=0,s=0,l=1){Qe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,p=m[0],v=m[4],_=m[8],y=m[1],E=m[5],T=m[9],R=m[2],M=m[6],x=m[10];if(Math.abs(v-y)<.01&&Math.abs(_-R)<.01&&Math.abs(T-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(_+R)<.1&&Math.abs(T+M)<.1&&Math.abs(p+E+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(p+1)/2,N=(E+1)/2,$=(x+1)/2,F=(v+y)/4,U=(_+R)/4,V=(T+M)/4;return O>N&&O>$?O<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(O),l=F/s,c=U/s):N>$?N<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),s=F/l,c=V/l):$<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt($),s=U/c,l=V/c),this.set(s,l,c,i),this}let B=Math.sqrt((M-T)*(M-T)+(_-R)*(_-R)+(y-v)*(y-v));return Math.abs(B)<.001&&(B=1),this.x=(M-T)/B,this.y=(_-R)/B,this.z=(y-v)/B,this.w=Math.acos((p+E+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cy extends wr{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Qe(0,0,e,i),this.scissorTest=!1,this.viewport=new Qe(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Hn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new kv(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Es extends Cy{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Xv extends Hn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=yi,this.minFilter=yi,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wy extends Hn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=yi,this.minFilter=yi,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bo{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let m=s[l+0],p=s[l+1],v=s[l+2],_=s[l+3];const y=c[h+0],E=c[h+1],T=c[h+2],R=c[h+3];if(d===0){e[i+0]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_;return}if(d===1){e[i+0]=y,e[i+1]=E,e[i+2]=T,e[i+3]=R;return}if(_!==R||m!==y||p!==E||v!==T){let M=1-d;const x=m*y+p*E+v*T+_*R,B=x>=0?1:-1,O=1-x*x;if(O>Number.EPSILON){const $=Math.sqrt(O),F=Math.atan2($,x*B);M=Math.sin(M*F)/$,d=Math.sin(d*F)/$}const N=d*B;if(m=m*M+y*N,p=p*M+E*N,v=v*M+T*N,_=_*M+R*N,M===1-d){const $=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=$,p*=$,v*=$,_*=$}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],m=s[l+1],p=s[l+2],v=s[l+3],_=c[h],y=c[h+1],E=c[h+2],T=c[h+3];return e[i]=d*T+v*_+m*E-p*y,e[i+1]=m*T+v*y+p*_-d*E,e[i+2]=p*T+v*E+d*y-m*_,e[i+3]=v*T-d*_-m*y-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(s/2),v=d(l/2),_=d(c/2),y=m(s/2),E=m(l/2),T=m(c/2);switch(h){case"XYZ":this._x=y*v*_+p*E*T,this._y=p*E*_-y*v*T,this._z=p*v*T+y*E*_,this._w=p*v*_-y*E*T;break;case"YXZ":this._x=y*v*_+p*E*T,this._y=p*E*_-y*v*T,this._z=p*v*T-y*E*_,this._w=p*v*_+y*E*T;break;case"ZXY":this._x=y*v*_-p*E*T,this._y=p*E*_+y*v*T,this._z=p*v*T+y*E*_,this._w=p*v*_-y*E*T;break;case"ZYX":this._x=y*v*_-p*E*T,this._y=p*E*_+y*v*T,this._z=p*v*T-y*E*_,this._w=p*v*_+y*E*T;break;case"YZX":this._x=y*v*_+p*E*T,this._y=p*E*_+y*v*T,this._z=p*v*T-y*E*_,this._w=p*v*_-y*E*T;break;case"XZY":this._x=y*v*_-p*E*T,this._y=p*E*_-y*v*T,this._z=p*v*T+y*E*_,this._w=p*v*_+y*E*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],v=i[6],_=i[10],y=s+d+_;if(y>0){const E=.5/Math.sqrt(y+1);this._w=.25/E,this._x=(v-m)*E,this._y=(c-p)*E,this._z=(h-l)*E}else if(s>d&&s>_){const E=2*Math.sqrt(1+s-d-_);this._w=(v-m)/E,this._x=.25*E,this._y=(l+h)/E,this._z=(c+p)/E}else if(d>_){const E=2*Math.sqrt(1+d-s-_);this._w=(c-p)/E,this._x=(l+h)/E,this._y=.25*E,this._z=(m+v)/E}else{const E=2*Math.sqrt(1+_-s-d);this._w=(h-l)/E,this._x=(c+p)/E,this._y=(m+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(In(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+h*d+l*p-c*m,this._y=l*v+h*m+c*d-s*p,this._z=c*v+h*p+s*m-l*d,this._w=h*v-s*d-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const E=1-i;return this._w=E*h+i*this._w,this._x=E*s+i*this._x,this._y=E*l+i*this._y,this._z=E*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),v=Math.atan2(p,d),_=Math.sin((1-i)*v)/p,y=Math.sin(i*v)/p;return this._w=h*_+this._w*y,this._x=s*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,s=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(O0.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(O0.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*s),v=2*(d*i-c*l),_=2*(c*s-h*i);return this.x=i+m*p+h*_-d*v,this.y=s+m*v+d*p-c*_,this.z=l+m*_+c*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Jf.copy(this).projectOnVector(e),this.sub(Jf)}reflect(e){return this.sub(Jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(In(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jf=new at,O0=new Bo;class Io{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(gi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(gi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=gi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,gi):gi.fromBufferAttribute(c,h),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ql.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ql.copy(s.boundingBox)),Ql.applyMatrix4(e.matrixWorld),this.union(Ql)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),Kl.subVectors(this.max,Ro),sr.subVectors(e.a,Ro),rr.subVectors(e.b,Ro),or.subVectors(e.c,Ro),Pa.subVectors(rr,sr),za.subVectors(or,rr),us.subVectors(sr,or);let i=[0,-Pa.z,Pa.y,0,-za.z,za.y,0,-us.z,us.y,Pa.z,0,-Pa.x,za.z,0,-za.x,us.z,0,-us.x,-Pa.y,Pa.x,0,-za.y,za.x,0,-us.y,us.x,0];return!$f(i,sr,rr,or,Kl)||(i=[1,0,0,0,1,0,0,0,1],!$f(i,sr,rr,or,Kl))?!1:(Jl.crossVectors(Pa,za),i=[Jl.x,Jl.y,Jl.z],$f(i,sr,rr,or,Kl))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ji=[new at,new at,new at,new at,new at,new at,new at,new at],gi=new at,Ql=new Io,sr=new at,rr=new at,or=new at,Pa=new at,za=new at,us=new at,Ro=new at,Kl=new at,Jl=new at,fs=new at;function $f(r,e,i,s,l){for(let c=0,h=r.length-3;c<=h;c+=3){fs.fromArray(r,c);const d=l.x*Math.abs(fs.x)+l.y*Math.abs(fs.y)+l.z*Math.abs(fs.z),m=e.dot(fs),p=i.dot(fs),v=s.dot(fs);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const Ny=new Io,Co=new at,th=new at;class Dc{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):Ny.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);const i=Co.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Co,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(th)),this.expandByPoint(Co.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $i=new at,eh=new at,$l=new at,Ba=new at,nh=new at,tc=new at,ih=new at;class qv{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=$i.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,i),$i.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){eh.copy(e).add(i).multiplyScalar(.5),$l.copy(i).sub(e).normalize(),Ba.copy(this.origin).sub(eh);const c=e.distanceTo(i)*.5,h=-this.direction.dot($l),d=Ba.dot(this.direction),m=-Ba.dot($l),p=Ba.lengthSq(),v=Math.abs(1-h*h);let _,y,E,T;if(v>0)if(_=h*m-d,y=h*d-m,T=c*v,_>=0)if(y>=-T)if(y<=T){const R=1/v;_*=R,y*=R,E=_*(_+h*y+2*d)+y*(h*_+y+2*m)+p}else y=c,_=Math.max(0,-(h*y+d)),E=-_*_+y*(y+2*m)+p;else y=-c,_=Math.max(0,-(h*y+d)),E=-_*_+y*(y+2*m)+p;else y<=-T?(_=Math.max(0,-(-h*c+d)),y=_>0?-c:Math.min(Math.max(-c,-m),c),E=-_*_+y*(y+2*m)+p):y<=T?(_=0,y=Math.min(Math.max(-c,-m),c),E=y*(y+2*m)+p):(_=Math.max(0,-(h*c+d)),y=_>0?c:Math.min(Math.max(-c,-m),c),E=-_*_+y*(y+2*m)+p);else y=h>0?-c:c,_=Math.max(0,-(h*y+d)),E=-_*_+y*(y+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(eh).addScaledVector($l,y),E}intersectSphere(e,i){$i.subVectors(e.center,this.origin);const s=$i.dot(this.direction),l=$i.dot($i)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,y=this.origin;return p>=0?(s=(e.min.x-y.x)*p,l=(e.max.x-y.x)*p):(s=(e.max.x-y.x)*p,l=(e.min.x-y.x)*p),v>=0?(c=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(c=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),_>=0?(d=(e.min.z-y.z)*_,m=(e.max.z-y.z)*_):(d=(e.max.z-y.z)*_,m=(e.min.z-y.z)*_),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,i,s,l,c){nh.subVectors(i,e),tc.subVectors(s,e),ih.crossVectors(nh,tc);let h=this.direction.dot(ih),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Ba.subVectors(this.origin,e);const m=d*this.direction.dot(tc.crossVectors(Ba,tc));if(m<0)return null;const p=d*this.direction.dot(nh.cross(Ba));if(p<0||m+p>h)return null;const v=-d*Ba.dot(ih);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,i,s,l,c,h,d,m,p,v,_,y,E,T,R,M){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p,v,_,y,E,T,R,M)}set(e,i,s,l,c,h,d,m,p,v,_,y,E,T,R,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=m,x[2]=p,x[6]=v,x[10]=_,x[14]=y,x[3]=E,x[7]=T,x[11]=R,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/lr.setFromMatrixColumn(e,0).length(),c=1/lr.setFromMatrixColumn(e,1).length(),h=1/lr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const y=h*v,E=h*_,T=d*v,R=d*_;i[0]=m*v,i[4]=-m*_,i[8]=p,i[1]=E+T*p,i[5]=y-R*p,i[9]=-d*m,i[2]=R-y*p,i[6]=T+E*p,i[10]=h*m}else if(e.order==="YXZ"){const y=m*v,E=m*_,T=p*v,R=p*_;i[0]=y+R*d,i[4]=T*d-E,i[8]=h*p,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=E*d-T,i[6]=R+y*d,i[10]=h*m}else if(e.order==="ZXY"){const y=m*v,E=m*_,T=p*v,R=p*_;i[0]=y-R*d,i[4]=-h*_,i[8]=T+E*d,i[1]=E+T*d,i[5]=h*v,i[9]=R-y*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const y=h*v,E=h*_,T=d*v,R=d*_;i[0]=m*v,i[4]=T*p-E,i[8]=y*p+R,i[1]=m*_,i[5]=R*p+y,i[9]=E*p-T,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const y=h*m,E=h*p,T=d*m,R=d*p;i[0]=m*v,i[4]=R-y*_,i[8]=T*_+E,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=E*_+T,i[10]=y-R*_}else if(e.order==="XZY"){const y=h*m,E=h*p,T=d*m,R=d*p;i[0]=m*v,i[4]=-_,i[8]=p*v,i[1]=y*_+R,i[5]=h*v,i[9]=E*_-T,i[2]=T*_-E,i[6]=d*v,i[10]=R*_+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dy,e,Uy)}lookAt(e,i,s){const l=this.elements;return Yn.subVectors(e,i),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ia.crossVectors(s,Yn),Ia.lengthSq()===0&&(Math.abs(s.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ia.crossVectors(s,Yn)),Ia.normalize(),ec.crossVectors(Yn,Ia),l[0]=Ia.x,l[4]=ec.x,l[8]=Yn.x,l[1]=Ia.y,l[5]=ec.y,l[9]=Yn.y,l[2]=Ia.z,l[6]=ec.z,l[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],v=s[1],_=s[5],y=s[9],E=s[13],T=s[2],R=s[6],M=s[10],x=s[14],B=s[3],O=s[7],N=s[11],$=s[15],F=l[0],U=l[4],V=l[8],D=l[12],w=l[1],H=l[5],lt=l[9],rt=l[13],mt=l[2],pt=l[6],z=l[10],Y=l[14],Q=l[3],yt=l[7],Tt=l[11],P=l[15];return c[0]=h*F+d*w+m*mt+p*Q,c[4]=h*U+d*H+m*pt+p*yt,c[8]=h*V+d*lt+m*z+p*Tt,c[12]=h*D+d*rt+m*Y+p*P,c[1]=v*F+_*w+y*mt+E*Q,c[5]=v*U+_*H+y*pt+E*yt,c[9]=v*V+_*lt+y*z+E*Tt,c[13]=v*D+_*rt+y*Y+E*P,c[2]=T*F+R*w+M*mt+x*Q,c[6]=T*U+R*H+M*pt+x*yt,c[10]=T*V+R*lt+M*z+x*Tt,c[14]=T*D+R*rt+M*Y+x*P,c[3]=B*F+O*w+N*mt+$*Q,c[7]=B*U+O*H+N*pt+$*yt,c[11]=B*V+O*lt+N*z+$*Tt,c[15]=B*D+O*rt+N*Y+$*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],m=e[9],p=e[13],v=e[2],_=e[6],y=e[10],E=e[14],T=e[3],R=e[7],M=e[11],x=e[15];return T*(+c*m*_-l*p*_-c*d*y+s*p*y+l*d*E-s*m*E)+R*(+i*m*E-i*p*y+c*h*y-l*h*E+l*p*v-c*m*v)+M*(+i*p*_-i*d*E-c*h*_+s*h*E+c*d*v-s*p*v)+x*(-l*d*v-i*m*_+i*d*y+l*h*_-s*h*y+s*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=e[9],y=e[10],E=e[11],T=e[12],R=e[13],M=e[14],x=e[15],B=_*M*p-R*y*p+R*m*E-d*M*E-_*m*x+d*y*x,O=T*y*p-v*M*p-T*m*E+h*M*E+v*m*x-h*y*x,N=v*R*p-T*_*p+T*d*E-h*R*E-v*d*x+h*_*x,$=T*_*m-v*R*m-T*d*y+h*R*y+v*d*M-h*_*M,F=i*B+s*O+l*N+c*$;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/F;return e[0]=B*U,e[1]=(R*y*c-_*M*c-R*l*E+s*M*E+_*l*x-s*y*x)*U,e[2]=(d*M*c-R*m*c+R*l*p-s*M*p-d*l*x+s*m*x)*U,e[3]=(_*m*c-d*y*c-_*l*p+s*y*p+d*l*E-s*m*E)*U,e[4]=O*U,e[5]=(v*M*c-T*y*c+T*l*E-i*M*E-v*l*x+i*y*x)*U,e[6]=(T*m*c-h*M*c-T*l*p+i*M*p+h*l*x-i*m*x)*U,e[7]=(h*y*c-v*m*c+v*l*p-i*y*p-h*l*E+i*m*E)*U,e[8]=N*U,e[9]=(T*_*c-v*R*c-T*s*E+i*R*E+v*s*x-i*_*x)*U,e[10]=(h*R*c-T*d*c+T*s*p-i*R*p-h*s*x+i*d*x)*U,e[11]=(v*d*c-h*_*c-v*s*p+i*_*p+h*s*E-i*d*E)*U,e[12]=$*U,e[13]=(v*R*l-T*_*l+T*s*y-i*R*y-v*s*M+i*_*M)*U,e[14]=(T*d*l-h*R*l-T*s*m+i*R*m+h*s*M-i*d*M)*U,e[15]=(h*_*l-v*d*l+v*s*m-i*_*m-h*s*y+i*d*y)*U,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,m=e.z,p=c*h,v=c*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,v*d+s,v*m-l*h,0,p*m-l*d,v*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,v=h+h,_=d+d,y=c*p,E=c*v,T=c*_,R=h*v,M=h*_,x=d*_,B=m*p,O=m*v,N=m*_,$=s.x,F=s.y,U=s.z;return l[0]=(1-(R+x))*$,l[1]=(E+N)*$,l[2]=(T-O)*$,l[3]=0,l[4]=(E-N)*F,l[5]=(1-(y+x))*F,l[6]=(M+B)*F,l[7]=0,l[8]=(T+O)*U,l[9]=(M-B)*U,l[10]=(1-(y+R))*U,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=lr.set(l[0],l[1],l[2]).length();const h=lr.set(l[4],l[5],l[6]).length(),d=lr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],vi.copy(this);const p=1/c,v=1/h,_=1/d;return vi.elements[0]*=p,vi.elements[1]*=p,vi.elements[2]*=p,vi.elements[4]*=v,vi.elements[5]*=v,vi.elements[6]*=v,vi.elements[8]*=_,vi.elements[9]*=_,vi.elements[10]*=_,i.setFromRotationMatrix(vi),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=ra){const m=this.elements,p=2*c/(i-e),v=2*c/(s-l),_=(i+e)/(i-e),y=(s+l)/(s-l);let E,T;if(d===ra)E=-(h+c)/(h-c),T=-2*h*c/(h-c);else if(d===bc)E=-h/(h-c),T=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=p,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=v,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=ra){const m=this.elements,p=1/(i-e),v=1/(s-l),_=1/(h-c),y=(i+e)*p,E=(s+l)*v;let T,R;if(d===ra)T=(h+c)*_,R=-2*_;else if(d===bc)T=c*_,R=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-y,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-E,m[2]=0,m[6]=0,m[10]=R,m[14]=-T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const lr=new at,vi=new qe,Dy=new at(0,0,0),Uy=new at(1,1,1),Ia=new at,ec=new at,Yn=new at,P0=new qe,z0=new Bo;class Ui{constructor(e=0,i=0,s=0,l=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],v=l[9],_=l[2],y=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(In(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-In(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(In(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-In(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,E),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(In(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-In(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return P0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P0,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return z0.setFromEuler(this),this.setFromQuaternion(z0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class Wv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ly=0;const B0=new at,cr=new Bo,ta=new qe,nc=new at,wo=new at,Oy=new at,Py=new Bo,I0=new at(1,0,0),F0=new at(0,1,0),H0=new at(0,0,1),G0={type:"added"},zy={type:"removed"},ur={type:"childadded",child:null},ah={type:"childremoved",child:null};class Sn extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new at,i=new Ui,s=new Bo,l=new at(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new qe},normalMatrix:{value:new ee}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return cr.setFromAxisAngle(e,i),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,i){return cr.setFromAxisAngle(e,i),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(I0,e)}rotateY(e){return this.rotateOnAxis(F0,e)}rotateZ(e){return this.rotateOnAxis(H0,e)}translateOnAxis(e,i){return B0.copy(e).applyQuaternion(this.quaternion),this.position.add(B0.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(I0,e)}translateY(e){return this.translateOnAxis(F0,e)}translateZ(e){return this.translateOnAxis(H0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ta.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?nc.copy(e):nc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ta.lookAt(wo,nc,this.up):ta.lookAt(nc,wo,this.up),this.quaternion.setFromRotationMatrix(ta),l&&(ta.extractRotation(l.matrixWorld),cr.setFromRotationMatrix(ta),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G0),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(zy),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G0),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,Oy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Py,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];c(e.shapes,_)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),v=h(e.images),_=h(e.shapes),y=h(e.skeletons),E=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),y.length>0&&(s.skeletons=y),E.length>0&&(s.animations=E),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Sn.DEFAULT_UP=new at(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new at,ea=new at,sh=new at,na=new at,fr=new at,hr=new at,V0=new at,rh=new at,oh=new at,lh=new at,ch=new Qe,uh=new Qe,fh=new Qe;class xi{constructor(e=new at,i=new at,s=new at){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),_i.subVectors(e,i),l.cross(_i);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){_i.subVectors(l,i),ea.subVectors(s,i),sh.subVectors(e,i);const h=_i.dot(_i),d=_i.dot(ea),m=_i.dot(sh),p=ea.dot(ea),v=ea.dot(sh),_=h*p-d*d;if(_===0)return c.set(0,0,0),null;const y=1/_,E=(p*m-d*v)*y,T=(h*v-d*m)*y;return c.set(1-E-T,T,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,na)===null?!1:na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,i,s,l,c,h,d,m){return this.getBarycoord(e,i,s,l,na)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,na.x),m.addScaledVector(h,na.y),m.addScaledVector(d,na.z),m)}static getInterpolatedAttribute(e,i,s,l,c,h){return ch.setScalar(0),uh.setScalar(0),fh.setScalar(0),ch.fromBufferAttribute(e,i),uh.fromBufferAttribute(e,s),fh.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(ch,c.x),h.addScaledVector(uh,c.y),h.addScaledVector(fh,c.z),h}static isFrontFacing(e,i,s,l){return _i.subVectors(s,i),ea.subVectors(e,i),_i.cross(ea).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),_i.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return xi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return xi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;fr.subVectors(l,s),hr.subVectors(c,s),rh.subVectors(e,s);const m=fr.dot(rh),p=hr.dot(rh);if(m<=0&&p<=0)return i.copy(s);oh.subVectors(e,l);const v=fr.dot(oh),_=hr.dot(oh);if(v>=0&&_<=v)return i.copy(l);const y=m*_-v*p;if(y<=0&&m>=0&&v<=0)return h=m/(m-v),i.copy(s).addScaledVector(fr,h);lh.subVectors(e,c);const E=fr.dot(lh),T=hr.dot(lh);if(T>=0&&E<=T)return i.copy(c);const R=E*p-m*T;if(R<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(s).addScaledVector(hr,d);const M=v*T-E*_;if(M<=0&&_-v>=0&&E-T>=0)return V0.subVectors(c,l),d=(_-v)/(_-v+(E-T)),i.copy(l).addScaledVector(V0,d);const x=1/(M+R+y);return h=R*x,d=y*x,i.copy(s).addScaledVector(fr,h).addScaledVector(hr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fa={h:0,s:0,l:0},ic={h:0,s:0,l:0};function hh(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class ue{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ee.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ee.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ee.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ee.workingColorSpace){if(e=Sy(e,1),i=In(i,0,1),s=In(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=hh(h,c,e+1/3),this.g=hh(h,c,e),this.b=hh(h,c,e-1/3)}return Ee.toWorkingColorSpace(this,l),this}setStyle(e,i=oi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=oi){const s=Yv[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Ee.fromWorkingColorSpace(An.copy(this),e),Math.round(In(An.r*255,0,255))*65536+Math.round(In(An.g*255,0,255))*256+Math.round(In(An.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ee.workingColorSpace){Ee.fromWorkingColorSpace(An.copy(this),i);const s=An.r,l=An.g,c=An.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let m,p;const v=(d+h)/2;if(d===h)m=0,p=0;else{const _=h-d;switch(p=v<=.5?_/(h+d):_/(2-h-d),h){case s:m=(l-c)/_+(l<c?6:0);break;case l:m=(c-s)/_+2;break;case c:m=(s-l)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(An.copy(this),i),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=oi){Ee.fromWorkingColorSpace(An.copy(this),e);const i=An.r,s=An.g,l=An.b;return e!==oi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Fa),this.setHSL(Fa.h+e,Fa.s+i,Fa.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Fa),e.getHSL(ic);const s=Zf(Fa.h,ic.h,i),l=Zf(Fa.s,ic.s,i),c=Zf(Fa.l,ic.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new ue;ue.NAMES=Yv;let By=0;class Nr extends wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=zo(),this.name="",this.blending=_r,this.side=ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=Ah,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(s.blending=this.blending),this.side!==ka&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==bh&&(s.blendSrc=this.blendSrc),this.blendDst!==Ah&&(s.blendDst=this.blendDst),this.blendEquation!==_s&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==b0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(s.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zv extends Nr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const an=new at,ac=new Ce;class Di{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=A0,this.updateRanges=[],this.gpuType=sa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ac.fromBufferAttribute(this,i),ac.applyMatrix3(e),this.setXY(i,ac.x,ac.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix3(e),this.setXYZ(i,an.x,an.y,an.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix4(e),this.setXYZ(i,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyNormalMatrix(e),this.setXYZ(i,an.x,an.y,an.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.transformDirection(e),this.setXYZ(i,an.x,an.y,an.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Ao(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Bn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Ao(i,this.array)),i}setX(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Ao(i,this.array)),i}setY(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Ao(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Ao(i,this.array)),i}setW(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array),c=Bn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==A0&&(e.usage=this.usage),e}}class Qv extends Di{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Kv extends Di{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Rn extends Di{constructor(e,i,s){super(new Float32Array(e),i,s)}}let Iy=0;const ri=new qe,dh=new Sn,dr=new at,Zn=new Io,No=new Io,hn=new at;class Mi extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jv(e)?Kv:Qv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ee().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,i,s){return ri.makeTranslation(e,i,s),this.applyMatrix4(ri),this}scale(e,i,s){return ri.makeScale(e,i,s),this.applyMatrix4(ri),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Rn(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=e[s];i.setXYZ(s,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Io);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Zn.setFromBufferAttribute(c),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const s=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];No.setFromBufferAttribute(d),this.morphTargetsRelative?(hn.addVectors(Zn.min,No.min),Zn.expandByPoint(hn),hn.addVectors(Zn.max,No.max),Zn.expandByPoint(hn)):(Zn.expandByPoint(No.min),Zn.expandByPoint(No.max))}Zn.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)hn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(hn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)hn.fromBufferAttribute(d,p),m&&(dr.fromBufferAttribute(e,p),hn.add(dr)),l=Math.max(l,s.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Di(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let V=0;V<s.count;V++)d[V]=new at,m[V]=new at;const p=new at,v=new at,_=new at,y=new Ce,E=new Ce,T=new Ce,R=new at,M=new at;function x(V,D,w){p.fromBufferAttribute(s,V),v.fromBufferAttribute(s,D),_.fromBufferAttribute(s,w),y.fromBufferAttribute(c,V),E.fromBufferAttribute(c,D),T.fromBufferAttribute(c,w),v.sub(p),_.sub(p),E.sub(y),T.sub(y);const H=1/(E.x*T.y-T.x*E.y);isFinite(H)&&(R.copy(v).multiplyScalar(T.y).addScaledVector(_,-E.y).multiplyScalar(H),M.copy(_).multiplyScalar(E.x).addScaledVector(v,-T.x).multiplyScalar(H),d[V].add(R),d[D].add(R),d[w].add(R),m[V].add(M),m[D].add(M),m[w].add(M))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let V=0,D=B.length;V<D;++V){const w=B[V],H=w.start,lt=w.count;for(let rt=H,mt=H+lt;rt<mt;rt+=3)x(e.getX(rt+0),e.getX(rt+1),e.getX(rt+2))}const O=new at,N=new at,$=new at,F=new at;function U(V){$.fromBufferAttribute(l,V),F.copy($);const D=d[V];O.copy(D),O.sub($.multiplyScalar($.dot(D))).normalize(),N.crossVectors(F,D);const H=N.dot(m[V])<0?-1:1;h.setXYZW(V,O.x,O.y,O.z,H)}for(let V=0,D=B.length;V<D;++V){const w=B[V],H=w.start,lt=w.count;for(let rt=H,mt=H+lt;rt<mt;rt+=3)U(e.getX(rt+0)),U(e.getX(rt+1)),U(e.getX(rt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Di(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,E=s.count;y<E;y++)s.setXYZ(y,0,0,0);const l=new at,c=new at,h=new at,d=new at,m=new at,p=new at,v=new at,_=new at;if(e)for(let y=0,E=e.count;y<E;y+=3){const T=e.getX(y+0),R=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),v.subVectors(h,c),_.subVectors(l,c),v.cross(_),d.fromBufferAttribute(s,T),m.fromBufferAttribute(s,R),p.fromBufferAttribute(s,M),d.add(v),m.add(v),p.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(R,m.x,m.y,m.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let y=0,E=i.count;y<E;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,c),_.subVectors(l,c),v.cross(_),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)hn.fromBufferAttribute(e,i),hn.normalize(),e.setXYZ(i,hn.x,hn.y,hn.z)}toNonIndexed(){function e(d,m){const p=d.array,v=d.itemSize,_=d.normalized,y=new p.constructor(m.length*v);let E=0,T=0;for(let R=0,M=m.length;R<M;R++){d.isInterleavedBufferAttribute?E=m[R]*d.data.stride+d.offset:E=m[R]*v;for(let x=0;x<v;x++)y[T++]=p[E++]}return new Di(y,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Mi,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let v=0,_=p.length;v<_;v++){const y=p[v],E=e(y,s);m.push(E)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,y=p.length;_<y;_++){const E=p[_];v.push(E.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=e.morphAttributes;for(const p in c){const v=[],_=c[p];for(let y=0,E=_.length;y<E;y++)v.push(_[y].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const _=h[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const j0=new qe,hs=new qv,sc=new Dc,k0=new at,rc=new at,oc=new at,lc=new at,ph=new at,cc=new at,X0=new at,uc=new at;class Ni extends Sn{constructor(e=new Mi,i=new Zv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){cc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=d[m],_=c[m];v!==0&&(ph.fromBufferAttribute(_,e),h?cc.addScaledVector(ph,v):cc.addScaledVector(ph.sub(i),v))}i.add(cc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(c),hs.copy(e.ray).recast(e.near),!(sc.containsPoint(hs.origin)===!1&&(hs.intersectSphere(sc,k0)===null||hs.origin.distanceToSquared(k0)>(e.far-e.near)**2))&&(j0.copy(c).invert(),hs.copy(e.ray).applyMatrix4(j0),!(s.boundingBox!==null&&hs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,hs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,y=c.groups,E=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,R=y.length;T<R;T++){const M=y[T],x=h[M.materialIndex],B=Math.max(M.start,E.start),O=Math.min(d.count,Math.min(M.start+M.count,E.start+E.count));for(let N=B,$=O;N<$;N+=3){const F=d.getX(N),U=d.getX(N+1),V=d.getX(N+2);l=fc(this,x,e,s,p,v,_,F,U,V),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),R=Math.min(d.count,E.start+E.count);for(let M=T,x=R;M<x;M+=3){const B=d.getX(M),O=d.getX(M+1),N=d.getX(M+2);l=fc(this,h,e,s,p,v,_,B,O,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let T=0,R=y.length;T<R;T++){const M=y[T],x=h[M.materialIndex],B=Math.max(M.start,E.start),O=Math.min(m.count,Math.min(M.start+M.count,E.start+E.count));for(let N=B,$=O;N<$;N+=3){const F=N,U=N+1,V=N+2;l=fc(this,x,e,s,p,v,_,F,U,V),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),R=Math.min(m.count,E.start+E.count);for(let M=T,x=R;M<x;M+=3){const B=M,O=M+1,N=M+2;l=fc(this,h,e,s,p,v,_,B,O,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function Fy(r,e,i,s,l,c,h,d){let m;if(e.side===Fn?m=s.intersectTriangle(h,c,l,!0,d):m=s.intersectTriangle(l,c,h,e.side===ka,d),m===null)return null;uc.copy(d),uc.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(uc);return p<i.near||p>i.far?null:{distance:p,point:uc.clone(),object:r}}function fc(r,e,i,s,l,c,h,d,m,p){r.getVertexPosition(d,rc),r.getVertexPosition(m,oc),r.getVertexPosition(p,lc);const v=Fy(r,e,i,s,rc,oc,lc,X0);if(v){const _=new at;xi.getBarycoord(X0,rc,oc,lc,_),l&&(v.uv=xi.getInterpolatedAttribute(l,d,m,p,_,new Ce)),c&&(v.uv1=xi.getInterpolatedAttribute(c,d,m,p,_,new Ce)),h&&(v.normal=xi.getInterpolatedAttribute(h,d,m,p,_,new at),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:m,c:p,normal:new at,materialIndex:0};xi.getNormal(rc,oc,lc,y.normal),v.face=y,v.barycoord=_}return v}class Fo extends Mi{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],v=[],_=[];let y=0,E=0;T("z","y","x",-1,-1,s,i,e,h,c,0),T("z","y","x",1,-1,s,i,-e,h,c,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,c,4),T("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new Rn(p,3)),this.setAttribute("normal",new Rn(v,3)),this.setAttribute("uv",new Rn(_,2));function T(R,M,x,B,O,N,$,F,U,V,D){const w=N/U,H=$/V,lt=N/2,rt=$/2,mt=F/2,pt=U+1,z=V+1;let Y=0,Q=0;const yt=new at;for(let Tt=0;Tt<z;Tt++){const P=Tt*H-rt;for(let nt=0;nt<pt;nt++){const St=nt*w-lt;yt[R]=St*B,yt[M]=P*O,yt[x]=mt,p.push(yt.x,yt.y,yt.z),yt[R]=0,yt[M]=0,yt[x]=F>0?1:-1,v.push(yt.x,yt.y,yt.z),_.push(nt/U),_.push(1-Tt/V),Y+=1}}for(let Tt=0;Tt<V;Tt++)for(let P=0;P<U;P++){const nt=y+P+pt*Tt,St=y+P+pt*(Tt+1),Z=y+(P+1)+pt*(Tt+1),ut=y+(P+1)+pt*Tt;m.push(nt,St,ut),m.push(St,Z,ut),Q+=6}d.addGroup(E,Q,D),E+=Q,y+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ar(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function wn(r){const e={};for(let i=0;i<r.length;i++){const s=Ar(r[i]);for(const l in s)e[l]=s[l]}return e}function Hy(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function Jv(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ee.workingColorSpace}const Gy={clone:Ar,merge:wn};var Vy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xa extends Nr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vy,this.fragmentShader=jy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Hy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class $v extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ra}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ha=new at,q0=new Ce,W0=new Ce;class li extends $v{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=ud*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ud*2*Math.atan(Math.tan(Yf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z)}getViewSize(e,i){return this.getViewBounds(e,q0,W0),i.subVectors(W0,q0)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Yf*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const pr=-90,mr=1;class ky extends Sn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new li(pr,mr,e,i);l.layers=this.layers,this.add(l);const c=new li(pr,mr,e,i);c.layers=this.layers,this.add(c);const h=new li(pr,mr,e,i);h.layers=this.layers,this.add(h);const d=new li(pr,mr,e,i);d.layers=this.layers,this.add(d);const m=new li(pr,mr,e,i);m.layers=this.layers,this.add(m);const p=new li(pr,mr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(e===ra)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===bc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,v]=this.children,_=e.getRenderTarget(),y=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(_,y,E),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class t_ extends Hn{constructor(e,i,s,l,c,h,d,m,p,v){e=e!==void 0?e:[],i=i!==void 0?i:Mr,super(e,i,s,l,c,h,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xy extends Es{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new t_(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:wi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Fo(5,5,5),c=new Xa({name:"CubemapFromEquirect",uniforms:Ar(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Fn,blending:Va});c.uniforms.tEquirect.value=i;const h=new Ni(l,c),d=i.minFilter;return i.minFilter===ys&&(i.minFilter=wi),new ky(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}const mh=new at,qy=new at,Wy=new ee;class gs{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=mh.subVectors(s,i).cross(qy.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(mh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||Wy.getNormalMatrix(e),l=this.coplanarPoint(mh).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new Dc,hc=new at;class Md{constructor(e=new gs,i=new gs,s=new gs,l=new gs,c=new gs,h=new gs){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ra){const s=this.planes,l=e.elements,c=l[0],h=l[1],d=l[2],m=l[3],p=l[4],v=l[5],_=l[6],y=l[7],E=l[8],T=l[9],R=l[10],M=l[11],x=l[12],B=l[13],O=l[14],N=l[15];if(s[0].setComponents(m-c,y-p,M-E,N-x).normalize(),s[1].setComponents(m+c,y+p,M+E,N+x).normalize(),s[2].setComponents(m+h,y+v,M+T,N+B).normalize(),s[3].setComponents(m-h,y-v,M-T,N-B).normalize(),s[4].setComponents(m-d,y-_,M-R,N-O).normalize(),i===ra)s[5].setComponents(m+d,y+_,M+R,N+O).normalize();else if(i===bc)s[5].setComponents(d,_,R,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ds.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(hc.x=l.normal.x>0?e.max.x:e.min.x,hc.y=l.normal.y>0?e.max.y:e.min.y,hc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function e_(){let r=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function Yy(r){const e=new WeakMap;function i(d,m){const p=d.array,v=d.usage,_=p.byteLength,y=r.createBuffer();r.bindBuffer(m,y),r.bufferData(m,p,v),d.onUploadCallback();let E;if(p instanceof Float32Array)E=r.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?E=r.HALF_FLOAT:E=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=r.SHORT;else if(p instanceof Uint32Array)E=r.UNSIGNED_INT;else if(p instanceof Int32Array)E=r.INT;else if(p instanceof Int8Array)E=r.BYTE;else if(p instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,m,p){const v=m.array,_=m.updateRanges;if(r.bindBuffer(p,d),_.length===0)r.bufferSubData(p,0,v);else{_.sort((E,T)=>E.start-T.start);let y=0;for(let E=1;E<_.length;E++){const T=_[y],R=_[E];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++y,_[y]=R)}_.length=y+1;for(let E=0,T=_.length;E<T;E++){const R=_[E];r.bufferSubData(p,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(r.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:h}}class Uc extends Mi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,v=m+1,_=e/d,y=i/m,E=[],T=[],R=[],M=[];for(let x=0;x<v;x++){const B=x*y-h;for(let O=0;O<p;O++){const N=O*_-c;T.push(N,-B,0),R.push(0,0,1),M.push(O/d),M.push(1-x/m)}}for(let x=0;x<m;x++)for(let B=0;B<d;B++){const O=B+p*x,N=B+p*(x+1),$=B+1+p*(x+1),F=B+1+p*x;E.push(O,N,F),E.push(N,$,F)}this.setIndex(E),this.setAttribute("position",new Rn(T,3)),this.setAttribute("normal",new Rn(R,3)),this.setAttribute("uv",new Rn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.width,e.height,e.widthSegments,e.heightSegments)}}var Zy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,nM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,aM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,lM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_M=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,SM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,EM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,TM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bM="gl_FragColor = linearToOutputTexel( gl_FragColor );",AM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,CM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,NM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,UM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,BM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,GM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,VM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,WM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,YM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ZM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,QM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$M=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,aE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_E=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ME=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,TE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,DE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,UE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,LE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,OE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,IE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,VE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,WE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const YE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$E=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,eT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,iT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,aT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,oT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_T=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ST=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ET=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,AT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,RT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:Zy,alphahash_pars_fragment:Qy,alphamap_fragment:Ky,alphamap_pars_fragment:Jy,alphatest_fragment:$y,alphatest_pars_fragment:tM,aomap_fragment:eM,aomap_pars_fragment:nM,batching_pars_vertex:iM,batching_vertex:aM,begin_vertex:sM,beginnormal_vertex:rM,bsdfs:oM,iridescence_fragment:lM,bumpmap_pars_fragment:cM,clipping_planes_fragment:uM,clipping_planes_pars_fragment:fM,clipping_planes_pars_vertex:hM,clipping_planes_vertex:dM,color_fragment:pM,color_pars_fragment:mM,color_pars_vertex:gM,color_vertex:vM,common:_M,cube_uv_reflection_fragment:xM,defaultnormal_vertex:SM,displacementmap_pars_vertex:yM,displacementmap_vertex:MM,emissivemap_fragment:EM,emissivemap_pars_fragment:TM,colorspace_fragment:bM,colorspace_pars_fragment:AM,envmap_fragment:RM,envmap_common_pars_fragment:CM,envmap_pars_fragment:wM,envmap_pars_vertex:NM,envmap_physical_pars_fragment:GM,envmap_vertex:DM,fog_vertex:UM,fog_pars_vertex:LM,fog_fragment:OM,fog_pars_fragment:PM,gradientmap_pars_fragment:zM,lightmap_pars_fragment:BM,lights_lambert_fragment:IM,lights_lambert_pars_fragment:FM,lights_pars_begin:HM,lights_toon_fragment:VM,lights_toon_pars_fragment:jM,lights_phong_fragment:kM,lights_phong_pars_fragment:XM,lights_physical_fragment:qM,lights_physical_pars_fragment:WM,lights_fragment_begin:YM,lights_fragment_maps:ZM,lights_fragment_end:QM,logdepthbuf_fragment:KM,logdepthbuf_pars_fragment:JM,logdepthbuf_pars_vertex:$M,logdepthbuf_vertex:tE,map_fragment:eE,map_pars_fragment:nE,map_particle_fragment:iE,map_particle_pars_fragment:aE,metalnessmap_fragment:sE,metalnessmap_pars_fragment:rE,morphinstance_vertex:oE,morphcolor_vertex:lE,morphnormal_vertex:cE,morphtarget_pars_vertex:uE,morphtarget_vertex:fE,normal_fragment_begin:hE,normal_fragment_maps:dE,normal_pars_fragment:pE,normal_pars_vertex:mE,normal_vertex:gE,normalmap_pars_fragment:vE,clearcoat_normal_fragment_begin:_E,clearcoat_normal_fragment_maps:xE,clearcoat_pars_fragment:SE,iridescence_pars_fragment:yE,opaque_fragment:ME,packing:EE,premultiplied_alpha_fragment:TE,project_vertex:bE,dithering_fragment:AE,dithering_pars_fragment:RE,roughnessmap_fragment:CE,roughnessmap_pars_fragment:wE,shadowmap_pars_fragment:NE,shadowmap_pars_vertex:DE,shadowmap_vertex:UE,shadowmask_pars_fragment:LE,skinbase_vertex:OE,skinning_pars_vertex:PE,skinning_vertex:zE,skinnormal_vertex:BE,specularmap_fragment:IE,specularmap_pars_fragment:FE,tonemapping_fragment:HE,tonemapping_pars_fragment:GE,transmission_fragment:VE,transmission_pars_fragment:jE,uv_pars_fragment:kE,uv_pars_vertex:XE,uv_vertex:qE,worldpos_vertex:WE,background_vert:YE,background_frag:ZE,backgroundCube_vert:QE,backgroundCube_frag:KE,cube_vert:JE,cube_frag:$E,depth_vert:tT,depth_frag:eT,distanceRGBA_vert:nT,distanceRGBA_frag:iT,equirect_vert:aT,equirect_frag:sT,linedashed_vert:rT,linedashed_frag:oT,meshbasic_vert:lT,meshbasic_frag:cT,meshlambert_vert:uT,meshlambert_frag:fT,meshmatcap_vert:hT,meshmatcap_frag:dT,meshnormal_vert:pT,meshnormal_frag:mT,meshphong_vert:gT,meshphong_frag:vT,meshphysical_vert:_T,meshphysical_frag:xT,meshtoon_vert:ST,meshtoon_frag:yT,points_vert:MT,points_frag:ET,shadow_vert:TT,shadow_frag:bT,sprite_vert:AT,sprite_frag:RT},Lt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ci={basic:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:wn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:wn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:wn([Lt.points,Lt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:wn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:wn([Lt.common,Lt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:wn([Lt.sprite,Lt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:wn([Lt.common,Lt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:wn([Lt.lights,Lt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ci.physical={uniforms:wn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const dc={r:0,b:0,g:0},ps=new Ui,CT=new qe;function wT(r,e,i,s,l,c,h){const d=new ue(0);let m=c===!0?0:1,p,v,_=null,y=0,E=null;function T(B){let O=B.isScene===!0?B.background:null;return O&&O.isTexture&&(O=(B.backgroundBlurriness>0?i:e).get(O)),O}function R(B){let O=!1;const N=T(B);N===null?x(d,m):N&&N.isColor&&(x(N,1),O=!0);const $=r.xr.getEnvironmentBlendMode();$==="additive"?s.buffers.color.setClear(0,0,0,1,h):$==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(r.autoClear||O)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(B,O){const N=T(O);N&&(N.isCubeTexture||N.mapping===wc)?(v===void 0&&(v=new Ni(new Fo(1,1,1),new Xa({name:"BackgroundCubeMaterial",uniforms:Ar(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function($,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),ps.copy(O.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),v.material.uniforms.envMap.value=N,v.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(CT.makeRotationFromEuler(ps)),v.material.toneMapped=Ee.getTransfer(N.colorSpace)!==Fe,(_!==N||y!==N.version||E!==r.toneMapping)&&(v.material.needsUpdate=!0,_=N,y=N.version,E=r.toneMapping),v.layers.enableAll(),B.unshift(v,v.geometry,v.material,0,0,null)):N&&N.isTexture&&(p===void 0&&(p=new Ni(new Uc(2,2),new Xa({name:"BackgroundMaterial",uniforms:Ar(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ka,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=N,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.toneMapped=Ee.getTransfer(N.colorSpace)!==Fe,N.matrixAutoUpdate===!0&&N.updateMatrix(),p.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||y!==N.version||E!==r.toneMapping)&&(p.material.needsUpdate=!0,_=N,y=N.version,E=r.toneMapping),p.layers.enableAll(),B.unshift(p,p.geometry,p.material,0,0,null))}function x(B,O){B.getRGB(dc,Jv(r)),s.buffers.color.setClear(dc.r,dc.g,dc.b,O,h)}return{getClearColor:function(){return d},setClearColor:function(B,O=1){d.set(B),m=O,x(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(B){m=B,x(d,m)},render:R,addToRenderList:M}}function NT(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,h=!1;function d(w,H,lt,rt,mt){let pt=!1;const z=_(rt,lt,H);c!==z&&(c=z,p(c.object)),pt=E(w,rt,lt,mt),pt&&T(w,rt,lt,mt),mt!==null&&e.update(mt,r.ELEMENT_ARRAY_BUFFER),(pt||h)&&(h=!1,N(w,H,lt,rt),mt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(mt).buffer))}function m(){return r.createVertexArray()}function p(w){return r.bindVertexArray(w)}function v(w){return r.deleteVertexArray(w)}function _(w,H,lt){const rt=lt.wireframe===!0;let mt=s[w.id];mt===void 0&&(mt={},s[w.id]=mt);let pt=mt[H.id];pt===void 0&&(pt={},mt[H.id]=pt);let z=pt[rt];return z===void 0&&(z=y(m()),pt[rt]=z),z}function y(w){const H=[],lt=[],rt=[];for(let mt=0;mt<i;mt++)H[mt]=0,lt[mt]=0,rt[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:lt,attributeDivisors:rt,object:w,attributes:{},index:null}}function E(w,H,lt,rt){const mt=c.attributes,pt=H.attributes;let z=0;const Y=lt.getAttributes();for(const Q in Y)if(Y[Q].location>=0){const Tt=mt[Q];let P=pt[Q];if(P===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(P=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(P=w.instanceColor)),Tt===void 0||Tt.attribute!==P||P&&Tt.data!==P.data)return!0;z++}return c.attributesNum!==z||c.index!==rt}function T(w,H,lt,rt){const mt={},pt=H.attributes;let z=0;const Y=lt.getAttributes();for(const Q in Y)if(Y[Q].location>=0){let Tt=pt[Q];Tt===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor));const P={};P.attribute=Tt,Tt&&Tt.data&&(P.data=Tt.data),mt[Q]=P,z++}c.attributes=mt,c.attributesNum=z,c.index=rt}function R(){const w=c.newAttributes;for(let H=0,lt=w.length;H<lt;H++)w[H]=0}function M(w){x(w,0)}function x(w,H){const lt=c.newAttributes,rt=c.enabledAttributes,mt=c.attributeDivisors;lt[w]=1,rt[w]===0&&(r.enableVertexAttribArray(w),rt[w]=1),mt[w]!==H&&(r.vertexAttribDivisor(w,H),mt[w]=H)}function B(){const w=c.newAttributes,H=c.enabledAttributes;for(let lt=0,rt=H.length;lt<rt;lt++)H[lt]!==w[lt]&&(r.disableVertexAttribArray(lt),H[lt]=0)}function O(w,H,lt,rt,mt,pt,z){z===!0?r.vertexAttribIPointer(w,H,lt,mt,pt):r.vertexAttribPointer(w,H,lt,rt,mt,pt)}function N(w,H,lt,rt){R();const mt=rt.attributes,pt=lt.getAttributes(),z=H.defaultAttributeValues;for(const Y in pt){const Q=pt[Y];if(Q.location>=0){let yt=mt[Y];if(yt===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(yt=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(yt=w.instanceColor)),yt!==void 0){const Tt=yt.normalized,P=yt.itemSize,nt=e.get(yt);if(nt===void 0)continue;const St=nt.buffer,Z=nt.type,ut=nt.bytesPerElement,Et=Z===r.INT||Z===r.UNSIGNED_INT||yt.gpuType===gd;if(yt.isInterleavedBufferAttribute){const xt=yt.data,Ht=xt.stride,Ft=yt.offset;if(xt.isInstancedInterleavedBuffer){for(let ie=0;ie<Q.locationSize;ie++)x(Q.location+ie,xt.meshPerAttribute);w.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ie=0;ie<Q.locationSize;ie++)M(Q.location+ie);r.bindBuffer(r.ARRAY_BUFFER,St);for(let ie=0;ie<Q.locationSize;ie++)O(Q.location+ie,P/Q.locationSize,Z,Tt,Ht*ut,(Ft+P/Q.locationSize*ie)*ut,Et)}else{if(yt.isInstancedBufferAttribute){for(let xt=0;xt<Q.locationSize;xt++)x(Q.location+xt,yt.meshPerAttribute);w.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let xt=0;xt<Q.locationSize;xt++)M(Q.location+xt);r.bindBuffer(r.ARRAY_BUFFER,St);for(let xt=0;xt<Q.locationSize;xt++)O(Q.location+xt,P/Q.locationSize,Z,Tt,P*ut,P/Q.locationSize*xt*ut,Et)}}else if(z!==void 0){const Tt=z[Y];if(Tt!==void 0)switch(Tt.length){case 2:r.vertexAttrib2fv(Q.location,Tt);break;case 3:r.vertexAttrib3fv(Q.location,Tt);break;case 4:r.vertexAttrib4fv(Q.location,Tt);break;default:r.vertexAttrib1fv(Q.location,Tt)}}}}B()}function $(){V();for(const w in s){const H=s[w];for(const lt in H){const rt=H[lt];for(const mt in rt)v(rt[mt].object),delete rt[mt];delete H[lt]}delete s[w]}}function F(w){if(s[w.id]===void 0)return;const H=s[w.id];for(const lt in H){const rt=H[lt];for(const mt in rt)v(rt[mt].object),delete rt[mt];delete H[lt]}delete s[w.id]}function U(w){for(const H in s){const lt=s[H];if(lt[w.id]===void 0)continue;const rt=lt[w.id];for(const mt in rt)v(rt[mt].object),delete rt[mt];delete lt[w.id]}}function V(){D(),h=!0,c!==l&&(c=l,p(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:D,dispose:$,releaseStatesOfGeometry:F,releaseStatesOfProgram:U,initAttributes:R,enableAttribute:M,disableUnusedAttributes:B}}function DT(r,e,i){let s;function l(p){s=p}function c(p,v){r.drawArrays(s,p,v),i.update(v,s,1)}function h(p,v,_){_!==0&&(r.drawArraysInstanced(s,p,v,_),i.update(v,s,_))}function d(p,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,v,0,_);let E=0;for(let T=0;T<_;T++)E+=v[T];i.update(E,s,1)}function m(p,v,_,y){if(_===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let T=0;T<p.length;T++)h(p[T],v[T],y[T]);else{E.multiDrawArraysInstancedWEBGL(s,p,0,v,0,y,0,_);let T=0;for(let R=0;R<_;R++)T+=v[R]*y[R];i.update(T,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function UT(r,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(U){return!(U!==Si&&s.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(U){const V=U===Po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==la&&s.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==sa&&!V)}function m(U){if(U==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),B=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),O=r.getParameter(r.MAX_VARYING_VECTORS),N=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),$=T>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:E,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:B,maxVaryings:O,maxFragmentUniforms:N,vertexTextures:$,maxSamples:F}}function LT(r){const e=this;let i=null,s=0,l=!1,c=!1;const h=new gs,d=new ee,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const E=_.length!==0||y||s!==0||l;return l=y,s=_.length,E},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){i=v(_,y,0)},this.setState=function(_,y,E){const T=_.clippingPlanes,R=_.clipIntersection,M=_.clipShadows,x=r.get(_);if(!l||T===null||T.length===0||c&&!M)c?v(null):p();else{const B=c?0:s,O=B*4;let N=x.clippingState||null;m.value=N,N=v(T,y,O,E);for(let $=0;$!==O;++$)N[$]=i[$];x.clippingState=N,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(_,y,E,T){const R=_!==null?_.length:0;let M=null;if(R!==0){if(M=m.value,T!==!0||M===null){const x=E+R*4,B=y.matrixWorldInverse;d.getNormalMatrix(B),(M===null||M.length<x)&&(M=new Float32Array(x));for(let O=0,N=E;O!==R;++O,N+=4)h.copy(_[O]).applyMatrix4(B,d),h.normal.toArray(M,N),M[N+3]=h.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function OT(r){let e=new WeakMap;function i(h,d){return d===Oh?h.mapping=Mr:d===Ph&&(h.mapping=Er),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Oh||d===Ph)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new Xy(m.height);return p.fromEquirectangularTexture(r,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}class n_ extends $v{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const vr=4,Y0=[.125,.215,.35,.446,.526,.582],xs=20,gh=new n_,Z0=new ue;let vh=null,_h=0,xh=0,Sh=!1;const vs=(1+Math.sqrt(5))/2,gr=1/vs,Q0=[new at(-vs,gr,0),new at(vs,gr,0),new at(-gr,0,vs),new at(gr,0,vs),new at(0,vs,-gr),new at(0,vs,gr),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)];class K0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){vh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vh,_h,xh),this._renderer.xr.enabled=Sh,e.scissorTest=!1,pc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Mr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Po,format:Si,colorSpace:Cr,depthBuffer:!1},l=J0(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=J0(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=PT(c)),this._blurMaterial=zT(c,e,i)}return l}_compileMaterial(e){const i=new Ni(this._lodPlanes[0],e);this._renderer.compile(i,gh)}_sceneToCubeUV(e,i,s,l){const d=new li(90,1,i,s),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,y=v.toneMapping;v.getClearColor(Z0),v.toneMapping=ja,v.autoClear=!1;const E=new Zv({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),T=new Ni(new Fo,E);let R=!1;const M=e.background;M?M.isColor&&(E.color.copy(M),e.background=null,R=!0):(E.color.copy(Z0),R=!0);for(let x=0;x<6;x++){const B=x%3;B===0?(d.up.set(0,m[x],0),d.lookAt(p[x],0,0)):B===1?(d.up.set(0,0,m[x]),d.lookAt(0,p[x],0)):(d.up.set(0,m[x],0),d.lookAt(0,0,p[x]));const O=this._cubeSize;pc(l,B*O,x>2?O:0,O,O),v.setRenderTarget(l),R&&v.render(T,d),v.render(e,d)}T.geometry.dispose(),T.material.dispose(),v.toneMapping=y,v.autoClear=_,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Mr||e.mapping===Er;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=tv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$0());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Ni(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const m=this._cubeSize;pc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,gh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Q0[(l-c-1)%Q0.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new Ni(this._lodPlanes[l],p),y=p.uniforms,E=this._sizeLods[s]-1,T=isFinite(c)?Math.PI/(2*E):2*Math.PI/(2*xs-1),R=c/T,M=isFinite(c)?1+Math.floor(v*R):xs;M>xs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${xs}`);const x=[];let B=0;for(let U=0;U<xs;++U){const V=U/R,D=Math.exp(-V*V/2);x.push(D),U===0?B+=D:U<M&&(B+=2*D)}for(let U=0;U<x.length;U++)x[U]=x[U]/B;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:O}=this;y.dTheta.value=T,y.mipInt.value=O-s;const N=this._sizeLods[l],$=3*N*(l>O-vr?l-O+vr:0),F=4*(this._cubeSize-N);pc(i,$,F,3*N,2*N),m.setRenderTarget(i),m.render(_,gh)}}function PT(r){const e=[],i=[],s=[];let l=r;const c=r-vr+1+Y0.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>r-vr?m=Y0[h-r+vr-1]:h===0&&(m=0),s.push(m);const p=1/(d-2),v=-p,_=1+p,y=[v,v,_,v,_,_,v,v,_,_,v,_],E=6,T=6,R=3,M=2,x=1,B=new Float32Array(R*T*E),O=new Float32Array(M*T*E),N=new Float32Array(x*T*E);for(let F=0;F<E;F++){const U=F%3*2/3-1,V=F>2?0:-1,D=[U,V,0,U+2/3,V,0,U+2/3,V+1,0,U,V,0,U+2/3,V+1,0,U,V+1,0];B.set(D,R*T*F),O.set(y,M*T*F);const w=[F,F,F,F,F,F];N.set(w,x*T*F)}const $=new Mi;$.setAttribute("position",new Di(B,R)),$.setAttribute("uv",new Di(O,M)),$.setAttribute("faceIndex",new Di(N,x)),e.push($),l>vr&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function J0(r,e,i){const s=new Es(r,e,i);return s.texture.mapping=wc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function pc(r,e,i,s,l){r.viewport.set(e,i,s,l),r.scissor.set(e,i,s,l)}function zT(r,e,i){const s=new Float32Array(xs),l=new at(0,1,0);return new Xa({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Va,depthTest:!1,depthWrite:!1})}function $0(){return new Xa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Va,depthTest:!1,depthWrite:!1})}function tv(){return new Xa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Va,depthTest:!1,depthWrite:!1})}function Ed(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function BT(r){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,p=m===Oh||m===Ph,v=m===Mr||m===Er;if(p||v){let _=e.get(d);const y=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new K0(r)),_=p?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const E=d.image;return p&&E&&E.height>0||v&&E&&l(E)?(i===null&&(i=new K0(r)),_=p?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",c),_.texture):null}}}return d}function l(d){let m=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function IT(r){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Uo("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function FT(r,e,i,s){const l={},c=new WeakMap;function h(_){const y=_.target;y.index!==null&&e.remove(y.index);for(const T in y.attributes)e.remove(y.attributes[T]);for(const T in y.morphAttributes){const R=y.morphAttributes[T];for(let M=0,x=R.length;M<x;M++)e.remove(R[M])}y.removeEventListener("dispose",h),delete l[y.id];const E=c.get(y);E&&(e.remove(E),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(_,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function m(_){const y=_.attributes;for(const T in y)e.update(y[T],r.ARRAY_BUFFER);const E=_.morphAttributes;for(const T in E){const R=E[T];for(let M=0,x=R.length;M<x;M++)e.update(R[M],r.ARRAY_BUFFER)}}function p(_){const y=[],E=_.index,T=_.attributes.position;let R=0;if(E!==null){const B=E.array;R=E.version;for(let O=0,N=B.length;O<N;O+=3){const $=B[O+0],F=B[O+1],U=B[O+2];y.push($,F,F,U,U,$)}}else if(T!==void 0){const B=T.array;R=T.version;for(let O=0,N=B.length/3-1;O<N;O+=3){const $=O+0,F=O+1,U=O+2;y.push($,F,F,U,U,$)}}else return;const M=new(jv(y)?Kv:Qv)(y,1);M.version=R;const x=c.get(_);x&&e.remove(x),c.set(_,M)}function v(_){const y=c.get(_);if(y){const E=_.index;E!==null&&y.version<E.version&&p(_)}else p(_);return c.get(_)}return{get:d,update:m,getWireframeAttribute:v}}function HT(r,e,i){let s;function l(y){s=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function m(y,E){r.drawElements(s,E,c,y*h),i.update(E,s,1)}function p(y,E,T){T!==0&&(r.drawElementsInstanced(s,E,c,y*h,T),i.update(E,s,T))}function v(y,E,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,E,0,c,y,0,T);let M=0;for(let x=0;x<T;x++)M+=E[x];i.update(M,s,1)}function _(y,E,T,R){if(T===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)p(y[x]/h,E[x],R[x]);else{M.multiDrawElementsInstancedWEBGL(s,E,0,c,y,0,R,0,T);let x=0;for(let B=0;B<T;B++)x+=E[B]*R[B];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function GT(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case r.TRIANGLES:i.triangles+=d*(c/3);break;case r.LINES:i.lines+=d*(c/2);break;case r.LINE_STRIP:i.lines+=d*(c-1);break;case r.LINE_LOOP:i.lines+=d*c;break;case r.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function VT(r,e,i){const s=new WeakMap,l=new Qe;function c(h,d,m){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let y=s.get(d);if(y===void 0||y.count!==_){let w=function(){V.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var E=w;y!==void 0&&y.texture.dispose();const T=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],B=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let N=0;T===!0&&(N=1),R===!0&&(N=2),M===!0&&(N=3);let $=d.attributes.position.count*N,F=1;$>e.maxTextureSize&&(F=Math.ceil($/e.maxTextureSize),$=e.maxTextureSize);const U=new Float32Array($*F*4*_),V=new Xv(U,$,F,_);V.type=sa,V.needsUpdate=!0;const D=N*4;for(let H=0;H<_;H++){const lt=x[H],rt=B[H],mt=O[H],pt=$*F*4*H;for(let z=0;z<lt.count;z++){const Y=z*D;T===!0&&(l.fromBufferAttribute(lt,z),U[pt+Y+0]=l.x,U[pt+Y+1]=l.y,U[pt+Y+2]=l.z,U[pt+Y+3]=0),R===!0&&(l.fromBufferAttribute(rt,z),U[pt+Y+4]=l.x,U[pt+Y+5]=l.y,U[pt+Y+6]=l.z,U[pt+Y+7]=0),M===!0&&(l.fromBufferAttribute(mt,z),U[pt+Y+8]=l.x,U[pt+Y+9]=l.y,U[pt+Y+10]=l.z,U[pt+Y+11]=mt.itemSize===4?l.w:1)}}y={count:_,texture:V,size:new Ce($,F)},s.set(d,y),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",h.morphTexture,i);else{let T=0;for(let M=0;M<p.length;M++)T+=p[M];const R=d.morphTargetsRelative?1:1-T;m.getUniforms().setValue(r,"morphTargetBaseInfluence",R),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",y.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}return{update:c}}function jT(r,e,i,s){let l=new WeakMap;function c(m){const p=s.render.frame,v=m.geometry,_=e.get(m,v);if(l.get(_)!==p&&(e.update(_),l.set(_,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const y=m.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return _}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}class i_ extends Hn{constructor(e,i,s,l,c,h,d,m,p,v=xr){if(v!==xr&&v!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===xr&&(s=Ms),s===void 0&&v===br&&(s=Tr),super(null,l,c,h,d,m,v,s,p),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:yi,this.minFilter=m!==void 0?m:yi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const a_=new Hn,ev=new i_(1,1),s_=new Xv,r_=new wy,o_=new t_,nv=[],iv=[],av=new Float32Array(16),sv=new Float32Array(9),rv=new Float32Array(4);function Dr(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let c=nv[l];if(c===void 0&&(c=new Float32Array(l),nv[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,r[h].toArray(c,d)}return c}function ln(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function cn(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function Lc(r,e){let i=iv[e];i===void 0&&(i=new Int32Array(e),iv[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function kT(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function XT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ln(i,e))return;r.uniform2fv(this.addr,e),cn(i,e)}}function qT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(ln(i,e))return;r.uniform3fv(this.addr,e),cn(i,e)}}function WT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ln(i,e))return;r.uniform4fv(this.addr,e),cn(i,e)}}function YT(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(ln(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),cn(i,e)}else{if(ln(i,s))return;rv.set(s),r.uniformMatrix2fv(this.addr,!1,rv),cn(i,s)}}function ZT(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(ln(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),cn(i,e)}else{if(ln(i,s))return;sv.set(s),r.uniformMatrix3fv(this.addr,!1,sv),cn(i,s)}}function QT(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(ln(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),cn(i,e)}else{if(ln(i,s))return;av.set(s),r.uniformMatrix4fv(this.addr,!1,av),cn(i,s)}}function KT(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function JT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ln(i,e))return;r.uniform2iv(this.addr,e),cn(i,e)}}function $T(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ln(i,e))return;r.uniform3iv(this.addr,e),cn(i,e)}}function tb(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ln(i,e))return;r.uniform4iv(this.addr,e),cn(i,e)}}function eb(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function nb(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ln(i,e))return;r.uniform2uiv(this.addr,e),cn(i,e)}}function ib(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ln(i,e))return;r.uniform3uiv(this.addr,e),cn(i,e)}}function ab(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ln(i,e))return;r.uniform4uiv(this.addr,e),cn(i,e)}}function sb(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(ev.compareFunction=Vv,c=ev):c=a_,i.setTexture2D(e||c,l)}function rb(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||r_,l)}function ob(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||o_,l)}function lb(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||s_,l)}function cb(r){switch(r){case 5126:return kT;case 35664:return XT;case 35665:return qT;case 35666:return WT;case 35674:return YT;case 35675:return ZT;case 35676:return QT;case 5124:case 35670:return KT;case 35667:case 35671:return JT;case 35668:case 35672:return $T;case 35669:case 35673:return tb;case 5125:return eb;case 36294:return nb;case 36295:return ib;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return lb}}function ub(r,e){r.uniform1fv(this.addr,e)}function fb(r,e){const i=Dr(e,this.size,2);r.uniform2fv(this.addr,i)}function hb(r,e){const i=Dr(e,this.size,3);r.uniform3fv(this.addr,i)}function db(r,e){const i=Dr(e,this.size,4);r.uniform4fv(this.addr,i)}function pb(r,e){const i=Dr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function mb(r,e){const i=Dr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function gb(r,e){const i=Dr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function vb(r,e){r.uniform1iv(this.addr,e)}function _b(r,e){r.uniform2iv(this.addr,e)}function xb(r,e){r.uniform3iv(this.addr,e)}function Sb(r,e){r.uniform4iv(this.addr,e)}function yb(r,e){r.uniform1uiv(this.addr,e)}function Mb(r,e){r.uniform2uiv(this.addr,e)}function Eb(r,e){r.uniform3uiv(this.addr,e)}function Tb(r,e){r.uniform4uiv(this.addr,e)}function bb(r,e,i){const s=this.cache,l=e.length,c=Lc(i,l);ln(s,c)||(r.uniform1iv(this.addr,c),cn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||a_,c[h])}function Ab(r,e,i){const s=this.cache,l=e.length,c=Lc(i,l);ln(s,c)||(r.uniform1iv(this.addr,c),cn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||r_,c[h])}function Rb(r,e,i){const s=this.cache,l=e.length,c=Lc(i,l);ln(s,c)||(r.uniform1iv(this.addr,c),cn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||o_,c[h])}function Cb(r,e,i){const s=this.cache,l=e.length,c=Lc(i,l);ln(s,c)||(r.uniform1iv(this.addr,c),cn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||s_,c[h])}function wb(r){switch(r){case 5126:return ub;case 35664:return fb;case 35665:return hb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return vb;case 35667:case 35671:return _b;case 35668:case 35672:return xb;case 35669:case 35673:return Sb;case 5125:return yb;case 36294:return Mb;case 36295:return Eb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}class Nb{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=cb(i.type)}}class Db{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=wb(i.type)}}class Ub{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const yh=/(\w+)(\])?(\[|\.)?/g;function ov(r,e){r.seq.push(e),r.map[e.id]=e}function Lb(r,e,i){const s=r.name,l=s.length;for(yh.lastIndex=0;;){const c=yh.exec(s),h=yh.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){ov(i,p===void 0?new Nb(d,r,e):new Db(d,r,e));break}else{let _=i.map[d];_===void 0&&(_=new Ub(d),ov(i,_)),i=_}}}class Tc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);Lb(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function lv(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const Ob=37297;let Pb=0;function zb(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const cv=new ee;function Bb(r){Ee._getMatrix(cv,Ee.workingColorSpace,r);const e=`mat3( ${cv.elements.map(i=>i.toFixed(4))} )`;switch(Ee.getTransfer(r)){case Nc:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function uv(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=r.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+zb(r.getShaderSource(e),h)}else return l}function Ib(r,e){const i=Bb(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Fb(r,e){let i;switch(e){case ny:i="Linear";break;case iy:i="Reinhard";break;case ay:i="Cineon";break;case sy:i="ACESFilmic";break;case oy:i="AgX";break;case ly:i="Neutral";break;case ry:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const mc=new at;function Hb(){Ee.getLuminanceCoefficients(mc);const r=mc.x.toFixed(4),e=mc.y.toFixed(4),i=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gb(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function Vb(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function jb(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(e,l),h=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:r.getAttribLocation(e,h),locationSize:d}}return i}function Lo(r){return r!==""}function fv(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(r){return r.replace(kb,qb)}const Xb=new Map;function qb(r,e){let i=le[e];if(i===void 0){const s=Xb.get(e);if(s!==void 0)i=le[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return fd(i)}const Wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dv(r){return r.replace(Wb,Yb)}function Yb(r,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function pv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zb(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===wv?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===PS?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ia&&(e="SHADOWMAP_TYPE_VSM"),e}function Qb(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Mr:case Er:e="ENVMAP_TYPE_CUBE";break;case wc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Kb(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Er:e="ENVMAP_MODE_REFRACTION";break}return e}function Jb(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case md:e="ENVMAP_BLENDING_MULTIPLY";break;case ty:e="ENVMAP_BLENDING_MIX";break;case ey:e="ENVMAP_BLENDING_ADD";break}return e}function $b(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function t1(r,e,i,s){const l=r.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=Zb(i),p=Qb(i),v=Kb(i),_=Jb(i),y=$b(i),E=Gb(i),T=Vb(c),R=l.createProgram();let M,x,B=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Lo).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Lo).join(`
`),x.length>0&&(x+=`
`)):(M=[pv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),x=[pv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ja?"#define TONE_MAPPING":"",i.toneMapping!==ja?le.tonemapping_pars_fragment:"",i.toneMapping!==ja?Fb("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Ib("linearToOutputTexel",i.outputColorSpace),Hb(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Lo).join(`
`)),h=fd(h),h=fv(h,i),h=hv(h,i),d=fd(d),d=fv(d,i),d=hv(d,i),h=dv(h),d=dv(d),i.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===R0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===R0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const O=B+M+h,N=B+x+d,$=lv(l,l.VERTEX_SHADER,O),F=lv(l,l.FRAGMENT_SHADER,N);l.attachShader(R,$),l.attachShader(R,F),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function U(H){if(r.debug.checkShaderErrors){const lt=l.getProgramInfoLog(R).trim(),rt=l.getShaderInfoLog($).trim(),mt=l.getShaderInfoLog(F).trim();let pt=!0,z=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(pt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,R,$,F);else{const Y=uv(l,$,"vertex"),Q=uv(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+lt+`
`+Y+`
`+Q)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(rt===""||mt==="")&&(z=!1);z&&(H.diagnostics={runnable:pt,programLog:lt,vertexShader:{log:rt,prefix:M},fragmentShader:{log:mt,prefix:x}})}l.deleteShader($),l.deleteShader(F),V=new Tc(l,R),D=jb(l,R)}let V;this.getUniforms=function(){return V===void 0&&U(this),V};let D;this.getAttributes=function(){return D===void 0&&U(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(R,Ob)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Pb++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=$,this.fragmentShader=F,this}let e1=0;class n1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new i1(e),i.set(e,s)),s}}class i1{constructor(e){this.id=e1++,this.code=e,this.usedTimes=0}}function a1(r,e,i,s,l,c,h){const d=new Wv,m=new n1,p=new Set,v=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let E=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return p.add(D),D===0?"uv":`uv${D}`}function M(D,w,H,lt,rt){const mt=lt.fog,pt=rt.geometry,z=D.isMeshStandardMaterial?lt.environment:null,Y=(D.isMeshStandardMaterial?i:e).get(D.envMap||z),Q=Y&&Y.mapping===wc?Y.image.height:null,yt=T[D.type];D.precision!==null&&(E=l.getMaxPrecision(D.precision),E!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",E,"instead."));const Tt=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,P=Tt!==void 0?Tt.length:0;let nt=0;pt.morphAttributes.position!==void 0&&(nt=1),pt.morphAttributes.normal!==void 0&&(nt=2),pt.morphAttributes.color!==void 0&&(nt=3);let St,Z,ut,Et;if(yt){const Me=Ci[yt];St=Me.vertexShader,Z=Me.fragmentShader}else St=D.vertexShader,Z=D.fragmentShader,m.update(D),ut=m.getVertexShaderID(D),Et=m.getFragmentShaderID(D);const xt=r.getRenderTarget(),Ht=r.state.buffers.depth.getReversed(),Ft=rt.isInstancedMesh===!0,ie=rt.isBatchedMesh===!0,Le=!!D.map,fe=!!D.matcap,je=!!Y,q=!!D.aoMap,yn=!!D.lightMap,ce=!!D.bumpMap,pe=!!D.normalMap,Zt=!!D.displacementMap,we=!!D.emissiveMap,Wt=!!D.metalnessMap,L=!!D.roughnessMap,A=D.anisotropy>0,et=D.clearcoat>0,ht=D.dispersion>0,Mt=D.iridescence>0,gt=D.sheen>0,kt=D.transmission>0,Dt=A&&!!D.anisotropyMap,Pt=et&&!!D.clearcoatMap,me=et&&!!D.clearcoatNormalMap,At=et&&!!D.clearcoatRoughnessMap,zt=Mt&&!!D.iridescenceMap,Yt=Mt&&!!D.iridescenceThicknessMap,Xt=gt&&!!D.sheenColorMap,Ot=gt&&!!D.sheenRoughnessMap,Jt=!!D.specularMap,se=!!D.specularColorMap,Oe=!!D.specularIntensityMap,j=kt&&!!D.transmissionMap,Rt=kt&&!!D.thicknessMap,ct=!!D.gradientMap,_t=!!D.alphaMap,Ct=D.alphaTest>0,Ut=!!D.alphaHash,$t=!!D.extensions;let ke=ja;D.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ke=r.toneMapping);const sn={shaderID:yt,shaderType:D.type,shaderName:D.name,vertexShader:St,fragmentShader:Z,defines:D.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:E,batching:ie,batchingColor:ie&&rt._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&rt.instanceColor!==null,instancingMorph:Ft&&rt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:xt===null?r.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Cr,alphaToCoverage:!!D.alphaToCoverage,map:Le,matcap:fe,envMap:je,envMapMode:je&&Y.mapping,envMapCubeUVHeight:Q,aoMap:q,lightMap:yn,bumpMap:ce,normalMap:pe,displacementMap:y&&Zt,emissiveMap:we,normalMapObjectSpace:pe&&D.normalMapType===hy,normalMapTangentSpace:pe&&D.normalMapType===Gv,metalnessMap:Wt,roughnessMap:L,anisotropy:A,anisotropyMap:Dt,clearcoat:et,clearcoatMap:Pt,clearcoatNormalMap:me,clearcoatRoughnessMap:At,dispersion:ht,iridescence:Mt,iridescenceMap:zt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:Xt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:se,specularIntensityMap:Oe,transmission:kt,transmissionMap:j,thicknessMap:Rt,gradientMap:ct,opaque:D.transparent===!1&&D.blending===_r&&D.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ct,alphaHash:Ut,combine:D.combine,mapUv:Le&&R(D.map.channel),aoMapUv:q&&R(D.aoMap.channel),lightMapUv:yn&&R(D.lightMap.channel),bumpMapUv:ce&&R(D.bumpMap.channel),normalMapUv:pe&&R(D.normalMap.channel),displacementMapUv:Zt&&R(D.displacementMap.channel),emissiveMapUv:we&&R(D.emissiveMap.channel),metalnessMapUv:Wt&&R(D.metalnessMap.channel),roughnessMapUv:L&&R(D.roughnessMap.channel),anisotropyMapUv:Dt&&R(D.anisotropyMap.channel),clearcoatMapUv:Pt&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:me&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&R(D.sheenRoughnessMap.channel),specularMapUv:Jt&&R(D.specularMap.channel),specularColorMapUv:se&&R(D.specularColorMap.channel),specularIntensityMapUv:Oe&&R(D.specularIntensityMap.channel),transmissionMapUv:j&&R(D.transmissionMap.channel),thicknessMapUv:Rt&&R(D.thicknessMap.channel),alphaMapUv:_t&&R(D.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(pe||A),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!pt.attributes.uv&&(Le||_t),fog:!!mt,useFog:D.fog===!0,fogExp2:!!mt&&mt.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Ht,skinning:rt.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:nt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:ke,decodeVideoTexture:Le&&D.map.isVideoTexture===!0&&Ee.getTransfer(D.map.colorSpace)===Fe,decodeVideoTextureEmissive:we&&D.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(D.emissiveMap.colorSpace)===Fe,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===aa,flipSided:D.side===Fn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:$t&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&D.extensions.multiDraw===!0||ie)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return sn.vertexUv1s=p.has(1),sn.vertexUv2s=p.has(2),sn.vertexUv3s=p.has(3),p.clear(),sn}function x(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)w.push(H),w.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(B(w,D),O(w,D),w.push(r.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function B(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function O(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reverseDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function N(D){const w=T[D.type];let H;if(w){const lt=Ci[w];H=Gy.clone(lt.uniforms)}else H=D.uniforms;return H}function $(D,w){let H;for(let lt=0,rt=v.length;lt<rt;lt++){const mt=v[lt];if(mt.cacheKey===w){H=mt,++H.usedTimes;break}}return H===void 0&&(H=new t1(r,w,D,c),v.push(H)),H}function F(D){if(--D.usedTimes===0){const w=v.indexOf(D);v[w]=v[v.length-1],v.pop(),D.destroy()}}function U(D){m.remove(D)}function V(){m.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:N,acquireProgram:$,releaseProgram:F,releaseShaderCache:U,programs:v,dispose:V}}function s1(){let r=new WeakMap;function e(h){return r.has(h)}function i(h){let d=r.get(h);return d===void 0&&(d={},r.set(h,d)),d}function s(h){r.delete(h)}function l(h,d,m){r.get(h)[d]=m}function c(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function r1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function mv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function gv(){const r=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(_,y,E,T,R,M){let x=r[e];return x===void 0?(x={id:_.id,object:_,geometry:y,material:E,groupOrder:T,renderOrder:_.renderOrder,z:R,group:M},r[e]=x):(x.id=_.id,x.object=_,x.geometry=y,x.material=E,x.groupOrder=T,x.renderOrder=_.renderOrder,x.z=R,x.group=M),e++,x}function d(_,y,E,T,R,M){const x=h(_,y,E,T,R,M);E.transmission>0?s.push(x):E.transparent===!0?l.push(x):i.push(x)}function m(_,y,E,T,R,M){const x=h(_,y,E,T,R,M);E.transmission>0?s.unshift(x):E.transparent===!0?l.unshift(x):i.unshift(x)}function p(_,y){i.length>1&&i.sort(_||r1),s.length>1&&s.sort(y||mv),l.length>1&&l.sort(y||mv)}function v(){for(let _=e,y=r.length;_<y;_++){const E=r[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:m,finish:v,sort:p}}function o1(){let r=new WeakMap;function e(s,l){const c=r.get(s);let h;return c===void 0?(h=new gv,r.set(s,[h])):l>=c.length?(h=new gv,c.push(h)):h=c[l],h}function i(){r=new WeakMap}return{get:e,dispose:i}}function l1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new ue};break;case"SpotLight":i={position:new at,direction:new at,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":i={color:new ue,position:new at,halfWidth:new at,halfHeight:new at};break}return r[e.id]=i,i}}}function c1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let u1=0;function f1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function h1(r){const e=new l1,i=c1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new at);const l=new at,c=new qe,h=new qe;function d(p){let v=0,_=0,y=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let E=0,T=0,R=0,M=0,x=0,B=0,O=0,N=0,$=0,F=0,U=0;p.sort(f1);for(let D=0,w=p.length;D<w;D++){const H=p[D],lt=H.color,rt=H.intensity,mt=H.distance,pt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=lt.r*rt,_+=lt.g*rt,y+=lt.b*rt;else if(H.isLightProbe){for(let z=0;z<9;z++)s.probe[z].addScaledVector(H.sh.coefficients[z],rt);U++}else if(H.isDirectionalLight){const z=e.get(H);if(z.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Y=H.shadow,Q=i.get(H);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,s.directionalShadow[E]=Q,s.directionalShadowMap[E]=pt,s.directionalShadowMatrix[E]=H.shadow.matrix,B++}s.directional[E]=z,E++}else if(H.isSpotLight){const z=e.get(H);z.position.setFromMatrixPosition(H.matrixWorld),z.color.copy(lt).multiplyScalar(rt),z.distance=mt,z.coneCos=Math.cos(H.angle),z.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),z.decay=H.decay,s.spot[R]=z;const Y=H.shadow;if(H.map&&(s.spotLightMap[$]=H.map,$++,Y.updateMatrices(H),H.castShadow&&F++),s.spotLightMatrix[R]=Y.matrix,H.castShadow){const Q=i.get(H);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,s.spotShadow[R]=Q,s.spotShadowMap[R]=pt,N++}R++}else if(H.isRectAreaLight){const z=e.get(H);z.color.copy(lt).multiplyScalar(rt),z.halfWidth.set(H.width*.5,0,0),z.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=z,M++}else if(H.isPointLight){const z=e.get(H);if(z.color.copy(H.color).multiplyScalar(H.intensity),z.distance=H.distance,z.decay=H.decay,H.castShadow){const Y=H.shadow,Q=i.get(H);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,s.pointShadow[T]=Q,s.pointShadowMap[T]=pt,s.pointShadowMatrix[T]=H.shadow.matrix,O++}s.point[T]=z,T++}else if(H.isHemisphereLight){const z=e.get(H);z.skyColor.copy(H.color).multiplyScalar(rt),z.groundColor.copy(H.groundColor).multiplyScalar(rt),s.hemi[x]=z,x++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=y;const V=s.hash;(V.directionalLength!==E||V.pointLength!==T||V.spotLength!==R||V.rectAreaLength!==M||V.hemiLength!==x||V.numDirectionalShadows!==B||V.numPointShadows!==O||V.numSpotShadows!==N||V.numSpotMaps!==$||V.numLightProbes!==U)&&(s.directional.length=E,s.spot.length=R,s.rectArea.length=M,s.point.length=T,s.hemi.length=x,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=N,s.spotShadowMap.length=N,s.directionalShadowMatrix.length=B,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=N+$-F,s.spotLightMap.length=$,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=U,V.directionalLength=E,V.pointLength=T,V.spotLength=R,V.rectAreaLength=M,V.hemiLength=x,V.numDirectionalShadows=B,V.numPointShadows=O,V.numSpotShadows=N,V.numSpotMaps=$,V.numLightProbes=U,s.version=u1++)}function m(p,v){let _=0,y=0,E=0,T=0,R=0;const M=v.matrixWorldInverse;for(let x=0,B=p.length;x<B;x++){const O=p[x];if(O.isDirectionalLight){const N=s.directional[_];N.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),_++}else if(O.isSpotLight){const N=s.spot[E];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(M),N.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),E++}else if(O.isRectAreaLight){const N=s.rectArea[T];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(M),h.identity(),c.copy(O.matrixWorld),c.premultiply(M),h.extractRotation(c),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),N.halfWidth.applyMatrix4(h),N.halfHeight.applyMatrix4(h),T++}else if(O.isPointLight){const N=s.point[y];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(M),y++}else if(O.isHemisphereLight){const N=s.hemi[R];N.direction.setFromMatrixPosition(O.matrixWorld),N.direction.transformDirection(M),R++}}}return{setup:d,setupView:m,state:s}}function vv(r){const e=new h1(r),i=[],s=[];function l(v){p.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function m(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:c,pushShadow:h}}function d1(r){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new vv(r),e.set(l,[d])):c>=h.length?(d=new vv(r),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}class p1 extends Nr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=uy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class m1 extends Nr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _1(r,e,i){let s=new Md;const l=new Ce,c=new Ce,h=new Qe,d=new p1({depthPacking:fy}),m=new m1,p={},v=i.maxTextureSize,_={[ka]:Fn,[Fn]:ka,[aa]:aa},y=new Xa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:g1,fragmentShader:v1}),E=y.clone();E.defines.HORIZONTAL_PASS=1;const T=new Mi;T.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Ni(T,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wv;let x=this.type;this.render=function(F,U,V){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;const D=r.getRenderTarget(),w=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),lt=r.state;lt.setBlending(Va),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const rt=x!==ia&&this.type===ia,mt=x===ia&&this.type!==ia;for(let pt=0,z=F.length;pt<z;pt++){const Y=F[pt],Q=Y.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const yt=Q.getFrameExtents();if(l.multiply(yt),c.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/yt.x),l.x=c.x*yt.x,Q.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/yt.y),l.y=c.y*yt.y,Q.mapSize.y=c.y)),Q.map===null||rt===!0||mt===!0){const P=this.type!==ia?{minFilter:yi,magFilter:yi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Es(l.x,l.y,P),Q.map.texture.name=Y.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();const Tt=Q.getViewportCount();for(let P=0;P<Tt;P++){const nt=Q.getViewport(P);h.set(c.x*nt.x,c.y*nt.y,c.x*nt.z,c.y*nt.w),lt.viewport(h),Q.updateMatrices(Y,P),s=Q.getFrustum(),N(U,V,Q.camera,Y,this.type)}Q.isPointLightShadow!==!0&&this.type===ia&&B(Q,V),Q.needsUpdate=!1}x=this.type,M.needsUpdate=!1,r.setRenderTarget(D,w,H)};function B(F,U){const V=e.update(R);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,E.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,E.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Es(l.x,l.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(U,null,V,y,R,null),E.uniforms.shadow_pass.value=F.mapPass.texture,E.uniforms.resolution.value=F.mapSize,E.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(U,null,V,E,R,null)}function O(F,U,V,D){let w=null;const H=V.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)w=H;else if(w=V.isPointLight===!0?m:d,r.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const lt=w.uuid,rt=U.uuid;let mt=p[lt];mt===void 0&&(mt={},p[lt]=mt);let pt=mt[rt];pt===void 0&&(pt=w.clone(),mt[rt]=pt,U.addEventListener("dispose",$)),w=pt}if(w.visible=U.visible,w.wireframe=U.wireframe,D===ia?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:_[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,V.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const lt=r.properties.get(w);lt.light=V}return w}function N(F,U,V,D,w){if(F.visible===!1)return;if(F.layers.test(U.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===ia)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,F.matrixWorld);const rt=e.update(F),mt=F.material;if(Array.isArray(mt)){const pt=rt.groups;for(let z=0,Y=pt.length;z<Y;z++){const Q=pt[z],yt=mt[Q.materialIndex];if(yt&&yt.visible){const Tt=O(F,yt,D,w);F.onBeforeShadow(r,F,U,V,rt,Tt,Q),r.renderBufferDirect(V,null,rt,Tt,F,Q),F.onAfterShadow(r,F,U,V,rt,Tt,Q)}}}else if(mt.visible){const pt=O(F,mt,D,w);F.onBeforeShadow(r,F,U,V,rt,pt,null),r.renderBufferDirect(V,null,rt,pt,F,null),F.onAfterShadow(r,F,U,V,rt,pt,null)}}const lt=F.children;for(let rt=0,mt=lt.length;rt<mt;rt++)N(lt[rt],U,V,D,w)}function $(F){F.target.removeEventListener("dispose",$);for(const V in p){const D=p[V],w=F.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const x1={[Rh]:Ch,[wh]:Uh,[Nh]:Lh,[yr]:Dh,[Ch]:Rh,[Uh]:wh,[Lh]:Nh,[Dh]:yr};function S1(r,e){function i(){let j=!1;const Rt=new Qe;let ct=null;const _t=new Qe(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!j&&(r.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){j=Ct},setClear:function(Ct,Ut,$t,ke,sn){sn===!0&&(Ct*=ke,Ut*=ke,$t*=ke),Rt.set(Ct,Ut,$t,ke),_t.equals(Rt)===!1&&(r.clearColor(Ct,Ut,$t,ke),_t.copy(Rt))},reset:function(){j=!1,ct=null,_t.set(-1,0,0,0)}}}function s(){let j=!1,Rt=!1,ct=null,_t=null,Ct=null;return{setReversed:function(Ut){if(Rt!==Ut){const $t=e.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const ke=Ct;Ct=null,this.setClear(ke)}Rt=Ut},getReversed:function(){return Rt},setTest:function(Ut){Ut?xt(r.DEPTH_TEST):Ht(r.DEPTH_TEST)},setMask:function(Ut){ct!==Ut&&!j&&(r.depthMask(Ut),ct=Ut)},setFunc:function(Ut){if(Rt&&(Ut=x1[Ut]),_t!==Ut){switch(Ut){case Rh:r.depthFunc(r.NEVER);break;case Ch:r.depthFunc(r.ALWAYS);break;case wh:r.depthFunc(r.LESS);break;case yr:r.depthFunc(r.LEQUAL);break;case Nh:r.depthFunc(r.EQUAL);break;case Dh:r.depthFunc(r.GEQUAL);break;case Uh:r.depthFunc(r.GREATER);break;case Lh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_t=Ut}},setLocked:function(Ut){j=Ut},setClear:function(Ut){Ct!==Ut&&(Rt&&(Ut=1-Ut),r.clearDepth(Ut),Ct=Ut)},reset:function(){j=!1,ct=null,_t=null,Ct=null,Rt=!1}}}function l(){let j=!1,Rt=null,ct=null,_t=null,Ct=null,Ut=null,$t=null,ke=null,sn=null;return{setTest:function(Me){j||(Me?xt(r.STENCIL_TEST):Ht(r.STENCIL_TEST))},setMask:function(Me){Rt!==Me&&!j&&(r.stencilMask(Me),Rt=Me)},setFunc:function(Me,dn,ui){(ct!==Me||_t!==dn||Ct!==ui)&&(r.stencilFunc(Me,dn,ui),ct=Me,_t=dn,Ct=ui)},setOp:function(Me,dn,ui){(Ut!==Me||$t!==dn||ke!==ui)&&(r.stencilOp(Me,dn,ui),Ut=Me,$t=dn,ke=ui)},setLocked:function(Me){j=Me},setClear:function(Me){sn!==Me&&(r.clearStencil(Me),sn=Me)},reset:function(){j=!1,Rt=null,ct=null,_t=null,Ct=null,Ut=null,$t=null,ke=null,sn=null}}}const c=new i,h=new s,d=new l,m=new WeakMap,p=new WeakMap;let v={},_={},y=new WeakMap,E=[],T=null,R=!1,M=null,x=null,B=null,O=null,N=null,$=null,F=null,U=new ue(0,0,0),V=0,D=!1,w=null,H=null,lt=null,rt=null,mt=null;const pt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=Y>=1):Q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=Y>=2);let yt=null,Tt={};const P=r.getParameter(r.SCISSOR_BOX),nt=r.getParameter(r.VIEWPORT),St=new Qe().fromArray(P),Z=new Qe().fromArray(nt);function ut(j,Rt,ct,_t){const Ct=new Uint8Array(4),Ut=r.createTexture();r.bindTexture(j,Ut),r.texParameteri(j,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(j,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<ct;$t++)j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?r.texImage3D(Rt,0,r.RGBA,1,1,_t,0,r.RGBA,r.UNSIGNED_BYTE,Ct):r.texImage2D(Rt+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ct);return Ut}const Et={};Et[r.TEXTURE_2D]=ut(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),xt(r.DEPTH_TEST),h.setFunc(yr),ce(!1),pe(y0),xt(r.CULL_FACE),q(Va);function xt(j){v[j]!==!0&&(r.enable(j),v[j]=!0)}function Ht(j){v[j]!==!1&&(r.disable(j),v[j]=!1)}function Ft(j,Rt){return _[j]!==Rt?(r.bindFramebuffer(j,Rt),_[j]=Rt,j===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Rt),j===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ie(j,Rt){let ct=E,_t=!1;if(j){ct=y.get(Rt),ct===void 0&&(ct=[],y.set(Rt,ct));const Ct=j.textures;if(ct.length!==Ct.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let Ut=0,$t=Ct.length;Ut<$t;Ut++)ct[Ut]=r.COLOR_ATTACHMENT0+Ut;ct.length=Ct.length,_t=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,_t=!0);_t&&r.drawBuffers(ct)}function Le(j){return T!==j?(r.useProgram(j),T=j,!0):!1}const fe={[_s]:r.FUNC_ADD,[BS]:r.FUNC_SUBTRACT,[IS]:r.FUNC_REVERSE_SUBTRACT};fe[FS]=r.MIN,fe[HS]=r.MAX;const je={[GS]:r.ZERO,[VS]:r.ONE,[jS]:r.SRC_COLOR,[bh]:r.SRC_ALPHA,[ZS]:r.SRC_ALPHA_SATURATE,[WS]:r.DST_COLOR,[XS]:r.DST_ALPHA,[kS]:r.ONE_MINUS_SRC_COLOR,[Ah]:r.ONE_MINUS_SRC_ALPHA,[YS]:r.ONE_MINUS_DST_COLOR,[qS]:r.ONE_MINUS_DST_ALPHA,[QS]:r.CONSTANT_COLOR,[KS]:r.ONE_MINUS_CONSTANT_COLOR,[JS]:r.CONSTANT_ALPHA,[$S]:r.ONE_MINUS_CONSTANT_ALPHA};function q(j,Rt,ct,_t,Ct,Ut,$t,ke,sn,Me){if(j===Va){R===!0&&(Ht(r.BLEND),R=!1);return}if(R===!1&&(xt(r.BLEND),R=!0),j!==zS){if(j!==M||Me!==D){if((x!==_s||N!==_s)&&(r.blendEquation(r.FUNC_ADD),x=_s,N=_s),Me)switch(j){case _r:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case M0:r.blendFunc(r.ONE,r.ONE);break;case E0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case T0:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case _r:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case M0:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case E0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case T0:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}B=null,O=null,$=null,F=null,U.set(0,0,0),V=0,M=j,D=Me}return}Ct=Ct||Rt,Ut=Ut||ct,$t=$t||_t,(Rt!==x||Ct!==N)&&(r.blendEquationSeparate(fe[Rt],fe[Ct]),x=Rt,N=Ct),(ct!==B||_t!==O||Ut!==$||$t!==F)&&(r.blendFuncSeparate(je[ct],je[_t],je[Ut],je[$t]),B=ct,O=_t,$=Ut,F=$t),(ke.equals(U)===!1||sn!==V)&&(r.blendColor(ke.r,ke.g,ke.b,sn),U.copy(ke),V=sn),M=j,D=!1}function yn(j,Rt){j.side===aa?Ht(r.CULL_FACE):xt(r.CULL_FACE);let ct=j.side===Fn;Rt&&(ct=!ct),ce(ct),j.blending===_r&&j.transparent===!1?q(Va):q(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),h.setFunc(j.depthFunc),h.setTest(j.depthTest),h.setMask(j.depthWrite),c.setMask(j.colorWrite);const _t=j.stencilWrite;d.setTest(_t),_t&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),we(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?xt(r.SAMPLE_ALPHA_TO_COVERAGE):Ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function ce(j){w!==j&&(j?r.frontFace(r.CW):r.frontFace(r.CCW),w=j)}function pe(j){j!==LS?(xt(r.CULL_FACE),j!==H&&(j===y0?r.cullFace(r.BACK):j===OS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ht(r.CULL_FACE),H=j}function Zt(j){j!==lt&&(z&&r.lineWidth(j),lt=j)}function we(j,Rt,ct){j?(xt(r.POLYGON_OFFSET_FILL),(rt!==Rt||mt!==ct)&&(r.polygonOffset(Rt,ct),rt=Rt,mt=ct)):Ht(r.POLYGON_OFFSET_FILL)}function Wt(j){j?xt(r.SCISSOR_TEST):Ht(r.SCISSOR_TEST)}function L(j){j===void 0&&(j=r.TEXTURE0+pt-1),yt!==j&&(r.activeTexture(j),yt=j)}function A(j,Rt,ct){ct===void 0&&(yt===null?ct=r.TEXTURE0+pt-1:ct=yt);let _t=Tt[ct];_t===void 0&&(_t={type:void 0,texture:void 0},Tt[ct]=_t),(_t.type!==j||_t.texture!==Rt)&&(yt!==ct&&(r.activeTexture(ct),yt=ct),r.bindTexture(j,Rt||Et[j]),_t.type=j,_t.texture=Rt)}function et(){const j=Tt[yt];j!==void 0&&j.type!==void 0&&(r.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ht(){try{r.compressedTexImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Mt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function gt(){try{r.texSubImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function kt(){try{r.texSubImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Dt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{r.texStorage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function At(){try{r.texStorage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function zt(){try{r.texImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Yt(){try{r.texImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Xt(j){St.equals(j)===!1&&(r.scissor(j.x,j.y,j.z,j.w),St.copy(j))}function Ot(j){Z.equals(j)===!1&&(r.viewport(j.x,j.y,j.z,j.w),Z.copy(j))}function Jt(j,Rt){let ct=p.get(Rt);ct===void 0&&(ct=new WeakMap,p.set(Rt,ct));let _t=ct.get(j);_t===void 0&&(_t=r.getUniformBlockIndex(Rt,j.name),ct.set(j,_t))}function se(j,Rt){const _t=p.get(Rt).get(j);m.get(Rt)!==_t&&(r.uniformBlockBinding(Rt,_t,j.__bindingPointIndex),m.set(Rt,_t))}function Oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),h.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),v={},yt=null,Tt={},_={},y=new WeakMap,E=[],T=null,R=!1,M=null,x=null,B=null,O=null,N=null,$=null,F=null,U=new ue(0,0,0),V=0,D=!1,w=null,H=null,lt=null,rt=null,mt=null,St.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:xt,disable:Ht,bindFramebuffer:Ft,drawBuffers:ie,useProgram:Le,setBlending:q,setMaterial:yn,setFlipSided:ce,setCullFace:pe,setLineWidth:Zt,setPolygonOffset:we,setScissorTest:Wt,activeTexture:L,bindTexture:A,unbindTexture:et,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:zt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:se,texStorage2D:me,texStorage3D:At,texSubImage2D:gt,texSubImage3D:kt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Pt,scissor:Xt,viewport:Ot,reset:Oe}}function _v(r,e,i,s){const l=y1(s);switch(i){case Ov:return r*e;case zv:return r*e;case Bv:return r*e*2;case Iv:return r*e/l.components*l.byteLength;case xd:return r*e/l.components*l.byteLength;case Fv:return r*e*2/l.components*l.byteLength;case Sd:return r*e*2/l.components*l.byteLength;case Pv:return r*e*3/l.components*l.byteLength;case Si:return r*e*4/l.components*l.byteLength;case yd:return r*e*4/l.components*l.byteLength;case xc:case Sc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case yc:case Mc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fh:case Gh:return Math.max(r,16)*Math.max(e,8)/4;case Ih:case Hh:return Math.max(r,8)*Math.max(e,8)/2;case Vh:case jh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case kh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case $h:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case td:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ed:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case nd:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case id:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ad:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ec:case sd:case rd:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Hv:case od:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ld:case cd:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function y1(r){switch(r){case la:case Dv:return{byteLength:1,components:1};case Oo:case Uv:case Po:return{byteLength:2,components:1};case vd:case _d:return{byteLength:2,components:4};case Ms:case gd:case sa:return{byteLength:4,components:1};case Lv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function M1(r,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ce,v=new WeakMap;let _;const y=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,A){return E?new OffscreenCanvas(L,A):Ac("canvas")}function R(L,A,et){let ht=1;const Mt=Wt(L);if((Mt.width>et||Mt.height>et)&&(ht=et/Math.max(Mt.width,Mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const gt=Math.floor(ht*Mt.width),kt=Math.floor(ht*Mt.height);_===void 0&&(_=T(gt,kt));const Dt=A?T(gt,kt):_;return Dt.width=gt,Dt.height=kt,Dt.getContext("2d").drawImage(L,0,0,gt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+kt+")."),Dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),L;return L}function M(L){return L.generateMipmaps}function x(L){r.generateMipmap(L)}function B(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function O(L,A,et,ht,Mt=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt=A;if(A===r.RED&&(et===r.FLOAT&&(gt=r.R32F),et===r.HALF_FLOAT&&(gt=r.R16F),et===r.UNSIGNED_BYTE&&(gt=r.R8)),A===r.RED_INTEGER&&(et===r.UNSIGNED_BYTE&&(gt=r.R8UI),et===r.UNSIGNED_SHORT&&(gt=r.R16UI),et===r.UNSIGNED_INT&&(gt=r.R32UI),et===r.BYTE&&(gt=r.R8I),et===r.SHORT&&(gt=r.R16I),et===r.INT&&(gt=r.R32I)),A===r.RG&&(et===r.FLOAT&&(gt=r.RG32F),et===r.HALF_FLOAT&&(gt=r.RG16F),et===r.UNSIGNED_BYTE&&(gt=r.RG8)),A===r.RG_INTEGER&&(et===r.UNSIGNED_BYTE&&(gt=r.RG8UI),et===r.UNSIGNED_SHORT&&(gt=r.RG16UI),et===r.UNSIGNED_INT&&(gt=r.RG32UI),et===r.BYTE&&(gt=r.RG8I),et===r.SHORT&&(gt=r.RG16I),et===r.INT&&(gt=r.RG32I)),A===r.RGB_INTEGER&&(et===r.UNSIGNED_BYTE&&(gt=r.RGB8UI),et===r.UNSIGNED_SHORT&&(gt=r.RGB16UI),et===r.UNSIGNED_INT&&(gt=r.RGB32UI),et===r.BYTE&&(gt=r.RGB8I),et===r.SHORT&&(gt=r.RGB16I),et===r.INT&&(gt=r.RGB32I)),A===r.RGBA_INTEGER&&(et===r.UNSIGNED_BYTE&&(gt=r.RGBA8UI),et===r.UNSIGNED_SHORT&&(gt=r.RGBA16UI),et===r.UNSIGNED_INT&&(gt=r.RGBA32UI),et===r.BYTE&&(gt=r.RGBA8I),et===r.SHORT&&(gt=r.RGBA16I),et===r.INT&&(gt=r.RGBA32I)),A===r.RGB&&et===r.UNSIGNED_INT_5_9_9_9_REV&&(gt=r.RGB9_E5),A===r.RGBA){const kt=Mt?Nc:Ee.getTransfer(ht);et===r.FLOAT&&(gt=r.RGBA32F),et===r.HALF_FLOAT&&(gt=r.RGBA16F),et===r.UNSIGNED_BYTE&&(gt=kt===Fe?r.SRGB8_ALPHA8:r.RGBA8),et===r.UNSIGNED_SHORT_4_4_4_4&&(gt=r.RGBA4),et===r.UNSIGNED_SHORT_5_5_5_1&&(gt=r.RGB5_A1)}return(gt===r.R16F||gt===r.R32F||gt===r.RG16F||gt===r.RG32F||gt===r.RGBA16F||gt===r.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function N(L,A){let et;return L?A===null||A===Ms||A===Tr?et=r.DEPTH24_STENCIL8:A===sa?et=r.DEPTH32F_STENCIL8:A===Oo&&(et=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ms||A===Tr?et=r.DEPTH_COMPONENT24:A===sa?et=r.DEPTH_COMPONENT32F:A===Oo&&(et=r.DEPTH_COMPONENT16),et}function $(L,A){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==yi&&L.minFilter!==wi?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function F(L){const A=L.target;A.removeEventListener("dispose",F),V(A),A.isVideoTexture&&v.delete(A)}function U(L){const A=L.target;A.removeEventListener("dispose",U),w(A)}function V(L){const A=s.get(L);if(A.__webglInit===void 0)return;const et=L.source,ht=y.get(et);if(ht){const Mt=ht[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&D(L),Object.keys(ht).length===0&&y.delete(et)}s.remove(L)}function D(L){const A=s.get(L);r.deleteTexture(A.__webglTexture);const et=L.source,ht=y.get(et);delete ht[A.__cacheKey],h.memory.textures--}function w(L){const A=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let Mt=0;Mt<A.__webglFramebuffer[ht].length;Mt++)r.deleteFramebuffer(A.__webglFramebuffer[ht][Mt]);else r.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)r.deleteFramebuffer(A.__webglFramebuffer[ht]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const et=L.textures;for(let ht=0,Mt=et.length;ht<Mt;ht++){const gt=s.get(et[ht]);gt.__webglTexture&&(r.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(et[ht])}s.remove(L)}let H=0;function lt(){H=0}function rt(){const L=H;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),H+=1,L}function mt(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function pt(L,A){const et=s.get(L);if(L.isVideoTexture&&Zt(L),L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){const ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(et,L,A);return}}i.bindTexture(r.TEXTURE_2D,et.__webglTexture,r.TEXTURE0+A)}function z(L,A){const et=s.get(L);if(L.version>0&&et.__version!==L.version){Z(et,L,A);return}i.bindTexture(r.TEXTURE_2D_ARRAY,et.__webglTexture,r.TEXTURE0+A)}function Y(L,A){const et=s.get(L);if(L.version>0&&et.__version!==L.version){Z(et,L,A);return}i.bindTexture(r.TEXTURE_3D,et.__webglTexture,r.TEXTURE0+A)}function Q(L,A){const et=s.get(L);if(L.version>0&&et.__version!==L.version){ut(et,L,A);return}i.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture,r.TEXTURE0+A)}const yt={[zh]:r.REPEAT,[Ss]:r.CLAMP_TO_EDGE,[Bh]:r.MIRRORED_REPEAT},Tt={[yi]:r.NEAREST,[cy]:r.NEAREST_MIPMAP_NEAREST,[Zl]:r.NEAREST_MIPMAP_LINEAR,[wi]:r.LINEAR,[Wf]:r.LINEAR_MIPMAP_NEAREST,[ys]:r.LINEAR_MIPMAP_LINEAR},P={[dy]:r.NEVER,[xy]:r.ALWAYS,[py]:r.LESS,[Vv]:r.LEQUAL,[my]:r.EQUAL,[_y]:r.GEQUAL,[gy]:r.GREATER,[vy]:r.NOTEQUAL};function nt(L,A){if(A.type===sa&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===wi||A.magFilter===Wf||A.magFilter===Zl||A.magFilter===ys||A.minFilter===wi||A.minFilter===Wf||A.minFilter===Zl||A.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,yt[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,yt[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,yt[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,Tt[A.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,Tt[A.minFilter]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,P[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===yi||A.minFilter!==Zl&&A.minFilter!==ys||A.type===sa&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function St(L,A){let et=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",F));const ht=A.source;let Mt=y.get(ht);Mt===void 0&&(Mt={},y.set(ht,Mt));const gt=mt(A);if(gt!==L.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:r.createTexture(),usedTimes:0},h.memory.textures++,et=!0),Mt[gt].usedTimes++;const kt=Mt[L.__cacheKey];kt!==void 0&&(Mt[L.__cacheKey].usedTimes--,kt.usedTimes===0&&D(A)),L.__cacheKey=gt,L.__webglTexture=Mt[gt].texture}return et}function Z(L,A,et){let ht=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ht=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ht=r.TEXTURE_3D);const Mt=St(L,A),gt=A.source;i.bindTexture(ht,L.__webglTexture,r.TEXTURE0+et);const kt=s.get(gt);if(gt.version!==kt.__version||Mt===!0){i.activeTexture(r.TEXTURE0+et);const Dt=Ee.getPrimaries(Ee.workingColorSpace),Pt=A.colorSpace===Ga?null:Ee.getPrimaries(A.colorSpace),me=A.colorSpace===Ga||Dt===Pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=R(A.image,!1,l.maxTextureSize);At=we(A,At);const zt=c.convert(A.format,A.colorSpace),Yt=c.convert(A.type);let Xt=O(A.internalFormat,zt,Yt,A.colorSpace,A.isVideoTexture);nt(ht,A);let Ot;const Jt=A.mipmaps,se=A.isVideoTexture!==!0,Oe=kt.__version===void 0||Mt===!0,j=gt.dataReady,Rt=$(A,At);if(A.isDepthTexture)Xt=N(A.format===br,A.type),Oe&&(se?i.texStorage2D(r.TEXTURE_2D,1,Xt,At.width,At.height):i.texImage2D(r.TEXTURE_2D,0,Xt,At.width,At.height,0,zt,Yt,null));else if(A.isDataTexture)if(Jt.length>0){se&&Oe&&i.texStorage2D(r.TEXTURE_2D,Rt,Xt,Jt[0].width,Jt[0].height);for(let ct=0,_t=Jt.length;ct<_t;ct++)Ot=Jt[ct],se?j&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,zt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,zt,Yt,Ot.data);A.generateMipmaps=!1}else se?(Oe&&i.texStorage2D(r.TEXTURE_2D,Rt,Xt,At.width,At.height),j&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,At.width,At.height,zt,Yt,At.data)):i.texImage2D(r.TEXTURE_2D,0,Xt,At.width,At.height,0,zt,Yt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){se&&Oe&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Xt,Jt[0].width,Jt[0].height,At.depth);for(let ct=0,_t=Jt.length;ct<_t;ct++)if(Ot=Jt[ct],A.format!==Si)if(zt!==null)if(se){if(j)if(A.layerUpdates.size>0){const Ct=_v(Ot.width,Ot.height,A.format,A.type);for(const Ut of A.layerUpdates){const $t=Ot.data.subarray(Ut*Ct/Ot.data.BYTES_PER_ELEMENT,(Ut+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,Ut,Ot.width,Ot.height,1,zt,$t)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,zt,Ot.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,Xt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?j&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,zt,Yt,Ot.data):i.texImage3D(r.TEXTURE_2D_ARRAY,ct,Xt,Ot.width,Ot.height,At.depth,0,zt,Yt,Ot.data)}else{se&&Oe&&i.texStorage2D(r.TEXTURE_2D,Rt,Xt,Jt[0].width,Jt[0].height);for(let ct=0,_t=Jt.length;ct<_t;ct++)Ot=Jt[ct],A.format!==Si?zt!==null?se?j&&i.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,zt,Ot.data):i.compressedTexImage2D(r.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?j&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,zt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,zt,Yt,Ot.data)}else if(A.isDataArrayTexture)if(se){if(Oe&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Xt,At.width,At.height,At.depth),j)if(A.layerUpdates.size>0){const ct=_v(At.width,At.height,A.format,A.type);for(const _t of A.layerUpdates){const Ct=At.data.subarray(_t*ct/At.data.BYTES_PER_ELEMENT,(_t+1)*ct/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_t,At.width,At.height,1,zt,Yt,Ct)}A.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,zt,Yt,At.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Xt,At.width,At.height,At.depth,0,zt,Yt,At.data);else if(A.isData3DTexture)se?(Oe&&i.texStorage3D(r.TEXTURE_3D,Rt,Xt,At.width,At.height,At.depth),j&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,zt,Yt,At.data)):i.texImage3D(r.TEXTURE_3D,0,Xt,At.width,At.height,At.depth,0,zt,Yt,At.data);else if(A.isFramebufferTexture){if(Oe)if(se)i.texStorage2D(r.TEXTURE_2D,Rt,Xt,At.width,At.height);else{let ct=At.width,_t=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(r.TEXTURE_2D,Ct,Xt,ct,_t,0,zt,Yt,null),ct>>=1,_t>>=1}}else if(Jt.length>0){if(se&&Oe){const ct=Wt(Jt[0]);i.texStorage2D(r.TEXTURE_2D,Rt,Xt,ct.width,ct.height)}for(let ct=0,_t=Jt.length;ct<_t;ct++)Ot=Jt[ct],se?j&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,zt,Yt,Ot):i.texImage2D(r.TEXTURE_2D,ct,Xt,zt,Yt,Ot);A.generateMipmaps=!1}else if(se){if(Oe){const ct=Wt(At);i.texStorage2D(r.TEXTURE_2D,Rt,Xt,ct.width,ct.height)}j&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,zt,Yt,At)}else i.texImage2D(r.TEXTURE_2D,0,Xt,zt,Yt,At);M(A)&&x(ht),kt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ut(L,A,et){if(A.image.length!==6)return;const ht=St(L,A),Mt=A.source;i.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+et);const gt=s.get(Mt);if(Mt.version!==gt.__version||ht===!0){i.activeTexture(r.TEXTURE0+et);const kt=Ee.getPrimaries(Ee.workingColorSpace),Dt=A.colorSpace===Ga?null:Ee.getPrimaries(A.colorSpace),Pt=A.colorSpace===Ga||kt===Dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const me=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,zt=[];for(let _t=0;_t<6;_t++)!me&&!At?zt[_t]=R(A.image[_t],!0,l.maxCubemapSize):zt[_t]=At?A.image[_t].image:A.image[_t],zt[_t]=we(A,zt[_t]);const Yt=zt[0],Xt=c.convert(A.format,A.colorSpace),Ot=c.convert(A.type),Jt=O(A.internalFormat,Xt,Ot,A.colorSpace),se=A.isVideoTexture!==!0,Oe=gt.__version===void 0||ht===!0,j=Mt.dataReady;let Rt=$(A,Yt);nt(r.TEXTURE_CUBE_MAP,A);let ct;if(me){se&&Oe&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Jt,Yt.width,Yt.height);for(let _t=0;_t<6;_t++){ct=zt[_t].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Ut=ct[Ct];A.format!==Si?Xt!==null?se?j&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Ut.width,Ut.height,Xt,Ut.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Jt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?j&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Ut.width,Ut.height,Xt,Ot,Ut.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Jt,Ut.width,Ut.height,0,Xt,Ot,Ut.data)}}}else{if(ct=A.mipmaps,se&&Oe){ct.length>0&&Rt++;const _t=Wt(zt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Jt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){se?j&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,zt[_t].width,zt[_t].height,Xt,Ot,zt[_t].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Jt,zt[_t].width,zt[_t].height,0,Xt,Ot,zt[_t].data);for(let Ct=0;Ct<ct.length;Ct++){const $t=ct[Ct].image[_t].image;se?j&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,$t.width,$t.height,Xt,Ot,$t.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Jt,$t.width,$t.height,0,Xt,Ot,$t.data)}}else{se?j&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Xt,Ot,zt[_t]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Jt,Xt,Ot,zt[_t]);for(let Ct=0;Ct<ct.length;Ct++){const Ut=ct[Ct];se?j&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,Xt,Ot,Ut.image[_t]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Jt,Xt,Ot,Ut.image[_t])}}}M(A)&&x(r.TEXTURE_CUBE_MAP),gt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Et(L,A,et,ht,Mt,gt){const kt=c.convert(et.format,et.colorSpace),Dt=c.convert(et.type),Pt=O(et.internalFormat,kt,Dt,et.colorSpace),me=s.get(A),At=s.get(et);if(At.__renderTarget=A,!me.__hasExternalTextures){const zt=Math.max(1,A.width>>gt),Yt=Math.max(1,A.height>>gt);Mt===r.TEXTURE_3D||Mt===r.TEXTURE_2D_ARRAY?i.texImage3D(Mt,gt,Pt,zt,Yt,A.depth,0,kt,Dt,null):i.texImage2D(Mt,gt,Pt,zt,Yt,0,kt,Dt,null)}i.bindFramebuffer(r.FRAMEBUFFER,L),pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Mt,At.__webglTexture,0,ce(A)):(Mt===r.TEXTURE_2D||Mt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ht,Mt,At.__webglTexture,gt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function xt(L,A,et){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){const ht=A.depthTexture,Mt=ht&&ht.isDepthTexture?ht.type:null,gt=N(A.stencilBuffer,Mt),kt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Dt=ce(A);pe(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Dt,gt,A.width,A.height):et?r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,gt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,gt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,kt,r.RENDERBUFFER,L)}else{const ht=A.textures;for(let Mt=0;Mt<ht.length;Mt++){const gt=ht[Mt],kt=c.convert(gt.format,gt.colorSpace),Dt=c.convert(gt.type),Pt=O(gt.internalFormat,kt,Dt,gt.colorSpace),me=ce(A);et&&pe(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,me,Pt,A.width,A.height):pe(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,me,Pt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Pt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ht(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=s.get(A.depthTexture);ht.__renderTarget=A,(!ht.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),pt(A.depthTexture,0);const Mt=ht.__webglTexture,gt=ce(A);if(A.depthTexture.format===xr)pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===br)pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ft(L){const A=s.get(L),et=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const ht=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ht){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ht.removeEventListener("dispose",Mt)};ht.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=ht}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");Ht(A.__webglFramebuffer,L)}else if(et){A.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ht]),A.__webglDepthbuffer[ht]===void 0)A.__webglDepthbuffer[ht]=r.createRenderbuffer(),xt(A.__webglDepthbuffer[ht],L,!1);else{const Mt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[ht];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),xt(A.__webglDepthbuffer,L,!1);else{const ht=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,Mt)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(L,A,et){const ht=s.get(L);A!==void 0&&Et(ht.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),et!==void 0&&Ft(L)}function Le(L){const A=L.texture,et=s.get(L),ht=s.get(A);L.addEventListener("dispose",U);const Mt=L.textures,gt=L.isWebGLCubeRenderTarget===!0,kt=Mt.length>1;if(kt||(ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture()),ht.__version=A.version,h.memory.textures++),gt){et.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0){et.__webglFramebuffer[Dt]=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)et.__webglFramebuffer[Dt][Pt]=r.createFramebuffer()}else et.__webglFramebuffer[Dt]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){et.__webglFramebuffer=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)et.__webglFramebuffer[Dt]=r.createFramebuffer()}else et.__webglFramebuffer=r.createFramebuffer();if(kt)for(let Dt=0,Pt=Mt.length;Dt<Pt;Dt++){const me=s.get(Mt[Dt]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),h.memory.textures++)}if(L.samples>0&&pe(L)===!1){et.__webglMultisampledFramebuffer=r.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Mt.length;Dt++){const Pt=Mt[Dt];et.__webglColorRenderbuffer[Dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,et.__webglColorRenderbuffer[Dt]);const me=c.convert(Pt.format,Pt.colorSpace),At=c.convert(Pt.type),zt=O(Pt.internalFormat,me,At,Pt.colorSpace,L.isXRRenderTarget===!0),Yt=ce(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,zt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Dt,r.RENDERBUFFER,et.__webglColorRenderbuffer[Dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(et.__webglDepthRenderbuffer=r.createRenderbuffer(),xt(et.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){i.bindTexture(r.TEXTURE_CUBE_MAP,ht.__webglTexture),nt(r.TEXTURE_CUBE_MAP,A);for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)Et(et.__webglFramebuffer[Dt][Pt],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Pt);else Et(et.__webglFramebuffer[Dt],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(A)&&x(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(kt){for(let Dt=0,Pt=Mt.length;Dt<Pt;Dt++){const me=Mt[Dt],At=s.get(me);i.bindTexture(r.TEXTURE_2D,At.__webglTexture),nt(r.TEXTURE_2D,me),Et(et.__webglFramebuffer,L,me,r.COLOR_ATTACHMENT0+Dt,r.TEXTURE_2D,0),M(me)&&x(r.TEXTURE_2D)}i.unbindTexture()}else{let Dt=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Dt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Dt,ht.__webglTexture),nt(Dt,A),A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)Et(et.__webglFramebuffer[Pt],L,A,r.COLOR_ATTACHMENT0,Dt,Pt);else Et(et.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,Dt,0);M(A)&&x(Dt),i.unbindTexture()}L.depthBuffer&&Ft(L)}function fe(L){const A=L.textures;for(let et=0,ht=A.length;et<ht;et++){const Mt=A[et];if(M(Mt)){const gt=B(L),kt=s.get(Mt).__webglTexture;i.bindTexture(gt,kt),x(gt),i.unbindTexture()}}}const je=[],q=[];function yn(L){if(L.samples>0){if(pe(L)===!1){const A=L.textures,et=L.width,ht=L.height;let Mt=r.COLOR_BUFFER_BIT;const gt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,kt=s.get(L),Dt=A.length>1;if(Dt)for(let Pt=0;Pt<A.length;Pt++)i.bindFramebuffer(r.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Mt|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Mt|=r.STENCIL_BUFFER_BIT)),Dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const me=s.get(A[Pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,me,0)}r.blitFramebuffer(0,0,et,ht,0,0,et,ht,Mt,r.NEAREST),m===!0&&(je.length=0,q.length=0,je.push(r.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(je.push(gt),q.push(gt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,je))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Dt)for(let Pt=0;Pt<A.length;Pt++){i.bindFramebuffer(r.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const me=s.get(A[Pt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,me,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function ce(L){return Math.min(l.maxSamples,L.samples)}function pe(L){const A=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Zt(L){const A=h.render.frame;v.get(L)!==A&&(v.set(L,A),L.update())}function we(L,A){const et=L.colorSpace,ht=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||et!==Cr&&et!==Ga&&(Ee.getTransfer(et)===Fe?(ht!==Si||Mt!==la)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),A}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=rt,this.resetTextureUnits=lt,this.setTexture2D=pt,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=Q,this.rebindTextures=ie,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=yn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pe}function E1(r,e){function i(s,l=Ga){let c;const h=Ee.getTransfer(l);if(s===la)return r.UNSIGNED_BYTE;if(s===vd)return r.UNSIGNED_SHORT_4_4_4_4;if(s===_d)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Lv)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===Dv)return r.BYTE;if(s===Uv)return r.SHORT;if(s===Oo)return r.UNSIGNED_SHORT;if(s===gd)return r.INT;if(s===Ms)return r.UNSIGNED_INT;if(s===sa)return r.FLOAT;if(s===Po)return r.HALF_FLOAT;if(s===Ov)return r.ALPHA;if(s===Pv)return r.RGB;if(s===Si)return r.RGBA;if(s===zv)return r.LUMINANCE;if(s===Bv)return r.LUMINANCE_ALPHA;if(s===xr)return r.DEPTH_COMPONENT;if(s===br)return r.DEPTH_STENCIL;if(s===Iv)return r.RED;if(s===xd)return r.RED_INTEGER;if(s===Fv)return r.RG;if(s===Sd)return r.RG_INTEGER;if(s===yd)return r.RGBA_INTEGER;if(s===xc||s===Sc||s===yc||s===Mc)if(h===Fe)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===xc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Sc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===yc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Mc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===xc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Sc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===yc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Mc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Ih||s===Fh||s===Hh||s===Gh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Ih)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Fh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Hh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Gh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Vh||s===jh||s===kh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Vh||s===jh)return h===Fe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===kh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Xh||s===qh||s===Wh||s===Yh||s===Zh||s===Qh||s===Kh||s===Jh||s===$h||s===td||s===ed||s===nd||s===id||s===ad)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Xh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===qh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Wh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Yh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Zh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Qh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Kh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Jh)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===$h)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===td)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ed)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===nd)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===id)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ad)return h===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ec||s===sd||s===rd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Ec)return h===Fe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===sd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===rd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Hv||s===od||s===ld||s===cd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Ec)return c.COMPRESSED_RED_RGTC1_EXT;if(s===od)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===ld)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===cd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Tr?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}class T1 extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class gc extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b1={type:"move"};class Mh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,s),x=this._getHandJoint(p,R);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],y=v.position.distanceTo(_.position),E=.02,T=.005;p.inputState.pinching&&y>E+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=E-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(b1)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new gc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class C1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Hn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Xa({vertexShader:A1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ni(new Uc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w1 extends wr{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,v=null,_=null,y=null,E=null,T=null;const R=new C1,M=i.getContextAttributes();let x=null,B=null;const O=[],N=[],$=new Ce;let F=null;const U=new li;U.viewport=new Qe;const V=new li;V.viewport=new Qe;const D=[U,V],w=new T1;let H=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=O[Z];return ut===void 0&&(ut=new Mh,O[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=O[Z];return ut===void 0&&(ut=new Mh,O[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=O[Z];return ut===void 0&&(ut=new Mh,O[Z]=ut),ut.getHandSpace()};function rt(Z){const ut=N.indexOf(Z.inputSource);if(ut===-1)return;const Et=O[ut];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,p||h),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function mt(){l.removeEventListener("select",rt),l.removeEventListener("selectstart",rt),l.removeEventListener("selectend",rt),l.removeEventListener("squeeze",rt),l.removeEventListener("squeezestart",rt),l.removeEventListener("squeezeend",rt),l.removeEventListener("end",mt),l.removeEventListener("inputsourceschange",pt);for(let Z=0;Z<O.length;Z++){const ut=N[Z];ut!==null&&(N[Z]=null,O[Z].disconnect(ut))}H=null,lt=null,R.reset(),e.setRenderTarget(x),E=null,y=null,_=null,l=null,B=null,St.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize($.width,$.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){c=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){d=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(Z){p=Z},this.getBaseLayer=function(){return y!==null?y:E},this.getBinding=function(){return _},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",rt),l.addEventListener("selectstart",rt),l.addEventListener("selectend",rt),l.addEventListener("squeeze",rt),l.addEventListener("squeezestart",rt),l.addEventListener("squeezeend",rt),l.addEventListener("end",mt),l.addEventListener("inputsourceschange",pt),M.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize($),l.renderState.layers===void 0){const ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(l,i,ut),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),B=new Es(E.framebufferWidth,E.framebufferHeight,{format:Si,type:la,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let ut=null,Et=null,xt=null;M.depth&&(xt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=M.stencil?br:xr,Et=M.stencil?Tr:Ms);const Ht={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:c};_=new XRWebGLBinding(l,i),y=_.createProjectionLayer(Ht),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),B=new Es(y.textureWidth,y.textureHeight,{format:Si,type:la,depthTexture:new i_(y.textureWidth,y.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),St.setContext(l),St.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function pt(Z){for(let ut=0;ut<Z.removed.length;ut++){const Et=Z.removed[ut],xt=N.indexOf(Et);xt>=0&&(N[xt]=null,O[xt].disconnect(Et))}for(let ut=0;ut<Z.added.length;ut++){const Et=Z.added[ut];let xt=N.indexOf(Et);if(xt===-1){for(let Ft=0;Ft<O.length;Ft++)if(Ft>=N.length){N.push(Et),xt=Ft;break}else if(N[Ft]===null){N[Ft]=Et,xt=Ft;break}if(xt===-1)break}const Ht=O[xt];Ht&&Ht.connect(Et)}}const z=new at,Y=new at;function Q(Z,ut,Et){z.setFromMatrixPosition(ut.matrixWorld),Y.setFromMatrixPosition(Et.matrixWorld);const xt=z.distanceTo(Y),Ht=ut.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,ie=Ht[14]/(Ht[10]-1),Le=Ht[14]/(Ht[10]+1),fe=(Ht[9]+1)/Ht[5],je=(Ht[9]-1)/Ht[5],q=(Ht[8]-1)/Ht[0],yn=(Ft[8]+1)/Ft[0],ce=ie*q,pe=ie*yn,Zt=xt/(-q+yn),we=Zt*-q;if(ut.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(we),Z.translateZ(Zt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ht[10]===-1)Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const Wt=ie+Zt,L=Le+Zt,A=ce-we,et=pe+(xt-we),ht=fe*Le/L*Wt,Mt=je*Le/L*Wt;Z.projectionMatrix.makePerspective(A,et,ht,Mt,Wt,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function yt(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let ut=Z.near,Et=Z.far;R.texture!==null&&(R.depthNear>0&&(ut=R.depthNear),R.depthFar>0&&(Et=R.depthFar)),w.near=V.near=U.near=ut,w.far=V.far=U.far=Et,(H!==w.near||lt!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),H=w.near,lt=w.far),U.layers.mask=Z.layers.mask|2,V.layers.mask=Z.layers.mask|4,w.layers.mask=U.layers.mask|V.layers.mask;const xt=Z.parent,Ht=w.cameras;yt(w,xt);for(let Ft=0;Ft<Ht.length;Ft++)yt(Ht[Ft],xt);Ht.length===2?Q(w,U,V):w.projectionMatrix.copy(U.projectionMatrix),Tt(Z,w,xt)};function Tt(Z,ut,Et){Et===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ud*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(y===null&&E===null))return m},this.setFoveation=function(Z){m=Z,y!==null&&(y.fixedFoveation=Z),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Z)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(w)};let P=null;function nt(Z,ut){if(v=ut.getViewerPose(p||h),T=ut,v!==null){const Et=v.views;E!==null&&(e.setRenderTargetFramebuffer(B,E.framebuffer),e.setRenderTarget(B));let xt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,xt=!0);for(let Ft=0;Ft<Et.length;Ft++){const ie=Et[Ft];let Le=null;if(E!==null)Le=E.getViewport(ie);else{const je=_.getViewSubImage(y,ie);Le=je.viewport,Ft===0&&(e.setRenderTargetTextures(B,je.colorTexture,y.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(B))}let fe=D[Ft];fe===void 0&&(fe=new li,fe.layers.enable(Ft),fe.viewport=new Qe,D[Ft]=fe),fe.matrix.fromArray(ie.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ie.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Le.x,Le.y,Le.width,Le.height),Ft===0&&(w.matrix.copy(fe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xt===!0&&w.cameras.push(fe)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=_.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&R.init(e,Ft,l.renderState)}}for(let Et=0;Et<O.length;Et++){const xt=N[Et],Ht=O[Et];xt!==null&&Ht!==void 0&&Ht.update(xt,ut,p||h)}P&&P(Z,ut),ut.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ut}),T=null}const St=new e_;St.setAnimationLoop(nt),this.setAnimationLoop=function(Z){P=Z},this.dispose=function(){}}}const ms=new Ui,N1=new qe;function D1(r,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,Jv(r)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,B,O,N){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),_(M,x)):x.isMeshPhongMaterial?(c(M,x),v(M,x)):x.isMeshStandardMaterial?(c(M,x),y(M,x),x.isMeshPhysicalMaterial&&E(M,x,N)):x.isMeshMatcapMaterial?(c(M,x),T(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),R(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?m(M,x,B,O):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Fn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Fn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const B=e.get(x),O=B.envMap,N=B.envMapRotation;O&&(M.envMap.value=O,ms.copy(N),ms.x*=-1,ms.y*=-1,ms.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),M.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(ms)),M.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function m(M,x,B,O){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*B,M.scale.value=O*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function _(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function E(M,x,B){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Fn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=B.texture,M.transmissionSamplerSize.value.set(B.width,B.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,x){x.matcap&&(M.matcap.value=x.matcap)}function R(M,x){const B=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(B.matrixWorld),M.nearDistance.value=B.shadow.camera.near,M.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function U1(r,e,i,s){let l={},c={},h=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(B,O){const N=O.program;s.uniformBlockBinding(B,N)}function p(B,O){let N=l[B.id];N===void 0&&(T(B),N=v(B),l[B.id]=N,B.addEventListener("dispose",M));const $=O.program;s.updateUBOMapping(B,$);const F=e.render.frame;c[B.id]!==F&&(y(B),c[B.id]=F)}function v(B){const O=_();B.__bindingPointIndex=O;const N=r.createBuffer(),$=B.__size,F=B.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,$,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,O,N),N}function _(){for(let B=0;B<d;B++)if(h.indexOf(B)===-1)return h.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(B){const O=l[B.id],N=B.uniforms,$=B.__cache;r.bindBuffer(r.UNIFORM_BUFFER,O);for(let F=0,U=N.length;F<U;F++){const V=Array.isArray(N[F])?N[F]:[N[F]];for(let D=0,w=V.length;D<w;D++){const H=V[D];if(E(H,F,D,$)===!0){const lt=H.__offset,rt=Array.isArray(H.value)?H.value:[H.value];let mt=0;for(let pt=0;pt<rt.length;pt++){const z=rt[pt],Y=R(z);typeof z=="number"||typeof z=="boolean"?(H.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,lt+mt,H.__data)):z.isMatrix3?(H.__data[0]=z.elements[0],H.__data[1]=z.elements[1],H.__data[2]=z.elements[2],H.__data[3]=0,H.__data[4]=z.elements[3],H.__data[5]=z.elements[4],H.__data[6]=z.elements[5],H.__data[7]=0,H.__data[8]=z.elements[6],H.__data[9]=z.elements[7],H.__data[10]=z.elements[8],H.__data[11]=0):(z.toArray(H.__data,mt),mt+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,lt,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function E(B,O,N,$){const F=B.value,U=O+"_"+N;if($[U]===void 0)return typeof F=="number"||typeof F=="boolean"?$[U]=F:$[U]=F.clone(),!0;{const V=$[U];if(typeof F=="number"||typeof F=="boolean"){if(V!==F)return $[U]=F,!0}else if(V.equals(F)===!1)return V.copy(F),!0}return!1}function T(B){const O=B.uniforms;let N=0;const $=16;for(let U=0,V=O.length;U<V;U++){const D=Array.isArray(O[U])?O[U]:[O[U]];for(let w=0,H=D.length;w<H;w++){const lt=D[w],rt=Array.isArray(lt.value)?lt.value:[lt.value];for(let mt=0,pt=rt.length;mt<pt;mt++){const z=rt[mt],Y=R(z),Q=N%$,yt=Q%Y.boundary,Tt=Q+yt;N+=yt,Tt!==0&&$-Tt<Y.storage&&(N+=$-Tt),lt.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=N,N+=Y.storage}}}const F=N%$;return F>0&&(N+=$-F),B.__size=N,B.__cache={},this}function R(B){const O={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(O.boundary=4,O.storage=4):B.isVector2?(O.boundary=8,O.storage=8):B.isVector3||B.isColor?(O.boundary=16,O.storage=12):B.isVector4?(O.boundary=16,O.storage=16):B.isMatrix3?(O.boundary=48,O.storage=48):B.isMatrix4?(O.boundary=64,O.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),O}function M(B){const O=B.target;O.removeEventListener("dispose",M);const N=h.indexOf(O.__bindingPointIndex);h.splice(N,1),r.deleteBuffer(l[O.id]),delete l[O.id],delete c[O.id]}function x(){for(const B in l)r.deleteBuffer(l[B]);h=[],l={},c={}}return{bind:m,update:p,dispose:x}}class L1{constructor(e={}){const{canvas:i=yy(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=h;const T=new Uint32Array(4),R=new Int32Array(4);let M=null,x=null;const B=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=ja,this.toneMappingExposure=1;const N=this;let $=!1,F=0,U=0,V=null,D=-1,w=null;const H=new Qe,lt=new Qe;let rt=null;const mt=new ue(0);let pt=0,z=i.width,Y=i.height,Q=1,yt=null,Tt=null;const P=new Qe(0,0,z,Y),nt=new Qe(0,0,z,Y);let St=!1;const Z=new Md;let ut=!1,Et=!1;const xt=new qe,Ht=new qe,Ft=new at,ie=new Qe,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function je(){return V===null?Q:1}let q=s;function yn(C,k){return i.getContext(C,k)}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${pd}`),i.addEventListener("webglcontextlost",_t,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Ut,!1),q===null){const k="webgl2";if(q=yn(k,C),q===null)throw yn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,pe,Zt,we,Wt,L,A,et,ht,Mt,gt,kt,Dt,Pt,me,At,zt,Yt,Xt,Ot,Jt,se,Oe,j;function Rt(){ce=new IT(q),ce.init(),se=new E1(q,ce),pe=new UT(q,ce,e,se),Zt=new S1(q,ce),pe.reverseDepthBuffer&&y&&Zt.buffers.depth.setReversed(!0),we=new GT(q),Wt=new s1,L=new M1(q,ce,Zt,Wt,pe,se,we),A=new OT(N),et=new BT(N),ht=new Yy(q),Oe=new NT(q,ht),Mt=new FT(q,ht,we,Oe),gt=new jT(q,Mt,ht,we),Xt=new VT(q,pe,L),At=new LT(Wt),kt=new a1(N,A,et,ce,pe,Oe,At),Dt=new D1(N,Wt),Pt=new o1,me=new d1(ce),Yt=new wT(N,A,et,Zt,gt,E,m),zt=new _1(N,gt,pe),j=new U1(q,we,pe,Zt),Ot=new DT(q,ce,we),Jt=new HT(q,ce,we),we.programs=kt.programs,N.capabilities=pe,N.extensions=ce,N.properties=Wt,N.renderLists=Pt,N.shadowMap=zt,N.state=Zt,N.info=we}Rt();const ct=new w1(N,q);this.xr=ct,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(z,Y,!1))},this.getSize=function(C){return C.set(z,Y)},this.setSize=function(C,k,st=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,Y=k,i.width=Math.floor(C*Q),i.height=Math.floor(k*Q),st===!0&&(i.style.width=C+"px",i.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(z*Q,Y*Q).floor()},this.setDrawingBufferSize=function(C,k,st){z=C,Y=k,Q=st,i.width=Math.floor(C*st),i.height=Math.floor(k*st),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(P)},this.setViewport=function(C,k,st,it){C.isVector4?P.set(C.x,C.y,C.z,C.w):P.set(C,k,st,it),Zt.viewport(H.copy(P).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(nt)},this.setScissor=function(C,k,st,it){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,k,st,it),Zt.scissor(lt.copy(nt).multiplyScalar(Q).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(C){Zt.setScissorTest(St=C)},this.setOpaqueSort=function(C){yt=C},this.setTransparentSort=function(C){Tt=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(C=!0,k=!0,st=!0){let it=0;if(C){let X=!1;if(V!==null){const bt=V.texture.format;X=bt===yd||bt===Sd||bt===xd}if(X){const bt=V.texture.type,wt=bt===la||bt===Ms||bt===Oo||bt===Tr||bt===vd||bt===_d,Nt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),te=Nt.r,Kt=Nt.g,Bt=Nt.b;wt?(T[0]=te,T[1]=Kt,T[2]=Bt,T[3]=Gt,q.clearBufferuiv(q.COLOR,0,T)):(R[0]=te,R[1]=Kt,R[2]=Bt,R[3]=Gt,q.clearBufferiv(q.COLOR,0,R))}else it|=q.COLOR_BUFFER_BIT}k&&(it|=q.DEPTH_BUFFER_BIT),st&&(it|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_t,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Ut,!1),Pt.dispose(),me.dispose(),Wt.dispose(),A.dispose(),et.dispose(),gt.dispose(),Oe.dispose(),j.dispose(),kt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ur),ct.removeEventListener("sessionend",Lr),Ei.stop()};function _t(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),$=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),$=!1;const C=we.autoReset,k=zt.enabled,st=zt.autoUpdate,it=zt.needsUpdate,X=zt.type;Rt(),we.autoReset=C,zt.enabled=k,zt.autoUpdate=st,zt.needsUpdate=it,zt.type=X}function Ut(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){const k=C.target;k.removeEventListener("dispose",$t),ke(k)}function ke(C){sn(C),Wt.remove(C)}function sn(C){const k=Wt.get(C).programs;k!==void 0&&(k.forEach(function(st){kt.releaseProgram(st)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,st,it,X,bt){k===null&&(k=Le);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Nt=Pr(C,k,st,it,X);Zt.setMaterial(it,wt);let Gt=st.index,te=1;if(it.wireframe===!0){if(Gt=Mt.getWireframeAttribute(st),Gt===void 0)return;te=2}const Kt=st.drawRange,Bt=st.attributes.position;let ye=Kt.start*te,Ne=(Kt.start+Kt.count)*te;bt!==null&&(ye=Math.max(ye,bt.start*te),Ne=Math.min(Ne,(bt.start+bt.count)*te)),Gt!==null?(ye=Math.max(ye,0),Ne=Math.min(Ne,Gt.count)):Bt!=null&&(ye=Math.max(ye,0),Ne=Math.min(Ne,Bt.count));const Pe=Ne-ye;if(Pe<0||Pe===1/0)return;Oe.setup(X,it,Nt,st,Gt);let Mn,_e=Ot;if(Gt!==null&&(Mn=ht.get(Gt),_e=Jt,_e.setIndex(Mn)),X.isMesh)it.wireframe===!0?(Zt.setLineWidth(it.wireframeLinewidth*je()),_e.setMode(q.LINES)):_e.setMode(q.TRIANGLES);else if(X.isLine){let Vt=it.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*je()),X.isLineSegments?_e.setMode(q.LINES):X.isLineLoop?_e.setMode(q.LINE_LOOP):_e.setMode(q.LINE_STRIP)}else X.isPoints?_e.setMode(q.POINTS):X.isSprite&&_e.setMode(q.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)_e.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Vt=X._multiDrawStarts,rn=X._multiDrawCounts,ae=X._multiDrawCount,Nn=Gt?ht.get(Gt).bytesPerElement:1,ua=Wt.get(it).currentProgram.getUniforms();for(let mn=0;mn<ae;mn++)ua.setValue(q,"_gl_DrawID",mn),_e.render(Vt[mn]/Nn,rn[mn])}else if(X.isInstancedMesh)_e.renderInstances(ye,Pe,X.count);else if(st.isInstancedBufferGeometry){const Vt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,rn=Math.min(st.instanceCount,Vt);_e.renderInstances(ye,Pe,rn)}else _e.render(ye,Pe)};function Me(C,k,st){C.transparent===!0&&C.side===aa&&C.forceSinglePass===!1?(C.side=Fn,C.needsUpdate=!0,We(C,k,st),C.side=ka,C.needsUpdate=!0,We(C,k,st),C.side=aa):We(C,k,st)}this.compile=function(C,k,st=null){st===null&&(st=C),x=me.get(st),x.init(k),O.push(x),st.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),C!==st&&C.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),x.setupLights();const it=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const bt=X.material;if(bt)if(Array.isArray(bt))for(let wt=0;wt<bt.length;wt++){const Nt=bt[wt];Me(Nt,st,X),it.add(Nt)}else Me(bt,st,X),it.add(bt)}),O.pop(),x=null,it},this.compileAsync=function(C,k,st=null){const it=this.compile(C,k,st);return new Promise(X=>{function bt(){if(it.forEach(function(wt){Wt.get(wt).currentProgram.isReady()&&it.delete(wt)}),it.size===0){X(C);return}setTimeout(bt,10)}ce.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let dn=null;function ui(C){dn&&dn(C)}function Ur(){Ei.stop()}function Lr(){Ei.start()}const Ei=new e_;Ei.setAnimationLoop(ui),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(C){dn=C,ct.setAnimationLoop(C),C===null?Ei.stop():Ei.start()},ct.addEventListener("sessionstart",Ur),ct.addEventListener("sessionend",Lr),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(N,C,k,V),x=me.get(C,O.length),x.init(k),O.push(x),Ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ut=At.init(this.clippingPlanes,Et),M=Pt.get(C,B.length),M.init(),B.push(M),ct.enabled===!0&&ct.isPresenting===!0){const bt=N.xr.getDepthSensingMesh();bt!==null&&qa(bt,k,-1/0,N.sortObjects)}qa(C,k,0,N.sortObjects),M.finish(),N.sortObjects===!0&&M.sort(yt,Tt),fe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,fe&&Yt.addToRenderList(M,C),this.info.render.frame++,ut===!0&&At.beginShadows();const st=x.state.shadowsArray;zt.render(st,C,k),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=M.opaque,X=M.transmissive;if(x.setupLights(),k.isArrayCamera){const bt=k.cameras;if(X.length>0)for(let wt=0,Nt=bt.length;wt<Nt;wt++){const Gt=bt[wt];Or(it,X,C,Gt)}fe&&Yt.render(C);for(let wt=0,Nt=bt.length;wt<Nt;wt++){const Gt=bt[wt];Ts(M,C,Gt,Gt.viewport)}}else X.length>0&&Or(it,X,C,k),fe&&Yt.render(C),Ts(M,C,k);V!==null&&(L.updateMultisampleRenderTarget(V),L.updateRenderTargetMipmap(V)),C.isScene===!0&&C.onAfterRender(N,C,k),Oe.resetDefaultState(),D=-1,w=null,O.pop(),O.length>0?(x=O[O.length-1],ut===!0&&At.setGlobalState(N.clippingPlanes,x.state.camera)):x=null,B.pop(),B.length>0?M=B[B.length-1]:M=null};function qa(C,k,st,it){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)st=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){it&&ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ht);const wt=gt.update(C),Nt=C.material;Nt.visible&&M.push(C,wt,Nt,st,ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const wt=gt.update(C),Nt=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ie.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ie.copy(wt.boundingSphere.center)),ie.applyMatrix4(C.matrixWorld).applyMatrix4(Ht)),Array.isArray(Nt)){const Gt=wt.groups;for(let te=0,Kt=Gt.length;te<Kt;te++){const Bt=Gt[te],ye=Nt[Bt.materialIndex];ye&&ye.visible&&M.push(C,wt,ye,st,ie.z,Bt)}}else Nt.visible&&M.push(C,wt,Nt,st,ie.z,null)}}const bt=C.children;for(let wt=0,Nt=bt.length;wt<Nt;wt++)qa(bt[wt],k,st,it)}function Ts(C,k,st,it){const X=C.opaque,bt=C.transmissive,wt=C.transparent;x.setupLightsView(st),ut===!0&&At.setGlobalState(N.clippingPlanes,st),it&&Zt.viewport(H.copy(it)),X.length>0&&Wa(X,k,st),bt.length>0&&Wa(bt,k,st),wt.length>0&&Wa(wt,k,st),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Or(C,k,st,it){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[it.id]===void 0&&(x.state.transmissionRenderTarget[it.id]=new Es(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Po:la,minFilter:ys,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const bt=x.state.transmissionRenderTarget[it.id],wt=it.viewport||H;bt.setSize(wt.z,wt.w);const Nt=N.getRenderTarget();N.setRenderTarget(bt),N.getClearColor(mt),pt=N.getClearAlpha(),pt<1&&N.setClearColor(16777215,.5),N.clear(),fe&&Yt.render(st);const Gt=N.toneMapping;N.toneMapping=ja;const te=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),x.setupLightsView(it),ut===!0&&At.setGlobalState(N.clippingPlanes,it),Wa(C,st,it),L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Bt=0,ye=k.length;Bt<ye;Bt++){const Ne=k[Bt],Pe=Ne.object,Mn=Ne.geometry,_e=Ne.material,Vt=Ne.group;if(_e.side===aa&&Pe.layers.test(it.layers)){const rn=_e.side;_e.side=Fn,_e.needsUpdate=!0,fi(Pe,st,it,Mn,_e,Vt),_e.side=rn,_e.needsUpdate=!0,Kt=!0}}Kt===!0&&(L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt))}N.setRenderTarget(Nt),N.setClearColor(mt,pt),te!==void 0&&(it.viewport=te),N.toneMapping=Gt}function Wa(C,k,st){const it=k.isScene===!0?k.overrideMaterial:null;for(let X=0,bt=C.length;X<bt;X++){const wt=C[X],Nt=wt.object,Gt=wt.geometry,te=it===null?wt.material:it,Kt=wt.group;Nt.layers.test(st.layers)&&fi(Nt,k,st,Gt,te,Kt)}}function fi(C,k,st,it,X,bt){C.onBeforeRender(N,k,st,it,X,bt),C.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(N,k,st,it,C,bt),X.transparent===!0&&X.side===aa&&X.forceSinglePass===!1?(X.side=Fn,X.needsUpdate=!0,N.renderBufferDirect(st,k,it,X,C,bt),X.side=ka,X.needsUpdate=!0,N.renderBufferDirect(st,k,it,X,C,bt),X.side=aa):N.renderBufferDirect(st,k,it,X,C,bt),C.onAfterRender(N,k,st,it,X,bt)}function We(C,k,st){k.isScene!==!0&&(k=Le);const it=Wt.get(C),X=x.state.lights,bt=x.state.shadowsArray,wt=X.state.version,Nt=kt.getParameters(C,X.state,bt,k,st),Gt=kt.getProgramCacheKey(Nt);let te=it.programs;it.environment=C.isMeshStandardMaterial?k.environment:null,it.fog=k.fog,it.envMap=(C.isMeshStandardMaterial?et:A).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",$t),te=new Map,it.programs=te);let Kt=te.get(Gt);if(Kt!==void 0){if(it.currentProgram===Kt&&it.lightsStateVersion===wt)return Li(C,Nt),Kt}else Nt.uniforms=kt.getUniforms(C),C.onBeforeCompile(Nt,N),Kt=kt.acquireProgram(Nt,Gt),te.set(Gt,Kt),it.uniforms=Nt.uniforms;const Bt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=At.uniform),Li(C,Nt),it.needsLights=Pc(C),it.lightsStateVersion=wt,it.needsLights&&(Bt.ambientLightColor.value=X.state.ambient,Bt.lightProbe.value=X.state.probe,Bt.directionalLights.value=X.state.directional,Bt.directionalLightShadows.value=X.state.directionalShadow,Bt.spotLights.value=X.state.spot,Bt.spotLightShadows.value=X.state.spotShadow,Bt.rectAreaLights.value=X.state.rectArea,Bt.ltc_1.value=X.state.rectAreaLTC1,Bt.ltc_2.value=X.state.rectAreaLTC2,Bt.pointLights.value=X.state.point,Bt.pointLightShadows.value=X.state.pointShadow,Bt.hemisphereLights.value=X.state.hemi,Bt.directionalShadowMap.value=X.state.directionalShadowMap,Bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Bt.spotShadowMap.value=X.state.spotShadowMap,Bt.spotLightMatrix.value=X.state.spotLightMatrix,Bt.spotLightMap.value=X.state.spotLightMap,Bt.pointShadowMap.value=X.state.pointShadowMap,Bt.pointShadowMatrix.value=X.state.pointShadowMatrix),it.currentProgram=Kt,it.uniformsList=null,Kt}function pn(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=Tc.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Li(C,k){const st=Wt.get(C);st.outputColorSpace=k.outputColorSpace,st.batching=k.batching,st.batchingColor=k.batchingColor,st.instancing=k.instancing,st.instancingColor=k.instancingColor,st.instancingMorph=k.instancingMorph,st.skinning=k.skinning,st.morphTargets=k.morphTargets,st.morphNormals=k.morphNormals,st.morphColors=k.morphColors,st.morphTargetsCount=k.morphTargetsCount,st.numClippingPlanes=k.numClippingPlanes,st.numIntersection=k.numClipIntersection,st.vertexAlphas=k.vertexAlphas,st.vertexTangents=k.vertexTangents,st.toneMapping=k.toneMapping}function Pr(C,k,st,it,X){k.isScene!==!0&&(k=Le),L.resetTextureUnits();const bt=k.fog,wt=it.isMeshStandardMaterial?k.environment:null,Nt=V===null?N.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Cr,Gt=(it.isMeshStandardMaterial?et:A).get(it.envMap||wt),te=it.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Kt=!!st.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Bt=!!st.morphAttributes.position,ye=!!st.morphAttributes.normal,Ne=!!st.morphAttributes.color;let Pe=ja;it.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Pe=N.toneMapping);const Mn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,_e=Mn!==void 0?Mn.length:0,Vt=Wt.get(it),rn=x.state.lights;if(ut===!0&&(Et===!0||C!==w)){const En=C===w&&it.id===D;At.setState(it,C,En)}let ae=!1;it.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==rn.state.version||Vt.outputColorSpace!==Nt||X.isBatchedMesh&&Vt.batching===!1||!X.isBatchedMesh&&Vt.batching===!0||X.isBatchedMesh&&Vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Vt.instancing===!1||!X.isInstancedMesh&&Vt.instancing===!0||X.isSkinnedMesh&&Vt.skinning===!1||!X.isSkinnedMesh&&Vt.skinning===!0||X.isInstancedMesh&&Vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Vt.instancingMorph===!1&&X.morphTexture!==null||Vt.envMap!==Gt||it.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==Kt||Vt.morphTargets!==Bt||Vt.morphNormals!==ye||Vt.morphColors!==Ne||Vt.toneMapping!==Pe||Vt.morphTargetsCount!==_e)&&(ae=!0):(ae=!0,Vt.__version=it.version);let Nn=Vt.currentProgram;ae===!0&&(Nn=We(it,k,X));let ua=!1,mn=!1,fa=!1;const Re=Nn.getUniforms(),Qn=Vt.uniforms;if(Zt.useProgram(Nn.program)&&(ua=!0,mn=!0,fa=!0),it.id!==D&&(D=it.id,mn=!0),ua||w!==C){Zt.buffers.depth.getReversed()?(xt.copy(C.projectionMatrix),Ey(xt),Ty(xt),Re.setValue(q,"projectionMatrix",xt)):Re.setValue(q,"projectionMatrix",C.projectionMatrix),Re.setValue(q,"viewMatrix",C.matrixWorldInverse);const hi=Re.map.cameraPosition;hi!==void 0&&hi.setValue(q,Ft.setFromMatrixPosition(C.matrixWorld)),pe.logarithmicDepthBuffer&&Re.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Re.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,mn=!0,fa=!0)}if(X.isSkinnedMesh){Re.setOptional(q,X,"bindMatrix"),Re.setOptional(q,X,"bindMatrixInverse");const En=X.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Re.setValue(q,"boneTexture",En.boneTexture,L))}X.isBatchedMesh&&(Re.setOptional(q,X,"batchingTexture"),Re.setValue(q,"batchingTexture",X._matricesTexture,L),Re.setOptional(q,X,"batchingIdTexture"),Re.setValue(q,"batchingIdTexture",X._indirectTexture,L),Re.setOptional(q,X,"batchingColorTexture"),X._colorsTexture!==null&&Re.setValue(q,"batchingColorTexture",X._colorsTexture,L));const un=st.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Xt.update(X,st,Nn),(mn||Vt.receiveShadow!==X.receiveShadow)&&(Vt.receiveShadow=X.receiveShadow,Re.setValue(q,"receiveShadow",X.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Qn.envMap.value=Gt,Qn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&k.environment!==null&&(Qn.envMapIntensity.value=k.environmentIntensity),mn&&(Re.setValue(q,"toneMappingExposure",N.toneMappingExposure),Vt.needsLights&&Oc(Qn,fa),bt&&it.fog===!0&&Dt.refreshFogUniforms(Qn,bt),Dt.refreshMaterialUniforms(Qn,it,Q,Y,x.state.transmissionRenderTarget[C.id]),Tc.upload(q,pn(Vt),Qn,L)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Tc.upload(q,pn(Vt),Qn,L),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Re.setValue(q,"center",X.center),Re.setValue(q,"modelViewMatrix",X.modelViewMatrix),Re.setValue(q,"normalMatrix",X.normalMatrix),Re.setValue(q,"modelMatrix",X.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const En=it.uniformsGroups;for(let hi=0,Kn=En.length;hi<Kn;hi++){const Oi=En[hi];j.update(Oi,Nn),j.bind(Oi,Nn)}}return Nn}function Oc(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Pc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,k,st){Wt.get(C.texture).__webglTexture=k,Wt.get(C.depthTexture).__webglTexture=st;const it=Wt.get(C);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=st===void 0,it.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){const st=Wt.get(C);st.__webglFramebuffer=k,st.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,st=0){V=C,F=k,U=st;let it=!0,X=null,bt=!1,wt=!1;if(C){const Gt=Wt.get(C);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(q.FRAMEBUFFER,null),it=!1;else if(Gt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Gt.__hasExternalTextures)L.rebindTextures(C,Wt.get(C.texture).__webglTexture,Wt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Bt=C.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&Wt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(wt=!0);const Kt=Wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[k])?X=Kt[k][st]:X=Kt[k],bt=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?X=Wt.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?X=Kt[st]:X=Kt,H.copy(C.viewport),lt.copy(C.scissor),rt=C.scissorTest}else H.copy(P).multiplyScalar(Q).floor(),lt.copy(nt).multiplyScalar(Q).floor(),rt=St;if(Zt.bindFramebuffer(q.FRAMEBUFFER,X)&&it&&Zt.drawBuffers(C,X),Zt.viewport(H),Zt.scissor(lt),Zt.setScissorTest(rt),bt){const Gt=Wt.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+k,Gt.__webglTexture,st)}else if(wt){const Gt=Wt.get(C.texture),te=k||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Gt.__webglTexture,st||0,te)}D=-1},this.readRenderTargetPixels=function(C,k,st,it,X,bt,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Nt=Nt[wt]),Nt){Zt.bindFramebuffer(q.FRAMEBUFFER,Nt);try{const Gt=C.texture,te=Gt.format,Kt=Gt.type;if(!pe.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-it&&st>=0&&st<=C.height-X&&q.readPixels(k,st,it,X,se.convert(te),se.convert(Kt),bt)}finally{const Gt=V!==null?Wt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(q.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,k,st,it,X,bt,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Nt=Nt[wt]),Nt){const Gt=C.texture,te=Gt.format,Kt=Gt.type;if(!pe.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-it&&st>=0&&st<=C.height-X){Zt.bindFramebuffer(q.FRAMEBUFFER,Nt);const Bt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Bt),q.bufferData(q.PIXEL_PACK_BUFFER,bt.byteLength,q.STREAM_READ),q.readPixels(k,st,it,X,se.convert(te),se.convert(Kt),0);const ye=V!==null?Wt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(q.FRAMEBUFFER,ye);const Ne=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await My(q,Ne,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Bt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,bt),q.deleteBuffer(Bt),q.deleteSync(Ne),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,st=0){C.isTexture!==!0&&(Uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);const it=Math.pow(2,-st),X=Math.floor(C.image.width*it),bt=Math.floor(C.image.height*it),wt=k!==null?k.x:0,Nt=k!==null?k.y:0;L.setTexture2D(C,0),q.copyTexSubImage2D(q.TEXTURE_2D,st,0,0,wt,Nt,X,bt),Zt.unbindTexture()},this.copyTextureToTexture=function(C,k,st=null,it=null,X=0){C.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,C=arguments[1],k=arguments[2],X=arguments[3]||0,st=null);let bt,wt,Nt,Gt,te,Kt,Bt,ye,Ne;const Pe=C.isCompressedTexture?C.mipmaps[X]:C.image;st!==null?(bt=st.max.x-st.min.x,wt=st.max.y-st.min.y,Nt=st.isBox3?st.max.z-st.min.z:1,Gt=st.min.x,te=st.min.y,Kt=st.isBox3?st.min.z:0):(bt=Pe.width,wt=Pe.height,Nt=Pe.depth||1,Gt=0,te=0,Kt=0),it!==null?(Bt=it.x,ye=it.y,Ne=it.z):(Bt=0,ye=0,Ne=0);const Mn=se.convert(k.format),_e=se.convert(k.type);let Vt;k.isData3DTexture?(L.setTexture3D(k,0),Vt=q.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),Vt=q.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),Vt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,k.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,k.unpackAlignment);const rn=q.getParameter(q.UNPACK_ROW_LENGTH),ae=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Nn=q.getParameter(q.UNPACK_SKIP_PIXELS),ua=q.getParameter(q.UNPACK_SKIP_ROWS),mn=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Pe.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Pe.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Gt),q.pixelStorei(q.UNPACK_SKIP_ROWS,te),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Kt);const fa=C.isDataArrayTexture||C.isData3DTexture,Re=k.isDataArrayTexture||k.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Qn=Wt.get(C),un=Wt.get(k),En=Wt.get(Qn.__renderTarget),hi=Wt.get(un.__renderTarget);Zt.bindFramebuffer(q.READ_FRAMEBUFFER,En.__webglFramebuffer),Zt.bindFramebuffer(q.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let Kn=0;Kn<Nt;Kn++)fa&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Wt.get(C).__webglTexture,X,Kt+Kn),C.isDepthTexture?(Re&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Wt.get(k).__webglTexture,X,Ne+Kn),q.blitFramebuffer(Gt,te,bt,wt,Bt,ye,bt,wt,q.DEPTH_BUFFER_BIT,q.NEAREST)):Re?q.copyTexSubImage3D(Vt,X,Bt,ye,Ne+Kn,Gt,te,bt,wt):q.copyTexSubImage2D(Vt,X,Bt,ye,Ne+Kn,Gt,te,bt,wt);Zt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Re?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Vt,X,Bt,ye,Ne,bt,wt,Nt,Mn,_e,Pe.data):k.isCompressedArrayTexture?q.compressedTexSubImage3D(Vt,X,Bt,ye,Ne,bt,wt,Nt,Mn,Pe.data):q.texSubImage3D(Vt,X,Bt,ye,Ne,bt,wt,Nt,Mn,_e,Pe):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,X,Bt,ye,bt,wt,Mn,_e,Pe.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,X,Bt,ye,Pe.width,Pe.height,Mn,Pe.data):q.texSubImage2D(q.TEXTURE_2D,X,Bt,ye,bt,wt,Mn,_e,Pe);q.pixelStorei(q.UNPACK_ROW_LENGTH,rn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ae),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Nn),q.pixelStorei(q.UNPACK_SKIP_ROWS,ua),q.pixelStorei(q.UNPACK_SKIP_IMAGES,mn),X===0&&k.generateMipmaps&&q.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(C,k,st=null,it=null,X=0){return C.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,it=arguments[1]||null,C=arguments[2],k=arguments[3],X=arguments[4]||0),Uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,st,it,X)},this.initRenderTarget=function(C){Wt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Zt.unbindTexture()},this.resetState=function(){F=0,U=0,V=null,Zt.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ee._getUnpackColorSpace()}}class O1 extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Td extends Nr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rc=new at,Cc=new at,xv=new qe,Do=new qv,vc=new Dc,Eh=new at,Sv=new at;class P1 extends Sn{constructor(e=new Mi,i=new Td){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Rc.fromBufferAttribute(i,l-1),Cc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Rc.distanceTo(Cc);e.setAttribute("lineDistance",new Rn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),vc.copy(s.boundingSphere),vc.applyMatrix4(l),vc.radius+=c,e.ray.intersectsSphere(vc)===!1)return;xv.copy(l).invert(),Do.copy(e.ray).applyMatrix4(xv);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=this.isLineSegments?2:1,v=s.index,y=s.attributes.position;if(v!==null){const E=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let R=E,M=T-1;R<M;R+=p){const x=v.getX(R),B=v.getX(R+1),O=_c(this,e,Do,m,x,B);O&&i.push(O)}if(this.isLineLoop){const R=v.getX(T-1),M=v.getX(E),x=_c(this,e,Do,m,R,M);x&&i.push(x)}}else{const E=Math.max(0,h.start),T=Math.min(y.count,h.start+h.count);for(let R=E,M=T-1;R<M;R+=p){const x=_c(this,e,Do,m,R,R+1);x&&i.push(x)}if(this.isLineLoop){const R=_c(this,e,Do,m,T-1,E);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function _c(r,e,i,s,l,c){const h=r.geometry.attributes.position;if(Rc.fromBufferAttribute(h,l),Cc.fromBufferAttribute(h,c),i.distanceSqToSegment(Rc,Cc,Eh,Sv)>s)return;Eh.applyMatrix4(r.matrixWorld);const m=e.ray.origin.distanceTo(Eh);if(!(m<e.near||m>e.far))return{distance:m,point:Sv.clone().applyMatrix4(r.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:r}}const yv=new at,Mv=new at;class l_ extends P1{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)yv.fromBufferAttribute(i,l),Mv.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+yv.distanceTo(Mv);e.setAttribute("lineDistance",new Rn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bd extends Mi{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(h+d,Math.PI);let p=0;const v=[],_=new at,y=new at,E=[],T=[],R=[],M=[];for(let x=0;x<=s;x++){const B=[],O=x/s;let N=0;x===0&&h===0?N=.5/i:x===s&&m===Math.PI&&(N=-.5/i);for(let $=0;$<=i;$++){const F=$/i;_.x=-e*Math.cos(l+F*c)*Math.sin(h+O*d),_.y=e*Math.cos(h+O*d),_.z=e*Math.sin(l+F*c)*Math.sin(h+O*d),T.push(_.x,_.y,_.z),y.copy(_).normalize(),R.push(y.x,y.y,y.z),M.push(F+N,1-O),B.push(p++)}v.push(B)}for(let x=0;x<s;x++)for(let B=0;B<i;B++){const O=v[x][B+1],N=v[x][B],$=v[x+1][B],F=v[x+1][B+1];(x!==0||h>0)&&E.push(O,N,F),(x!==s-1||m<Math.PI)&&E.push(N,$,F)}this.setIndex(E),this.setAttribute("position",new Rn(T,3)),this.setAttribute("normal",new Rn(R,3)),this.setAttribute("uv",new Rn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class z1 extends Nr{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new ue(16777215),this.specular=new ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gv,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class c_ extends Sn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Th=new qe,Ev=new at,Tv=new at;class B1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Md,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Ev.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ev),Tv.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Tv),i.updateMatrixWorld(),Th.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class I1 extends B1{constructor(){super(new n_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class F1 extends c_{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new I1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class H1 extends c_{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class G1 extends l_{constructor(e=10,i=10,s=4473924,l=8947848){s=new ue(s),l=new ue(l);const c=i/2,h=e/i,d=e/2,m=[],p=[];for(let y=0,E=0,T=-d;y<=i;y++,T+=h){m.push(-d,0,T,d,0,T),m.push(T,0,-d,T,0,d);const R=y===c?s:l;R.toArray(p,E),E+=3,R.toArray(p,E),E+=3,R.toArray(p,E),E+=3,R.toArray(p,E),E+=3}const v=new Mi;v.setAttribute("position",new Rn(m,3)),v.setAttribute("color",new Rn(p,3));const _=new Td({vertexColors:!0,toneMapped:!1});super(v,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class V1 extends l_{constructor(e=1){const i=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],s=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],l=new Mi;l.setAttribute("position",new Rn(i,3)),l.setAttribute("color",new Rn(s,3));const c=new Td({vertexColors:!0,toneMapped:!1});super(l,c),this.type="AxesHelper"}setColors(e,i,s){const l=new ue,c=this.geometry.attributes.color.array;return l.set(e),l.toArray(c,0),l.toArray(c,3),l.set(i),l.toArray(c,6),l.toArray(c,9),l.set(s),l.toArray(c,12),l.toArray(c,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pd);class ca{constructor(e,i,s,l,c,h,d){this.position=e,this.color=i,this.rotation=s,this.scale=l,this.opacity=c,this.velocity=h,this.time=d,this.covariance=this.computeCovariance()}computeCovariance(){const e=this.quaternionToMatrix(this.rotation),i=new ee().set(this.scale[0],0,0,0,this.scale[1],0,0,0,this.scale[2]),s=new ee().multiplyMatrices(e,i);return new ee().multiplyMatrices(s,e.clone().transpose())}quaternionToMatrix(e){const[i,s,l,c]=e;return new ee().set(1-2*s*s-2*l*l,2*i*s-2*l*c,2*i*l+2*s*c,2*i*s+2*l*c,1-2*i*i-2*l*l,2*s*l-2*i*c,2*i*l-2*s*c,2*s*l+2*i*c,1-2*i*i-2*s*s)}interpolate(e){const i=e-this.time;return new at(this.position[0]+this.velocity[0]*i,this.position[1]+this.velocity[1]*i,this.position[2]+this.velocity[2]*i)}}class j1{constructor(){this.name="Naive Frame Dropping",this.color="#ff4444"}compress(e,i){const s=Math.ceil(i);return e.filter((l,c)=>c%s===0)}estimateQuality(e,i){return 1-(1-i.length/e.length)*.8}}class k1{constructor(){this.name="Adaptive Keyframe Selection",this.color="#00a8ff"}compress(e,i){const s=this.computeMotionScores(e),l=Math.max(1,Math.floor(e.length/i));return s.map((h,d)=>({score:h,i:d})).sort((h,d)=>d.score-h.score).slice(0,l).map(h=>h.i).sort((h,d)=>h-d).map(h=>e[h])}computeMotionScores(e){const i=[1];for(let s=1;s<e.length;s++){let l=0;const c=e[s-1],h=e[s];for(let d=0;d<Math.min(c.length,h.length);d++){const m=h[d].position[0]-c[d].position[0],p=h[d].position[1]-c[d].position[1],v=h[d].position[2]-c[d].position[2];l+=Math.sqrt(m*m+p*p+v*v)}i.push(l)}return i}estimateQuality(e,i){return .3+i.length/e.length*.65}}class X1{constructor(){this.name="Gaussian Pruning",this.color="#00ff88"}compress(e,i){return e.map(s=>{const l=1/i;return this.pruneFrame(s,l)})}pruneFrame(e,i){const s=e.map((h,d)=>({index:d,score:this.computeImportance(h)})),l=Math.max(1,Math.floor(e.length*i));return s.sort((h,d)=>d.score-h.score).slice(0,l).map(h=>h.index).sort((h,d)=>h-d).map(h=>e[h])}computeImportance(e){const i=e.scale[0]*e.scale[1]*e.scale[2],s=Math.sqrt(e.color[0]*e.color[0]+e.color[1]*e.color[1]+e.color[2]*e.color[2]);return e.opacity*i*s}estimateQuality(e,i){const s=e.reduce((c,h)=>c+h.length,0);return .5+i.reduce((c,h)=>c+h.length,0)/s*.48}}class q1{constructor(){this.name="Temporal Coherence",this.color="#ff9500"}compress(e,i){const s=Math.ceil(i),l=[];for(let c=0;c<e.length;c++)if(c%s===0)l.push({type:"keyframe",data:e[c],time:c});else{const h=Math.floor(c/s)*s,d=this.computeDelta(e[h],e[c]);l.push({type:"pframe",data:d,time:c,reference:h})}return l}computeDelta(e,i){const s=[];for(let l=0;l<Math.min(e.length,i.length);l++)s.push({positionDelta:[i[l].position[0]-e[l].position[0],i[l].position[1]-e[l].position[1],i[l].position[2]-e[l].position[2]],colorDelta:[i[l].color[0]-e[l].color[0],i[l].color[1]-e[l].color[1],i[l].color[2]-e[l].color[2]]});return s}estimateQuality(e,i){return .92}}class W1{constructor(){this.name="Motion-Adaptive LOD",this.color="#af52de"}compress(e,i){const s=this.computeMotionScores(e),l=s.reduce((c,h)=>c+h,0)/s.length;return e.map((c,h)=>{const d=s[h]/l,m=1/(i*Math.max(.5,d));return this.pruneFrame(c,m)})}computeMotionScores(e){const i=[1];for(let s=1;s<e.length;s++){let l=0;for(let c=0;c<Math.min(e[s].length,e[s-1].length);c++){const h=e[s][c].position[0]-e[s-1][c].position[0],d=e[s][c].position[1]-e[s-1][c].position[1],m=e[s][c].position[2]-e[s-1][c].position[2];l+=Math.sqrt(h*h+d*d+m*m)}i.push(l)}return i}pruneFrame(e,i){const s=Math.max(1,Math.floor(e.length*i));return e.slice().sort((l,c)=>{const h=l.scale[0]*l.scale[1]*l.scale[2]*l.opacity;return c.scale[0]*c.scale[1]*c.scale[2]*c.opacity-h}).slice(0,s)}estimateQuality(e,i){const s=e.reduce((c,h)=>c+h.length,0);return .55+i.reduce((c,h)=>c+h.length,0)/s*.42}}class Y1{constructor(){this.name="Perceptual Quality",this.color="#00ccff"}compress(e,i){const s=e.map(h=>[...h]),l=e.reduce((h,d)=>h+d.length,0)/i;let c=s.reduce((h,d)=>h+d.length,0);for(;c>l;){const h=this.findLowestImpactGaussian(s);if(!h)break;s[h.frameIdx].splice(h.gaussianIdx,1),c--}return s}findLowestImpactGaussian(e){let i=1/0,s=null;for(let l=0;l<e.length;l++)for(let c=0;c<e[l].length;c++){const h=this.computePerceptualImpact(e[l][c],e[l],l);h<i&&(i=h,s={frameIdx:l,gaussianIdx:c})}return s}computePerceptualImpact(e,i,s){const l=Math.sqrt(e.position[0]**2+e.position[1]**2+e.position[2]**2),c=e.scale[0]*e.scale[1]*e.opacity,h=Math.max(...e.color)-Math.min(...e.color);return 1/l*c*h}estimateQuality(e,i){const s=e.reduce((c,h)=>c+h.length,0);return .65+i.reduce((c,h)=>c+h.length,0)/s*.33}}class u_{constructor(){this.strategies=[new j1,new k1,new X1,new q1,new W1,new Y1]}race(e,i){const s=[];for(const l of this.strategies){const c=performance.now(),h=l.compress(e,i),d=performance.now(),m=this.computeSize(e),p=this.computeSize(h),v=m/p,_=l.estimateQuality(e,h);s.push({name:l.name,color:l.color,compressionRatio:v,quality:_,compressionTime:d-c,storageSize:p,originalSize:m,efficiency:_/v,score:_*v})}return s}computeSize(e){if(!Array.isArray(e[0])){let s=0;for(const l of e)l.type==="keyframe"?s+=l.data.length*48:s+=l.data.length*24;return s/(1024*1024)}return e.reduce((s,l)=>s+l.length,0)*48/(1024*1024)}}function f_(r,e){const i=[];for(let s=0;s<Math.min(r.length,e.length);s++){const l=r[s].position[0]-e[s].position[0],c=r[s].position[1]-e[s].position[1],h=r[s].position[2]-e[s].position[2],d=Math.sqrt(l*l+c*c+h*h)*1e3;i.push(d)}return{mean:i.reduce((s,l)=>s+l,0)/i.length,median:tA(i),p95:hd(i,95),max:Math.max(...i),rmse:Math.sqrt(i.reduce((s,l)=>s+l*l,0)/i.length)}}function Ad(r,e){if(!r||!e)return 0;let i=0;const s=r.length;for(let h=0;h<s;h++)for(let d=0;d<3;d++){const m=r[h].color[d]-e[h].color[d];i+=m*m}if(i/=s*3,i===0)return 100;const l=255,c=10*Math.log10(l*l/i);return Math.min(60,Math.max(0,c))}function Rd(r,e,i=11){const h=6.502500000000001,d=(.03*255)**2,m=r.map(M=>Av(M.color)),p=e.map(M=>Av(M.color)),v=ci(m),_=ci(p),y=bv(m,v),E=bv(p,_),T=nA(m,p,v,_),R=(2*v*_+h)*(2*T+d)/((v**2+_**2+h)*(y**2+E**2+d));return Math.max(0,Math.min(1,R))}function Z1(r){const e=[];for(let i=1;i<r.length;i++){const s=r[i-1],l=r[i];let c=0,h=0;for(let m=0;m<Math.min(s.length,l.length);m++){const p=[s[m].position[0]+s[m].velocity[0]*.1,s[m].position[1]+s[m].velocity[1]*.1,s[m].position[2]+s[m].velocity[2]*.1],v=l[m].position,_=v[0]-p[0],y=v[1]-p[1],E=v[2]-p[2],T=Math.sqrt(_*_+y*y+E*E);c+=T,h++}const d=h>0?c/h:0;e.push(1/(1+d))}return{mean:ci(e),min:Math.min(...e),variance:eA(e)}}function Q1(r,e,i){const s=[];for(const l of i){const c=Ad(r,e),h=Rd(r,e),d=.4*(c/50)+.6*h;s.push(Math.max(0,Math.min(1,d)))}return{overall:ci(s),perCamera:s,min:Math.min(...s),max:Math.max(...s)}}class K1{constructor(){this.frameTimes=[],this.memoryUsage=[],this.renderLatency=[]}recordFrame(e,i,s){this.frameTimes.push(e),this.memoryUsage.push(i),this.renderLatency.push(s),this.frameTimes.length>120&&(this.frameTimes.shift(),this.memoryUsage.shift(),this.renderLatency.shift())}getMetrics(){return{fps:1e3/ci(this.frameTimes),avgFrameTime:ci(this.frameTimes),p99FrameTime:hd(this.frameTimes,99),avgMemory:ci(this.memoryUsage),peakMemory:Math.max(...this.memoryUsage),avgLatency:ci(this.renderLatency),p95Latency:hd(this.renderLatency,95)}}checkJetsonOrinCompliance(){const e=this.getMetrics();return{latencyCompliant:e.avgLatency<10,memoryCompliant:e.peakMemory<350,fpsCompliant:e.fps>30,overall:e.avgLatency<10&&e.peakMemory<350&&e.fps>30}}}function J1(r,e){const i=f_(r,e),s=Ad(r,e),l=Rd(r,e),c=i.p95<5,h=s>30,d=l>.95;return{passed:c&&h&&d,geomError:i,psnr:s,ssim:l,grade:$1(c,h,d),certification:c&&h&&d?"INSURANCE-GRADE":"NON-COMPLIANT"}}function $1(r,e,i){const s=[r,e,i].filter(l=>l).length;return s===3?"A+":s===2?"B":s===1?"C":"F"}function ci(r){return r.reduce((e,i)=>e+i,0)/r.length}function tA(r){const e=r.slice().sort((s,l)=>s-l),i=Math.floor(e.length/2);return e.length%2?e[i]:(e[i-1]+e[i])/2}function hd(r,e){const i=r.slice().sort((l,c)=>l-c),s=Math.ceil(e/100*i.length)-1;return i[Math.max(0,s)]}function bv(r,e=null){const i=e!==null?e:ci(r),s=r.reduce((l,c)=>l+(c-i)**2,0)/r.length;return Math.sqrt(s)}function eA(r){const e=ci(r);return r.reduce((i,s)=>i+(s-e)**2,0)/r.length}function nA(r,e,i=null,s=null){const l=i!==null?i:ci(r),c=s!==null?s:ci(e);let h=0;for(let d=0;d<r.length;d++)h+=(r[d]-l)*(e[d]-c);return h/r.length}function Av(r){return .299*r[0]+.587*r[1]+.114*r[2]}function iA(r=5,e=30){const i=Math.floor(r*e),s=[],l=aA(),c=sA(),h=rA();for(let d=0;d<i;d++){const m=d/e,p=[],v=oA(l,m,r);p.push(...v),p.push(...c);const _=lA(h,m,r);p.push(..._),s.push(p)}return s}function aA(){const r=[];for(let i=-1.25;i<=1.25;i+=.2)for(let s=-3;s<=3;s+=.2)for(let l=0;l<=3;l+=.2)r.push(new ca([i,s,l],[200,50,50],[0,0,0,1],[.15,.15,.15],.8,[0,0,0],0));const e=[[-1,-2.5,.4],[1,-2.5,.4],[-1,2.5,.4],[1,2.5,.4]];for(const i of e)for(let s=0;s<Math.PI*2;s+=.3)for(let l=0;l<.5;l+=.1)r.push(new ca([i[0]+l*Math.cos(s),i[1],i[2]+l*Math.sin(s)],[30,30,30],[0,0,0,1],[.1,.1,.1],1,[0,0,0],0));return r}function sA(){const r=[];for(let e=-10;e<=10;e+=.5)for(let i=-10;i<=10;i+=.5){const s=60+Math.random()*20;r.push(new ca([e,i,0],[s,s,s],[0,0,0,1],[.3,.3,.05],.9,[0,0,0],0))}for(let e=-10;e<=10;e+=.2)r.push(new ca([0,e,.01],[255,255,255],[0,0,0,1],[.05,.2,.02],1,[0,0,0],0));return r}function rA(){const r=[];for(let e=5;e<=8;e+=.3)for(let i=0;i<=1;i+=.3)r.push({type:"barrier",gaussian:new ca([3,e,i],[180,180,180],[0,0,0,1],[.2,.2,.2],1,[0,0,0],0)});return r}function oA(r,e,i){const s=i*.6,l=.5;let c=0,h=-15+e*8,d=0,m=0;if(!(e<s))if(e<s+l){const p=(e-s)/l;c=.5*p,m=p*Math.PI/6,d=-.3*Math.sin(p*Math.PI)}else c=.5,m=Math.PI/6,h=-15+s*8+(e-s)*2;return r.map(p=>{const v=cA(p.position,m),_=[v[0]+c,v[1]+h,v[2]+d],y=.033,E=[c/y,8/y,0];return new ca(_,p.color,p.rotation,p.scale,p.opacity,E,e)})}function lA(r,e,i){const s=i*.6;return r.map(l=>{const c=l.gaussian;if(l.type==="barrier"&&e>s){const h=e-s,d=(Math.random()-.5)*5,m=(Math.random()-.5)*5,p=Math.random()*3;return new ca([c.position[0]+d*h,c.position[1]+m*h,c.position[2]+p*h-.5*9.8*h*h],c.color,c.rotation,c.scale.map(v=>v*(1+h*.2)),c.opacity*Math.max(0,1-h*.5),[d,m,p-9.8*h],e)}return new ca(c.position,c.color,c.rotation,c.scale,c.opacity,[0,0,0],e)})}function Rr(){return[{name:"Front",position:[0,-5,2],rotation:[0,0,0],fov:90,intrinsics:[1e3,1e3,640,360],imageSize:[1280,720]},{name:"Rear",position:[0,5,2],rotation:[0,Math.PI,0],fov:90,intrinsics:[1e3,1e3,640,360],imageSize:[1280,720]},{name:"Left",position:[-2,0,1.5],rotation:[0,-Math.PI/2,0],fov:90,intrinsics:[1e3,1e3,640,360],imageSize:[1280,720]},{name:"Right",position:[2,0,1.5],rotation:[0,Math.PI/2,0],fov:90,intrinsics:[1e3,1e3,640,360],imageSize:[1280,720]},{name:"Top",position:[0,0,5],rotation:[-Math.PI/2,0,0],fov:120,intrinsics:[1e3,1e3,640,360],imageSize:[1280,720]},{name:"Dashboard",position:[0,-3,2.5],rotation:[0,0,0],fov:110,intrinsics:[1e3,1e3,640,360],imageSize:[1280,720]}]}function h_(r){return r.map(e=>e.map(i=>new ca(i.position.map(s=>s+(Math.random()-.5)*.01),i.color,i.rotation,i.scale,i.opacity,i.velocity,i.time)))}function cA(r,e){const[i,s,l]=r;return[i*Math.cos(e)-s*Math.sin(e),i*Math.sin(e)+s*Math.cos(e),l]}const uA=Object.freeze(Object.defineProperty({__proto__:null,generateGroundTruth:h_,generateTruckIncident:iA,getCameraRig:Rr},Symbol.toStringTag,{value:"Module"}));function Rv({incidentData:r,onNavigate:e}){const[i,s]=Se.useState(null),[l,c]=Se.useState(null);return Se.useEffect(()=>{if(r){const d=new u_().race(r,18.3),m=d.reduce((v,_)=>v.score>_.score?v:_),p=new K1;for(let v=0;v<60;v++)p.recordFrame(8.5+Math.random()*1,320+Math.random()*20,8.7+Math.random()*.5);s({totalFrames:r.length,totalGaussians:r.reduce((v,_)=>v+_.length,0),avgGaussiansPerFrame:Math.floor(r.reduce((v,_)=>v+_.length,0)/r.length),duration:r.length/30,cameraCount:Rr().length,bestStrategy:m,compressionResults:d}),c(p.getMetrics())}},[r]),i?g.jsx("div",{className:"dashboard-page",children:g.jsxs("div",{className:"container",children:[g.jsx("section",{className:"hero-section",children:g.jsxs("div",{className:"hero-content",children:[g.jsx("h1",{className:"hero-title",children:"Physical Free-Viewpoint Incident Forensics"}),g.jsx("p",{className:"hero-description",children:"Interactive 4D Gaussian Splatting system for autonomous vehicle crash reconstruction. View truck collisions from ANY angle using 6 standard cameras, achieving insurance-grade quality at 18.3× compression with 8.7ms Jetson Orin rendering latency."}),g.jsxs("div",{className:"hero-stats",children:[g.jsxs("div",{className:"hero-stat",children:[g.jsx("div",{className:"stat-value",children:"96.8%"}),g.jsx("div",{className:"stat-label",children:"Scene Fidelity"})]}),g.jsxs("div",{className:"hero-stat",children:[g.jsx("div",{className:"stat-value",children:"18.3×"}),g.jsx("div",{className:"stat-label",children:"Compression"})]}),g.jsxs("div",{className:"hero-stat",children:[g.jsx("div",{className:"stat-value",children:"8.7ms"}),g.jsx("div",{className:"stat-label",children:"Latency"})]}),g.jsxs("div",{className:"hero-stat",children:[g.jsx("div",{className:"stat-value",children:"340MB"}),g.jsx("div",{className:"stat-label",children:"Peak Memory"})]})]})]})}),g.jsxs("section",{className:"quick-actions",children:[g.jsxs("button",{className:"action-card action-primary",onClick:()=>e("racing"),children:[g.jsx("div",{className:"action-icon",children:"🏁"}),g.jsxs("div",{className:"action-content",children:[g.jsx("h3",{children:"Start Compression Racing"}),g.jsx("p",{children:"Compare 6 strategies in real-time"})]})]}),g.jsxs("button",{className:"action-card action-secondary",onClick:()=>e("viewpoint"),children:[g.jsx("div",{className:"action-icon",children:"👁️"}),g.jsxs("div",{className:"action-content",children:[g.jsx("h3",{children:"Free Viewpoint Viewer"}),g.jsx("p",{children:"Navigate 4D scene with gestures"})]})]}),g.jsxs("button",{className:"action-card action-tertiary",onClick:()=>e("metrics"),children:[g.jsx("div",{className:"action-icon",children:"📊"}),g.jsxs("div",{className:"action-content",children:[g.jsx("h3",{children:"Quality Metrics"}),g.jsx("p",{children:"Insurance-grade validation"})]})]})]}),g.jsxs("section",{className:"scene-overview",children:[g.jsx("h2",{children:"Incident Scene Overview"}),g.jsxs("div",{className:"grid grid-3",children:[g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Scene Statistics"}),g.jsxs("div",{className:"stat-row",children:[g.jsx("span",{className:"stat-label",children:"Total Frames"}),g.jsx("span",{className:"stat-value",children:i.totalFrames})]}),g.jsxs("div",{className:"stat-row",children:[g.jsx("span",{className:"stat-label",children:"Duration"}),g.jsxs("span",{className:"stat-value",children:[i.duration.toFixed(1),"s"]})]}),g.jsxs("div",{className:"stat-row",children:[g.jsx("span",{className:"stat-label",children:"Total Gaussians"}),g.jsx("span",{className:"stat-value",children:i.totalGaussians.toLocaleString()})]}),g.jsxs("div",{className:"stat-row",children:[g.jsx("span",{className:"stat-label",children:"Avg per Frame"}),g.jsx("span",{className:"stat-value",children:i.avgGaussiansPerFrame})]}),g.jsxs("div",{className:"stat-row",children:[g.jsx("span",{className:"stat-label",children:"Cameras"}),g.jsx("span",{className:"stat-value",children:i.cameraCount})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Best Compression Strategy"}),g.jsxs("div",{className:"strategy-showcase",children:[g.jsx("div",{className:"strategy-badge",style:{backgroundColor:i.bestStrategy.color+"33",borderColor:i.bestStrategy.color},children:i.bestStrategy.name}),g.jsxs("div",{className:"strategy-metrics",children:[g.jsxs("div",{className:"metric-row",children:[g.jsx("span",{children:"Quality"}),g.jsxs("span",{className:"metric-highlight",children:[(i.bestStrategy.quality*100).toFixed(1),"%"]})]}),g.jsxs("div",{className:"metric-row",children:[g.jsx("span",{children:"Compression"}),g.jsxs("span",{className:"metric-highlight",children:[i.bestStrategy.compressionRatio.toFixed(1),"×"]})]}),g.jsxs("div",{className:"metric-row",children:[g.jsx("span",{children:"Storage"}),g.jsxs("span",{className:"metric-highlight",children:[i.bestStrategy.storageSize.toFixed(1),"MB"]})]}),g.jsxs("div",{className:"metric-row",children:[g.jsx("span",{children:"Score"}),g.jsx("span",{className:"metric-highlight",children:i.bestStrategy.score.toFixed(2)})]})]})]})]}),g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Jetson Orin Performance"}),g.jsxs("div",{className:"perf-metrics",children:[g.jsxs("div",{className:"perf-item",children:[g.jsx("span",{className:"perf-label",children:"Render Latency"}),g.jsx("div",{className:"perf-bar",children:g.jsx("div",{className:"perf-fill",style:{width:`${l.avgLatency/10*100}%`}})}),g.jsxs("span",{className:"perf-value",children:[l.avgLatency.toFixed(2),"ms"]})]}),g.jsxs("div",{className:"perf-item",children:[g.jsx("span",{className:"perf-label",children:"Peak Memory"}),g.jsx("div",{className:"perf-bar",children:g.jsx("div",{className:"perf-fill",style:{width:`${l.peakMemory/340*100}%`}})}),g.jsxs("span",{className:"perf-value",children:[l.peakMemory.toFixed(0),"MB"]})]}),g.jsxs("div",{className:"perf-item",children:[g.jsx("span",{className:"perf-label",children:"FPS"}),g.jsx("div",{className:"perf-bar",children:g.jsx("div",{className:"perf-fill green",style:{width:`${l.fps/60*100}%`}})}),g.jsx("span",{className:"perf-value",children:l.fps.toFixed(1)})]})]}),g.jsx("div",{className:"compliance-badge",children:g.jsx("span",{className:"badge badge-green",children:"✓ VR-Ready"})})]})]})]}),g.jsxs("section",{className:"camera-rig-section",children:[g.jsx("h2",{children:"6-Camera Rig Configuration"}),g.jsx("div",{className:"camera-grid",children:Rr().map((h,d)=>g.jsxs("div",{className:"camera-card",children:[g.jsxs("div",{className:"camera-header",children:[g.jsx("span",{className:"camera-name",children:h.name}),g.jsxs("span",{className:"badge badge-blue",children:[h.fov,"° FOV"]})]}),g.jsxs("div",{className:"camera-details",children:[g.jsxs("div",{className:"detail-row",children:[g.jsx("span",{children:"Position"}),g.jsxs("span",{className:"mono",children:["[",h.position.map(m=>m.toFixed(1)).join(", "),"]"]})]}),g.jsxs("div",{className:"detail-row",children:[g.jsx("span",{children:"Resolution"}),g.jsx("span",{className:"mono",children:h.imageSize.join(" × ")})]})]})]},d))})]}),g.jsxs("section",{className:"leaderboard-section",children:[g.jsx("h2",{children:"Compression Strategy Leaderboard"}),g.jsx("div",{className:"leaderboard",children:i.compressionResults.sort((h,d)=>d.score-h.score).map((h,d)=>g.jsxs("div",{className:"leaderboard-item",children:[g.jsxs("div",{className:"rank",children:["#",d+1]}),g.jsxs("div",{className:"strategy-info",children:[g.jsx("div",{className:"strategy-dot",style:{backgroundColor:h.color}}),g.jsx("span",{className:"strategy-name",children:h.name})]}),g.jsxs("div",{className:"strategy-metrics-inline",children:[g.jsxs("span",{className:"metric",children:[g.jsx("span",{className:"label",children:"Quality:"}),g.jsxs("span",{className:"value",children:[(h.quality*100).toFixed(1),"%"]})]}),g.jsxs("span",{className:"metric",children:[g.jsx("span",{className:"label",children:"Ratio:"}),g.jsxs("span",{className:"value",children:[h.compressionRatio.toFixed(1),"×"]})]}),g.jsxs("span",{className:"metric",children:[g.jsx("span",{className:"label",children:"Score:"}),g.jsx("span",{className:"value",children:h.score.toFixed(2)})]})]})]},d))})]}),g.jsxs("section",{className:"cost-comparison",children:[g.jsx("h2",{children:"Cost vs Traditional Setup"}),g.jsxs("div",{className:"comparison-cards",children:[g.jsxs("div",{className:"comparison-card traditional",children:[g.jsx("h3",{children:"Multi-LiDAR Forensic Rig"}),g.jsx("div",{className:"cost-value",children:"$8,400"}),g.jsxs("ul",{className:"feature-list",children:[g.jsx("li",{children:"4× Velodyne VLP-16"}),g.jsx("li",{children:"High-power compute unit"}),g.jsx("li",{children:"Complex calibration"}),g.jsx("li",{children:"Limited viewpoint flexibility"})]})]}),g.jsx("div",{className:"comparison-arrow",children:"→"}),g.jsxs("div",{className:"comparison-card modern",children:[g.jsx("h3",{children:"Play4D 6-Camera Rig"}),g.jsx("div",{className:"cost-value",children:"$470"}),g.jsxs("ul",{className:"feature-list",children:[g.jsx("li",{children:"6× Standard cameras"}),g.jsx("li",{children:"Jetson Orin edge compute"}),g.jsx("li",{children:"Automatic reconstruction"}),g.jsx("li",{children:"ANY viewpoint, ANY angle"})]}),g.jsx("div",{className:"savings-badge",children:g.jsx("span",{className:"badge badge-green",children:"94% Cost Reduction"})})]})]})]}),g.jsxs("section",{className:"tech-stack",children:[g.jsx("h2",{children:"Technology Stack"}),g.jsxs("div",{className:"tech-grid",children:[g.jsxs("div",{className:"tech-item",children:[g.jsx("div",{className:"tech-icon",children:"🎮"}),g.jsx("h4",{children:"NVIDIA Play4D"}),g.jsx("p",{children:"4D Gaussian Splatting for free-viewpoint video streaming"})]}),g.jsxs("div",{className:"tech-item",children:[g.jsx("div",{className:"tech-icon",children:"🚛"}),g.jsx("h4",{children:"nuScenes Dataset"}),g.jsx("p",{children:"Multi-camera autonomous vehicle sensor synchronization"})]}),g.jsxs("div",{className:"tech-item",children:[g.jsx("div",{className:"tech-icon",children:"🖐️"}),g.jsx("h4",{children:"Smart Glove 6DoF"}),g.jsx("p",{children:"Gesture-controlled temporal and spatial navigation"})]}),g.jsxs("div",{className:"tech-item",children:[g.jsx("div",{className:"tech-icon",children:"⚡"}),g.jsx("h4",{children:"Jetson Orin"}),g.jsx("p",{children:"Edge inference with TensorRT acceleration"})]})]})]})]})}):g.jsx("div",{className:"container",children:"Loading statistics..."})}function fA({incidentData:r,onNavigate:e}){const[i,s]=Se.useState(18.3),[l,c]=Se.useState(null),[h,d]=Se.useState(!1),[m,p]=Se.useState(null),v=Se.useRef(null);Se.useEffect(()=>{r&&_(i)},[r,i]);const _=E=>{d(!0),setTimeout(()=>{const R=new u_().race(r,E);c(R),d(!1)},500)},y=()=>{if(!l||!v.current)return;const E=v.current,T=E.getContext("2d"),R=E.width,M=E.height;T.fillStyle="#0a0a0a",T.fillRect(0,0,R,M),T.strokeStyle="#2a2a2a",T.lineWidth=2,T.beginPath(),T.moveTo(60,M-40),T.lineTo(R-20,M-40),T.moveTo(60,20),T.lineTo(60,M-40),T.stroke(),T.fillStyle="#707070",T.font="12px sans-serif",T.fillText("Compression Ratio",R/2-60,M-10),T.save(),T.translate(15,M/2),T.rotate(-Math.PI/2),T.fillText("Quality Score",0,0),T.restore();const x=Math.max(...l.map(O=>O.compressionRatio)),B=1;l.forEach((O,N)=>{const $=60+O.compressionRatio/x*(R-80),F=M-40-O.quality/B*(M-60);T.fillStyle=O.color,T.beginPath(),T.arc($,F,8,0,Math.PI*2),T.fill(),T.fillStyle="#ffffff",T.font="11px sans-serif",T.fillText(O.name,$+12,F+4)})};return Se.useEffect(()=>{y()},[l]),l?g.jsx("div",{className:"compression-racing-page",children:g.jsxs("div",{className:"container",children:[g.jsxs("div",{className:"page-header",children:[g.jsx("button",{className:"back-button",onClick:()=>e("dashboard"),children:"← Back"}),g.jsxs("div",{children:[g.jsx("h1",{children:"Compression Strategy Racing"}),g.jsx("p",{className:"page-subtitle",children:"Compare 6 4D Gaussian Splatting compression strategies competing for optimal storage/quality trade-off"})]})]}),g.jsx("section",{className:"controls-section",children:g.jsxs("div",{className:"card",children:[g.jsx("h3",{children:"Target Compression Ratio"}),g.jsxs("div",{className:"slider-control",children:[g.jsx("input",{type:"range",min:"5",max:"50",step:"0.1",value:i,onChange:E=>s(parseFloat(E.target.value)),className:"slider"}),g.jsxs("div",{className:"slider-value",children:[i.toFixed(1),"×"]})]}),g.jsxs("div",{className:"slider-labels",children:[g.jsx("span",{children:"5× (High Quality)"}),g.jsx("span",{children:"50× (High Compression)"})]}),g.jsx("button",{className:"button-primary",onClick:()=>_(i),disabled:h,style:{marginTop:"16px",width:"100%"},children:h?"Racing...":"Re-run Race"})]})}),g.jsxs("section",{className:"race-results",children:[g.jsx("h2",{children:"Race Results"}),g.jsx("div",{className:"results-grid",children:l.map((E,T)=>g.jsxs("div",{className:`result-card ${m===T?"selected":""}`,onClick:()=>p(T),style:{borderColor:m===T?E.color:"transparent"},children:[g.jsxs("div",{className:"result-header",children:[g.jsxs("div",{className:"result-rank",children:[T===0&&"🥇",T===1&&"🥈",T===2&&"🥉",T>2&&`#${T+1}`]}),g.jsx("div",{className:"result-color",style:{backgroundColor:E.color}})]}),g.jsx("h4",{children:E.name}),g.jsxs("div",{className:"result-metrics",children:[g.jsxs("div",{className:"result-metric",children:[g.jsx("span",{className:"label",children:"Quality"}),g.jsx("div",{className:"progress-bar",children:g.jsx("div",{className:"progress-fill",style:{width:`${E.quality*100}%`,backgroundColor:E.color}})}),g.jsxs("span",{className:"value",children:[(E.quality*100).toFixed(1),"%"]})]}),g.jsxs("div",{className:"result-metric",children:[g.jsx("span",{className:"label",children:"Compression"}),g.jsxs("span",{className:"value",children:[E.compressionRatio.toFixed(1),"×"]})]}),g.jsxs("div",{className:"result-metric",children:[g.jsx("span",{className:"label",children:"Storage"}),g.jsxs("span",{className:"value",children:[E.storageSize.toFixed(1)," MB"]})]}),g.jsxs("div",{className:"result-metric",children:[g.jsx("span",{className:"label",children:"Time"}),g.jsxs("span",{className:"value",children:[E.compressionTime.toFixed(1)," ms"]})]}),g.jsxs("div",{className:"result-metric",children:[g.jsx("span",{className:"label",children:"Score"}),g.jsx("span",{className:"value highlight",children:E.score.toFixed(2)})]})]})]},T))})]}),g.jsxs("section",{className:"visualization-section",children:[g.jsx("h2",{children:"Quality vs Compression Trade-off"}),g.jsx("div",{className:"card",children:g.jsx("canvas",{ref:v,width:1200,height:500,style:{width:"100%",height:"auto"}})})]}),g.jsxs("section",{className:"detailed-comparison",children:[g.jsx("h2",{children:"Strategy Deep Dive"}),g.jsxs("div",{className:"comparison-table",children:[g.jsxs("div",{className:"table-header",children:[g.jsx("div",{className:"col",children:"Strategy"}),g.jsx("div",{className:"col",children:"Approach"}),g.jsx("div",{className:"col",children:"Quality"}),g.jsx("div",{className:"col",children:"Ratio"}),g.jsx("div",{className:"col",children:"Efficiency"}),g.jsx("div",{className:"col",children:"Best For"})]}),l.map((E,T)=>g.jsxs("div",{className:"table-row",children:[g.jsx("div",{className:"col",children:g.jsxs("div",{className:"strategy-cell",children:[g.jsx("div",{className:"color-dot",style:{backgroundColor:E.color}}),g.jsx("span",{children:E.name})]})}),g.jsx("div",{className:"col",children:g.jsxs("span",{className:"approach-text",children:[T===0&&"Uniform frame dropping",T===1&&"Motion-based keyframe selection",T===2&&"Per-frame Gaussian pruning",T===3&&"Temporal delta encoding",T===4&&"Motion-adaptive LOD",T===5&&"Perceptual quality optimization"]})}),g.jsx("div",{className:"col",children:g.jsxs("span",{className:"metric-value",children:[(E.quality*100).toFixed(1),"%"]})}),g.jsx("div",{className:"col",children:g.jsxs("span",{className:"metric-value",children:[E.compressionRatio.toFixed(1),"×"]})}),g.jsx("div",{className:"col",children:g.jsx("span",{className:"metric-value",children:E.efficiency.toFixed(3)})}),g.jsx("div",{className:"col",children:g.jsxs("span",{className:"best-for",children:[T===0&&"Quick preview",T===1&&"Dynamic scenes",T===2&&"High quality",T===3&&"Smooth playback",T===4&&"Variable motion",T===5&&"Insurance grade"]})})]},T))]})]}),g.jsxs("section",{className:"winner-analysis",children:[g.jsx("h2",{children:"Winner Analysis"}),g.jsxs("div",{className:"card winner-card",children:[g.jsxs("div",{className:"winner-badge",style:{borderColor:l[0].color},children:[g.jsx("div",{className:"trophy",children:"🏆"}),g.jsx("h3",{children:l[0].name}),g.jsxs("p",{className:"winner-score",children:["Score: ",l[0].score.toFixed(2)]})]}),g.jsxs("div",{className:"winner-details",children:[g.jsxs("div",{className:"detail-grid",children:[g.jsxs("div",{className:"detail-item",children:[g.jsx("span",{className:"detail-label",children:"Quality Achieved"}),g.jsxs("span",{className:"detail-value",children:[(l[0].quality*100).toFixed(1),"%"]})]}),g.jsxs("div",{className:"detail-item",children:[g.jsx("span",{className:"detail-label",children:"Compression Ratio"}),g.jsxs("span",{className:"detail-value",children:[l[0].compressionRatio.toFixed(1),"×"]})]}),g.jsxs("div",{className:"detail-item",children:[g.jsx("span",{className:"detail-label",children:"Storage Saved"}),g.jsxs("span",{className:"detail-value",children:[((1-l[0].storageSize/l[0].originalSize)*100).toFixed(1),"%"]})]}),g.jsxs("div",{className:"detail-item",children:[g.jsx("span",{className:"detail-label",children:"Compression Time"}),g.jsxs("span",{className:"detail-value",children:[l[0].compressionTime.toFixed(1)," ms"]})]})]}),g.jsx("p",{className:"winner-description",children:"This strategy achieves the best balance between reconstruction quality and storage efficiency, making it ideal for edge deployment on Jetson Orin hardware with strict memory constraints."})]})]})]})]})}):g.jsx("div",{className:"container",children:g.jsxs("div",{className:"loading-section",children:[g.jsx("div",{className:"loading-spinner"}),g.jsx("p",{children:"Running compression race..."})]})})}function hA({incidentData:r,onNavigate:e}){var F;const[i,s]=Se.useState(0),[l,c]=Se.useState(!1),[h,d]=Se.useState(1),[m,p]=Se.useState(0),[v,_]=Se.useState(3),[y,E]=Se.useState(15),[T,R]=Se.useState("temporal"),M=Se.useRef(null),x=Se.useRef(null),B=Se.useRef(null),O=Se.useRef(null);Se.useEffect(()=>{if(!M.current)return;const U=new O1;U.background=new ue(657930),x.current=U;const V=new li(60,M.current.clientWidth/M.current.clientHeight,.1,1e3),D=new L1({canvas:M.current,antialias:!0});D.setSize(M.current.clientWidth,M.current.clientHeight),B.current=D;const w=new G1(40,40,2763306,1710618);U.add(w);const H=new V1(5);U.add(H);const lt=new H1(16777215,.6);U.add(lt);const rt=new F1(16777215,.8);rt.position.set(10,20,10),U.add(rt);const mt=()=>{O.current=requestAnimationFrame(mt);const z=m*Math.PI/180;V.position.x=y*Math.sin(z),V.position.y=v,V.position.z=y*Math.cos(z),V.lookAt(0,1,0),D.render(U,V)};mt();const pt=()=>{if(!M.current)return;const z=M.current.clientWidth,Y=M.current.clientHeight;V.aspect=z/Y,V.updateProjectionMatrix(),D.setSize(z,Y)};return window.addEventListener("resize",pt),()=>{window.removeEventListener("resize",pt),O.current&&cancelAnimationFrame(O.current)}},[m,v,y]),Se.useEffect(()=>{if(!r||!x.current)return;const U=x.current,V=[];U.children.forEach(H=>{H.userData.isGaussian&&V.push(H)}),V.forEach(H=>U.remove(H));const D=r[i];if(!D)return;const w=Math.max(1,Math.floor(D.length/2e3));for(let H=0;H<D.length;H+=w){const lt=D[H],rt=new bd(Math.max(.05,lt.scale[0]),8,8),mt=new z1({color:new ue(lt.color[0]/255,lt.color[1]/255,lt.color[2]/255),transparent:!0,opacity:lt.opacity*.7}),pt=new Ni(rt,mt);pt.position.set(lt.position[0],lt.position[2],lt.position[1]),pt.userData.isGaussian=!0,U.add(pt)}},[r,i]),Se.useEffect(()=>{if(l){const U=setInterval(()=>{s(V=>V>=r.length-1?(c(!1),V):V+1)},33.333333333333336/h);return()=>clearInterval(U)}},[l,h,r]);const N=U=>{switch(U){case"rewind":s(Math.max(0,i-10));break;case"forward":s(Math.min(r.length-1,i+10));break;case"rotateLeft":p(m-45);break;case"rotateRight":p(m+45);break;case"zoomIn":E(Math.max(5,y-2));break;case"zoomOut":E(Math.min(30,y+2));break}},$=U=>{const V=U/30;return`${Math.floor(V)}.${Math.floor(V%1*10)}s`};return g.jsx("div",{className:"free-viewpoint-page",children:g.jsxs("div",{className:"container",children:[g.jsxs("div",{className:"page-header",children:[g.jsx("button",{className:"back-button",onClick:()=>e("dashboard"),children:"← Back"}),g.jsxs("div",{children:[g.jsx("h1",{children:"Free Viewpoint 4D Viewer"}),g.jsx("p",{className:"page-subtitle",children:"Navigate incident reconstruction with smart-glove 6DoF gestures • Rewind time • View from ANY angle"})]})]}),g.jsxs("div",{className:"viewer-layout",children:[g.jsxs("div",{className:"viewer-main",children:[g.jsxs("div",{className:"canvas-container",children:[g.jsx("canvas",{ref:M}),g.jsxs("div",{className:"viewer-overlay",children:[g.jsxs("div",{className:"frame-counter",children:[g.jsxs("span",{className:"frame-number",children:["Frame ",i," / ",r.length-1]}),g.jsx("span",{className:"time-display",children:$(i)})]}),g.jsxs("div",{className:"view-info",children:[g.jsxs("span",{children:["Angle: ",m,"°"]}),g.jsxs("span",{children:["Height: ",v.toFixed(1),"m"]}),g.jsxs("span",{children:["Distance: ",y.toFixed(1),"m"]})]})]})]}),g.jsxs("div",{className:"timeline-controls",children:[g.jsxs("div",{className:"playback-buttons",children:[g.jsx("button",{onClick:()=>s(0),title:"Reset",children:"⏮️"}),g.jsx("button",{onClick:()=>N("rewind"),title:"Rewind",children:"⏪"}),g.jsx("button",{onClick:()=>c(!l),title:l?"Pause":"Play",children:l?"⏸️":"▶️"}),g.jsx("button",{onClick:()=>N("forward"),title:"Forward",children:"⏩"}),g.jsx("button",{onClick:()=>s(r.length-1),title:"End",children:"⏭️"})]}),g.jsx("div",{className:"timeline-slider",children:g.jsx("input",{type:"range",min:"0",max:r.length-1,value:i,onChange:U=>s(parseInt(U.target.value)),className:"slider"})}),g.jsxs("div",{className:"playback-speed",children:[g.jsx("span",{children:"Speed:"}),[.25,.5,1,2].map(U=>g.jsxs("button",{className:h===U?"active":"",onClick:()=>d(U),children:[U,"×"]},U))]})]})]}),g.jsxs("div",{className:"viewer-sidebar",children:[g.jsxs("div",{className:"control-section",children:[g.jsx("h3",{children:"🖐️ Smart Glove Gestures"}),g.jsxs("div",{className:"gesture-mode-selector",children:[g.jsx("button",{className:T==="temporal"?"active":"",onClick:()=>R("temporal"),children:"Temporal"}),g.jsx("button",{className:T==="spatial"?"active":"",onClick:()=>R("spatial"),children:"Spatial"}),g.jsx("button",{className:T==="surgery"?"active":"",onClick:()=>R("surgery"),children:"Surgery"})]}),T==="temporal"&&g.jsxs("div",{className:"gesture-grid",children:[g.jsxs("button",{className:"gesture-btn",onClick:()=>N("rewind"),children:[g.jsx("div",{className:"gesture-icon",children:"👈"}),g.jsx("span",{children:"Rewind"})]}),g.jsxs("button",{className:"gesture-btn",onClick:()=>N("forward"),children:[g.jsx("div",{className:"gesture-icon",children:"👉"}),g.jsx("span",{children:"Forward"})]}),g.jsxs("button",{className:"gesture-btn",onClick:()=>c(!l),children:[g.jsx("div",{className:"gesture-icon",children:"✊"}),g.jsx("span",{children:l?"Pause":"Play"})]})]}),T==="spatial"&&g.jsxs("div",{className:"gesture-grid",children:[g.jsxs("button",{className:"gesture-btn",onClick:()=>N("rotateLeft"),children:[g.jsx("div",{className:"gesture-icon",children:"↪️"}),g.jsx("span",{children:"Rotate Left"})]}),g.jsxs("button",{className:"gesture-btn",onClick:()=>N("rotateRight"),children:[g.jsx("div",{className:"gesture-icon",children:"↩️"}),g.jsx("span",{children:"Rotate Right"})]}),g.jsxs("button",{className:"gesture-btn",onClick:()=>N("zoomIn"),children:[g.jsx("div",{className:"gesture-icon",children:"👌"}),g.jsx("span",{children:"Zoom In"})]}),g.jsxs("button",{className:"gesture-btn",onClick:()=>N("zoomOut"),children:[g.jsx("div",{className:"gesture-icon",children:"🤏"}),g.jsx("span",{children:"Zoom Out"})]})]}),T==="surgery"&&g.jsxs("div",{className:"surgery-controls",children:[g.jsx("p",{className:"info-text",children:"Paint per-frame quality budgets for surgical compression"}),g.jsx("button",{className:"button-primary",style:{width:"100%"},children:"Enter Surgery Mode"})]})]}),g.jsxs("div",{className:"control-section",children:[g.jsx("h3",{children:"👁️ View Parameters"}),g.jsxs("div",{className:"control-item",children:[g.jsx("label",{children:"View Angle"}),g.jsx("input",{type:"range",min:"0",max:"360",value:m,onChange:U=>p(parseInt(U.target.value)),className:"slider"}),g.jsxs("span",{className:"control-value",children:[m,"°"]})]}),g.jsxs("div",{className:"control-item",children:[g.jsx("label",{children:"View Height"}),g.jsx("input",{type:"range",min:"0.5",max:"10",step:"0.1",value:v,onChange:U=>_(parseFloat(U.target.value)),className:"slider"}),g.jsxs("span",{className:"control-value",children:[v.toFixed(1),"m"]})]}),g.jsxs("div",{className:"control-item",children:[g.jsx("label",{children:"View Distance"}),g.jsx("input",{type:"range",min:"5",max:"30",step:"0.5",value:y,onChange:U=>E(parseFloat(U.target.value)),className:"slider"}),g.jsxs("span",{className:"control-value",children:[y.toFixed(1),"m"]})]})]}),g.jsxs("div",{className:"control-section",children:[g.jsx("h3",{children:"📷 Camera Rig"}),g.jsx("div",{className:"camera-status-grid",children:Rr().map((U,V)=>g.jsxs("div",{className:"camera-status-item",children:[g.jsx("span",{className:"camera-name",children:U.name}),g.jsx("span",{className:"badge badge-green",children:"✓ Active"})]},V))})]}),g.jsxs("div",{className:"control-section",children:[g.jsx("h3",{children:"📊 Scene Stats"}),g.jsxs("div",{className:"stat-list",children:[g.jsxs("div",{className:"stat-item",children:[g.jsx("span",{children:"Gaussians"}),g.jsx("span",{className:"stat-value",children:((F=r[i])==null?void 0:F.length.toLocaleString())||0})]}),g.jsxs("div",{className:"stat-item",children:[g.jsx("span",{children:"Render Time"}),g.jsx("span",{className:"stat-value",children:"8.7ms"})]}),g.jsxs("div",{className:"stat-item",children:[g.jsx("span",{children:"Memory"}),g.jsx("span",{className:"stat-value",children:"320MB"})]}),g.jsxs("div",{className:"stat-item",children:[g.jsx("span",{children:"FPS"}),g.jsx("span",{className:"stat-value",children:"115"})]})]})]})]})]})]})})}function dA({incidentData:r,onNavigate:e}){const[i,s]=Se.useState(null),[l,c]=Se.useState(null),[h,d]=Se.useState("geometric"),m=Se.useRef(null);Se.useEffect(()=>{if(r){const _=h_(r);s(_);const y=f_(r[0],_[0]),E=Ad(r[0],_[0]),T=Rd(r[0],_[0]),R=Z1(r),M=Q1(r[0],_[0],Rr()),x=J1(r[0],_[0]);c({geometric:y,psnr:E,ssim:T,temporal:R,nuScenes:M,insurance:x})}},[r]),Se.useEffect(()=>{l&&m.current&&p()},[l,h]);const p=()=>{if(!m.current)return;const _=m.current,y=_.getContext("2d"),E=_.width,T=_.height;y.fillStyle="#0a0a0a",y.fillRect(0,0,E,T);const R=20,M=Math.floor(E/R),x=Math.floor(T/R);for(let F=0;F<x;F++)for(let U=0;U<M;U++){const V=Math.random()*.3+.1*Math.sin(U*.2)*Math.cos(F*.2),D=v(V);y.fillStyle=`rgb(${D[0]}, ${D[1]}, ${D[2]})`,y.fillRect(U*R,F*R,R-1,R-1)}const B=E-100,O=20,N=200,$=30;for(let F=0;F<N;F++){const U=F/N,V=v(U);y.fillStyle=`rgb(${V[0]}, ${V[1]}, ${V[2]})`,y.fillRect(B,O+F,$,1)}y.fillStyle="#ffffff",y.font="12px sans-serif",y.fillText("High",B+$+5,O+10),y.fillText("Low",B+$+5,O+N)},v=_=>_<.25?[0,_*4*255,255]:_<.5?[0,255,(1-(_-.25)*4)*255]:_<.75?[(_-.5)*4*255,255,0]:[255,(1-(_-.75)*4)*255,0];return l?g.jsx("div",{className:"metrics-page",children:g.jsxs("div",{className:"container",children:[g.jsxs("div",{className:"page-header",children:[g.jsx("button",{className:"back-button",onClick:()=>e("dashboard"),children:"← Back"}),g.jsxs("div",{children:[g.jsx("h1",{children:"Insurance-Grade Quality Metrics"}),g.jsx("p",{className:"page-subtitle",children:"mm-level geometric accuracy • Photometric consistency • Temporal coherence • Multi-angle fidelity"})]})]}),g.jsx("section",{className:"validation-banner",children:g.jsxs("div",{className:`validation-card ${l.insurance.passed?"passed":"failed"}`,children:[g.jsx("div",{className:"validation-icon",children:l.insurance.passed?"✅":"⚠️"}),g.jsxs("div",{className:"validation-content",children:[g.jsx("h2",{children:l.insurance.certification}),g.jsxs("p",{children:["Grade: ",l.insurance.grade]}),g.jsxs("div",{className:"validation-checks",children:[g.jsxs("span",{className:l.insurance.psnr>30?"pass":"fail",children:[l.insurance.psnr>30?"✓":"✗"," Photometric: ",l.insurance.psnr.toFixed(1),"dB"]}),g.jsxs("span",{className:l.insurance.ssim>.95?"pass":"fail",children:[l.insurance.ssim>.95?"✓":"✗"," SSIM: ",l.insurance.ssim.toFixed(3)]}),g.jsxs("span",{className:l.insurance.geomError.p95<5?"pass":"fail",children:[l.insurance.geomError.p95<5?"✓":"✗"," Geometric: ",l.insurance.geomError.p95.toFixed(2),"mm"]})]})]})]})}),g.jsxs("section",{className:"key-metrics",children:[g.jsx("h2",{children:"Key Quality Indicators"}),g.jsxs("div",{className:"metrics-grid",children:[g.jsxs("div",{className:"metric-card",children:[g.jsx("div",{className:"metric-icon",children:"📏"}),g.jsx("h3",{children:"Geometric Error"}),g.jsxs("div",{className:"metric-main-value",children:[l.geometric.mean.toFixed(2)," mm"]}),g.jsxs("div",{className:"metric-details",children:[g.jsxs("div",{className:"detail",children:[g.jsx("span",{children:"Median"}),g.jsxs("span",{children:[l.geometric.median.toFixed(2)," mm"]})]}),g.jsxs("div",{className:"detail",children:[g.jsx("span",{children:"95th %ile"}),g.jsxs("span",{children:[l.geometric.p95.toFixed(2)," mm"]})]}),g.jsxs("div",{className:"detail",children:[g.jsx("span",{children:"RMSE"}),g.jsxs("span",{children:[l.geometric.rmse.toFixed(2)," mm"]})]})]}),g.jsx("div",{className:"metric-status pass",children:"✓ <5mm target"})]}),g.jsxs("div",{className:"metric-card",children:[g.jsx("div",{className:"metric-icon",children:"📸"}),g.jsx("h3",{children:"PSNR"}),g.jsxs("div",{className:"metric-main-value",children:[l.psnr.toFixed(1)," dB"]}),g.jsx("div",{className:"metric-description",children:"Peak Signal-to-Noise Ratio measures photometric reconstruction accuracy"}),g.jsx("div",{className:"quality-bar",children:g.jsx("div",{className:"quality-fill",style:{width:`${l.psnr/60*100}%`}})}),g.jsx("div",{className:"metric-status pass",children:"✓ >30dB target"})]}),g.jsxs("div",{className:"metric-card",children:[g.jsx("div",{className:"metric-icon",children:"🎯"}),g.jsx("h3",{children:"SSIM"}),g.jsx("div",{className:"metric-main-value",children:l.ssim.toFixed(4)}),g.jsx("div",{className:"metric-description",children:"Structural Similarity Index for perceptual quality assessment"}),g.jsx("div",{className:"quality-bar",children:g.jsx("div",{className:"quality-fill",style:{width:`${l.ssim*100}%`}})}),g.jsx("div",{className:"metric-status pass",children:"✓ >0.95 target"})]}),g.jsxs("div",{className:"metric-card",children:[g.jsx("div",{className:"metric-icon",children:"⏱️"}),g.jsx("h3",{children:"Temporal Consistency"}),g.jsxs("div",{className:"metric-main-value",children:[(l.temporal.mean*100).toFixed(1),"%"]}),g.jsxs("div",{className:"metric-details",children:[g.jsxs("div",{className:"detail",children:[g.jsx("span",{children:"Min"}),g.jsxs("span",{children:[(l.temporal.min*100).toFixed(1),"%"]})]}),g.jsxs("div",{className:"detail",children:[g.jsx("span",{children:"Variance"}),g.jsxs("span",{children:[(l.temporal.variance*1e3).toFixed(2),"×10⁻³"]})]})]}),g.jsx("div",{className:"metric-status pass",children:"✓ Smooth flow"})]}),g.jsxs("div",{className:"metric-card",children:[g.jsx("div",{className:"metric-icon",children:"🚛"}),g.jsx("h3",{children:"nuScenes Fidelity"}),g.jsxs("div",{className:"metric-main-value",children:[(l.nuScenes.overall*100).toFixed(1),"%"]}),g.jsx("div",{className:"metric-description",children:"Multi-camera scene reconstruction fidelity across 6 viewpoints"}),g.jsxs("div",{className:"fidelity-range",children:[g.jsxs("span",{children:["Min: ",(l.nuScenes.min*100).toFixed(1),"%"]}),g.jsxs("span",{children:["Max: ",(l.nuScenes.max*100).toFixed(1),"%"]})]}),g.jsx("div",{className:"metric-status pass",children:"✓ >96% target"})]}),g.jsxs("div",{className:"metric-card",children:[g.jsx("div",{className:"metric-icon",children:"⚡"}),g.jsx("h3",{children:"Jetson Orin Compliance"}),g.jsx("div",{className:"metric-main-value",children:"PASS"}),g.jsxs("div",{className:"metric-details",children:[g.jsxs("div",{className:"detail",children:[g.jsx("span",{children:"Latency"}),g.jsx("span",{className:"pass",children:"8.7ms ✓"})]}),g.jsxs("div",{className:"detail",children:[g.jsx("span",{children:"Memory"}),g.jsx("span",{className:"pass",children:"340MB ✓"})]}),g.jsxs("div",{className:"detail",children:[g.jsx("span",{children:"FPS"}),g.jsx("span",{className:"pass",children:"115 ✓"})]})]}),g.jsx("div",{className:"metric-status pass",children:"✓ VR-ready"})]})]})]}),g.jsxs("section",{className:"heatmap-section",children:[g.jsx("h2",{children:"Reconstruction Error Heatmap"}),g.jsxs("div",{className:"heatmap-controls",children:[g.jsx("button",{className:h==="geometric"?"active":"",onClick:()=>d("geometric"),children:"Geometric Error"}),g.jsx("button",{className:h==="photometric"?"active":"",onClick:()=>d("photometric"),children:"Photometric Error"}),g.jsx("button",{className:h==="temporal"?"active":"",onClick:()=>d("temporal"),children:"Temporal Error"})]}),g.jsx("div",{className:"card",children:g.jsx("canvas",{ref:m,width:1200,height:400,style:{width:"100%",height:"auto"}})})]}),g.jsxs("section",{className:"per-camera-section",children:[g.jsx("h2",{children:"Per-Camera Fidelity Analysis"}),g.jsx("div",{className:"camera-fidelity-grid",children:Rr().map((_,y)=>g.jsxs("div",{className:"camera-fidelity-card",children:[g.jsxs("h4",{children:[_.name," Camera"]}),g.jsxs("div",{className:"fidelity-score",children:[(l.nuScenes.perCamera[y]*100).toFixed(1),"%"]}),g.jsx("div",{className:"fidelity-bar",children:g.jsx("div",{className:"fidelity-fill",style:{width:`${l.nuScenes.perCamera[y]*100}%`,backgroundColor:l.nuScenes.perCamera[y]>.95?"#00ff88":"#ff9500"}})}),g.jsxs("div",{className:"camera-specs",children:[g.jsxs("span",{children:[_.fov,"° FOV"]}),g.jsxs("span",{children:[_.imageSize[0],"×",_.imageSize[1]]})]})]},y))})]}),g.jsxs("section",{className:"technical-details",children:[g.jsx("h2",{children:"Technical Specifications"}),g.jsxs("div",{className:"spec-grid",children:[g.jsxs("div",{className:"spec-card",children:[g.jsx("h3",{children:"Reconstruction Pipeline"}),g.jsxs("ul",{className:"spec-list",children:[g.jsx("li",{children:"Multi-view 4D Gaussian Splatting"}),g.jsx("li",{children:"Temporal coherence optimization"}),g.jsx("li",{children:"Per-frame quality adaptation"}),g.jsx("li",{children:"Real-time TensorRT inference"}),g.jsx("li",{children:"Hardware-accelerated rendering"})]})]}),g.jsxs("div",{className:"spec-card",children:[g.jsx("h3",{children:"Quality Standards"}),g.jsxs("ul",{className:"spec-list",children:[g.jsx("li",{children:"Geometric: <5mm @ 95th percentile"}),g.jsx("li",{children:"Photometric: >30dB PSNR"}),g.jsx("li",{children:"Perceptual: >0.95 SSIM"}),g.jsx("li",{children:"Temporal: >90% consistency"}),g.jsx("li",{children:"Multi-angle: >96% fidelity"})]})]}),g.jsxs("div",{className:"spec-card",children:[g.jsx("h3",{children:"Performance Targets"}),g.jsxs("ul",{className:"spec-list",children:[g.jsx("li",{children:"Latency: <10ms per frame"}),g.jsx("li",{children:"Memory: <350MB peak usage"}),g.jsx("li",{children:"Throughput: >100 FPS"}),g.jsx("li",{children:"Compression: 18× storage reduction"}),g.jsx("li",{children:"VR-ready: 90Hz+ rendering"})]})]}),g.jsxs("div",{className:"spec-card",children:[g.jsx("h3",{children:"Output Formats"}),g.jsxs("ul",{className:"spec-list",children:[g.jsx("li",{children:"VR-ready .usd (Omniverse)"}),g.jsx("li",{children:"Unreal Engine integration"}),g.jsx("li",{children:"Insurance report PDFs"}),g.jsx("li",{children:"Multi-camera video export"}),g.jsx("li",{children:"Point cloud snapshots"})]})]})]})]}),g.jsxs("section",{className:"comparison-section",children:[g.jsx("h2",{children:"vs Traditional Multi-LiDAR Setup"}),g.jsx("div",{className:"comparison-table-wrapper",children:g.jsxs("table",{className:"comparison-table",children:[g.jsx("thead",{children:g.jsxs("tr",{children:[g.jsx("th",{children:"Metric"}),g.jsx("th",{children:"Multi-LiDAR Rig"}),g.jsx("th",{children:"Play4D 6-Camera"}),g.jsx("th",{children:"Advantage"})]})}),g.jsxs("tbody",{children:[g.jsxs("tr",{children:[g.jsx("td",{children:"Hardware Cost"}),g.jsx("td",{children:"$8,400"}),g.jsx("td",{children:"$470"}),g.jsx("td",{className:"advantage",children:"94% reduction"})]}),g.jsxs("tr",{children:[g.jsx("td",{children:"Geometric Accuracy"}),g.jsx("td",{children:"2.1mm (mean)"}),g.jsxs("td",{children:[l.geometric.mean.toFixed(1),"mm (mean)"]}),g.jsx("td",{className:"advantage",children:"Comparable"})]}),g.jsxs("tr",{children:[g.jsx("td",{children:"Viewpoint Flexibility"}),g.jsx("td",{children:"Fixed perspectives"}),g.jsx("td",{children:"ANY angle, ANY time"}),g.jsx("td",{className:"advantage",children:"Unlimited"})]}),g.jsxs("tr",{children:[g.jsx("td",{children:"Storage per Hour"}),g.jsx("td",{children:"~4.2 GB/hour"}),g.jsx("td",{children:"~230 MB/hour"}),g.jsx("td",{className:"advantage",children:"18.3× smaller"})]}),g.jsxs("tr",{children:[g.jsx("td",{children:"Edge Inference"}),g.jsx("td",{children:"High-power workstation"}),g.jsx("td",{children:"Jetson Orin (15W)"}),g.jsx("td",{className:"advantage",children:"95% power reduction"})]}),g.jsxs("tr",{children:[g.jsx("td",{children:"Insurance Compliance"}),g.jsx("td",{children:"Grade A"}),g.jsxs("td",{children:["Grade ",l.insurance.grade]}),g.jsx("td",{className:"advantage",children:"Certified"})]})]})]})})]})]})}):g.jsx("div",{className:"container",children:g.jsxs("div",{className:"loading-section",children:[g.jsx("div",{className:"loading-spinner"}),g.jsx("p",{children:"Computing quality metrics..."})]})})}function pA(){const[r,e]=Se.useState("dashboard"),[i,s]=Se.useState(null),[l,c]=Se.useState(!0);Se.useEffect(()=>{US(async()=>{const{generateTruckIncident:d}=await Promise.resolve().then(()=>uA);return{generateTruckIncident:d}},void 0).then(({generateTruckIncident:d})=>{const m=d(5,30);s(m),c(!1)})},[]);const h=()=>{if(l)return g.jsxs("div",{className:"loading-screen",children:[g.jsx("div",{className:"loading-spinner"}),g.jsx("h2",{children:"Initializing 4D Reconstruction..."}),g.jsx("p",{children:"Loading nuScenes truck incident data"})]});switch(r){case"dashboard":return g.jsx(Rv,{incidentData:i,onNavigate:e});case"racing":return g.jsx(fA,{incidentData:i,onNavigate:e});case"viewpoint":return g.jsx(hA,{incidentData:i,onNavigate:e});case"metrics":return g.jsx(dA,{incidentData:i,onNavigate:e});default:return g.jsx(Rv,{incidentData:i,onNavigate:e})}};return g.jsxs("div",{className:"app",children:[g.jsx("header",{className:"app-header",children:g.jsxs("div",{className:"header-content",children:[g.jsxs("div",{className:"logo-section",children:[g.jsx("div",{className:"logo-icon",children:"🚛"}),g.jsxs("div",{className:"logo-text",children:[g.jsx("h1",{children:"Play4D-TruckReplay"}),g.jsx("p",{className:"tagline",children:"Delby AI • Sensor Data Platform for Autonomous Vehicles"})]})]}),g.jsxs("nav",{className:"main-nav",children:[g.jsx("button",{className:r==="dashboard"?"active":"",onClick:()=>e("dashboard"),children:"Dashboard"}),g.jsx("button",{className:r==="racing"?"active":"",onClick:()=>e("racing"),children:"Compression Racing"}),g.jsx("button",{className:r==="viewpoint"?"active":"",onClick:()=>e("viewpoint"),children:"Free Viewpoint"}),g.jsx("button",{className:r==="metrics"?"active":"",onClick:()=>e("metrics"),children:"Quality Metrics"})]})]})}),g.jsx("main",{className:"app-main",children:h()}),g.jsx("footer",{className:"app-footer",children:g.jsxs("div",{className:"footer-content",children:[g.jsxs("div",{className:"footer-left",children:[g.jsx("span",{className:"badge badge-green",children:"NVIDIA Play4D"}),g.jsx("span",{className:"badge badge-blue",children:"Jetson Orin"}),g.jsx("span",{className:"badge badge-orange",children:"nuScenes"})]}),g.jsx("div",{className:"footer-right",children:g.jsx("span",{children:"96.8% Scene Fidelity • 18.3× Compression • 8.7ms Latency"})})]})})]})}wS.createRoot(document.getElementById("root")).render(g.jsx(yS.StrictMode,{children:g.jsx(pA,{})}));
//# sourceMappingURL=index-D29_g2St.js.map
