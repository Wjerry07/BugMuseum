(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const M of document.querySelectorAll('link[rel="modulepreload"]'))s(M);new MutationObserver(M=>{for(const w of M)if(w.type==="childList")for(const Y of w.addedNodes)Y.tagName==="LINK"&&Y.rel==="modulepreload"&&s(Y)}).observe(document,{childList:!0,subtree:!0});function g(M){const w={};return M.integrity&&(w.integrity=M.integrity),M.referrerPolicy&&(w.referrerPolicy=M.referrerPolicy),M.crossOrigin==="use-credentials"?w.credentials="include":M.crossOrigin==="anonymous"?w.credentials="omit":w.credentials="same-origin",w}function s(M){if(M.ep)return;M.ep=!0;const w=g(M);fetch(M.href,w)}})();var _f={exports:{}},gu={};var og;function Iy(){if(og)return gu;og=1;var i=Symbol.for("react.transitional.element"),f=Symbol.for("react.fragment");function g(s,M,w){var Y=null;if(w!==void 0&&(Y=""+w),M.key!==void 0&&(Y=""+M.key),"key"in M){w={};for(var et in M)et!=="key"&&(w[et]=M[et])}else w=M;return M=w.ref,{$$typeof:i,type:s,key:Y,ref:M!==void 0?M:null,props:w}}return gu.Fragment=f,gu.jsx=g,gu.jsxs=g,gu}var gg;function Py(){return gg||(gg=1,_f.exports=Iy()),_f.exports}var p=Py(),Af={exports:{}},P={};var dg;function th(){if(dg)return P;dg=1;var i=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),et=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),N=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),E=Symbol.for("react.activity"),A=Symbol.for("react.view_transition"),L=Symbol.iterator;function T(m){return m===null||typeof m!="object"?null:(m=L&&m[L]||m["@@iterator"],typeof m=="function"?m:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,J={};function it(m,C,X){this.props=m,this.context=C,this.refs=J,this.updater=X||D}it.prototype.isReactComponent={},it.prototype.setState=function(m,C){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,C,"setState")},it.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function B(){}B.prototype=it.prototype;function tt(m,C,X){this.props=m,this.context=C,this.refs=J,this.updater=X||D}var xt=tt.prototype=new B;xt.constructor=tt,R(xt,it.prototype),xt.isPureReactComponent=!0;var Ht=Array.isArray;function Z(){}var nt={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function K(m,C,X){var V=X.ref;return{$$typeof:i,type:m,key:C,ref:V!==void 0?V:null,props:X}}function Ut(m,C){return K(m.type,C,m.props)}function Bt(m){return typeof m=="object"&&m!==null&&m.$$typeof===i}function ue(m){var C={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(X){return C[X]})}var Ia=/\/+/g;function Vt(m,C){return typeof m=="object"&&m!==null&&m.key!=null?ue(""+m.key):C.toString(36)}function j(m){switch(m.status){case"fulfilled":return m.value;case"rejected":throw m.reason;default:switch(typeof m.status=="string"?m.then(Z,Z):(m.status="pending",m.then(function(C){m.status==="pending"&&(m.status="fulfilled",m.value=C)},function(C){m.status==="pending"&&(m.status="rejected",m.reason=C)})),m.status){case"fulfilled":return m.value;case"rejected":throw m.reason}}throw m}function F(m,C,X,V,dt){var mt=typeof m;(mt==="undefined"||mt==="boolean")&&(m=null);var ht=!1;if(m===null)ht=!0;else switch(mt){case"bigint":case"string":case"number":ht=!0;break;case"object":switch(m.$$typeof){case i:case f:ht=!0;break;case _:return ht=m._init,F(ht(m._payload),C,X,V,dt)}}if(ht)return dt=dt(m),ht=V===""?"."+Vt(m,0):V,Ht(dt)?(X="",ht!=null&&(X=ht.replace(Ia,"$&/")+"/"),F(dt,C,X,"",function(na){return na})):dt!=null&&(Bt(dt)&&(dt=Ut(dt,X+(dt.key==null||m&&m.key===dt.key?"":(""+dt.key).replace(Ia,"$&/")+"/")+ht)),C.push(dt)),1;ht=0;var Q=V===""?".":V+":";if(Ht(m))for(var I=0;I<m.length;I++)V=m[I],mt=Q+Vt(V,I),ht+=F(V,C,X,mt,dt);else if(I=T(m),typeof I=="function")for(m=I.call(m),I=0;!(V=m.next()).done;)V=V.value,mt=Q+Vt(V,I++),ht+=F(V,C,X,mt,dt);else if(mt==="object"){if(typeof m.then=="function")return F(j(m),C,X,V,dt);throw C=String(m),Error("Objects are not valid as a React child (found: "+(C==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":C)+"). If you meant to render a collection of children, use an array instead.")}return ht}function W(m,C,X){if(m==null)return m;var V=[],dt=0;return F(m,V,"","",function(mt){return C.call(X,mt,dt++)}),V}function Ot(m){if(m._status===-1){var C=m._result,X=C();X.then(function(V){(m._status===0||m._status===-1)&&(m._status=1,m._result=V,X.status===void 0&&(X.status="fulfilled",X.value=V))},function(V){(m._status===0||m._status===-1)&&(m._status=2,m._result=V,X.status===void 0&&(X.status="rejected",X.reason=V))}),m._status===-1&&(m._status=0,m._result=X)}if(m._status===1)return m._result.default;throw m._result}var pt=typeof reportError=="function"?reportError:function(m){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var C=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof m=="object"&&m!==null&&typeof m.message=="string"?String(m.message):String(m),error:m});if(!window.dispatchEvent(C))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",m);return}console.error(m)};function Be(m){var C=nt.T,X={};X.types=C!==null?C.types:null,nt.T=X;try{var V=m(),dt=nt.S;dt!==null&&dt(X,V),typeof V=="object"&&V!==null&&typeof V.then=="function"&&V.then(Z,pt)}catch(mt){pt(mt)}finally{C!==null&&X.types!==null&&(C.types=X.types),nt.T=C}}function la(m){var C=nt.T;if(C!==null){var X=C.types;X===null?C.types=[m]:X.indexOf(m)===-1&&X.push(m)}else Be(la.bind(null,m))}var Pa={map:W,forEach:function(m,C,X){W(m,function(){C.apply(this,arguments)},X)},count:function(m){var C=0;return W(m,function(){C++}),C},toArray:function(m){return W(m,function(C){return C})||[]},only:function(m){if(!Bt(m))throw Error("React.Children.only expected to receive a single React element child.");return m}};return P.Activity=E,P.Children=Pa,P.Component=it,P.Fragment=g,P.Profiler=M,P.PureComponent=tt,P.StrictMode=s,P.Suspense=$,P.ViewTransition=A,P.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=nt,P.__COMPILER_RUNTIME={__proto__:null,c:function(m){return nt.H.useMemoCache(m)}},P.addTransitionType=la,P.cache=function(m){return function(){return m.apply(null,arguments)}},P.cacheSignal=function(){return null},P.cloneElement=function(m,C,X){if(m==null)throw Error("The argument must be a React element, but you passed "+m+".");var V=R({},m.props),dt=m.key;if(C!=null)for(mt in C.key!==void 0&&(dt=""+C.key),C)!ne.call(C,mt)||mt==="key"||mt==="__self"||mt==="__source"||mt==="ref"&&C.ref===void 0||(V[mt]=C[mt]);var mt=arguments.length-2;if(mt===1)V.children=X;else if(1<mt){for(var ht=Array(mt),Q=0;Q<mt;Q++)ht[Q]=arguments[Q+2];V.children=ht}return K(m.type,dt,V)},P.createContext=function(m){return m={$$typeof:Y,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null},m.Provider=m,m.Consumer={$$typeof:w,_context:m},m},P.createElement=function(m,C,X){var V,dt={},mt=null;if(C!=null)for(V in C.key!==void 0&&(mt=""+C.key),C)ne.call(C,V)&&V!=="key"&&V!=="__self"&&V!=="__source"&&(dt[V]=C[V]);var ht=arguments.length-2;if(ht===1)dt.children=X;else if(1<ht){for(var Q=Array(ht),I=0;I<ht;I++)Q[I]=arguments[I+2];dt.children=Q}if(m&&m.defaultProps)for(V in ht=m.defaultProps,ht)dt[V]===void 0&&(dt[V]=ht[V]);return K(m,mt,dt)},P.createRef=function(){return{current:null}},P.forwardRef=function(m){return{$$typeof:et,render:m}},P.isValidElement=Bt,P.lazy=function(m){return{$$typeof:_,_payload:{_status:-1,_result:m},_init:Ot}},P.memo=function(m,C){return{$$typeof:N,type:m,compare:C===void 0?null:C}},P.startTransition=Be,P.unstable_useCacheRefresh=function(){return nt.H.useCacheRefresh()},P.use=function(m){return nt.H.use(m)},P.useActionState=function(m,C,X){return nt.H.useActionState(m,C,X)},P.useCallback=function(m,C){return nt.H.useCallback(m,C)},P.useContext=function(m){return nt.H.useContext(m)},P.useDebugValue=function(){},P.useDeferredValue=function(m,C){return nt.H.useDeferredValue(m,C)},P.useEffect=function(m,C){return nt.H.useEffect(m,C)},P.useEffectEvent=function(m){return nt.H.useEffectEvent(m)},P.useId=function(){return nt.H.useId()},P.useImperativeHandle=function(m,C,X){return nt.H.useImperativeHandle(m,C,X)},P.useInsertionEffect=function(m,C){return nt.H.useInsertionEffect(m,C)},P.useLayoutEffect=function(m,C){return nt.H.useLayoutEffect(m,C)},P.useMemo=function(m,C){return nt.H.useMemo(m,C)},P.useOptimistic=function(m,C){return nt.H.useOptimistic(m,C)},P.useReducer=function(m,C,X){return nt.H.useReducer(m,C,X)},P.useRef=function(m){return nt.H.useRef(m)},P.useState=function(m){return nt.H.useState(m)},P.useSyncExternalStore=function(m,C,X){return nt.H.useSyncExternalStore(m,C,X)},P.useTransition=function(){return nt.H.useTransition()},P.version="19.3.1",P}var mg;function Lf(){return mg||(mg=1,Af.exports=th()),Af.exports}var ft=Lf(),Cf={exports:{}},du={},Uf={exports:{}},Df={};var yg;function eh(){return yg||(yg=1,(function(i){function f(j,F){var W=j.length;j.push(F);t:for(;0<W;){var Ot=W-1>>>1,pt=j[Ot];if(0<M(pt,F))j[Ot]=F,j[W]=pt,W=Ot;else break t}}function g(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var F=j[0],W=j.pop();if(W!==F){j[0]=W;t:for(var Ot=0,pt=j.length,Be=pt>>>1;Ot<Be;){var la=2*(Ot+1)-1,Pa=j[la],m=la+1,C=j[m];if(0>M(Pa,W))m<pt&&0>M(C,Pa)?(j[Ot]=C,j[m]=W,Ot=m):(j[Ot]=Pa,j[la]=W,Ot=la);else if(m<pt&&0>M(C,W))j[Ot]=C,j[m]=W,Ot=m;else break t}}return F}function M(j,F){var W=j.sortIndex-F.sortIndex;return W!==0?W:j.id-F.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var w=performance;i.unstable_now=function(){return w.now()}}else{var Y=Date,et=Y.now();i.unstable_now=function(){return Y.now()-et}}var $=[],N=[],_=1,E=null,A=3,L=!1,T=!1,D=!1,R=!1,J=typeof setTimeout=="function"?setTimeout:null,it=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function tt(j){for(var F=g(N);F!==null;){if(F.callback===null)s(N);else if(F.startTime<=j)s(N),F.sortIndex=F.expirationTime,f($,F);else break;F=g(N)}}function xt(j){if(D=!1,tt(j),!T)if(g($)!==null)T=!0,Ht||(Ht=!0,Bt());else{var F=g(N);F!==null&&Vt(xt,F.startTime-j)}}var Ht=!1,Z=-1,nt=5,ne=-1;function K(){return R?!0:!(i.unstable_now()-ne<nt)}function Ut(){if(R=!1,Ht){var j=i.unstable_now();ne=j;var F=!0;try{t:{T=!1,D&&(D=!1,it(Z),Z=-1),L=!0;var W=A;try{e:{for(tt(j),E=g($);E!==null&&!(E.expirationTime>j&&K());){var Ot=E.callback;if(typeof Ot=="function"){E.callback=null,A=E.priorityLevel;var pt=Ot(E.expirationTime<=j);if(j=i.unstable_now(),typeof pt=="function"){E.callback=pt,tt(j),F=!0;break e}E===g($)&&s($),tt(j)}else s($);E=g($)}if(E!==null)F=!0;else{var Be=g(N);Be!==null&&Vt(xt,Be.startTime-j),F=!1}}break t}finally{E=null,A=W,L=!1}F=void 0}}finally{F?Bt():Ht=!1}}}var Bt;if(typeof B=="function")Bt=function(){B(Ut)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,Ia=ue.port2;ue.port1.onmessage=Ut,Bt=function(){Ia.postMessage(null)}}else Bt=function(){J(Ut,0)};function Vt(j,F){Z=J(function(){j(i.unstable_now())},F)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(j){j.callback=null},i.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):nt=0<j?Math.floor(1e3/j):5},i.unstable_getCurrentPriorityLevel=function(){return A},i.unstable_next=function(j){switch(A){case 1:case 2:case 3:var F=3;break;default:F=A}var W=A;A=F;try{return j()}finally{A=W}},i.unstable_requestPaint=function(){R=!0},i.unstable_runWithPriority=function(j,F){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var W=A;A=j;try{return F()}finally{A=W}},i.unstable_scheduleCallback=function(j,F,W){var Ot=i.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?Ot+W:Ot):W=Ot,j){case 1:var pt=-1;break;case 2:pt=250;break;case 5:pt=1073741823;break;case 4:pt=1e4;break;default:pt=5e3}return pt=W+pt,j={id:_++,callback:F,priorityLevel:j,startTime:W,expirationTime:pt,sortIndex:-1},W>Ot?(j.sortIndex=W,f(N,j),g($)===null&&j===g(N)&&(D?(it(Z),Z=-1):D=!0,Vt(xt,W-Ot))):(j.sortIndex=pt,f($,j),T||L||(T=!0,Ht||(Ht=!0,Bt()))),j},i.unstable_shouldYield=K,i.unstable_wrapCallback=function(j){var F=A;return function(){var W=A;A=F;try{return j.apply(this,arguments)}finally{A=W}}}})(Df)),Df}var hg;function ah(){return hg||(hg=1,Uf.exports=eh()),Uf.exports}var wf={exports:{}},ae={};var vg;function lh(){if(vg)return ae;vg=1;var i=Lf();function f(_){var E="https://react.dev/errors/"+_;if(1<arguments.length){E+="?args[]="+encodeURIComponent(arguments[1]);for(var A=2;A<arguments.length;A++)E+="&args[]="+encodeURIComponent(arguments[A])}return"Minified React error #"+_+"; visit "+E+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function g(){}var s={d:{f:g,r:function(){throw Error(f(522))},D:g,C:g,L:g,m:g,X:g,S:g,M:g},p:0,findDOMNode:null},M=Symbol.for("react.portal"),w=Symbol.for("react.recoverable"),Y=Symbol.for("react.optimistic_key");function et(_,E,A){var L=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:M,key:L==null?null:L===Y?Y:""+L,children:_,containerInfo:E,implementation:A}}var $=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function N(_,E){if(_==="font")return"";if(typeof E=="string")return E==="use-credentials"?E:""}return ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,ae.browser=function(_){return{$$typeof:w,_reason:_}},ae.createPortal=function(_,E){var A=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!E||E.nodeType!==1&&E.nodeType!==9&&E.nodeType!==11)throw Error(f(299));return et(_,E,null,A)},ae.flushSync=function(_){var E=$.T,A=s.p;try{if($.T=null,s.p=2,_)return _()}finally{$.T=E,s.p=A,s.d.f()}},ae.preconnect=function(_,E){typeof _=="string"&&(E?(E=E.crossOrigin,E=typeof E=="string"?E==="use-credentials"?E:"":void 0):E=null,s.d.C(_,E))},ae.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},ae.preinit=function(_,E){if(typeof _=="string"&&E&&typeof E.as=="string"){var A=E.as,L=N(A,E.crossOrigin),T=typeof E.integrity=="string"?E.integrity:void 0,D=typeof E.fetchPriority=="string"?E.fetchPriority:void 0;A==="style"?s.d.S(_,typeof E.precedence=="string"?E.precedence:void 0,{crossOrigin:L,integrity:T,fetchPriority:D}):A==="script"&&s.d.X(_,{crossOrigin:L,integrity:T,fetchPriority:D,nonce:typeof E.nonce=="string"?E.nonce:void 0})}},ae.preinitModule=function(_,E){if(typeof _=="string")if(typeof E=="object"&&E!==null){if(E.as==null||E.as==="script"){var A=N(E.as,E.crossOrigin);s.d.M(_,{crossOrigin:A,integrity:typeof E.integrity=="string"?E.integrity:void 0,nonce:typeof E.nonce=="string"?E.nonce:void 0,fetchPriority:typeof E.fetchPriority=="string"?E.fetchPriority:void 0})}}else E==null&&s.d.M(_)},ae.preload=function(_,E){if(typeof _=="string"&&typeof E=="object"&&E!==null&&typeof E.as=="string"){var A=E.as,L=N(A,E.crossOrigin);s.d.L(_,A,{crossOrigin:L,integrity:typeof E.integrity=="string"?E.integrity:void 0,nonce:typeof E.nonce=="string"?E.nonce:void 0,type:typeof E.type=="string"?E.type:void 0,fetchPriority:typeof E.fetchPriority=="string"?E.fetchPriority:void 0,referrerPolicy:typeof E.referrerPolicy=="string"?E.referrerPolicy:void 0,imageSrcSet:typeof E.imageSrcSet=="string"?E.imageSrcSet:void 0,imageSizes:typeof E.imageSizes=="string"?E.imageSizes:void 0,media:typeof E.media=="string"?E.media:void 0})}},ae.preloadModule=function(_,E){if(typeof _=="string")if(E){var A=N(E.as,E.crossOrigin);s.d.m(_,{as:typeof E.as=="string"&&E.as!=="script"?E.as:void 0,crossOrigin:A,integrity:typeof E.integrity=="string"?E.integrity:void 0,nonce:typeof E.nonce=="string"?E.nonce:void 0,fetchPriority:typeof E.fetchPriority=="string"?E.fetchPriority:void 0})}else s.d.m(_)},ae.requestFormReset=function(_){s.d.r(_)},ae.unstable_batchedUpdates=function(_,E){return _(E)},ae.useFormState=function(_,E,A){return $.H.useFormState(_,E,A)},ae.useFormStatus=function(){return $.H.useHostTransitionStatus()},ae.version="19.3.1",ae}var pg;function nh(){if(pg)return wf.exports;pg=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(f){console.error(f)}}return i(),wf.exports=lh(),wf.exports}var bg;function uh(){if(bg)return du;bg=1;var i=ah(),f=Lf(),g=nh();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function M(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function w(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function Y(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function et(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function $(t){if(w(t)!==t)throw Error(s(188))}function N(t){var e=t.alternate;if(!e){if(e=w(t),e===null)throw Error(s(188));return e!==t?null:t}for(var a=t,l=e;;){var n=a.return;if(n===null)break;var u=n.alternate;if(u===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===u.child){for(u=n.child;u;){if(u===a)return $(n),t;if(u===l)return $(n),e;u=u.sibling}throw Error(s(188))}if(a.return!==l.return)a=n,l=u;else{for(var c=!1,r=n.child;r;){if(r===a){c=!0,a=n,l=u;break}if(r===l){c=!0,l=n,a=u;break}r=r.sibling}if(!c){for(r=u.child;r;){if(r===a){c=!0,a=u,l=n;break}if(r===l){c=!0,l=u,a=n;break}r=r.sibling}if(!c)throw Error(s(189))}}if(a.alternate!==l)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:e}function _(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=_(t),e!==null)return e;t=t.sibling}return null}function E(t,e,a,l,n,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,l,n,u)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&E(t.child,e,a,l,n,u))return!0;t=t.sibling}return!1}function A(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function L(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function T(t){var e=[null,null],a=A(t);return a===null||D(e,t,a.child,{foundSelf:!1}),e}function D(t,e,a,l){for(;a!==null;){if(a===e)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,e,a.child,l))return!0;a=a.sibling}return!1}function R(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var J=null,it=null;function B(t,e,a){return t===a?!0:t===e?(J=t,!0):!1}function tt(t,e,a){return t===a?(it=t,!1):t===e?(it!==null&&(J=t),!0):!1}function xt(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Ht(t,e,a){for(var l=0,n=t;n;n=a(n))l++;n=0;for(var u=e;u;u=a(u))n++;for(;0<l-n;)t=a(t),l--;for(;0<n-l;)e=a(e),n--;for(;l--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var Z=Object.assign,nt=Symbol.for("react.element"),ne=Symbol.for("react.transitional.element"),K=Symbol.for("react.portal"),Ut=Symbol.for("react.fragment"),Bt=Symbol.for("react.strict_mode"),ue=Symbol.for("react.profiler"),Ia=Symbol.for("react.consumer"),Vt=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),Ot=Symbol.for("react.memo"),pt=Symbol.for("react.lazy"),Be=Symbol.for("react.activity"),la=Symbol.for("react.legacy_hidden"),Pa=Symbol.for("react.memo_cache_sentinel"),m=Symbol.for("react.view_transition"),C=Symbol.for("react.recoverable"),X=Symbol.iterator;function V(t){return t===null||typeof t!="object"?null:(t=X&&t[X]||t["@@iterator"],typeof t=="function"?t:null)}var dt=Symbol.for("react.client.reference");function mt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ut:return"Fragment";case ue:return"Profiler";case Bt:return"StrictMode";case F:return"Suspense";case W:return"SuspenseList";case Be:return"Activity";case m:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case K:return"Portal";case Vt:return t.displayName||"Context";case Ia:return(t._context.displayName||"Context")+".Consumer";case j:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ot:return e=t.displayName||null,e!==null?e:mt(t.type)||"Memo";case pt:e=t._payload,t=t._init;try{return mt(t(e))}catch{}}return null}var ht=Array.isArray,Q=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=g.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,na={pending:!1,data:null,method:null,action:null},Zi=[],Nl=-1;function Ve(t){return{current:t}}function Ft(t){0>Nl||(t.current=Zi[Nl],Zi[Nl]=null,Nl--)}function _t(t,e){Nl++,Zi[Nl]=t.current,t.current=e}var Je=Ve(null),pn=Ve(null),Ta=Ve(null),yu=Ve(null);function hu(t,e){switch(_t(Ta,e),_t(pn,t),_t(Je,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?x1(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=x1(e),t=S1(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ft(Je),_t(Je,t)}function Ol(){Ft(Je),Ft(pn),Ft(Ta)}function Ki(t){var e=t.memoizedState;e!==null&&(dn._currentValue=e.memoizedState,_t(yu,t)),e=Je.current;var a=S1(e,t.type);e!==a&&(_t(pn,t),_t(Je,a))}function vu(t){pn.current===t&&(Ft(Je),Ft(pn)),yu.current===t&&(Ft(yu),dn._currentValue=na)}var ki,Yf;function Ea(t){if(ki===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);ki=e&&e[1]||"",Yf=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ki+t+Yf}var Fi=!1;function $i(t,e){if(!t||Fi)return"";Fi=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(U){var y=U}Reflect.construct(t,[],z)}else{try{z.call()}catch(U){y=U}z=!1;try{var x=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),z=!0,new t}finally{z&&(x!==void 0?Object.defineProperty(t.prototype,"props",x):delete t.prototype.props)}}}else{try{throw Error()}catch(U){y=U}(z=t())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(U){if(U&&y&&typeof U.stack=="string")return[U.stack,y.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),c=u[0],r=u[1];if(c&&r){var o=c.split(`
`),v=r.split(`
`);for(n=l=0;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;for(;n<v.length&&!v[n].includes("DetermineComponentFrameRoot");)n++;if(l===o.length||n===v.length)for(l=o.length-1,n=v.length-1;1<=l&&0<=n&&o[l]!==v[n];)n--;for(;1<=l&&0<=n;l--,n--)if(o[l]!==v[n]){if(l!==1||n!==1)do if(l--,n--,0>n||o[l]!==v[n]){var S=`
`+o[l].replace(" at new "," at ");return t.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",t.displayName)),S}while(1<=l&&0<=n);break}}}finally{Fi=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ea(a):""}function ad(t,e){switch(t.tag){case 26:case 27:case 5:return Ea(t.type);case 16:return Ea("Lazy");case 13:return t.child!==e&&e!==null?Ea("Suspense Fallback"):Ea("Suspense");case 19:return Ea("SuspenseList");case 0:case 15:return $i(t.type,!1);case 11:return $i(t.type.render,!1);case 1:return $i(t.type,!0);case 31:return Ea("Activity");case 30:return Ea("ViewTransition");default:return""}}function Qf(t){try{var e="",a=null;do e+=ad(t,a),a=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Wi=Object.prototype.hasOwnProperty,Ii=i.unstable_scheduleCallback,Pi=i.unstable_cancelCallback,ld=i.unstable_shouldYield,nd=i.unstable_requestPaint,ve=i.unstable_now,ud=i.unstable_getCurrentPriorityLevel,Gf=i.unstable_ImmediatePriority,Xf=i.unstable_UserBlockingPriority,pu=i.unstable_NormalPriority,id=i.unstable_LowPriority,Vf=i.unstable_IdlePriority,cd=i.log,rd=i.unstable_setDisableYieldValue,bn=null,pe=null;function Na(t){if(typeof cd=="function"&&rd(t),pe&&typeof pe.setStrictMode=="function")try{pe.setStrictMode(bn,t)}catch{}}var be=Math.clz32?Math.clz32:od,fd=Math.log,sd=Math.LN2;function od(t){return t>>>=0,t===0?32:31-(fd(t)/sd|0)|0}var bu=256,xu=262144,Su=4194304;function tl(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Tu(t,e,a){var l=t.pendingLanes;if(l===0)return 0;var n=0,u=t.suspendedLanes,c=t.pingedLanes;t=t.warmLanes;var r=l&134217727;return r!==0?(l=r&~u,l!==0?n=tl(l):(c&=r,c!==0?n=tl(c):a||(a=r&~t,a!==0&&(n=tl(a))))):(r=l&~u,r!==0?n=tl(r):c!==0?n=tl(c):a||(a=l&~t,a!==0&&(n=tl(a)))),n===0?0:e!==0&&e!==n&&(e&u)===0&&(u=n&-n,a=e&-e,u>=a||u===32&&(a&4194048)!==0)?e:n}function xn(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Jf(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var l=31-be(a),n=1<<l;e|=t[l],a&=~n}return e}function gd(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zf(){var t=Su;return Su<<=1,(Su&62914560)===0&&(Su=4194304),t}function tc(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Sn(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function dd(t,e,a,l,n,u){var c=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var r=t.entanglements,o=t.expirationTimes,v=t.hiddenUpdates;for(a=c&~a;0<a;){var S=31-be(a),z=1<<S;r[S]=0,o[S]=-1;var y=v[S];if(y!==null)for(v[S]=null,S=0;S<y.length;S++){var x=y[S];x!==null&&(x.lane&=-536870913)}a&=~z}l!==0&&Kf(t,l,0),u!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=u&~(c&~e))}function Kf(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-be(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|a&261930}function kf(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var l=31-be(a),n=1<<l;n&e|t[l]&e&&(t[l]|=e),a&=~n}}function Ff(t,e){var a=e&-e;return a=(a&42)!==0?1:ec(a),(a&(t.suspendedLanes|e))!==0?0:a}function ec(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ac(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function $f(){var t=I.p;return t!==0?t:(t=window.event,t===void 0?32:ng(t.type))}function Wf(t,e){var a=I.p;try{return I.p=t,e()}finally{I.p=a}}var ua=Math.random().toString(36).slice(2),$t="__reactFiber$"+ua,se="__reactProps$"+ua,zl="__reactContainer$"+ua,If="__reactEvents$"+ua,md="__reactListeners$"+ua,yd="__reactHandles$"+ua,Pf="__reactResources$"+ua,Tn="__reactMarker$"+ua,Eu="__reactLoad$"+ua;function Nu(t){delete t[$t],delete t[se],delete t[md],delete t[yd]}function el(t){var e;if(e=t[$t])return e;for(var a=t.parentNode;a;){if(e=a[zl]||a[$t]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=q1(t);t!==null;){if(a=t[$t])return a;t=q1(t)}return e}t=a,a=t.parentNode}return null}function Ml(t){if(t=t[$t]||t[zl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function En(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function _l(t){var e=t[Pf];return e||(e=t[Pf]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Jt(t){t[Tn]=!0}function ts(t){t[Eu]=void 0}var es=new Set,as={};function al(t,e){Al(t,e),Al(t+"Capture",e)}function Al(t,e){for(as[t]=e,t=0;t<e.length;t++)es.add(e[t])}var hd=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ls={},ns={};function vd(t){return Wi.call(ns,t)?!0:Wi.call(ls,t)?!1:hd.test(t)?ns[t]=!0:(ls[t]=!0,!1)}var yt=!1;function us(){var t=yt;return yt=!1,t}function Ou(t,e,a){if(vd(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function zu(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function ia(t,e,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,l)}}function xe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function is(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function pd(t,e,a){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,u=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return n.call(this)},set:function(c){a=""+c,u.call(this,c)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(c){a=""+c},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function lc(t){if(!t._valueTracker){var e=is(t)?"checked":"value";t._valueTracker=pd(t,e,""+t[e])}}function cs(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),l="";return t&&(l=is(t)?t.checked?"true":"false":t.value),t=l,t!==a?(e.setValue(t),!0):!1}var bd=/[\n"\\]/g;function _e(t){return t.replace(bd,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function nc(t,e,a,l,n,u,c,r){t.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.type=c:t.removeAttribute("type"),e!=null?c==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+xe(e)):t.value!==""+xe(e)&&(t.value=""+xe(e)):c!=="submit"&&c!=="reset"||t.removeAttribute("value"),e!=null?c==="number"&&t.value==e?uc(t,xe(t.value)):uc(t,xe(e)):a!=null?uc(t,xe(a)):l!=null&&t.removeAttribute("value"),n==null&&u!=null&&(t.defaultChecked=!!u),n!=null&&(t.checked=n&&typeof n!="function"&&typeof n!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.name=""+xe(r):t.removeAttribute("name")}function rs(t,e,a,l,n,u,c,r){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){lc(t);return}a=a!=null?""+xe(a):"",e=e!=null?""+xe(e):a,r||e===t.value||(t.value=e),t.defaultValue=e}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=r?t.checked:!!l,t.defaultChecked=!!l,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.name=c),lc(t)}function uc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Cl(t,e,a,l){if(t=t.options,e){e={};for(var n=0;n<a.length;n++)e["$"+a[n]]=!0;for(a=0;a<t.length;a++)n=e.hasOwnProperty("$"+t[a].value),t[a].selected!==n&&(t[a].selected=n),n&&l&&(t[a].defaultSelected=!0)}else{for(a=""+xe(a),e=null,n=0;n<t.length;n++){if(t[n].value===a){t[n].selected=!0,l&&(t[n].defaultSelected=!0);return}e!==null||t[n].disabled||(e=t[n])}e!==null&&(e.selected=!0)}}function fs(t,e,a){if(e!=null&&(e=""+xe(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+xe(a):""}function ss(t,e,a,l){if(e==null){if(l!=null){if(a!=null)throw Error(s(92));if(ht(l)){if(1<l.length)throw Error(s(93));l=l[0]}a=l}a==null&&(a=""),e=a}a=xe(e),t.defaultValue=a,l=t.textContent,l===a&&l!==""&&l!==null&&(t.value=l),lc(t)}function Ul(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var xd=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function os(t,e,a){var l=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,a):typeof a!="number"||a===0||xd.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function gs(t,e,a){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",yt=!0);for(var n in e)l=e[n],e.hasOwnProperty(n)&&a[n]!==l&&(os(t,n,l),yt=!0)}else for(var u in e)e.hasOwnProperty(u)&&os(t,u,e[u])}function ic(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sd=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Td=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Mu(t){return Td.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ze(){}var cc=null;function rc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Dl=null,wl=null;function ds(t){var e=Ml(t);if(e&&(t=e.stateNode)){var a=t[se]||null;t:switch(t=e.stateNode,e.type){case"input":if(nc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_e(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var l=a[e];if(l!==t&&l.form===t.form){var n=l[se]||null;if(!n)throw Error(s(90));nc(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(e=0;e<a.length;e++)l=a[e],l.form===t.form&&cs(l)}break t;case"textarea":fs(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&Cl(t,!!a.multiple,e,!1)}}}var fc=!1;function ms(t,e,a){if(fc)return t(e,a);fc=!0;try{var l=t(e);return l}finally{if(fc=!1,(Dl!==null||wl!==null)&&(Mi(),Dl&&(e=Dl,t=wl,wl=Dl=null,ds(e),t)))for(e=0;e<t.length;e++)ds(t[e])}}function Nn(t,e){var a=t.stateNode;if(a===null)return null;var l=a[se]||null;if(l===null)return null;a=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,e,typeof a));return a}var ca=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sc=!1;if(ca)try{var On={};Object.defineProperty(On,"passive",{get:function(){sc=!0}}),window.addEventListener("test",On,On),window.removeEventListener("test",On,On)}catch{sc=!1}var Oa=null,oc=null,_u=null;function ys(){if(_u)return _u;var t,e=oc,a=e.length,l,n="value"in Oa?Oa.value:Oa.textContent,u=n.length;for(t=0;t<a&&e[t]===n[t];t++);var c=a-t;for(l=1;l<=c&&e[a-l]===n[u-l];l++);return _u=n.slice(t,1<l?1-l:void 0)}function Au(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Cu(){return!0}function hs(){return!1}function ie(t){function e(a,l,n,u,c){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=u,this.target=c,this.currentTarget=null;for(var r in t)t.hasOwnProperty(r)&&(a=t[r],this[r]=a?a(u):u[r]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Cu:hs,this.isPropagationStopped=hs,this}return Z(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Cu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Cu)},persist:function(){},isPersistent:Cu}),e}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Uu=ie(za),zn=Z({},za,{view:0,detail:0}),Ed=ie(zn),gc,dc,Mn,Du=Z({},zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mn&&(Mn&&t.type==="mousemove"?(gc=t.screenX-Mn.screenX,dc=t.screenY-Mn.screenY):dc=gc=0,Mn=t),gc)},movementY:function(t){return"movementY"in t?t.movementY:dc}}),vs=ie(Du),Nd=Z({},Du,{dataTransfer:0}),Od=ie(Nd),zd=Z({},zn,{relatedTarget:0}),mc=ie(zd),Md=Z({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),_d=ie(Md),Ad=Z({},za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Cd=ie(Ad),Ud=Z({},za,{data:0}),ps=ie(Ud),Dd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Rd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jd(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Rd[t])?!!e[t]:!1}function yc(){return jd}var Hd=Z({},zn,{key:function(t){if(t.key){var e=Dd[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Au(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?wd[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yc,charCode:function(t){return t.type==="keypress"?Au(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Au(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Bd=ie(Hd),qd=Z({},Du,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bs=ie(qd),Ld=Z({},za,{submitter:0}),Yd=ie(Ld),Qd=Z({},zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yc}),Gd=ie(Qd),Xd=Z({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vd=ie(Xd),Jd=Z({},Du,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Zd=ie(Jd),Kd=Z({},za,{newState:0,oldState:0,source:0}),kd=ie(Kd),Fd=[9,13,27,32],hc=ca&&"CompositionEvent"in window,_n=null;ca&&"documentMode"in document&&(_n=document.documentMode);var $d=ca&&"TextEvent"in window&&!_n,xs=ca&&(!hc||_n&&8<_n&&11>=_n),Ss=" ",Ts=!1;function Es(t,e){switch(t){case"keyup":return Fd.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ns(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Rl=!1;function Wd(t,e){switch(t){case"compositionend":return Ns(e);case"keypress":return e.which!==32?null:(Ts=!0,Ss);case"textInput":return t=e.data,t===Ss&&Ts?null:t;default:return null}}function Id(t,e){if(Rl)return t==="compositionend"||!hc&&Es(t,e)?(t=ys(),_u=oc=Oa=null,Rl=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return xs&&e.locale!=="ko"?null:e.data;default:return null}}var Pd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Os(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Pd[t.type]:e==="textarea"}function zs(t,e,a,l){Dl?wl?wl.push(l):wl=[l]:Dl=l,e=wi(e,"onChange"),0<e.length&&(a=new Uu("onChange","change",null,a,l),t.push({event:a,listeners:e}))}var An=null,Cn=null;function tm(t){m1(t,0)}function wu(t){var e=En(t);if(cs(e))return t}function Ms(t,e){if(t==="change")return e}var _s=!1;if(ca){var vc;if(ca){var pc="oninput"in document;if(!pc){var As=document.createElement("div");As.setAttribute("oninput","return;"),pc=typeof As.oninput=="function"}vc=pc}else vc=!1;_s=vc&&(!document.documentMode||9<document.documentMode)}function Cs(){An&&(An.detachEvent("onpropertychange",Us),Cn=An=null)}function Us(t){if(t.propertyName==="value"&&wu(Cn)){var e=[];zs(e,Cn,t,rc(t)),ms(tm,e)}}function em(t,e,a){t==="focusin"?(Cs(),An=e,Cn=a,An.attachEvent("onpropertychange",Us)):t==="focusout"&&Cs()}function am(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wu(Cn)}function lm(t,e){if(t==="click")return wu(e)}function nm(t,e){if(t==="input"||t==="change")return wu(e)}function um(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Se=typeof Object.is=="function"?Object.is:um;function Un(t,e){if(Se(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),l=Object.keys(e);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Wi.call(e,n)||!Se(t[n],e[n]))return!1}return!0}function bc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ds(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ws(t,e){var a=Ds(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=e&&l>=e)return{node:a,offset:e-t};t=l}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Ds(a)}}function Rs(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Rs(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function js(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=bc(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=bc(t.document)}return e}function xc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var im=ca&&"documentMode"in document&&11>=document.documentMode,jl=null,Sc=null,Dn=null,Tc=!1;function Hs(t,e,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Tc||jl==null||jl!==bc(l)||(l=jl,"selectionStart"in l&&xc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Dn&&Un(Dn,l)||(Dn=l,l=wi(Sc,"onSelect"),0<l.length&&(e=new Uu("onSelect","select",null,e,a),t.push({event:e,listeners:l}),e.target=jl)))}function ll(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Hl={animationend:ll("Animation","AnimationEnd"),animationiteration:ll("Animation","AnimationIteration"),animationstart:ll("Animation","AnimationStart"),transitionrun:ll("Transition","TransitionRun"),transitionstart:ll("Transition","TransitionStart"),transitioncancel:ll("Transition","TransitionCancel"),transitionend:ll("Transition","TransitionEnd")},Ec={},Bs={};ca&&(Bs=document.createElement("div").style,"AnimationEvent"in window||(delete Hl.animationend.animation,delete Hl.animationiteration.animation,delete Hl.animationstart.animation),"TransitionEvent"in window||delete Hl.transitionend.transition);function nl(t){if(Ec[t])return Ec[t];if(!Hl[t])return t;var e=Hl[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Bs)return Ec[t]=e[a];return t}var qs=nl("animationend"),Ls=nl("animationiteration"),Ys=nl("animationstart"),cm=nl("transitionrun"),rm=nl("transitionstart"),fm=nl("transitioncancel"),Qs=nl("transitionend"),Gs=new Map,Nc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Nc.push("scrollEnd");function qe(t,e){Gs.set(t,e),al(e,[t])}var sm=0;function ra(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ge.identifierPrefix;var a=sm++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function Xs(t){if(t==null||typeof t=="string")return t;var e=null,a=an;if(a!==null)for(var l=0;l<a.length;l++){var n=t[a[l]];if(n!=null){if(n==="none")return"none";e=e==null?n:e+(" "+n)}}return e??t.default}function fa(t,e){return t=Xs(t),e=Xs(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Ru=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ae=[],Bl=0,Oc=0;function ju(){for(var t=Bl,e=Oc=Bl=0;e<t;){var a=Ae[e];Ae[e++]=null;var l=Ae[e];Ae[e++]=null;var n=Ae[e];Ae[e++]=null;var u=Ae[e];if(Ae[e++]=null,l!==null&&n!==null){var c=l.pending;c===null?n.next=n:(n.next=c.next,c.next=n),l.pending=n}u!==0&&Vs(a,n,u)}}function Hu(t,e,a,l){Ae[Bl++]=t,Ae[Bl++]=e,Ae[Bl++]=a,Ae[Bl++]=l,Oc|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function zc(t,e,a,l){return Hu(t,e,a,l),Bu(t)}function ul(t,e){return Hu(t,null,null,e),Bu(t)}function Vs(t,e,a){t.lanes|=a;var l=t.alternate;l!==null&&(l.lanes|=a);for(var n=!1,u=t.return;u!==null;)u.childLanes|=a,l=u.alternate,l!==null&&(l.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(n=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,n&&e!==null&&(n=31-be(a),t=u.hiddenUpdates,l=t[n],l===null?t[n]=[e]:l.push(e),e.lane=a|536870912),u):null}function Bu(t){if(50<tu)throw tu=0,zi=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ql={};function om(t,e,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oe(t,e,a,l){return new om(t,e,a,l)}function Mc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sa(t,e){var a=t.alternate;return a===null?(a=oe(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Js(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function qu(t,e,a,l,n,u){var c=0;if(l=t,typeof l=="function")Mc(l)&&(c=1);else if(typeof l=="string")c=Ly(t,a,Je.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(l){case Be:return t=oe(31,a,e,n),t.elementType=Be,t.lanes=u,t;case Ut:return il(a.children,n,u,e);case Bt:c=8,n|=24;break;case ue:return t=oe(12,a,e,n|2),t.elementType=ue,t.lanes=u,t;case F:return t=oe(13,a,e,n),t.elementType=F,t.lanes=u,t;case W:return t=oe(19,a,e,n),t.elementType=W,t.lanes=u,t;case la:case m:return t=n|32,t=oe(30,a,e,t),t.elementType=m,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Vt:c=10;break t;case Ia:c=9;break t;case j:c=11;break t;case Ot:c=14;break t;case pt:c=16,l=null;break t}c=29,a=Error(s(130,t===null?"null":typeof t,"")),l=null}return e=oe(c,a,e,n),e.elementType=t,e.type=l,e.lanes=u,e}function il(t,e,a,l){return t=oe(7,t,l,e),t.lanes=a,t}function _c(t,e,a){return t=oe(6,t,null,e),t.lanes=a,t}function Zs(t){var e=oe(18,null,null,0);return e.stateNode=t,e}function Ac(t,e,a){return e=oe(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Ks=new WeakMap;function Ce(t,e){if(typeof t=="object"&&t!==null){var a=Ks.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Qf(e)},Ks.set(t,e),e)}return{value:t,source:e,stack:Qf(e)}}var Ll=[],Yl=0,Lu=null,wn=0,Ue=[],De=0,Ma=null,Ke=1,ke="";function oa(t,e){Ll[Yl++]=wn,Ll[Yl++]=Lu,Lu=t,wn=e}function ks(t,e,a){Ue[De++]=Ke,Ue[De++]=ke,Ue[De++]=Ma,Ma=t;var l=Ke;t=ke;var n=32-be(l)-1;l&=~(1<<n),a+=1;var u=32-be(e)+n;if(30<u){var c=n-n%5;u=(l&(1<<c)-1).toString(32),l>>=c,n-=c,Ke=1<<32-be(e)+n|a<<n|l,ke=u+t}else Ke=1<<u|a<<n|l,ke=t}function Yu(t){t.return!==null&&(oa(t,1),ks(t,1,0))}function Cc(t){for(;t===Lu;)Lu=Ll[--Yl],Ll[Yl]=null,wn=Ll[--Yl],Ll[Yl]=null;for(;t===Ma;)Ma=Ue[--De],Ue[De]=null,ke=Ue[--De],Ue[De]=null,Ke=Ue[--De],Ue[De]=null}function Fs(t,e){Ue[De++]=Ke,Ue[De++]=ke,Ue[De++]=Ma,Ke=e.id,ke=e.overflow,Ma=t}var Zt=null,At=null,ut=!1,_a=null,we=!1,Uc=Error(s(519));function Aa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Rn(Ce(e,t)),Uc}function $s(t){var e=t.stateNode,a=t.type,l=t.memoizedProps;switch(e[$t]=t,e[se]=l,a){case"dialog":rt("cancel",e),rt("close",e);break;case"iframe":case"object":case"embed":rt("load",e);break;case"video":case"audio":for(a=0;a<au.length;a++)rt(au[a],e);break;case"source":rt("error",e);break;case"img":case"image":case"link":rt("error",e),rt("load",e);break;case"details":rt("toggle",e);break;case"input":rt("invalid",e),rs(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":rt("invalid",e);break;case"textarea":rt("invalid",e),ss(e,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||l.suppressHydrationWarning===!0||p1(e.textContent,a)?(l.popover!=null&&(rt("beforetoggle",e),rt("toggle",e)),l.onScroll!=null&&rt("scroll",e),l.onScrollEnd!=null&&rt("scrollend",e),l.onClick!=null&&(e.onclick=Ze),e=!0):e=!1,e||Aa(t,!0)}function Qu(t){for(Zt=t.return;Zt;)switch(Zt.tag){case 5:case 31:case 13:we=!1;return;case 27:case 3:we=!0;return;default:Zt=Zt.return}}function Ql(t){if(t!==Zt)return!1;if(!ut)return Qu(t),ut=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||rf(t.type,t.memoizedProps)),a=!a),a&&At&&Aa(t),Qu(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));At=B1(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));At=B1(t)}else e===27?(e=At,Ja(t.type)?(t=vf,vf=null,At=t):At=e):At=Zt?je(t.stateNode.nextSibling):null;return!0}function cl(){At=Zt=null,ut=!1}function Dc(){var t=_a;return t!==null&&(me===null?me=t:me.push.apply(me,t),_a=null),t}function Rn(t){_a===null?_a=[t]:_a.push(t)}var wc=Ve(null),rl=null,ga=null;function Ca(t,e,a){_t(wc,e._currentValue),e._currentValue=a}function da(t){t._currentValue=wc.current,Ft(wc)}function Gu(t,e,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===a)break;t=t.return}}function Rc(t,e,a,l){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var u=n.dependencies;if(u!==null){var c=n.child;u=u.firstContext;t:for(;u!==null;){var r=u;u=n;for(var o=0;o<e.length;o++)if(r.context===e[o]){u.lanes|=a,r=u.alternate,r!==null&&(r.lanes|=a),Gu(u.return,a,t),l||(c=null);break t}u=r.next}}else if(n.tag===18){if(c=n.return,c===null)throw Error(s(341));c.lanes|=a,u=c.alternate,u!==null&&(u.lanes|=a),Gu(c,a,t),c=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,c=n.alternate,c!==null&&(c.lanes|=a),Gu(n.return,a,t),c=n.child,c=c!==null?c.sibling:null):c=n.child;if(c!==null)c.return=n;else for(c=n;c!==null;){if(c===t){c=null;break}if(n=c.sibling,n!==null){n.return=c.return,c=n;break}c=c.return}n=c}}function fl(t,e,a,l){t=null;for(var n=e,u=!1;n!==null;){if(!u){if((n.flags&524288)!==0)u=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var c=n.alternate;if(c===null)throw Error(s(387));if(c=c.memoizedProps,c!==null){var r=n.type;Se(n.pendingProps.value,c.value)||(t!==null?t.push(r):t=[r])}}else if(n===yu.current){if(c=n.alternate,c===null)throw Error(s(387));c.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(dn):t=[dn])}n=n.return}return t!==null&&Rc(e,t,a,l),e.flags|=262144,t!==null}function Xu(t){for(t=t.firstContext;t!==null;){if(!Se(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function sl(t){rl=t,ga=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Wt(t){return Ws(rl,t)}function Vu(t,e){return rl===null&&sl(t),Ws(t,e)}function Ws(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},ga===null){if(t===null)throw Error(s(308));ga=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ga=ga.next=e;return a}var gm=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},dm=i.unstable_scheduleCallback,mm=i.unstable_NormalPriority,Lt={$$typeof:Vt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function jc(){return{controller:new gm,data:new Map,refCount:0}}function jn(t){t.refCount--,t.refCount===0&&dm(mm,function(){t.controller.abort()})}function Is(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var l=e[t];a.indexOf(l)===-1&&a.push(l)}}}var Hn=null;function ym(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Bn=null,Hc=0,ol=0,Gl=null;function hm(t,e){if(Bn===null){var a=Bn=[];Hc=0,ol=Ir(),Gl={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Hc++,e.then(Ps,Ps),e}function Ps(){if(--Hc===0&&(Hn=null,Bn!==null)){Gl!==null&&(Gl.status="fulfilled");var t=Bn;Bn=null,ol=0,Gl=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function vm(t,e){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var n=0;n<a.length;n++)(0,a[n])(e)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var to=Q.S;Q.S=function(t,e){if(K0=ve(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&hm(t,e),Hn!==null)for(var a=cn;a!==null;)Is(a,Hn),a=a.next;if(a=t.types,a!==null){for(var l=cn;l!==null;)Is(l,a),l=l.next;if(ol!==0){l=Hn,l===null&&(l=Hn=[]);for(var n=0;n<a.length;n++){var u=a[n];l.indexOf(u)===-1&&l.push(u)}}}to!==null&&to(t,e)};var gl=Ve(null);function Bc(){var t=gl.current;return t!==null?t:zt.pooledCache}function Ju(t,e){e===null?_t(gl,gl.current):_t(gl,e.pool)}function eo(){var t=Bc();return t===null?null:{parent:Lt._currentValue,pool:t}}var Xl=Error(s(460)),qc=Error(s(474)),Zu=Error(s(542)),Ku={then:function(){}};function ao(t){return t=t.status,t==="fulfilled"||t==="rejected"}function lo(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Ze,Ze),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,uo(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Ze,Ze);else{if(t=zt,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var n=e;n.status="fulfilled",n.value=l}},function(l){if(e.status==="pending"){var n=e;n.status="rejected",n.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,uo(t),t}throw ml=e,Xl}}function dl(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ml=a,Xl):a}}var ml=null;function no(){if(ml===null)throw Error(s(459));var t=ml;return ml=null,t}function uo(t){if(t===Xl||t===Zu)throw Error(s(483))}var Vl=null,qn=0;function ku(t){var e=qn;return qn+=1,Vl===null&&(Vl=[]),lo(Vl,t,e)}function Ua(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Fu(t,e){throw e.$$typeof===nt?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function io(t){function e(h,d){if(t){var b=h.deletions;b===null?(h.deletions=[d],h.flags|=16):b.push(d)}}function a(h,d){if(!t)return null;for(;d!==null;)e(h,d),d=d.sibling;return null}function l(h){for(var d=new Map;h!==null;)h.key===null?d.set(h.index,h):d.set(h.key,h),h=h.sibling;return d}function n(h,d){return h=sa(h,d),h.index=0,h.sibling=null,h}function u(h,d,b){return h.index=b,t?(b=h.alternate,b!==null?(b=b.index,b<d?(h.flags|=2,d):b):(h.flags|=134217730,d)):(h.flags|=1048576,d)}function c(h){return t&&h.alternate===null&&(h.flags|=134217730),h}function r(h,d,b,O){return d===null||d.tag!==6?(d=_c(b,h.mode,O),d.return=h,d):(d=n(d,b),d.return=h,d)}function o(h,d,b,O){var H=b.type;return H===Ut?(h=S(h,d,b.props.children,O,b.key),Ua(h,b),h):d!==null&&(d.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===pt&&dl(H)===d.type)?(d=n(d,b.props),Ua(d,b),d.return=h,d):(d=qu(b.type,b.key,b.props,null,h.mode,O),Ua(d,b),d.return=h,d)}function v(h,d,b,O){return d===null||d.tag!==4||d.stateNode.containerInfo!==b.containerInfo||d.stateNode.implementation!==b.implementation?(d=Ac(b,h.mode,O),d.return=h,d):(d=n(d,b.children||[]),d.return=h,d)}function S(h,d,b,O,H){return d===null||d.tag!==7?(d=il(b,h.mode,O,H),d.return=h,d):(d=n(d,b),d.return=h,d)}function z(h,d,b){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=_c(""+d,h.mode,b),d.return=h,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case ne:return b=qu(d.type,d.key,d.props,null,h.mode,b),Ua(b,d),b.return=h,b;case K:return d=Ac(d,h.mode,b),d.return=h,d;case pt:return d=dl(d),z(h,d,b)}if(ht(d)||V(d))return d=il(d,h.mode,b,null),d.return=h,d;if(typeof d.then=="function")return z(h,ku(d),b);if(d.$$typeof===Vt)return z(h,Vu(h,d),b);Fu(h,d)}return null}function y(h,d,b,O){var H=d!==null?d.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return H!==null?null:r(h,d,""+b,O);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ne:return b.key===H?o(h,d,b,O):null;case K:return b.key===H?v(h,d,b,O):null;case pt:return b=dl(b),y(h,d,b,O)}if(ht(b)||V(b))return H!==null?null:S(h,d,b,O,null);if(typeof b.then=="function")return y(h,d,ku(b),O);if(b.$$typeof===Vt)return y(h,d,Vu(h,b),O);Fu(h,b)}return null}function x(h,d,b,O,H){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return h=h.get(b)||null,r(d,h,""+O,H);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case ne:return h=h.get(O.key===null?b:O.key)||null,o(d,h,O,H);case K:return h=h.get(O.key===null?b:O.key)||null,v(d,h,O,H);case pt:return O=dl(O),x(h,d,b,O,H)}if(ht(O)||V(O))return h=h.get(b)||null,S(d,h,O,H,null);if(typeof O.then=="function")return x(h,d,b,ku(O),H);if(O.$$typeof===Vt)return x(h,d,b,Vu(d,O),H);Fu(d,O)}return null}function U(h,d,b,O){for(var H=null,ot=null,G=d,k=d=0,Gt=null;G!==null&&k<b.length;k++){G.index>k?(Gt=G,G=null):Gt=G.sibling;var gt=y(h,G,b[k],O);if(gt===null){G===null&&(G=Gt);break}t&&G&&gt.alternate===null&&e(h,G),d=u(gt,d,k),ot===null?H=gt:ot.sibling=gt,ot=gt,G=Gt}if(k===b.length)return a(h,G),ut&&oa(h,k),H;if(G===null){for(;k<b.length;k++)G=z(h,b[k],O),G!==null&&(d=u(G,d,k),ot===null?H=G:ot.sibling=G,ot=G);return ut&&oa(h,k),H}for(G=l(G);k<b.length;k++)Gt=x(G,h,k,b[k],O),Gt!==null&&(t&&(gt=Gt.alternate,gt!==null&&G.delete(gt.key===null?k:gt.key)),d=u(Gt,d,k),ot===null?H=Gt:ot.sibling=Gt,ot=Gt);return t&&G.forEach(function($a){return e(h,$a)}),ut&&oa(h,k),H}function q(h,d,b,O){if(b==null)throw Error(s(151));for(var H=null,ot=null,G=d,k=d=0,Gt=null,gt=b.next();G!==null&&!gt.done;k++,gt=b.next()){G.index>k?(Gt=G,G=null):Gt=G.sibling;var $a=y(h,G,gt.value,O);if($a===null){G===null&&(G=Gt);break}t&&G&&$a.alternate===null&&e(h,G),d=u($a,d,k),ot===null?H=$a:ot.sibling=$a,ot=$a,G=Gt}if(gt.done)return a(h,G),ut&&oa(h,k),H;if(G===null){for(;!gt.done;k++,gt=b.next())gt=z(h,gt.value,O),gt!==null&&(d=u(gt,d,k),ot===null?H=gt:ot.sibling=gt,ot=gt);return ut&&oa(h,k),H}for(G=l(G);!gt.done;k++,gt=b.next())gt=x(G,h,k,gt.value,O),gt!==null&&(t&&(Gt=gt.alternate,Gt!==null&&G.delete(Gt.key===null?k:Gt.key)),d=u(gt,d,k),ot===null?H=gt:ot.sibling=gt,ot=gt);return t&&G.forEach(function(Wy){return e(h,Wy)}),ut&&oa(h,k),H}function lt(h,d,b,O){if(typeof b=="object"&&b!==null&&b.type===Ut&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case ne:t:{for(var H=b.key;d!==null;){if(d.key===H){if(H=b.type,H===Ut){if(d.tag===7){a(h,d.sibling),O=n(d,b.props.children),Ua(O,b),O.return=h,h=O;break t}}else if(d.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===pt&&dl(H)===d.type){a(h,d.sibling),O=n(d,b.props),Ua(O,b),O.return=h,h=O;break t}a(h,d);break}else e(h,d);d=d.sibling}b.type===Ut?(O=il(b.props.children,h.mode,O,b.key),Ua(O,b),O.return=h,h=O):(O=qu(b.type,b.key,b.props,null,h.mode,O),Ua(O,b),O.return=h,h=O)}return c(h);case K:t:{for(H=b.key;d!==null;){if(d.key===H)if(d.tag===4&&d.stateNode.containerInfo===b.containerInfo&&d.stateNode.implementation===b.implementation){a(h,d.sibling),O=n(d,b.children||[]),O.return=h,h=O;break t}else{a(h,d);break}else e(h,d);d=d.sibling}O=Ac(b,h.mode,O),O.return=h,h=O}return c(h);case pt:return b=dl(b),lt(h,d,b,O)}if(ht(b))return U(h,d,b,O);if(V(b)){if(H=V(b),typeof H!="function")throw Error(s(150));return b=H.call(b),q(h,d,b,O)}if(typeof b.then=="function")return lt(h,d,ku(b),O);if(b.$$typeof===Vt)return lt(h,d,Vu(h,b),O);Fu(h,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,d!==null&&d.tag===6?(a(h,d.sibling),O=n(d,b),O.return=h,h=O):(a(h,d),O=_c(b,h.mode,O),O.return=h,h=O),c(h)):a(h,d)}return function(h,d,b,O){try{qn=0;var H=lt(h,d,b,O);return Vl=null,H}catch(G){if(G===Xl||G===Zu)throw G;var ot=oe(29,G,null,h.mode);return ot.lanes=O,ot.return=h,ot}}}var yl=io(!0),co=io(!1),Da=!1;function Lc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yc(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function wa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ra(t,e,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(vt&2)!==0){var n=l.pending;return n===null?e.next=e:(e.next=n.next,n.next=e),l.pending=e,e=Bu(t),Vs(t,null,a),e}return Hu(t,l,e,a),Bu(t)}function Ln(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,kf(t,a)}}function Qc(t,e){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var c={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?n=u=c:u=u.next=c,a=a.next}while(a!==null);u===null?n=u=e:u=u.next=e}else n=u=e;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Gc=!1;function Yn(){if(Gc){var t=Gl;if(t!==null)throw t}}function Qn(t,e,a,l){Gc=!1;var n=t.updateQueue;Da=!1;var u=n.firstBaseUpdate,c=n.lastBaseUpdate,r=n.shared.pending;if(r!==null){n.shared.pending=null;var o=r,v=o.next;o.next=null,c===null?u=v:c.next=v,c=o;var S=t.alternate;S!==null&&(S=S.updateQueue,r=S.lastBaseUpdate,r!==c&&(r===null?S.firstBaseUpdate=v:r.next=v,S.lastBaseUpdate=o))}if(u!==null){var z=n.baseState;c=0,S=v=o=null,r=u;do{var y=r.lane&-536870913,x=y!==r.lane;if(x?(st&y)===y:(l&y)===y){y!==0&&y===ol&&(Gc=!0),S!==null&&(S=S.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});t:{var U=t,q=r;y=e;var lt=a;switch(q.tag){case 1:if(U=q.payload,typeof U=="function"){z=U.call(lt,z,y);break t}z=U;break t;case 3:U.flags=U.flags&-65537|128;case 0:if(U=q.payload,y=typeof U=="function"?U.call(lt,z,y):U,y==null)break t;z=Z({},z,y);break t;case 2:Da=!0}}y=r.callback,y!==null&&(t.flags|=64,x&&(t.flags|=8192),x=n.callbacks,x===null?n.callbacks=[y]:x.push(y))}else x={lane:y,tag:r.tag,payload:r.payload,callback:r.callback,next:null},S===null?(v=S=x,o=z):S=S.next=x,c|=y;if(r=r.next,r===null){if(r=n.shared.pending,r===null)break;x=r,r=x.next,x.next=null,n.lastBaseUpdate=x,n.shared.pending=null}}while(!0);S===null&&(o=z),n.baseState=o,n.firstBaseUpdate=v,n.lastBaseUpdate=S,u===null&&(n.shared.lanes=0),Qa|=c,t.lanes=c,t.memoizedState=z}}function ro(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function fo(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)ro(a[t],e)}var ja=Ve(null),$u=Ve(0);function so(t,e){t=pa,_t($u,t),_t(ja,e),pa=t|e.baseLanes}function Xc(){_t($u,pa),_t(ja,ja.current)}function Vc(){pa=$u.current,Ft(ja),Ft($u)}var It=Ve(null),le=null;function Ha(t){var e=t.alternate;_t(Pt,Pt.current&1),_t(It,t),le===null&&(e===null||ja.current!==null||e.memoizedState!==null)&&(le=t)}function Jc(t){_t(Pt,Pt.current),_t(It,t),le===null&&(le=t)}function oo(t){t.tag===22?(_t(Pt,Pt.current),_t(It,t),le===null&&(le=t)):Ba()}function Ba(){_t(Pt,Pt.current),_t(It,It.current)}function Te(t){Ft(It),le===t&&(le=null),Ft(Pt)}var Pt=Ve(0);function Gn(t,e){_t(It,It.current),_t(Pt,e)}function Zc(t){Ft(Pt),Ft(It),le===t&&(le=null)}function Wu(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||yf(a)||hf(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ma=0,at=null,Nt=null,Yt=null,Iu=!1,Jl=!1,hl=!1,Pu=0,Xn=0,Zl=null,pm=0;function Rt(){throw Error(s(321))}function Kc(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Se(t[a],e[a]))return!1;return!0}function kc(t,e,a,l,n,u){return ma=u,at=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Q.H=t===null||t.memoizedState===null?Fo:$o,hl=!1,u=a(l,n),hl=!1,Jl&&(u=mo(e,a,l,n)),go(t),u}function go(t){Q.H=ii;var e=Nt!==null&&Nt.next!==null;if(ma=0,Yt=Nt=at=null,Iu=!1,Xn=0,Zl=null,e)throw Error(s(300));t===null||Qt||(t=t.dependencies,t!==null&&Xu(t)&&(Qt=!0))}function mo(t,e,a,l){at=t;var n=0;do{if(Jl&&(Zl=null),Xn=0,Jl=!1,25<=n)throw Error(s(301));if(n+=1,Yt=Nt=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Q.H=zm,u=e(a,l)}while(Jl);return u}function bm(){var t=Q.H,e=t.useState()[0];return e=typeof e.then=="function"?Vn(e):e,t=t.useState()[0],(Nt!==null?Nt.memoizedState:null)!==t&&(at.flags|=1024),e}function Fc(){var t=Pu!==0;return Pu=0,t}function $c(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Wc(t){if(Iu){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Iu=!1}ma=0,Yt=Nt=at=null,Jl=!1,Xn=Pu=0,Zl=null}function ce(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Yt===null?at.memoizedState=Yt=t:Yt=Yt.next=t,Yt}function qt(){if(Nt===null){var t=at.alternate;t=t!==null?t.memoizedState:null}else t=Nt.next;var e=Yt===null?at.memoizedState:Yt.next;if(e!==null)Yt=e,Nt=t;else{if(t===null)throw at.alternate===null?Error(s(467)):Error(s(310));Nt=t,t={memoizedState:Nt.memoizedState,baseState:Nt.baseState,baseQueue:Nt.baseQueue,queue:Nt.queue,next:null},Yt===null?at.memoizedState=Yt=t:Yt=Yt.next=t}return Yt}function ti(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vn(t){var e=Xn;return Xn+=1,Zl===null&&(Zl=[]),t=lo(Zl,t,e),e=at,(Yt===null?e.memoizedState:Yt.next)===null&&(e=e.alternate,Q.H=e===null||e.memoizedState===null?Fo:$o),t}function ei(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vn(t);if(t.$$typeof===C)return;if(t.$$typeof===Vt)return Wt(t)}throw Error(s(438,String(t)))}function Ic(t){var e=null,a=at.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var l=at.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(n){return n.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=ti(),at.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),l=0;l<t;l++)a[l]=Pa;return e.index++,a}function ya(t,e){return typeof e=="function"?e(t):e}function ai(t){var e=qt();return Pc(e,Nt,t)}function Pc(t,e,a){var l=t.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=a;var n=t.baseQueue,u=l.pending;if(u!==null){if(n!==null){var c=n.next;n.next=u.next,u.next=c}e.baseQueue=n=u,l.pending=null}if(u=t.baseState,n===null)t.memoizedState=u;else{e=n.next;var r=c=null,o=null,v=e,S=!1;do{var z=v.lane&-536870913;if(z!==v.lane?(st&z)===z:(ma&z)===z){var y=v.revertLane;if(y===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),z===ol&&(S=!0);else if((ma&y)===y){v=v.next,y===ol&&(S=!0);continue}else z={lane:0,revertLane:v.revertLane,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},o===null?(r=o=z,c=u):o=o.next=z,at.lanes|=y,Qa|=y;z=v.action,hl&&a(u,z),u=v.hasEagerState?v.eagerState:a(u,z)}else y={lane:z,revertLane:v.revertLane,gesture:v.gesture,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},o===null?(r=o=y,c=u):o=o.next=y,at.lanes|=z,Qa|=z;v=v.next}while(v!==null&&v!==e);if(o===null?c=u:o.next=r,!Se(u,t.memoizedState)&&(Qt=!0,S&&(a=Gl,a!==null)))throw a;t.memoizedState=u,t.baseState=c,t.baseQueue=o,l.lastRenderedState=u}return n===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function tr(t){var e=qt(),a=e.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var l=a.dispatch,n=a.pending,u=e.memoizedState;if(n!==null){a.pending=null;var c=n=n.next;do u=t(u,c.action),c=c.next;while(c!==n);Se(u,e.memoizedState)||(Qt=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),a.lastRenderedState=u}return[u,l]}function yo(t,e,a){var l=at,n=qt(),u=ut;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=e();var c=!Se((Nt||n).memoizedState,a);if(c&&(n.memoizedState=a,Qt=!0),n=n.queue,lr(po.bind(null,l,n,t),[t]),t=n.getSnapshot!==e||c||Yt!==null&&(Yt.memoizedState.tag&1)!==0,Kl(t?9:8,{destroy:void 0},vo.bind(null,l,n,a,e),null),t){if(l.flags|=2048,zt===null)throw Error(s(349));u||(ma&127)!==0||ho(l,e,a)}return a}function ho(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=at.updateQueue,e===null?(e=ti(),at.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function vo(t,e,a,l){e.value=a,e.getSnapshot=l,bo(e)&&xo(t)}function po(t,e,a){return a(function(){bo(e)&&xo(t)})}function bo(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Se(t,a)}catch{return!0}}function xo(t){var e=ul(t,2);e!==null&&ye(e,t,2)}function er(t){var e=ce();if(typeof t=="function"){var a=t;if(t=a(),hl){Na(!0);try{a()}finally{Na(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:t},e}function So(t,e,a,l){return t.baseState=a,Pc(t,Nt,typeof l=="function"?l:ya)}function xm(t,e,a,l,n){if(ui(t))throw Error(s(485));if(t=e.action,t!==null){var u={payload:n,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){u.listeners.push(c)}};Q.T!==null?a(!0):u.isTransition=!1,l(u),a=e.pending,a===null?(u.next=e.pending=u,To(e,u)):(u.next=a.next,e.pending=a.next=u)}}function To(t,e){var a=e.action,l=e.payload,n=t.state;if(e.isTransition){var u=Q.T,c={};c.types=u!==null?u.types:null,Q.T=c;try{var r=a(n,l),o=Q.S;o!==null&&o(c,r),Eo(t,e,r)}catch(v){ar(t,e,v)}finally{u!==null&&c.types!==null&&(u.types=c.types),Q.T=u}}else try{u=a(n,l),Eo(t,e,u)}catch(v){ar(t,e,v)}}function Eo(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){No(t,e,l)},function(l){return ar(t,e,l)}):No(t,e,a)}function No(t,e,a){e.status="fulfilled",e.value=a,Oo(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,To(t,a)))}function ar(t,e,a){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=a,Oo(e),e=e.next;while(e!==l)}t.action=null}function Oo(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function zo(t,e){return e}function Mo(t,e){if(ut){var a=zt.formState;if(a!==null){t:{var l=at;if(ut){if(At){e:{for(var n=At,u=we;n.nodeType!==8;){if(!u){n=null;break e}if(n=je(n.nextSibling),n===null){n=null;break e}}u=n.data,n=u==="F!"||u==="F"?n:null}if(n){At=je(n.nextSibling),l=n.data==="F!";break t}}Aa(l)}l=!1}l&&(e=a[0])}}return a=ce(),a.memoizedState=a.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zo,lastRenderedState:e},a.queue=l,a=Zo.bind(null,at,l),l.dispatch=a,l=er(!1),u=rr.bind(null,at,!1,l.queue),l=ce(),n={state:e,dispatch:null,action:t,pending:null},l.queue=n,a=xm.bind(null,at,n,u,a),n.dispatch=a,l.memoizedState=t,[e,a,!1]}function _o(t){var e=qt();return Ao(e,Nt,t)}function Ao(t,e,a){if(e=Pc(t,e,zo)[0],t=ai(ya)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=Vn(e)}catch(c){throw c===Xl?Zu:c}else l=e;e=qt();var n=e.queue,u=n.dispatch;return a!==e.memoizedState&&(at.flags|=2048,Kl(9,{destroy:void 0},Sm.bind(null,n,a),null)),[l,u,t]}function Sm(t,e){t.action=e}function Co(t){var e=qt(),a=Nt;if(a!==null)return Ao(e,a,t);qt(),e=e.memoizedState,a=qt();var l=a.queue.dispatch;return a.memoizedState=t,[e,l,!1]}function Kl(t,e,a,l){return t={tag:t,create:a,deps:l,inst:e,next:null},e=at.updateQueue,e===null&&(e=ti(),at.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,e.lastEffect=t),t}function Uo(){return qt().memoizedState}function li(t,e,a,l){var n=ce();at.flags|=t,n.memoizedState=Kl(1|e,{destroy:void 0},a,l===void 0?null:l)}function ni(t,e,a,l){var n=qt();l=l===void 0?null:l;var u=n.memoizedState.inst;Nt!==null&&l!==null&&Kc(l,Nt.memoizedState.deps)?n.memoizedState=Kl(e,u,a,l):(at.flags|=t,n.memoizedState=Kl(1|e,u,a,l))}function Do(t,e){li(8390656,8,t,e)}function lr(t,e){ni(2048,8,t,e)}function Tm(t){at.flags|=4;var e=at.updateQueue;if(e===null)e=ti(),at.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function wo(t){var e=qt().memoizedState;return Tm({ref:e,nextImpl:t}),function(){if((vt&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function Ro(t,e){return ni(4,2,t,e)}function jo(t,e){return ni(4,4,t,e)}function Ho(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Bo(t,e,a){a=a!=null?a.concat([t]):null,ni(4,4,Ho.bind(null,e,t),a)}function nr(){}function qo(t,e){var a=qt();e=e===void 0?null:e;var l=a.memoizedState;return e!==null&&Kc(e,l[1])?l[0]:(a.memoizedState=[t,e],t)}function Lo(t,e){var a=qt();e=e===void 0?null:e;var l=a.memoizedState;if(e!==null&&Kc(e,l[1]))return l[0];if(l=t(),hl){Na(!0);try{t()}finally{Na(!1)}}return a.memoizedState=[l,e],l}function ur(t,e,a){return a===void 0||(ma&1073741824)!==0&&(st&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=F0(),at.lanes|=t,Qa|=t,a)}function Yo(t,e,a,l){return Se(a,e)?a:ja.current!==null?(t=ur(t,a,l),Se(t,e)||(Qt=!0),t):(ma&106)===0||(ma&1073741824)!==0&&(st&261930)===0?(Qt=!0,t.memoizedState=a):(t=F0(),at.lanes|=t,Qa|=t,e)}function Qo(t,e,a,l,n){var u=I.p;I.p=u!==0&&8>u?u:8;var c=Q.T,r={};r.types=c!==null?c.types:null,Q.T=r,rr(t,!1,e,a);try{var o=n(),v=Q.S;if(v!==null&&v(r,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var S=vm(o,l);Jn(t,e,S,ze(t))}else Jn(t,e,l,ze(t))}catch(z){Jn(t,e,{then:function(){},status:"rejected",reason:z},ze())}finally{I.p=u,c!==null&&r.types!==null&&(c.types=r.types),Q.T=c}}function Em(){}function ir(t,e,a,l){if(t.tag!==5)throw Error(s(476));var n=Go(t).queue;Qo(t,n,e,na,a===null?Em:function(){return Xo(t),a(l)})}function Go(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:na,baseState:na,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:na},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Xo(t){var e=Go(t);e.next===null&&(e=t.alternate.memoizedState),Jn(t,e.next.queue,{},ze())}function cr(){return Wt(dn)}function Vo(){return qt().memoizedState}function Jo(){return qt().memoizedState}function Nm(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=ze();t=wa(a);var l=Ra(e,t,a);l!==null&&(ye(l,e,a),Ln(l,e,a)),e={cache:jc()},t.payload=e;return}e=e.return}}function Om(t,e,a){var l=ze();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ui(t)?Ko(e,a):(a=zc(t,e,a,l),a!==null&&(ye(a,t,l),ko(a,e,l)))}function Zo(t,e,a){var l=ze();Jn(t,e,a,l)}function Jn(t,e,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ui(t))Ko(e,n);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var c=e.lastRenderedState,r=u(c,a);if(n.hasEagerState=!0,n.eagerState=r,Se(r,c))return Hu(t,e,n,0),zt===null&&ju(),!1}catch{}if(a=zc(t,e,n,l),a!==null)return ye(a,t,l),ko(a,e,l),!0}return!1}function rr(t,e,a,l){if(l={lane:2,revertLane:Ir(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},ui(t)){if(e)throw Error(s(479))}else e=zc(t,a,l,2),e!==null&&ye(e,t,2)}function ui(t){var e=t.alternate;return t===at||e!==null&&e===at}function Ko(t,e){Jl=Iu=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function ko(t,e,a){if((a&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,kf(t,a)}}var ii={readContext:Wt,use:ei,useCallback:Rt,useContext:Rt,useEffect:Rt,useImperativeHandle:Rt,useLayoutEffect:Rt,useInsertionEffect:Rt,useMemo:Rt,useReducer:Rt,useRef:Rt,useState:Rt,useDebugValue:Rt,useDeferredValue:Rt,useTransition:Rt,useSyncExternalStore:Rt,useId:Rt,useHostTransitionStatus:Rt,useFormState:Rt,useActionState:Rt,useOptimistic:Rt,useMemoCache:Rt,useCacheRefresh:Rt,useEffectEvent:Rt},Fo={readContext:Wt,use:ei,useCallback:function(t,e){return ce().memoizedState=[t,e===void 0?null:e],t},useContext:Wt,useEffect:Do,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,li(4194308,4,Ho.bind(null,e,t),a)},useLayoutEffect:function(t,e){return li(4194308,4,t,e)},useInsertionEffect:function(t,e){li(4,2,t,e)},useMemo:function(t,e){var a=ce();e=e===void 0?null:e;var l=t();if(hl){Na(!0);try{t()}finally{Na(!1)}}return a.memoizedState=[l,e],l},useReducer:function(t,e,a){var l=ce();if(a!==void 0){var n=a(e);if(hl){Na(!0);try{a(e)}finally{Na(!1)}}}else n=e;return l.memoizedState=l.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},l.queue=t,t=t.dispatch=Om.bind(null,at,t),[l.memoizedState,t]},useRef:function(t){var e=ce();return t={current:t},e.memoizedState=t},useState:function(t){t=er(t);var e=t.queue,a=Zo.bind(null,at,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:nr,useDeferredValue:function(t,e){var a=ce();return ur(a,t,e)},useTransition:function(){var t=er(!1);return t=Qo.bind(null,at,t.queue,!0,!1),ce().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var l=at,n=ce();if(ut){if(a===void 0)throw Error(s(407));a=a()}else{if(a=e(),zt===null)throw Error(s(349));(st&127)!==0||ho(l,e,a)}n.memoizedState=a;var u={value:a,getSnapshot:e};return n.queue=u,Do(po.bind(null,l,u,t),[t]),l.flags|=2048,Kl(9,{destroy:void 0},vo.bind(null,l,u,a,e),null),a},useId:function(){var t=ce(),e=zt.identifierPrefix;if(ut){var a=ke,l=Ke;a=(l&~(1<<32-be(l)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Pu++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=pm++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:cr,useFormState:Mo,useActionState:Mo,useOptimistic:function(t){var e=ce();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=rr.bind(null,at,!0,a),a.dispatch=e,[t,e]},useMemoCache:Ic,useCacheRefresh:function(){return ce().memoizedState=Nm.bind(null,at)},useEffectEvent:function(t){var e=ce(),a={impl:t};return e.memoizedState=a,function(){if((vt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},$o={readContext:Wt,use:ei,useCallback:qo,useContext:Wt,useEffect:lr,useImperativeHandle:Bo,useInsertionEffect:Ro,useLayoutEffect:jo,useMemo:Lo,useReducer:ai,useRef:Uo,useState:function(){return ai(ya)},useDebugValue:nr,useDeferredValue:function(t,e){var a=qt();return Yo(a,Nt.memoizedState,t,e)},useTransition:function(){var t=ai(ya)[0],e=qt().memoizedState;return[typeof t=="boolean"?t:Vn(t),e]},useSyncExternalStore:yo,useId:Vo,useHostTransitionStatus:cr,useFormState:_o,useActionState:_o,useOptimistic:function(t,e){var a=qt();return So(a,Nt,t,e)},useMemoCache:Ic,useCacheRefresh:Jo,useEffectEvent:wo},zm={readContext:Wt,use:ei,useCallback:qo,useContext:Wt,useEffect:lr,useImperativeHandle:Bo,useInsertionEffect:Ro,useLayoutEffect:jo,useMemo:Lo,useReducer:tr,useRef:Uo,useState:function(){return tr(ya)},useDebugValue:nr,useDeferredValue:function(t,e){var a=qt();return Nt===null?ur(a,t,e):Yo(a,Nt.memoizedState,t,e)},useTransition:function(){var t=tr(ya)[0],e=qt().memoizedState;return[typeof t=="boolean"?t:Vn(t),e]},useSyncExternalStore:yo,useId:Vo,useHostTransitionStatus:cr,useFormState:Co,useActionState:Co,useOptimistic:function(t,e){var a=qt();return Nt!==null?So(a,Nt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ic,useCacheRefresh:Jo,useEffectEvent:wo};function fr(t,e,a,l){e=t.memoizedState,a=a(l,e),a=a==null?e:Z({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var sr={enqueueSetState:function(t,e,a){t=t._reactInternals;var l=ze(),n=wa(l);n.payload=e,a!=null&&(n.callback=a),e=Ra(t,n,l),e!==null&&(ye(e,t,l),Ln(e,t,l))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var l=ze(),n=wa(l);n.tag=1,n.payload=e,a!=null&&(n.callback=a),e=Ra(t,n,l),e!==null&&(ye(e,t,l),Ln(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=ze(),l=wa(a);l.tag=2,e!=null&&(l.callback=e),e=Ra(t,l,a),e!==null&&(ye(e,t,a),Ln(e,t,a))}};function Wo(t,e,a,l,n,u,c){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,u,c):e.prototype&&e.prototype.isPureReactComponent?!Un(a,l)||!Un(n,u):!0}function Io(t,e,a,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,l),e.state!==t&&sr.enqueueReplaceState(e,e.state,null)}function vl(t,e){var a=e;if("ref"in e){a={};for(var l in e)l!=="ref"&&(a[l]=e[l])}if(t=t.defaultProps){a===e&&(a=Z({},a));for(var n in t)a[n]===void 0&&(a[n]=t[n])}return a}function Po(t){Ru(t)}function t0(t){console.error(t)}function e0(t){Ru(t)}function ci(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function a0(t,e,a){try{var l=t.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function or(t,e,a){return a=wa(a),a.tag=3,a.payload={element:null},a.callback=function(){ci(t,e)},a}function l0(t){return t=wa(t),t.tag=3,t}function n0(t,e,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var u=l.value;t.payload=function(){return n(u)},t.callback=function(){a0(e,a,l)}}var c=a.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(t.callback=function(){a0(e,a,l),typeof n!="function"&&(Ga===null?Ga=new Set([this]):Ga.add(this));var r=l.stack;this.componentDidCatch(l.value,{componentStack:r!==null?r:""})})}function Mm(t,e,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=a.alternate,e!==null&&fl(e,a,n,!0),a=It.current,a!==null){switch(a.tag){case 31:case 13:case 19:return le===null?_i():a.alternate===null&&jt===0&&(jt=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Ku?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([l]):e.add(l),Fr(t,l,n)),!1;case 22:return a.flags|=65536,l===Ku?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([l]):a.add(l)),Fr(t,l,n)),!1}throw Error(s(435,a.tag))}return Fr(t,l,n),_i(),!1}if(ut)return e=It.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=n,l!==Uc&&(t=Error(s(422),{cause:l}),Rn(Ce(t,a)))):(l!==Uc&&(e=Error(s(423),{cause:l}),Rn(Ce(e,a))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,l=Ce(l,a),n=or(t.stateNode,l,n),Qc(t,n),jt!==4&&(jt=2)),!1;var u=Error(s(520),{cause:l});if(u=Ce(u,a),Pn===null?Pn=[u]:Pn.push(u),jt!==4&&(jt=2),e===null)return!0;l=Ce(l,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=n&-n,a.lanes|=t,t=or(a.stateNode,l,t),Qc(a,t),!1;case 1:if(e=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ga===null||!Ga.has(u))))return a.flags|=65536,n&=-n,a.lanes|=n,n=l0(n),n0(n,t,a,l),Qc(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var gr=Error(s(461)),Qt=!1;function Xt(t,e,a,l){e.child=t===null?co(e,null,a,l):yl(e,t.child,a,l)}function u0(t,e,a,l,n){a=a.render;var u=e.ref;if("ref"in l){var c={};for(var r in l)r!=="ref"&&(c[r]=l[r])}else c=l;return sl(e),l=kc(t,e,a,c,u,n),r=Fc(),t!==null&&!Qt?($c(t,e,n),ha(t,e,n)):(ut&&r&&Yu(e),e.flags|=1,Xt(t,e,l,n),e.child)}function i0(t,e,a,l,n){if(t===null){var u=a.type;return typeof u=="function"&&!Mc(u)&&u.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=u,c0(t,e,u,l,n)):(t=qu(a.type,null,l,e,e.mode,n),t.ref=e.ref,t.return=e,e.child=t)}if(u=t.child,!xr(t,n)){var c=u.memoizedProps;if(a=a.compare,a=a!==null?a:Un,a(c,l)&&t.ref===e.ref)return ha(t,e,n)}return e.flags|=1,t=sa(u,l),t.ref=e.ref,t.return=e,e.child=t}function c0(t,e,a,l,n){if(t!==null){var u=t.memoizedProps;if(Un(u,l)&&t.ref===e.ref)if(Qt=!1,e.pendingProps=l=u,xr(t,n))(t.flags&131072)!==0&&(Qt=!0);else return e.lanes=t.lanes,ha(t,e,n)}return dr(t,e,a,l,n)}function r0(t,e,a,l){var n=l.children,u=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(l=e.child=t.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~u}else l=0,e.child=null;return f0(t,e,u,a,l)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ju(e,u!==null?u.cachePool:null),u!==null?so(e,u):Xc(),oo(e);else return l=e.lanes=536870912,f0(t,e,u!==null?u.baseLanes|a:a,a,l)}else u!==null?(Ju(e,u.cachePool),so(e,u),Ba(),e.memoizedState=null):(t!==null&&Ju(e,null),Xc(),Ba());return Xt(t,e,n,a),e.child}function Zn(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function f0(t,e,a,l,n){var u=Bc();return u=u===null?null:{parent:Lt._currentValue,pool:u},e.memoizedState={baseLanes:a,cachePool:u},t!==null&&Ju(e,null),Xc(),oo(e),t!==null&&fl(t,e,l,!0),e.childLanes=n,null}function ri(t,e){return e=fi({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function s0(t,e,a){return yl(e,t.child,null,a),t=ri(e,e.pendingProps),t.flags|=2,Te(e),e.memoizedState=null,t}function _m(t,e,a){var l=e.pendingProps,n=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ut){if(l.mode==="hidden")return t=ri(e,l),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Zn(null,t);if(Jc(e),(t=At)?(t=H1(t,we),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ma!==null?{id:Ke,overflow:ke}:null,retryLane:536870912,hydrationErrors:null},a=Zs(t),a.return=e,e.child=a,Zt=e,At=null)):t=null,t===null)throw Aa(e);return e.lanes=536870912,null}return ri(e,l)}var u=t.memoizedState;if(u!==null){var c=u.dehydrated;if(Jc(e),n)if(e.flags&256)e.flags&=-257,e=s0(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(Qt||fl(t,e,a,!1),n=(a&t.childLanes)!==0,Qt||n){if(ja.current===null){if(l=zt,l!==null&&(c=Ff(l,a),c!==0&&c!==u.retryLane))throw u.retryLane=c,ul(t,c),ye(l,t,c),gr;_i()}e=s0(t,e,a)}else t=u.treeContext,At=je(c.nextSibling),Zt=e,ut=!0,_a=null,we=!1,t!==null&&Fs(e,t),e=ri(e,l),e.flags|=134221824;return e}return t=sa(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function kl(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function dr(t,e,a,l,n){return sl(e),a=kc(t,e,a,l,void 0,n),l=Fc(),t!==null&&!Qt?($c(t,e,n),ha(t,e,n)):(ut&&l&&Yu(e),e.flags|=1,Xt(t,e,a,n),e.child)}function o0(t,e,a,l,n,u){return sl(e),e.updateQueue=null,a=mo(e,l,a,n),go(t),l=Fc(),t!==null&&!Qt?($c(t,e,u),ha(t,e,u)):(ut&&l&&Yu(e),e.flags|=1,Xt(t,e,a,u),e.child)}function g0(t,e,a,l,n){if(sl(e),e.stateNode===null){var u=ql,c=a.contextType;typeof c=="object"&&c!==null&&(u=Wt(c)),u=new a(l,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=sr,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=l,u.state=e.memoizedState,u.refs={},Lc(e),c=a.contextType,u.context=typeof c=="object"&&c!==null?Wt(c):ql,u.state=e.memoizedState,c=a.getDerivedStateFromProps,typeof c=="function"&&(fr(e,a,c,l),u.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(c=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),c!==u.state&&sr.enqueueReplaceState(u,u.state,null),Qn(e,l,u,n),Yn(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){u=e.stateNode;var r=e.memoizedProps,o=vl(a,r);u.props=o;var v=u.context,S=a.contextType;c=ql,typeof S=="object"&&S!==null&&(c=Wt(S));var z=a.getDerivedStateFromProps;S=typeof z=="function"||typeof u.getSnapshotBeforeUpdate=="function",r=e.pendingProps!==r,S||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(r||v!==c)&&Io(e,u,l,c),Da=!1;var y=e.memoizedState;u.state=y,Qn(e,l,u,n),Yn(),v=e.memoizedState,r||y!==v||Da?(typeof z=="function"&&(fr(e,a,z,l),v=e.memoizedState),(o=Da||Wo(e,a,o,l,y,v,c))?(S||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=v),u.props=l,u.state=v,u.context=c,l=o):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{u=e.stateNode,Yc(t,e),c=e.memoizedProps,S=vl(a,c),u.props=S,z=e.pendingProps,y=u.context,v=a.contextType,o=ql,typeof v=="object"&&v!==null&&(o=Wt(v)),r=a.getDerivedStateFromProps,(v=typeof r=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(c!==z||y!==o)&&Io(e,u,l,o),Da=!1,y=e.memoizedState,u.state=y,Qn(e,l,u,n),Yn();var x=e.memoizedState;c!==z||y!==x||Da||t!==null&&t.dependencies!==null&&Xu(t.dependencies)?(typeof r=="function"&&(fr(e,a,r,l),x=e.memoizedState),(S=Da||Wo(e,a,S,l,y,x,o)||t!==null&&t.dependencies!==null&&Xu(t.dependencies))?(v||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,x,o),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,x,o)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=x),u.props=l,u.state=x,u.context=o,l=S):(typeof u.componentDidUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),l=!1)}return u=l,kl(t,e),l=(e.flags&128)!==0,u||l?(u=e.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,t!==null&&l?(e.child=yl(e,t.child,null,n),e.child=yl(e,null,a,n)):Xt(t,e,a,n),e.memoizedState=u.state,t=e.child):t=ha(t,e,n),t}function d0(t,e,a,l){return cl(),e.flags|=256,Xt(t,e,a,l),e.child}var mr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yr(t){return{baseLanes:t,cachePool:eo()}}function hr(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Oe),t}function m0(t,e,a){var l=e.pendingProps,n=!1,u=(e.flags&128)!==0,c;if((c=u)||(c=t!==null&&t.memoizedState===null?!1:(Pt.current&2)!==0),c&&(n=!0,e.flags&=-129),c=(e.flags&32)!==0,e.flags&=-33,t===null){if(ut){if(n?Ha(e):Ba(),(t=At)?(t=H1(t,we),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ma!==null?{id:Ke,overflow:ke}:null,retryLane:536870912,hydrationErrors:null},a=Zs(t),a.return=e,e.child=a,Zt=e,At=null)):t=null,t===null)throw Aa(e);return hf(t)?e.lanes=32:e.lanes=536870912,null}return u=l.children,l=l.fallback,n?(Ba(),n=e.mode,u=fi({mode:"hidden",children:u},n),l=il(l,n,a,null),u.return=e,l.return=e,u.sibling=l,e.child=u,l=e.child,l.memoizedState=yr(a),l.childLanes=hr(t,c,a),e.memoizedState=mr,Zn(null,l)):(Ha(e),vr(e,u))}var r=t.memoizedState;if(r!==null){var o=r.dehydrated;if(o!==null)return Am(t,e,u,c,l,o,r,a)}return n?(Ba(),n=l.fallback,u=e.mode,r=t.child,o=r.sibling,l=sa(r,{mode:"hidden",children:l.children}),l.subtreeFlags=r.subtreeFlags&1206910976,o!==null?n=sa(o,n):(n=il(n,u,a,null),n.flags|=2),n.return=e,l.return=e,l.sibling=n,e.child=l,Zn(null,l),l=e.child,n=t.child.memoizedState,n===null?n=yr(a):(u=n.cachePool,u!==null?(r=Lt._currentValue,u=u.parent!==r?{parent:r,pool:r}:u):u=eo(),n={baseLanes:n.baseLanes|a,cachePool:u}),l.memoizedState=n,l.childLanes=hr(t,c,a),e.memoizedState=mr,Zn(t.child,l)):(Ha(e),a=t.child,t=a.sibling,a=sa(a,{mode:"visible",children:l.children}),a.return=e,a.sibling=null,t!==null&&(c=e.deletions,c===null?(e.deletions=[t],e.flags|=16):c.push(t)),e.child=a,e.memoizedState=null,a)}function vr(t,e){return e=fi({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function fi(t,e){return t=oe(22,t,null,e),t.lanes=0,t}function si(t,e,a){return yl(e,t.child,null,a),t=vr(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Am(t,e,a,l,n,u,c,r){if(a)return e.flags&256?(Ha(e),e.flags&=-257,si(t,e,r)):e.memoizedState!==null?(Ba(),e.child=t.child,e.flags|=128,null):(Ba(),u=n.fallback,c=e.mode,n=fi({mode:"visible",children:n.children},c),u=il(u,c,r,null),u.flags|=2,n.return=e,u.return=e,n.sibling=u,e.child=n,yl(e,t.child,null,r),n=e.child,n.memoizedState=yr(r),n.childLanes=hr(t,l,r),e.memoizedState=mr,Zn(null,n));if(Ha(e),hf(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var o=l.dgst;return l=o,l!==""&&(n=Error(s(419)),n.stack="",n.digest=l,Rn({value:n,source:null,stack:null})),si(t,e,r)}if(Qt||fl(t,e,r,!1),l=(r&t.childLanes)!==0,Qt||l){if(ja.current!==null)return si(t,e,r);if(l=zt,l!==null&&(n=Ff(l,r),n!==0&&n!==c.retryLane))throw c.retryLane=n,ul(t,n),ye(l,t,n),gr;return yf(u)||_i(),si(t,e,r)}return yf(u)?(e.flags|=192,e.child=t.child,null):(t=c.treeContext,At=je(u.nextSibling),Zt=e,ut=!0,_a=null,we=!1,t!==null&&Fs(e,t),e=vr(e,n.children),e.flags|=134221824,e)}function y0(t,e,a){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),Gu(t.return,e,a)}function h0(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Wu(a)===null&&(e=t),t=t.sibling}return e}function oi(t,e,a,l,n,u){var c=t.memoizedState;c===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:u}:(c.isBackwards=e,c.rendering=null,c.renderingStartTime=0,c.last=l,c.tail=a,c.tailMode=n,c.treeForkCount=u)}function pr(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function br(t,e,a){var l=e.pendingProps,n=l.revealOrder,u=l.tail;l=l.children;var c=Pt.current;if(e.flags&128)return Gn(e,c),null;var r=(c&2)!==0;if(r?(c=c&1|2,e.flags|=128):c&=1,Gn(e,c),n==="backwards"&&t!==null?(pr(t),Xt(t,e,l,a),pr(t)):Xt(t,e,l,a),l=ut?wn:0,!r&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&y0(t,a,e);else if(t.tag===19)y0(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case"backwards":a=h0(e.child),a===null?(n=e.child,e.child=null):(n=a.sibling,a.sibling=null,pr(e)),oi(e,!0,n,null,u,l);break;case"unstable_legacy-backwards":for(a=null,n=e.child,e.child=null;n!==null;){if(t=n.alternate,t!==null&&Wu(t)===null){e.child=n;break}t=n.sibling,n.sibling=a,a=n,n=t}oi(e,!0,a,null,u,l);break;case"together":oi(e,!1,null,null,void 0,l);break;case"independent":e.memoizedState=null;break;default:a=h0(e.child),a===null?(n=e.child,e.child=null):(n=a.sibling,a.sibling=null),oi(e,!1,n,a,u,l)}return e.child}function v0(t,e,a){var l=e.pendingProps;return Ca(e,e.type,l.value),Xt(t,e,l.children,a),e.child}function ha(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Qa|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(fl(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,a=sa(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=sa(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function xr(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Xu(t)))}function Cm(t,e,a){switch(e.tag){case 3:hu(e,e.stateNode.containerInfo),Ca(e,Lt,t.memoizedState.cache),cl();break;case 27:case 5:Ki(e);break;case 4:hu(e,e.stateNode.containerInfo);break;case 10:Ca(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Jc(e),null;break;case 13:var l=e.memoizedState;if(l!==null){if(l.dehydrated!==null)return Ha(e),e.flags|=128,null;l=fl(t,e,a,!1);var n=e.child.childLanes;return l||(a&n)!==0?m0(t,e,a):(Ha(e),t=ha(t,e,a),t!==null?t.sibling:null)}Ha(e);break;case 19:if(e.flags&128)return br(t,e,a);if(n=(t.flags&128)!==0,l=(a&e.childLanes)!==0,l||(fl(t,e,a,!1),l=(a&e.childLanes)!==0),n){if(l)return br(t,e,a);e.flags|=128}if(n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),Gn(e,Pt.current),l)break;return null;case 22:return e.lanes=0,r0(t,e,a,e.pendingProps);case 24:Ca(e,Lt,t.memoizedState.cache)}return ha(t,e,a)}function p0(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Qt=!0;else{if(!xr(t,a)&&(e.flags&128)===0)return Qt=!1,Cm(t,e,a);Qt=(t.flags&131072)!==0}else Qt=!1,ut&&(e.flags&1048576)!==0&&ks(e,wn,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=dl(e.elementType),e.type=t,typeof t=="function")Mc(t)?(l=vl(t,l),e.tag=1,e=g0(null,e,t,l,a)):(e.tag=0,e=dr(null,e,t,l,a));else{if(t!=null){var n=t.$$typeof;if(n===j){e.tag=11,e=u0(null,e,t,l,a);break t}else if(n===Ot){e.tag=14,e=i0(null,e,t,l,a);break t}else if(n===Vt){e.tag=10,e.type=t,e=v0(null,e,a);break t}}throw e=mt(t)||t,Error(s(306,e,""))}}return e;case 0:return dr(t,e,e.type,e.pendingProps,a);case 1:return l=e.type,n=vl(l,e.pendingProps),g0(t,e,l,n,a);case 3:t:{if(hu(e,e.stateNode.containerInfo),t===null)throw Error(s(387));l=e.pendingProps;var u=e.memoizedState;n=u.element,Yc(t,e),Qn(e,l,null,a);var c=e.memoizedState;if(l=c.cache,Ca(e,Lt,l),l!==u.cache&&Rc(e,[Lt],a,!0),Yn(),l=c.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:c.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=d0(t,e,l,a);break t}else if(l!==n){n=Ce(Error(s(424)),e),Rn(n),e=d0(t,e,l,a);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,At=je(t.firstChild),Zt=e,ut=!0,_a=null,we=!0,a=co(e,null,l,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(cl(),l===n){e=ha(t,e,a);break t}Xt(t,e,l,a)}e=e.child}return e;case 26:return kl(t,e),t===null?(a=X1(e.type,null,e.pendingProps,null))?e.memoizedState=a:ut||(e.stateNode=T1(e.type,e.pendingProps,Ta.current,e)):e.memoizedState=X1(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Ki(e),t===null&&ut&&(l=e.stateNode=L1(e.type,e.pendingProps,Ta.current),Zt=e,we=!0,n=At,Ja(e.type)?(vf=n,At=je(l.firstChild)):At=n),Xt(t,e,e.pendingProps.children,a),kl(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ut&&((n=l=At)&&(l=Ny(l,e.type,e.pendingProps,we),l!==null?(e.stateNode=l,Zt=e,At=je(l.firstChild),we=!1,n=!0):n=!1),n||Aa(e)),Ki(e),n=e.type,u=e.pendingProps,c=t!==null?t.memoizedProps:null,l=u.children,rf(n,u)?l=null:c!==null&&rf(n,c)&&(e.flags|=32),e.memoizedState!==null&&(n=kc(t,e,bm,null,null,a),dn._currentValue=n),kl(t,e),Xt(t,e,l,a),e.child;case 6:return t===null&&ut&&((t=a=At)&&(a=Oy(a,e.pendingProps,we),a!==null?(e.stateNode=a,Zt=e,At=null,t=!0):t=!1),t||Aa(e)),null;case 13:return m0(t,e,a);case 4:return hu(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=yl(e,null,l,a):Xt(t,e,l,a),e.child;case 11:return u0(t,e,e.type,e.pendingProps,a);case 7:return l=e.pendingProps,kl(t,e),Xt(t,e,l,a),e.child;case 8:return Xt(t,e,e.pendingProps.children,a),e.child;case 12:return Xt(t,e,e.pendingProps.children,a),e.child;case 10:return v0(t,e,a);case 9:return n=e.type._context,l=e.pendingProps.children,sl(e),n=Wt(n),l=l(n),e.flags|=1,Xt(t,e,l,a),e.child;case 14:return i0(t,e,e.type,e.pendingProps,a);case 15:return c0(t,e,e.type,e.pendingProps,a);case 19:return br(t,e,a);case 31:return _m(t,e,a);case 22:return r0(t,e,a,e.pendingProps);case 24:return sl(e),l=Wt(Lt),t===null?(n=Bc(),n===null&&(n=zt,u=jc(),n.pooledCache=u,u.refCount++,u!==null&&(n.pooledCacheLanes|=a),n=u),e.memoizedState={parent:l,cache:n},Lc(e),Ca(e,Lt,n)):((t.lanes&a)!==0&&(Yc(t,e),Qn(e,null,null,a),Yn()),n=t.memoizedState,u=e.memoizedState,n.parent!==l?(n={parent:l,cache:l},e.memoizedState=n,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=n),Ca(e,Lt,l)):(l=u.cache,Ca(e,Lt,l),l!==n.cache&&Rc(e,[Lt],a,!0))),Xt(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=e.pendingProps,l.name!=null&&l.name!=="auto"?e.flags|=t===null?18882560:18874368:ut&&Yu(e),t!==null&&t.memoizedProps.name!==l.name?e.flags|=4194816:kl(t,e),Xt(t,e,l.children,a),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function va(t){t.flags|=4}function Sr(t,e,a,l,n){var u;if((u=(t.mode&32)!==0)&&(u=a===null?K1(e,l):K1(e,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(P0())t.flags|=8192;else throw ml=Ku,qc}else t.flags&=-16777217}function b0(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!k1(e))if(P0())t.flags|=8192;else throw ml=Ku,qc}function gi(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Zf():536870912,t.lanes|=e,Pl|=e)}function Kn(t,e){if(!ut)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function Ct(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(e)for(var n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=l,t.childLanes=a,e}function Um(t,e,a){var l=e.pendingProps;switch(Cc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ct(e),null;case 1:return Ct(e),null;case 3:return a=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),da(Lt),Ol(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ql(e)?va(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Dc())),Ct(e),null;case 26:var n=e.type,u=e.memoizedState;return t===null?(va(e),u!==null?(Ct(e),b0(e,u)):(Ct(e),Sr(e,n,null,l,a))):u?u!==t.memoizedState?(va(e),Ct(e),b0(e,u)):(Ct(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&va(e),Ct(e),Sr(e,n,t,l,a)),null;case 27:if(vu(e),a=Ta.current,n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&va(e);else{if(!l){if(e.stateNode===null)throw Error(s(166));return Ct(e),e.subtreeFlags&=-33554433,null}t=Je.current,Ql(e)?$s(e):(t=L1(n,l,a),e.stateNode=t,va(e))}return Ct(e),e.subtreeFlags&=-33554433,null;case 5:if(vu(e),n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&va(e);else{if(!l){if(e.stateNode===null)throw Error(s(166));return Ct(e),e.subtreeFlags&=-33554433,null}if(u=Je.current,Ql(e))$s(e);else{var c=nu(Ta.current);switch(u){case 1:u=c.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:u=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":u=c.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":u=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":u=c.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?c.createElement("select",{is:l.is}):c.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?c.createElement(n,{is:l.is}):c.createElement(n)}}u[$t]=e,u[se]=l;t:for(c=e.child;c!==null;){if(c.tag===5||c.tag===6)u.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===e)break t;for(;c.sibling===null;){if(c.return===null||c.return===e)break t;c=c.return}c.sibling.return=c.return,c=c.sibling}e.stateNode=u;t:switch(ee(u,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&va(e)}}return Ct(e),e.subtreeFlags&=-33554433,Sr(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&va(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(s(166));if(t=Ta.current,Ql(e)){if(t=e.stateNode,a=e.memoizedProps,l=null,n=Zt,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}t[$t]=e,t=!!(t.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||p1(t.nodeValue,a)),t||Aa(e,!0)}else t=nu(t).createTextNode(l),t[$t]=e,e.stateNode=t}return Ct(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(l=Ql(e),a!==null){if(t===null){if(!l)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[$t]=e}else cl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ct(e),t=!1}else a=Dc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Te(e),e):(Te(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Ct(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=Ql(e),l!==null&&l.dehydrated!==null){if(t===null){if(!n)throw Error(s(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(s(317));n[$t]=e}else cl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ct(e),n=!1}else n=Dc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return e.flags&256?(Te(e),e):(Te(e),null)}return Te(e),(e.flags&128)!==0?(e.lanes=a,e):(a=l!==null,t=t!==null&&t.memoizedState!==null,a&&(l=e.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==n&&(l.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),gi(e,e.updateQueue),Ct(e),null);case 4:return Ol(),t===null&&af(e.stateNode.containerInfo),e.flags|=67108864,Ct(e),null;case 10:return da(e.type),Ct(e),null;case 19:if(Zc(e),l=e.memoizedState,l===null)return Ct(e),null;if(n=(e.flags&128)!==0,u=l.rendering,u===null)if(n)Kn(l,!1);else{if(jt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(u=Wu(t),u!==null){for(e.flags|=128,Kn(l,!1),t=u.updateQueue,e.updateQueue=t,gi(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)Js(a,t),a=a.sibling;return Gn(e,Pt.current&1|2),ut&&oa(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&ve()>Ni&&(e.flags|=128,n=!0,Kn(l,!1),e.lanes=4194304)}else{if(!n)if(t=Wu(u),t!==null){if(e.flags|=128,n=!0,t=t.updateQueue,e.updateQueue=t,gi(e,t),Kn(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!ut)return Ct(e),null}else 2*ve()-l.renderingStartTime>Ni&&a!==536870912&&(e.flags|=128,n=!0,Kn(l,!1),e.lanes=4194304);l.isBackwards?(u.sibling=e.child,e.child=u):(t=l.last,t!==null?t.sibling=u:e.child=u,l.last=u)}if(l.tail!==null){t=l.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=ve(),t.sibling=null,u=Pt.current,u=n?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||ut?Gn(e,u):(a=u,_t(It,e),_t(Pt,a),le===null&&(le=e)),ut&&oa(e,l.treeForkCount),t}return Ct(e),null;case 22:case 23:return Te(e),Vc(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(a&536870912)!==0&&(e.flags&128)===0&&(Ct(e),e.subtreeFlags&6&&(e.flags|=8192)):Ct(e),a=e.updateQueue,a!==null&&gi(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==a&&(e.flags|=2048),t!==null&&Ft(gl),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),da(Lt),Ct(e),null;case 25:return null;case 30:return e.flags|=33554432,Ct(e),null}throw Error(s(156,e.tag))}function Dm(t,e){switch(Cc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return da(Lt),Ol(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return vu(e),null;case 31:if(e.memoizedState!==null){if(Te(e),e.alternate===null)throw Error(s(340));cl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Te(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));cl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Zc(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Ol(),null;case 10:return da(e.type),null;case 22:case 23:return Te(e),Vc(),t!==null&&Ft(gl),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return da(Lt),null;case 25:return null;default:return null}}function x0(t,e){switch(Cc(e),e.tag){case 3:da(Lt),Ol();break;case 26:case 27:case 5:vu(e);break;case 4:Ol();break;case 31:e.memoizedState!==null&&Te(e);break;case 13:Te(e);break;case 19:Zc(e);break;case 10:da(e.type);break;case 22:case 23:Te(e),Vc(),t!==null&&Ft(gl);break;case 24:da(Lt)}}function kn(t,e){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&t)===t){l=void 0;var u=a.create,c=a.inst;l=u(),c.destroy=l}a=a.next}while(a!==n)}}catch(r){Tt(e,e.return,r)}}function qa(t,e,a){try{var l=e.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var u=n.next;l=u;do{if((l.tag&t)===t){var c=l.inst,r=c.destroy;if(r!==void 0){c.destroy=void 0,n=e;var o=a,v=r;try{v()}catch(S){Tt(n,o,S)}}}l=l.next}while(l!==u)}}catch(S){Tt(e,e.return,S)}}function S0(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{fo(e,a)}catch(l){Tt(t,t.return,l)}}}function T0(t,e,a){a.props=vl(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(l){Tt(t,e,l)}}function Fe(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var n=t.stateNode,u=ra(t.memoizedProps,n);(n.ref===null||n.ref.name!==u)&&(n.ref=A1(u)),l=n.ref;break;case 7:if(t.stateNode===null){var c=new Me(t);E(t.child,!1,Ty,c,void 0,void 0),t.stateNode=c}l=t.stateNode;break;default:l=t.stateNode}typeof a=="function"?t.refCleanup=a(l):a.current=l}}catch(r){Tt(t,e,r)}}function te(t,e){var a=t.ref,l=t.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){Tt(t,e,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){Tt(t,e,n)}else a.current=null}function di(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)j1(t.stateNode,e[a])}function E0(t){for(var e=t.return;e!==null&&(Er(e)&&j1(t.stateNode,e.stateNode),!Tr(e));)e=e.return}function Fn(t){for(var e=t.return;e!==null&&(Er(e)&&Ey(t.stateNode,e.stateNode),!Tr(e));)e=e.return}function Tr(t){return t.tag===5||t.tag===3||t.tag===27}function Er(t){return t&&t.tag===7&&t.stateNode!==null}function Nr(t){var e=t.type,a=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break t;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){Tt(t,t.return,n)}}function Or(t,e,a){try{var l=t.stateNode;ny(l,t.type,a,e),l[se]=e}catch(n){Tt(t,t.return,n)}}function N0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function zr(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||N0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Mr(t,e,a,l){var n=t.tag;if(n===5||n===6)n=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(n),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Ze)),di(t,l),yt=!0;else if(n!==4&&(n===27&&(di(t,l),l=null,Ja(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(Mr(t,e,a,l),t=t.sibling;t!==null;)Mr(t,e,a,l),t=t.sibling}function mi(t,e,a,l){var n=t.tag;if(n===5||n===6)n=t.stateNode,e?a.insertBefore(n,e):a.appendChild(n),di(t,l),yt=!0;else if(n!==4&&(n===27&&(di(t,l),l=null,Ja(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(mi(t,e,a,l),t=t.sibling;t!==null;)mi(t,e,a,l),t=t.sibling}function O0(t){var e=t.stateNode,a=t.memoizedProps;try{for(var l=t.type,n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ee(e,l,a),e[$t]=t,e[se]=a}catch(u){Tt(t,t.return,u)}}var yi=!1,Ee=null;function z0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(yi=!0)}var $e=null;function M0(){var t=$e;return $e=null,t}var ge=0;function Fl(t,e,a,l,n){return ge=0,_0(t.child,e,a,l,n)}function _0(t,e,a,l,n){for(var u=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(l!==null){var r=of(c);l.push(r),r.view&&(u=!0)}else u||of(c).view&&(u=!0);yi=!0,M1(c,ge===0?e:e+"_"+ge,a),ge++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||_0(t.child,e,a,l,n)&&(u=!0));t=t.sibling}return u}function We(t,e){for(;t!==null;)t.tag===5?_1(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||We(t.child,e)),t=t.sibling}function hi(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hi(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var a=e.name;e=fa(e.default,e.share),e!=="none"&&(Fl(t,a,e,null,!1)||We(t.child,!1))}t=t.sibling}}function _r(t,e){if(t.tag===30){var a=t.stateNode,l=t.memoizedProps,n=ra(l,a),u=fa(l.default,a.paired?l.share:l.enter);u!=="none"?Fl(t,n,u,null,!1)?(hi(t),a.paired||e||ln(t,l.onEnter)):We(t.child,!1):hi(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_r(t,e),t=t.sibling;else hi(t)}function Ar(t){if(Ee!==null&&Ee.size!==0){var e=Ee;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var n=e.get(l);if(n!==void 0){var u=fa(a.default,a.share);if(u!=="none"&&(Fl(t,l,u,null,!1)?(u=t.stateNode,n.paired=u,u.paired=n,ln(t,a.onShare)):We(t.child,!1)),e.delete(l),e.size===0)break}}}Ar(t)}t=t.sibling}}}function Cr(t){if(t.tag===30){var e=t.memoizedProps,a=ra(e,t.stateNode),l=Ee!==null?Ee.get(a):void 0,n=fa(e.default,l!==void 0?e.share:e.exit);n!=="none"&&(Fl(t,a,n,null,!1)?l!==void 0?(n=t.stateNode,l.paired=n,n.paired=l,Ee.delete(a),ln(t,e.onShare)):ln(t,e.onExit):We(t.child,!1)),Ee!==null&&Ar(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cr(t),t=t.sibling;else Ee!==null&&Ar(t)}function A0(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=ra(e,t.stateNode);e=fa(e.default,e.update),t.flags&=-5,e!=="none"&&Fl(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&A0(t);t=t.sibling}}function Ur(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,We(t.child,!1))}Ur(t)}t=t.sibling}}function vi(t){if(t.tag===30)t.stateNode.paired=null,We(t.child,!1),Ur(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vi(t),t=t.sibling;else Ur(t)}function C0(t){for(t=t.child;t!==null;)t.tag===30?We(t.child,!1):(t.subtreeFlags&33554432)!==0&&C0(t),t=t.sibling}function Dr(t,e,a,l,n,u,c){for(var r=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(u!==null&&ge<u.length){var v=u[ge],S=of(o);(v.view||S.view)&&(r=!0);var z;if(z=(t.flags&4)===0)if(S.clip)z=!0;else{z=v.rect;var y=S.rect;z=z.y!==y.y||z.x!==y.x||z.height!==y.height||z.width!==y.width}z&&(t.flags|=4),S.abs?S=!v.abs:(v=v.rect,S=S.rect,S=v.height!==S.height||v.width!==S.width),S&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&M1(o,ge===0?a:a+"_"+ge,n),r&&(t.flags&4)!==0||($e===null&&($e=[]),$e.push(o,ge===0?l:l+"_"+ge,e.memoizedProps)),ge++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c?t.flags|=e.flags&32:Dr(t,e.child,a,l,n,u,c)&&(r=!0));e=e.sibling}return r}function U0(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,l=t.stateNode,n=ra(a,l),u=fa(a.default,a.update),c;c=t.memoizedState,t.memoizedState=null,l=t;var r=t.child;ge=0,n=Dr(l,r,n,n,u,c,!1),(t.flags&4)!==0&&n&&ln(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&U0(t);t=t.sibling}}var Kt=!1,bt=!1,Ie=!1,wr=!1,D0=typeof WeakSet=="function"?WeakSet:Set,kt=null,Pe=!1,$n=!1,pi=!1,Rr=!1;function wm(t,e,a){if(t=t.containerInfo,uf=mn,t=js(t),xc(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var u=n.anchorOffset,c=n.focusNode;n=n.focusOffset;try{l.nodeType,c.nodeType}catch{l=null;break t}var r=0,o=-1,v=-1,S=0,z=0,y=t,x=null;e:for(;;){for(var U;y!==l||u!==0&&y.nodeType!==3||(o=r+u),y!==c||n!==0&&y.nodeType!==3||(v=r+n),y.nodeType===3&&(r+=y.nodeValue.length),(U=y.firstChild)!==null;)x=y,y=U;for(;;){if(y===t)break e;if(x===l&&++S===u&&(o=r),x===c&&++z===n&&(v=r),(U=y.nextSibling)!==null)break;y=x,x=y.parentNode}y=U}l=o===-1||v===-1?null:{start:o,end:v}}else l=null}l=l||{start:0,end:0}}else l=null;for(cf={focusedElem:t,selectionRange:l},mn=!1,a=(a&335544064)===a,kt=e,e=a?9270:1024;kt!==null;){if(t=kt,a&&(l=t.deletions,l!==null))for(u=0;u<l.length;u++)a&&Cr(l[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&z0(t),bi(a);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&Cr(l),bi(a);continue}else if(l!==null&&l.memoizedState!==null){a&&z0(t),bi(a);continue}}l=t.child,(t.subtreeFlags&e)!==0&&l!==null?(l.return=t,kt=l):(a&&A0(t),bi(a))}}Ee=null}function bi(t){for(;kt!==null;){var e=kt,a=t,l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){a=void 0,n=l.memoizedProps,l=l.memoizedState;var u=e.stateNode;try{var c=vl(e.type,n);a=u.getSnapshotBeforeUpdate(c,l),u.__reactInternalSnapshotBeforeUpdate=a}catch(r){Tt(e,e.return,r)}}break;case 3:if((n&1024)!==0){if(l=e.stateNode.containerInfo,a=l.nodeType,a===9)mf(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":mf(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=ra(l.memoizedProps,l.stateNode),n=e.memoizedProps,n=fa(n.default,n.update),n!=="none"&&Fl(l,a,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(s(163))}if(l=e.sibling,l!==null){l.return=e.return,kt=l;break}kt=e.return}}function w0(t,e,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:ta(t,a),l&4&&kn(5,a);break;case 1:if(ta(t,a),l&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(c){Tt(a,a.return,c)}else{var n=vl(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(n,e,t.__reactInternalSnapshotBeforeUpdate)}catch(c){Tt(a,a.return,c)}}l&64&&S0(a),l&512&&Fe(a,a.return);break;case 3:if(ta(t,a),l&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{fo(t,e)}catch(c){Tt(a,a.return,c)}}break;case 27:e===null&&l&4&&O0(a);case 26:case 5:ta(t,a),e===null&&l&4&&Nr(a),l&512&&Fe(a,a.return);break;case 12:ta(t,a);break;case 31:ta(t,a),l&4&&B0(t,a);break;case 13:ta(t,a),l&4&&q0(t,a),l&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Jm.bind(null,a),zy(t,a))));break;case 22:if(l=a.memoizedState!==null||Kt,!l){var u=e!==null&&e.memoizedState!==null||bt;e=Kt,n=bt,Kt=l,(bt=u)&&!n?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),Qe(t,a,l)):ta(t,a),Kt=e,bt=n}break;case 30:ta(t,a),l&512&&Fe(a,a.return);break;case 7:l&512&&Fe(a,a.return);default:ta(t,a)}}function jr(t,e){for(t=t.child;t!==null;)R0(t,e),t=t.sibling}function R0(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=t.stateNode,u=t.memoizedProps.style,c=u!=null&&u.hasOwnProperty("display")?u.display:null;n.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(o){Tt(t,t.return,o)}Hr(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,yt=!0}catch(o){Tt(t,t.return,o)}break;case 18:try{var r=t.stateNode;e?z1(r,!0):z1(t.stateNode,!1)}catch(o){Tt(t,t.return,o)}break;case 22:case 23:t.memoizedState===null&&jr(t,e);break;default:jr(t,e)}}function Hr(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,l=e;switch(a.tag){case 4:R0(a,l);break t;case 22:a.memoizedState===null&&Hr(a,l);break t;default:Hr(a,l)}}t=t.sibling}}function j0(t){var e=t.alternate;e!==null&&(t.alternate=null,j0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Nu(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Dt=null,de=!1;function Le(t,e,a){for(a=a.child;a!==null;)H0(t,e,a),a=a.sibling}function H0(t,e,a){if(pe&&typeof pe.onCommitFiberUnmount=="function")try{pe.onCommitFiberUnmount(bn,a)}catch{}switch(a.tag){case 26:bt||te(a,e),Le(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!bt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:bt||te(a,e),Fn(a);var l=Dt,n=de;Ja(a.type)&&(Dt=a.stateNode,de=!1),Le(t,e,a),Y1(a.stateNode,a.type,a.memoizedProps),Dt=l,de=n;break;case 5:bt||te(a,e),Fn(a);case 6:if(a.tag===6&&Fn(a),l=Dt,n=de,Dt=null,Le(t,e,a),Dt=l,de=n,Dt!==null)if(de)try{(Dt.nodeType===9?Dt.body:Dt.nodeName==="HTML"?Dt.ownerDocument.body:Dt).removeChild(a.stateNode),yt=!0}catch(u){Tt(a,e,u)}else try{Dt.removeChild(a.stateNode),yt=!0}catch(u){Tt(a,e,u)}break;case 18:Dt!==null&&(de?(t=Dt,O1(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),yn(t)):O1(Dt,a.stateNode));break;case 4:l=Dt,n=de,Dt=a.stateNode.containerInfo,de=!0,Le(t,e,a),Dt=l,de=n;break;case 0:case 11:case 14:case 15:qa(2,a,e),bt||qa(4,a,e),Le(t,e,a);break;case 1:bt||(te(a,e),l=a.stateNode,typeof l.componentWillUnmount=="function"&&T0(a,e,l)),Le(t,e,a);break;case 21:Le(t,e,a);break;case 22:bt=(l=bt)||a.memoizedState!==null,Le(t,e,a),bt=l;break;case 30:te(a,e),Le(t,e,a);break;case 7:bt||te(a,e),Le(t,e,a);break;default:Le(t,e,a)}}function B0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{yn(t)}catch(a){Tt(e,e.return,a)}}}function q0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{yn(t)}catch(a){Tt(e,e.return,a)}}function Rm(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new D0),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new D0),e;default:throw Error(s(435,t.tag))}}function xi(t,e){var a=Rm(t);e.forEach(function(l){if(!a.has(l)){a.add(l);var n=Zm.bind(null,t,l);l.then(n,n)}})}function re(t,e,a){var l=e.deletions;if(l!==null)for(var n=0;n<l.length;n++){var u=l[n],c=t,r=e,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Ja(o.type)){Dt=o.stateNode,de=!1;break t}break;case 5:Dt=o.stateNode,de=!1;break t;case 3:case 4:Dt=o.stateNode.containerInfo,de=!0;break t}o=o.return}if(Dt===null)throw Error(s(160));H0(c,r,u),Dt=null,de=!1,c=u.alternate,c!==null&&(c.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)L0(e,t,a),e=e.sibling}var Ye=null;function L0(t,e,a){var l=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var c=l[u];c.ref.impl=c.nextImpl}re(e,t,a),fe(t),n&4&&(qa(3,t,t.return),kn(3,t),qa(5,t,t.return));break;case 1:re(e,t,a),fe(t),n&512&&(bt||l===null||te(l,l.return)),n&64&&Kt&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(u=Ye,re(e,t,a),fe(t),n&512&&(bt||l===null||te(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,a=t.memoizedState,l===null)if(a===null)if(t.stateNode===null)if(Kt)t.stateNode=T1(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,a=t.memoizedProps,n=u.ownerDocument||u;e:switch(e){case"title":l=n.getElementsByTagName("title")[0],(!l||l[Tn]||l[$t]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(e),n.head.insertBefore(l,n.querySelector("head > title"))),ee(l,e,a),l[$t]=t,Jt(l),e=l;break t;case"link":if(u=Z1("link","href",n).get(e+(a.href||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(c,1);break e}}l=n.createElement(e),ee(l,e,a),n.head.appendChild(l);break;case"meta":if(u=Z1("meta","content",n).get(e+(a.content||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(c,1);break e}}l=n.createElement(e),ee(l,e,a),n.head.appendChild(l);break;default:throw Error(s(468,e))}l[$t]=t,Jt(l),e=l}t.stateNode=e}else Kt||Sf(u,t.type,t.stateNode);else t.stateNode=J1(u,a,t.memoizedProps);else n!==a?(n===null?(e=l.stateNode,e===null||bt||e.parentNode.removeChild(e)):n.count--,a===null?Kt||Sf(u,t.type,t.stateNode):J1(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Or(t,t.memoizedProps,l.memoizedProps);break;case 27:re(e,t,a),fe(t),n&512&&(bt||l===null||te(l,l.return)),l!==null&&n&4&&Or(t,t.memoizedProps,l.memoizedProps);break;case 5:if(u=Ie,Ie=!1,re(e,t,a),Ie=u,fe(t),n&512&&(bt||l===null||te(l,l.return)),t.flags&32){e=t.stateNode;try{Ul(e,""),yt=!0}catch(S){Tt(t,t.return,S)}}n&4&&t.stateNode!=null&&(e=t.memoizedProps,Or(t,e,l!==null?l.memoizedProps:e)),n&1024&&(wr=!0);break;case 6:if(re(e,t,a),fe(t),n&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,yt=!0}catch(S){Tt(t,t.return,S)}}break;case 3:if(yt=!1,ji=null,u=Ye,Ye=uu(e.containerInfo),re(e,t,a),Ye=u,fe(t),n&4&&l!==null&&l.memoizedState.isDehydrated)try{yn(e.containerInfo)}catch(S){Tt(t,t.return,S)}wr&&(wr=!1,Y0(t)),yt=!1;break;case 4:n=Ie,Ie=Kt,l=us(),u=Ye,Ye=uu(t.stateNode.containerInfo),re(e,t,a),fe(t),Ye=u,yt&&$n&&(pi=!0),yt=l,Ie=n;break;case 12:re(e,t,a),fe(t);break;case 31:re(e,t,a),fe(t),n&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,xi(t,e)));break;case 13:re(e,t,a),fe(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Ei=ve()),n&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,xi(t,e)));break;case 22:u=t.memoizedState!==null,c=l!==null&&l.memoizedState!==null;var r=Kt,o=bt,v=Ie;Kt=r||u,Ie=v||u,bt=o||c,re(e,t,a),bt=o,Ie=v,Kt=r,fe(t),n&8192&&(e=t.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,!u||l===null||c||Kt||bt||(e=c||bt,a=Kt,l=bt,Kt=u||Kt,bt=e,La(t,2),Kt=a,bt=l),!u&&Ie||jr(t,u)),n&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,xi(t,a))));break;case 19:re(e,t,a),fe(t),n&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,xi(t,e)));break;case 30:n&512&&(bt||l===null||te(l,l.return)),n=us(),u=$n,c=(a&335544064)===a,r=t.memoizedProps,$n=c&&fa(r.default,r.update)!=="none",re(e,t,a),fe(t),c&&l!==null&&yt&&(t.flags|=4),$n=u,yt=n;break;case 21:break;case 7:n&512&&(bt||l===null||te(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:re(e,t,a),fe(t)}}function fe(t){var e=t.flags;if(e&2){try{for(var a,l=t.return;l!==null;){if(N0(l)){a=l;break}l=l.return}l=null;for(var n=t.return;n!==null;){if(Er(n)){var u=n.stateNode;l===null?l=[u]:l.push(u)}if(Tr(n))break;n=n.return}var c=l;if(a==null)throw Error(s(160));switch(a.tag){case 27:var r=a.stateNode,o=zr(t);mi(t,o,r,c);break;case 5:var v=a.stateNode;a.flags&32&&(Ul(v,""),a.flags&=-33);var S=zr(t);mi(t,S,v,c);break;case 3:case 4:var z=a.stateNode.containerInfo,y=zr(t);Mr(t,y,z,c);break;default:throw Error(s(161))}}catch(x){Tt(t,t.return,x)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Y0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Y0(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,mn=!0,e.reset(),mn=!1),t=t.sibling}}function $l(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Q0(e,t),e=e.sibling;else U0(e)}function Q0(t,e){var a=t.alternate;if(a===null)_r(t,!1);else switch(t.tag){case 3:if(Rr=Pe=!1,M0(),$l(e,t),!Pe&&!pi){if(t=$e,t!==null)for(var l=0;l<t.length;l+=3){a=t[l];var n=t[l+1];_1(a,t[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Rr=!0}$e=null;break;case 5:$l(e,t);break;case 4:l=Pe,Pe=!1,$l(e,t),Pe&&(pi=!0),Pe=l;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?_r(t,!1):$l(e,t));break;case 30:l=Pe,n=M0(),Pe=!1,$l(e,t),Pe&&(t.flags|=4);var u=t.memoizedProps,c=t.stateNode;e=ra(u,c),c=ra(a.memoizedProps,c);var r=fa(u.default,u.update);r==="none"?e=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,ge=0,e=Dr(t,a,e,c,r,u,!0),ge!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(ln(t,t.memoizedProps.onUpdate),$e=n):n!==null&&(n.push.apply(n,$e),$e=n),Pe=(t.flags&32)!==0?!0:l;break;default:$l(e,t)}}function ta(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)w0(t,e.alternate,e),e=e.sibling}function La(t,e){for(t=t.child;t!==null;){var a=t,l=e;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),La(a,l);break;case 1:te(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&T0(a,a.return,n),La(a,l);break;case 27:(l&2)!==0&&Y1(a.stateNode,a.type,a.memoizedProps);case 5:te(a,a.return),a.tag!==5&&a.tag!==27||Fn(a),La(a,l);break;case 6:Fn(a);break;case 26:te(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||bt||n.parentNode.removeChild(n),La(a,l);break;case 22:a.memoizedState===null&&La(a,l);break;case 30:te(a,a.return),La(a,l);break;case 7:te(a,a.return);default:La(a,l)}t=t.sibling}}function Qe(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var l=e.alternate,n=t,u=e,c=u.flags,r=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Qe(n,u,a),kn(4,u);break;case 1:if(Qe(n,u,a),l=u,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(S){Tt(l,l.return,S)}if(l=u,n=l.updateQueue,n!==null){var o=l.stateNode;try{var v=n.shared.hiddenCallbacks;if(v!==null)for(n.shared.hiddenCallbacks=null,n=0;n<v.length;n++)ro(v[n],o)}catch(S){Tt(l,l.return,S)}}r&&c&64&&S0(u),Fe(u,u.return);break;case 27:(a&2)!==0&&O0(u);case 5:u.tag!==5&&u.tag!==27||E0(u),Qe(n,u,a),r&&l===null&&c&4&&Nr(u),Fe(u,u.return);break;case 6:E0(u);break;case 26:o=u.stateNode,u.memoizedState!==null||o===null||Kt||Sf(uu(o.ownerDocument),u.type,o),Qe(n,u,a),r&&l===null&&c&4&&Nr(u),Fe(u,u.return);break;case 12:Qe(n,u,a);break;case 31:Qe(n,u,a),r&&c&4&&B0(n,u);break;case 13:Qe(n,u,a),r&&c&4&&q0(n,u);break;case 22:u.memoizedState===null&&Qe(n,u,a),Fe(u,u.return);break;case 30:Qe(n,u,a),Fe(u,u.return);break;case 7:Fe(u,u.return);default:Qe(n,u,a)}e=e.sibling}}function Br(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&jn(a))}function qr(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&jn(t))}function Re(t,e,a,l){var n=(a&335544064)===a;if(e.subtreeFlags&(n?10262:10256))for(e=e.child;e!==null;)G0(t,e,a,l),e=e.sibling;else n&&C0(e)}function G0(t,e,a,l){var n=(a&335544064)===a;n&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&vi(e);var u=e.flags;switch(e.tag){case 0:case 11:case 15:Re(t,e,a,l),u&2048&&kn(9,e);break;case 1:Re(t,e,a,l);break;case 3:Re(t,e,a,l),n&&Rr&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,e.alternate!==null&&(u=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==u&&(e.refCount++,u!=null&&jn(u)));break;case 12:if(u&2048){Re(t,e,a,l),u=e.stateNode;try{var c=e.memoizedProps,r=c.id,o=c.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(v){Tt(e,e.return,v)}}else Re(t,e,a,l);break;case 31:Re(t,e,a,l);break;case 13:Re(t,e,a,l);break;case 23:break;case 22:c=e.stateNode,r=e.alternate,e.memoizedState!==null?(n&&r!==null&&r.memoizedState===null&&vi(r),c._visibility&2?Re(t,e,a,l):Wn(t,e)):(n&&r!==null&&r.memoizedState!==null&&vi(e),c._visibility&2?Re(t,e,a,l):(c._visibility|=2,Wl(t,e,a,l,(e.subtreeFlags&10256)!==0||!1))),u&2048&&Br(r,e);break;case 24:Re(t,e,a,l),u&2048&&qr(e.alternate,e);break;case 30:n&&(u=e.alternate,u!==null&&(We(u.child,!0),We(e.child,!0))),Re(t,e,a,l);break;default:Re(t,e,a,l)}}function Wl(t,e,a,l,n){for(n=n&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=t,c=e,r=a,o=l,v=c.flags;switch(c.tag){case 0:case 11:case 15:Wl(u,c,r,o,n),kn(8,c);break;case 23:break;case 22:var S=c.stateNode;c.memoizedState!==null?S._visibility&2?Wl(u,c,r,o,n):Wn(u,c):(S._visibility|=2,Wl(u,c,r,o,n)),n&&v&2048&&Br(c.alternate,c);break;case 24:Wl(u,c,r,o,n),n&&v&2048&&qr(c.alternate,c);break;default:Wl(u,c,r,o,n)}e=e.sibling}}function Wn(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,l=e,n=l.flags;switch(l.tag){case 22:Wn(a,l),n&2048&&Br(l.alternate,l);break;case 24:Wn(a,l),n&2048&&qr(l.alternate,l);break;default:Wn(a,l)}e=e.sibling}}var pl=8192;function bl(t,e,a){if(t.subtreeFlags&pl)for(t=t.child;t!==null;)X0(t,e,a),t=t.sibling}function X0(t,e,a){switch(t.tag){case 26:bl(t,e,a),t.flags&pl&&(t.memoizedState!==null?Yy(a,Ye,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&$1(a,t)));break;case 5:bl(t,e,a),t.flags&pl&&(t=t.stateNode,(e&335544128)===e&&$1(a,t));break;case 3:case 4:var l=Ye;Ye=uu(t.stateNode.containerInfo),bl(t,e,a),Ye=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=pl,pl=16777216,bl(t,e,a),pl=l):bl(t,e,a));break;case 30:if((t.flags&pl)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var n=t.stateNode;n.paired=null,Ee===null&&(Ee=new Map),Ee.set(l,n)}bl(t,e,a);break;default:bl(t,e,a)}}function V0(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function In(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];kt=l,Z0(l,t)}V0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)J0(t),t=t.sibling}function J0(t){switch(t.tag){case 0:case 11:case 15:In(t),t.flags&2048&&qa(9,t,t.return);break;case 3:In(t);break;case 12:In(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Si(t)):In(t);break;default:In(t)}}function Si(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];kt=l,Z0(l,t)}V0(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:qa(8,e,e.return),Si(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Si(e));break;default:Si(e)}t=t.sibling}}function Z0(t,e){for(;kt!==null;){var a=kt;switch(a.tag){case 0:case 11:case 15:qa(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:jn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,kt=l;else t:for(a=t;kt!==null;){l=kt;var n=l.sibling,u=l.return;if(j0(l),l===a){kt=null;break t}if(n!==null){n.return=u,kt=n;break t}kt=u}}}var jm={getCacheForType:function(t){var e=Wt(Lt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Wt(Lt).controller.signal}},Hm=typeof WeakMap=="function"?WeakMap:Map,vt=0,zt=null,ct=null,st=0,St=0,Ne=null,Ya=!1,Il=!1,Lr=!1,pa=0,jt=0,Qa=0,xl=0,Ti=0,Oe=0,Pl=0,Pn=null,me=null,Yr=!1,Ei=0,K0=0,Ni=1/0,Oi=null,Ga=null,wt=0,Ge=null,Sl=null,ea=0,Qr=0,Gr=null,k0=null,tn=null,en=null,an=null,tu=0,zi=null;function ze(){return(vt&2)!==0&&st!==0?st&-st:Q.T!==null?Ir():$f()}function F0(){if(Oe===0)if((st&536870912)===0||ut){var t=xu;xu<<=1,(xu&3932160)===0&&(xu=262144),Oe=t}else Oe=536870912;return t=It.current,t!==null&&(t.flags|=32),Oe}function ln(t,e){if(e!=null){var a=t.stateNode,l=a.ref;l===null&&(l=a.ref=A1(ra(t.memoizedProps,a))),en===null&&(en=[]),en.push(e.bind(null,l))}}function ye(t,e,a){(t===zt&&(St===2||St===9)||t.cancelPendingCommit!==null)&&(nn(t,0),Xa(t,st,Oe,!1)),Sn(t,a),((vt&2)===0||t!==zt)&&(t===zt&&((vt&2)===0&&(xl|=a),jt===4&&Xa(t,st,Oe,!1)),aa(t))}function $0(t,e,a){if((vt&6)!==0)throw Error(s(327));var l=!a&&(e&127)===0&&(e&t.expiredLanes)===0||xn(t,e),n=l?Lm(t,e):Vr(t,e,!0),u=l;do{if(n===0){Il&&!l&&Xa(t,e,0,!1);break}else{if(a=t.current.alternate,u&&!Bm(a)){n=Vr(t,e,!1),u=!1;continue}if(n===2){if(u=e,t.errorRecoveryDisabledLanes&u)var c=0;else c=t.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){e=c;t:{var r=t;n=Pn;var o=r.current.memoizedState.isDehydrated;if(o&&(nn(r,c).flags|=256),c=Vr(r,c,!1),c!==2&&c!==6){if(Lr&&!o){r.errorRecoveryDisabledLanes|=u,xl|=u,n=4;break t}u=me,me=n,u!==null&&(me===null?me=u:me.push.apply(me,u))}n=c}if(u=!1,n!==2)continue}}if(n===1){nn(t,0),Xa(t,e,0,!0);break}t:{switch(l=t,u=n,u){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Xa(l,e,Oe,!Ya);break t;case 2:me=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(n=Ei+300-ve(),10<n)){if(Xa(l,e,Oe,!Ya),Tu(l,0,!0)!==0)break t;ea=e,l.timeoutHandle=sf(W0.bind(null,l,a,me,Oi,Yr,e,Oe,xl,Pl,Ya,u,"Throttled",-0,0),n);break t}W0(l,a,me,Oi,Yr,e,Oe,xl,Pl,Ya,u,null,-0,0)}}break}while(!0);aa(t)}function W0(t,e,a,l,n,u,c,r,o,v,S,z,y,x){t.timeoutHandle=-1;var U=e.subtreeFlags,q=(u&335544064)===u;if(z=null,(q||U&8192||(U&16785408)===16785408)&&(z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ze},Ee=null,X0(e,u,z),q&&(U=z,q=t.containerInfo,q=(q.nodeType===9?q:q.ownerDocument).__reactViewTransition,q!=null&&(U.count++,U.waitingForViewTransition=!0,U=ru.bind(U),q.finished.then(U,U))),U=(u&62914560)===u?Ei-ve():(u&4194048)===u?K0-ve():0,U=Qy(z,U),U!==null)){ea=u,t.cancelPendingCommit=U(u1.bind(null,t,e,u,a,l,n,c,r,o,v,S,z,null,y,x)),Xa(t,u,c,!v);return}u1(t,e,u,a,l,n,c,r,o,v,S,z)}function Bm(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],u=n.getSnapshot;n=n.value;try{if(!Se(u(),n))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xa(t,e,a,l){e=Jf(t,e),e&=~Ti,e&=~xl,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var n=e;0<n;){var u=31-be(n),c=1<<u;l[u]=-1,n&=~c}a!==0&&Kf(t,a,e)}function Mi(){return(vt&6)===0?(eu(0),!1):!0}function Xr(){if(ct!==null){if(St===0)var t=ct.return;else t=ct,ga=rl=null,Wc(t),Vl=null,qn=0,t=ct;for(;t!==null;)x0(t.alternate,t),t=t.return;ct=null}}function nn(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,cy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ea=0,Xr(),zt=t,ct=a=sa(t.current,null),st=e,St=0,Ne=null,Ya=!1,Il=xn(t,e),Lr=!1,Pl=Oe=Ti=xl=Qa=jt=0,me=Pn=null,Yr=!1,pa=Jf(t,e),ju(),a}function I0(t,e){at=null,Q.H=ii,e===Xl||e===Zu?(e=no(),St=3):e===qc?(e=no(),St=4):St=e===gr?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ne=e,ct===null&&(jt=1,ci(t,Ce(e,t.current)))}function P0(){var t=It.current;return t===null?!0:(st&4194048)===st?le===null:(st&62914560)===st||(st&536870912)!==0?t===le:!1}function t1(){var t=Q.H;return Q.H=ii,t===null?ii:t}function e1(){var t=Q.A;return Q.A=jm,t}function _i(){jt=4,Ya||(st&4194048)!==st&&It.current!==null||(Il=!0),(Qa&134217727)===0&&(xl&134217727)===0||zt===null||Xa(zt,st,Oe,!1)}function Vr(t,e,a){var l=vt;vt|=2;var n=t1(),u=e1();(zt!==t||st!==e)&&(Oi=null,nn(t,e)),e=!1;var c=jt;t:do try{if(St!==0&&ct!==null){var r=ct,o=Ne;switch(St){case 8:Xr(),c=6;break t;case 3:case 2:case 9:case 6:It.current===null&&(e=!0);var v=St;if(St=0,Ne=null,un(t,r,o,v),a&&Il){c=0;break t}break;default:v=St,St=0,Ne=null,un(t,r,o,v)}}qm(),c=jt;break}catch(S){I0(t,S)}while(!0);return e&&t.shellSuspendCounter++,ga=rl=null,vt=l,Q.H=n,Q.A=u,ct===null&&(zt=null,st=0,ju()),c}function qm(){for(;ct!==null;)a1(ct)}function Lm(t,e){var a=vt;vt|=2;var l=t1(),n=e1();zt!==t||st!==e?(Oi=null,Ni=ve()+500,nn(t,e)):Il=xn(t,e);t:do try{if(St!==0&&ct!==null){e=ct;var u=Ne;e:switch(St){case 1:St=0,Ne=null,un(t,e,u,1);break;case 2:case 9:if(ao(u)){St=0,Ne=null,l1(e);break}e=function(){St!==2&&St!==9||zt!==t||(St=7),aa(t)},u.then(e,e);break t;case 3:St=7;break t;case 4:St=5;break t;case 7:ao(u)?(St=0,Ne=null,l1(e)):(St=0,Ne=null,un(t,e,u,7));break;case 5:var c=null;switch(ct.tag){case 26:c=ct.memoizedState;case 5:case 27:var r=ct;if(c?k1(c):r.stateNode.complete){St=0,Ne=null;var o=r.sibling;if(o!==null)ct=o;else{var v=r.return;v!==null?(ct=v,Ai(v)):ct=null}break e}}St=0,Ne=null,un(t,e,u,5);break;case 6:St=0,Ne=null,un(t,e,u,6);break;case 8:Xr(),jt=6;break t;default:throw Error(s(462))}}Ym();break}catch(S){I0(t,S)}while(!0);return ga=rl=null,Q.H=l,Q.A=n,vt=a,ct!==null?0:(zt=null,st=0,ju(),jt)}function Ym(){for(;ct!==null&&!ld();)a1(ct)}function a1(t){var e=p0(t.alternate,t,pa);t.memoizedProps=t.pendingProps,e===null?Ai(t):ct=e}function l1(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=o0(a,e,e.pendingProps,e.type,void 0,st);break;case 11:e=o0(a,e,e.pendingProps,e.type.render,e.ref,st);break;case 5:Wc(e);var l=e;l===Zt&&(ut?(Qu(l),l.tag===5&&l.stateNode!=null&&(At=l.stateNode)):(Qu(l),ut=!0));default:x0(a,e),e=ct=Js(e,pa),e=p0(a,e,pa)}t.memoizedProps=t.pendingProps,e===null?Ai(t):ct=e}function un(t,e,a,l){ga=rl=null,Wc(e),Vl=null,qn=0;var n=e.return;try{if(Mm(t,n,e,a,st)){jt=1,ci(t,Ce(a,t.current)),ct=null;return}}catch(u){if(n!==null)throw ct=n,u;jt=1,ci(t,Ce(a,t.current)),ct=null;return}e.flags&32768?(ut||l===1?t=!0:Il||(st&536870912)!==0?t=!1:(Ya=t=!0,(l===2||l===9||l===3||l===6)&&(l=It.current,l!==null&&l.tag===13&&(l.flags|=16384))),n1(e,t)):Ai(e)}function Ai(t){var e=t;do{if((e.flags&32768)!==0){n1(e,Ya);return}t=e.return;var a=Um(e.alternate,e,pa);if(a!==null){ct=a;return}if(e=e.sibling,e!==null){ct=e;return}ct=e=t}while(e!==null);jt===0&&(jt=5)}function n1(t,e){do{var a=Dm(t.alternate,t);if(a!==null){a.flags&=32767,ct=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){ct=t;return}ct=t=a}while(t!==null);jt=6,ct=null}function u1(t,e,a,l,n,u,c,r,o,v,S,z){t.cancelPendingCommit=null;do Ci();while(wt!==0);if((vt&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===zt&&(ct=zt=null,st=0),Sl=e,Ge=t,ea=a,Gr=n,k0=l,Qm(t,e,a,c,r,o,z)}}function Qm(t,e,a,l,n,u,c){var r=e.lanes|e.childLanes;if(Qr=r,r|=Oc,dd(t,a,r,l,n,u),en=null,(a&335544064)===a?(an=ym(t),l=10262):(an=null,l=10256),(e.subtreeFlags&l)!==0||(e.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,Km(pu,function(){return kr(),null})):(t.callbackNode=null,t.callbackPriority=0),yi=!1,l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=Q.T,Q.T=null,n=I.p,I.p=2,u=vt,vt|=4;try{wm(t,e,a)}finally{vt=u,I.p=n,Q.T=l}}wt=1,yi?tn=dy(c,t.containerInfo,an,Jr,Zr,Xm,Kr,kr,Gm):(Jr(),Zr(),Kr())}function Gm(t){if(wt!==0){var e=Ge.onRecoverableError;e(t,{componentStack:null})}}function Xm(){wt===3&&(wt=0,Q0(Sl,Ge),wt=4)}function Jr(){if(wt===1){wt=0;var t=Ge,e=Sl,a=ea,l=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||l){l=Q.T,Q.T=null;var n=I.p;I.p=2;var u=vt;vt|=4;try{$n=pi=!1,L0(e,t,a),a=cf;var c=js(t.containerInfo),r=a.focusedElem,o=a.selectionRange;if(c!==r&&r&&r.ownerDocument&&Rs(r.ownerDocument.documentElement,r)){if(o!==null&&xc(r)){var v=o.start,S=o.end;if(S===void 0&&(S=v),"selectionStart"in r)r.selectionStart=v,r.selectionEnd=Math.min(S,r.value.length);else{var z=r.ownerDocument||document,y=z&&z.defaultView||window;if(y.getSelection){var x=y.getSelection(),U=r.textContent.length,q=Math.min(o.start,U),lt=o.end===void 0?q:Math.min(o.end,U);!x.extend&&q>lt&&(c=lt,lt=q,q=c);var h=ws(r,q),d=ws(r,lt);if(h&&d&&(x.rangeCount!==1||x.anchorNode!==h.node||x.anchorOffset!==h.offset||x.focusNode!==d.node||x.focusOffset!==d.offset)){var b=z.createRange();b.setStart(h.node,h.offset),x.removeAllRanges(),q>lt?(x.addRange(b),x.extend(d.node,d.offset)):(b.setEnd(d.node,d.offset),x.addRange(b))}}}}for(z=[],x=r;x=x.parentNode;)x.nodeType===1&&z.push({element:x,left:x.scrollLeft,top:x.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<z.length;r++){var O=z[r];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}mn=!!uf,cf=uf=null}finally{vt=u,I.p=n,Q.T=l}}t.current=e,wt=2}}function Zr(){if(wt===2){wt=0;var t=Ge,e=Sl,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Q.T,Q.T=null;var l=I.p;I.p=2;var n=vt;vt|=4;try{w0(t,e.alternate,e)}finally{vt=n,I.p=l,Q.T=a}}wt=3}}function Kr(){if(wt===4||wt===3){wt=0;var t=tn;tn=null,nd();var e=Ge,a=Sl,l=ea,n=k0,u=(l&335544064)===l?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?wt=5:(wt=0,Sl=Ge=null,i1(e,e.pendingLanes)),u=e.pendingLanes,u===0&&(Ga=null),ac(l),a=a.stateNode,pe&&typeof pe.onCommitFiberRoot=="function")try{pe.onCommitFiberRoot(bn,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=Q.T,u=I.p,I.p=2,Q.T=null;try{for(var c=e.onRecoverableError,r=0;r<n.length;r++){var o=n[r];c(o.value,{componentStack:o.stack})}}finally{Q.T=a,I.p=u}}if(n=en,c=an,an=null,n!==null&&(en=null,c===null&&(c=[]),t!==null))for(o=0;o<n.length;o++)a=(0,n[o])(c),a!==void 0&&t.finished.finally(a);(ea&3)!==0&&Ci(),aa(e),u=e.pendingLanes,(l&261930)!==0&&(u&42)!==0?e===zi?tu++:(tu=0,zi=e):(tu=0,zi=null),eu(0)}}function i1(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,jn(e)))}function Ci(){return tn!==null&&(tn.skipTransition(),tn=null),Jr(),Zr(),Kr(),kr()}function kr(){if(wt!==5)return!1;var t=Ge,e=Qr;Qr=0;var a=ac(ea),l=Q.T,n=I.p;try{I.p=32>a?32:a,Q.T=null,a=Gr,Gr=null;var u=Ge,c=ea;if(wt=0,Sl=Ge=null,ea=0,(vt&6)!==0)throw Error(s(331));var r=vt;if(vt|=4,J0(u.current),G0(u,u.current,c,a),vt=r,eu(0,!1),pe&&typeof pe.onPostCommitFiberRoot=="function")try{pe.onPostCommitFiberRoot(bn,u)}catch{}return!0}finally{I.p=n,Q.T=l,i1(t,e)}}function c1(t,e,a){e=Ce(a,e),e=or(t.stateNode,e,2),t=Ra(t,e,2),t!==null&&(Sn(t,2),aa(t))}function Tt(t,e,a){if(t.tag===3)c1(t,t,a);else for(;e!==null;){if(e.tag===3){c1(e,t,a);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ga===null||!Ga.has(l))){t=Ce(a,t),a=l0(2),l=Ra(e,a,2),l!==null&&(n0(a,l,e,t),Sn(l,2),aa(l));break}}e=e.return}}function Fr(t,e,a){var l=t.pingCache;if(l===null){l=t.pingCache=new Hm;var n=new Set;l.set(e,n)}else n=l.get(e),n===void 0&&(n=new Set,l.set(e,n));n.has(a)||(Lr=!0,n.add(a),t=Vm.bind(null,t,e,a),e.then(t,t))}function Vm(t,e,a){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,zt===t&&(st&a)===a&&((jt===4||jt===3&&(st&62914560)===st&&300>ve()-Ei)&&(vt&2)===0?nn(t,0):Ti|=a,Pl===st&&(Pl=0)),aa(t)}function r1(t,e){e===0&&(e=Zf()),t=ul(t,e),t!==null&&(Sn(t,e),aa(t))}function Jm(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),r1(t,a)}function Zm(t,e){var a=0;switch(t.tag){case 31:case 13:var l=t.stateNode,n=t.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(s(314))}l!==null&&l.delete(e),r1(t,a)}function Km(t,e){return Ii(t,e)}var cn=null,rn=null,$r=!1,Ui=!1,Wr=!1,Va=0;function aa(t){t!==rn&&t.next===null&&(rn===null?cn=rn=t:rn=rn.next=t),Ui=!0,$r||($r=!0,Fm())}function eu(t,e){if(!Wr&&Ui){Wr=!0;do for(var a=!1,l=cn;l!==null;){if(t!==0){var n=l.pendingLanes;if(n===0)var u=0;else{var c=l.suspendedLanes,r=l.pingedLanes;u=(1<<31-be(42|t)+1)-1,u&=n&~(c&~r),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,g1(l,u))}else u=st,u=Tu(l,l===zt?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||xn(l,u)||(a=!0,g1(l,u));l=l.next}while(a);Wr=!1}}function km(){f1()}function f1(){Ui=$r=!1;var t=0;Va!==0&&iy()&&(t=Va);for(var e=ve(),a=null,l=cn;l!==null;){var n=l.next,u=s1(l,e);u===0?(l.next=null,a===null?cn=n:a.next=n,n===null&&(rn=a)):(a=l,(t!==0||(u&3)!==0)&&(Ui=!0)),l=n}wt!==0&&wt!==5||eu(t),Va!==0&&(Va=0)}function s1(t,e){for(var a=t.suspendedLanes,l=t.pingedLanes,n=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var c=31-be(u),r=1<<c,o=n[c];o===-1?((r&a)===0||(r&l)!==0)&&(n[c]=gd(r,e)):o<=e&&(t.expiredLanes|=r),u&=~r}if(e=zt,a=st,a=Tu(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,a===0||t===e&&(St===2||St===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Pi(l),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||xn(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(l!==null&&Pi(l),ac(a)){case 2:case 8:a=Xf;break;case 32:a=pu;break;case 268435456:a=Vf;break;default:a=pu}return l=o1.bind(null,t),a=Ii(a,l),t.callbackPriority=e,t.callbackNode=a,e}return l!==null&&l!==null&&Pi(l),t.callbackPriority=2,t.callbackNode=null,2}function o1(t,e){if(wt!==0&&wt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ci()&&t.callbackNode!==a)return null;var l=st;return l=Tu(t,t===zt?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:($0(t,l,e),s1(t,ve()),t.callbackNode!=null&&t.callbackNode===a?o1.bind(null,t):null)}function g1(t,e){if(Ci())return null;$0(t,e,!0)}function Fm(){ry(function(){(vt&6)!==0?Ii(Gf,km):f1()})}function Ir(){if(Va===0){var t=ol;t===0&&(t=bu,bu<<=1,(bu&261888)===0&&(bu=256)),Va=t}return Va}function d1(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Mu(t)}function $m(t,e,a,l,n){if(e==="submit"&&a&&a.stateNode===n){var u=d1((n[se]||null).action),c=l.submitter;c&&(e=(e=c[se]||null)?d1(e.formAction):c.getAttribute("formAction"),e!==null&&(u=e,c=null));var r=new Uu("action","action",null,l,n);t.push({event:r,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Va!==0){var o=new FormData(n,c);ir(a,{pending:!0,data:o,method:n.method,action:u},null,o)}}else typeof u=="function"&&(r.preventDefault(),o=new FormData(n,c),ir(a,{pending:!0,data:o,method:n.method,action:u},u,o))},currentTarget:n}]})}}for(var Pr=0;Pr<Nc.length;Pr++){var tf=Nc[Pr],Wm=tf.toLowerCase(),Im=tf[0].toUpperCase()+tf.slice(1);qe(Wm,"on"+Im)}qe(qs,"onAnimationEnd"),qe(Ls,"onAnimationIteration"),qe(Ys,"onAnimationStart"),qe("dblclick","onDoubleClick"),qe("focusin","onFocus"),qe("focusout","onBlur"),qe(cm,"onTransitionRun"),qe(rm,"onTransitionStart"),qe(fm,"onTransitionCancel"),qe(Qs,"onTransitionEnd"),Al("onMouseEnter",["mouseout","mouseover"]),Al("onMouseLeave",["mouseout","mouseover"]),Al("onPointerEnter",["pointerout","pointerover"]),Al("onPointerLeave",["pointerout","pointerover"]),al("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),al("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),al("onBeforeInput",["compositionend","keypress","textInput","paste"]),al("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),al("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),al("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var au="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(au));function m1(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],n=l.event;l=l.listeners;t:{var u=void 0;if(e)for(var c=l.length-1;0<=c;c--){var r=l[c],o=r.instance,v=r.currentTarget;if(r=r.listener,o!==u&&n.isPropagationStopped())break t;u=r,n.currentTarget=v;try{u(n)}catch(S){Ru(S)}n.currentTarget=null,u=o}else for(c=0;c<l.length;c++){if(r=l[c],o=r.instance,v=r.currentTarget,r=r.listener,o!==u&&n.isPropagationStopped())break t;u=r,n.currentTarget=v;try{u(n)}catch(S){Ru(S)}n.currentTarget=null,u=o}}}}function rt(t,e){var a=e[If];a===void 0&&(a=e[If]=new Set);var l=t+"__bubble";a.has(l)||(y1(e,t,2,!1),a.add(l))}function ef(t,e,a){var l=0;e&&(l|=4),y1(a,t,l,e)}var Di="_reactListening"+Math.random().toString(36).slice(2);function af(t){if(!t[Di]){t[Di]=!0,es.forEach(function(a){a!=="selectionchange"&&(Pm.has(a)||ef(a,!1,t),ef(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Di]||(e[Di]=!0,ef("selectionchange",!1,e))}}function y1(t,e,a,l){switch(ng(e)){case 2:var n=Jy;break;case 8:n=Zy;break;default:n=Ef}a=n.bind(null,e,a,t),n=void 0,!sc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(n=!0),l?n!==void 0?t.addEventListener(e,a,{capture:!0,passive:n}):t.addEventListener(e,a,!0):n!==void 0?t.addEventListener(e,a,{passive:n}):t.addEventListener(e,a,!1)}function lf(t,e,a,l,n){var u=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var c=l.tag;if(c===3||c===4){var r=l.stateNode.containerInfo;if(r===n)break;if(c===4)for(c=l.return;c!==null;){var o=c.tag;if((o===3||o===4)&&c.stateNode.containerInfo===n)return;c=c.return}for(;r!==null;){if(c=el(r),c===null)return;if(o=c.tag,o===5||o===6||o===26||o===27){l=u=c;continue t}r=r.parentNode}}l=l.return}ms(function(){var v=u,S=rc(a),z=[];t:{var y=Gs.get(t);if(y!==void 0){var x=Uu,U=t;switch(t){case"keypress":if(Au(a)===0)break t;case"keydown":case"keyup":x=Bd;break;case"focusin":U="focus",x=mc;break;case"focusout":U="blur",x=mc;break;case"beforeblur":case"afterblur":x=mc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=vs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Od;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=Gd;break;case qs:case Ls:case Ys:x=_d;break;case Qs:x=Vd;break;case"scroll":case"scrollend":x=Ed;break;case"wheel":x=Zd;break;case"copy":case"cut":case"paste":x=Cd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=bs;break;case"submit":x=Yd;break;case"toggle":case"beforetoggle":x=kd}var q=(e&4)!==0,lt=!q&&(t==="scroll"||t==="scrollend"),h=q?y!==null?y+"Capture":null:y;q=[];for(var d=v,b;d!==null;){var O=d;if(b=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||b===null||h===null||(O=Nn(d,h),O!=null&&q.push(lu(d,O,b))),lt)break;d=d.return}0<q.length&&(y=new x(y,U,null,a,S),z.push({event:y,listeners:q}))}}if((e&7)===0){t:{if(x=t==="mouseover"||t==="pointerover",y=t==="mouseout"||t==="pointerout",x&&a!==cc&&(U=a.relatedTarget||a.fromElement)&&(el(U)||U[zl]))break t;(y||x)&&(U=S.window===S?S:(x=S.ownerDocument)?x.defaultView||x.parentWindow:window,y?(x=a.relatedTarget||a.toElement,y=v,x=x?el(x):null,x!==null&&(lt=w(x),q=x.tag,x!==lt||q!==5&&q!==27&&q!==6)&&(x=null)):(y=null,x=v),y!==x&&(q=vs,O="onMouseLeave",h="onMouseEnter",d="mouse",(t==="pointerout"||t==="pointerover")&&(q=bs,O="onPointerLeave",h="onPointerEnter",d="pointer"),lt=y==null?U:En(y),b=x==null?U:En(x),U=new q(O,d+"leave",y,a,S),U.target=lt,U.relatedTarget=b,O=null,el(S)===v&&(q=new q(h,d+"enter",x,a,S),q.target=b,q.relatedTarget=lt,O=q),lt=O,q=y&&x?Ht(y,x,ty):null,y!==null&&h1(z,U,y,q,!1),x!==null&&lt!==null&&h1(z,lt,x,q,!0)))}t:{if(y=v?En(v):window,x=y.nodeName&&y.nodeName.toLowerCase(),x==="select"||x==="input"&&y.type==="file")var H=Ms;else if(Os(y))if(_s)H=nm;else{H=am;var ot=em}else x=y.nodeName,!x||x.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?v&&ic(v.elementType)&&(H=Ms):H=lm;if(H&&(H=H(t,v))){zs(z,H,a,S);break t}ot&&ot(t,y,v)}switch(ot=v?En(v):window,t){case"focusin":(Os(ot)||ot.contentEditable==="true")&&(jl=ot,Sc=v,Dn=null);break;case"focusout":Dn=Sc=jl=null;break;case"mousedown":Tc=!0;break;case"contextmenu":case"mouseup":case"dragend":Tc=!1,Hs(z,a,S);break;case"selectionchange":if(im)break;case"keydown":case"keyup":Hs(z,a,S)}var G;if(hc)t:{switch(t){case"compositionstart":var k="onCompositionStart";break t;case"compositionend":k="onCompositionEnd";break t;case"compositionupdate":k="onCompositionUpdate";break t}k=void 0}else Rl?Es(t,a)&&(k="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(k="onCompositionStart");k&&(xs&&a.locale!=="ko"&&(Rl||k!=="onCompositionStart"?k==="onCompositionEnd"&&Rl&&(G=ys()):(Oa=S,oc="value"in Oa?Oa.value:Oa.textContent,Rl=!0)),ot=wi(v,k),0<ot.length&&(k=new ps(k,t,null,a,S),z.push({event:k,listeners:ot}),G?k.data=G:(G=Ns(a),G!==null&&(k.data=G)))),(G=$d?Wd(t,a):Id(t,a))&&(k=wi(v,"onBeforeInput"),0<k.length&&(ot=new ps("onBeforeInput","beforeinput",null,a,S),z.push({event:ot,listeners:k}),ot.data=G)),$m(z,t,v,a,S)}m1(z,e)})}function lu(t,e,a){return{instance:t,listener:e,currentTarget:a}}function wi(t,e){for(var a=e+"Capture",l=[];t!==null;){var n=t,u=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||u===null||(n=Nn(t,a),n!=null&&l.unshift(lu(t,n,u)),n=Nn(t,e),n!=null&&l.push(lu(t,n,u))),t.tag===3)return l;t=t.return}return[]}function ty(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function h1(t,e,a,l,n){for(var u=e._reactName,c=[];a!==null&&a!==l;){var r=a,o=r.alternate,v=r.stateNode;if(r=r.tag,o!==null&&o===l)break;r!==5&&r!==26&&r!==27||v===null||(o=v,n?(v=Nn(a,u),v!=null&&c.unshift(lu(a,v,o))):n||(v=Nn(a,u),v!=null&&c.push(lu(a,v,o)))),a=a.return}c.length!==0&&t.push({event:e,listeners:c})}var ey=/\r\n?/g,ay=/\u0000|\uFFFD/g;function v1(t){return(typeof t=="string"?t:""+t).replace(ey,`
`).replace(ay,"")}function p1(t,e){return e=v1(e),v1(t)===e}function Et(t,e,a,l,n,u){switch(a){case"children":if(typeof l=="string")e==="body"||e==="textarea"&&l===""||Ul(t,l);else if(typeof l=="number"||typeof l=="bigint")e!=="body"&&Ul(t,""+l);else return;break;case"className":zu(t,"class",l);break;case"tabIndex":zu(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":zu(t,a,l);break;case"style":gs(t,l,u);return;case"data":if(e!=="object"){zu(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=Mu(l),t.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(e!=="input"&&Et(t,e,"name",n.name,n,null),Et(t,e,"formEncType",n.formEncType,n,null),Et(t,e,"formMethod",n.formMethod,n,null),Et(t,e,"formTarget",n.formTarget,n,null)):(Et(t,e,"encType",n.encType,n,null),Et(t,e,"method",n.method,n,null),Et(t,e,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=Mu(l),t.setAttribute(a,l);break;case"onClick":l!=null&&(t.onclick=Ze);return;case"onScroll":l!=null&&rt("scroll",t);return;case"onScrollEnd":l!=null&&rt("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}a=Mu(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":l===!0?t.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(a,l):t.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(a):t.setAttribute(a,l);break;case"popover":rt("beforetoggle",t),rt("toggle",t),Ou(t,"popover",l);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ou(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Sd.get(a)||a,Ou(t,a,l);else return}yt=!0}function nf(t,e,a,l,n,u){switch(a){case"style":gs(t,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof l=="string")Ul(t,l);else if(typeof l=="number"||typeof l=="bigint")Ul(t,""+l);else return;break;case"onScroll":l!=null&&rt("scroll",t);return;case"onScrollEnd":l!=null&&rt("scrollend",t);return;case"onClick":l!=null&&(t.onclick=Ze);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!as.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),u=a.slice(2,n?a.length-7:void 0),e=t[se]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(u,e,n),typeof l=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,l,n);break t}yt=!0,a in t?t[a]=l:l===!0?t.setAttribute(a,""):Ou(t,a,l)}return}yt=!0}function ee(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":rt("error",t),rt("load",t);var l=!1,n=!1,u;for(u in a)if(a.hasOwnProperty(u)){var c=a[u];if(c!=null)switch(u){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Et(t,e,u,c,a,null)}}n&&Et(t,e,"srcSet",a.srcSet,a,null),l&&Et(t,e,"src",a.src,a,null);return;case"input":rt("invalid",t);var r=u=c=n=null,o=null,v=null;for(l in a)if(a.hasOwnProperty(l)){var S=a[l];if(S!=null)switch(l){case"name":n=S;break;case"type":c=S;break;case"checked":o=S;break;case"defaultChecked":v=S;break;case"value":u=S;break;case"defaultValue":r=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(s(137,e));break;default:Et(t,e,l,S,a,null)}}rs(t,u,r,o,v,c,n,!1);return;case"select":rt("invalid",t),l=c=u=null;for(n in a)if(a.hasOwnProperty(n)&&(r=a[n],r!=null))switch(n){case"value":u=r;break;case"defaultValue":c=r;break;case"multiple":l=r;default:Et(t,e,n,r,a,null)}e=u,a=c,t.multiple=!!l,e!=null?Cl(t,!!l,e,!1):a!=null&&Cl(t,!!l,a,!0);return;case"textarea":rt("invalid",t),u=n=l=null;for(c in a)if(a.hasOwnProperty(c)&&(r=a[c],r!=null))switch(c){case"value":l=r;break;case"defaultValue":n=r;break;case"children":u=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(s(91));break;default:Et(t,e,c,r,a,null)}ss(t,l,n,u);return;case"option":for(o in a)a.hasOwnProperty(o)&&(l=a[o],l!=null)&&(o==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":Et(t,e,o,l,a,null));return;case"dialog":rt("beforetoggle",t),rt("toggle",t),rt("cancel",t),rt("close",t);break;case"iframe":case"object":rt("load",t);break;case"video":case"audio":for(l=0;l<au.length;l++)rt(au[l],t);break;case"image":rt("error",t),rt("load",t);break;case"details":rt("toggle",t);break;case"embed":case"source":case"link":rt("error",t),rt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(v in a)if(a.hasOwnProperty(v)&&(l=a[v],l!=null))switch(v){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Et(t,e,v,l,a,null)}return;default:if(ic(e)){for(S in a)a.hasOwnProperty(S)&&(l=a[S],l!==void 0&&nf(t,e,S,l,a,void 0));return}}for(r in a)a.hasOwnProperty(r)&&(l=a[r],l!=null&&Et(t,e,r,l,a,null))}var ly={};function ny(t,e,a,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,u=null,c=null,r=null,o=null,v=null,S=null;for(x in a){var z=a[x];if(a.hasOwnProperty(x)&&z!=null)switch(x){case"checked":break;case"value":break;case"defaultValue":o=z;default:l.hasOwnProperty(x)||Et(t,e,x,null,l,z)}}for(var y in l){var x=l[y];if(z=a[y],l.hasOwnProperty(y)&&(x!=null||z!=null))switch(y){case"type":x!==z&&(yt=!0),u=x;break;case"name":x!==z&&(yt=!0),n=x;break;case"checked":x!==z&&(yt=!0),v=x;break;case"defaultChecked":x!==z&&(yt=!0),S=x;break;case"value":x!==z&&(yt=!0),c=x;break;case"defaultValue":x!==z&&(yt=!0),r=x;break;case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(s(137,e));break;default:x!==z&&Et(t,e,y,x,l,z)}}nc(t,c,r,o,v,S,u,n);return;case"select":x=c=r=y=null;for(u in a)if(o=a[u],a.hasOwnProperty(u)&&o!=null)switch(u){case"value":break;case"multiple":x=o;default:l.hasOwnProperty(u)||Et(t,e,u,null,l,o)}for(n in l)if(u=l[n],o=a[n],l.hasOwnProperty(n)&&(u!=null||o!=null))switch(n){case"value":u!==o&&(yt=!0),y=u;break;case"defaultValue":u!==o&&(yt=!0),r=u;break;case"multiple":u!==o&&(yt=!0),c=u;default:u!==o&&Et(t,e,n,u,l,o)}e=r,a=c,l=x,y!=null?Cl(t,!!a,y,!1):!!l!=!!a&&(e!=null?Cl(t,!!a,e,!0):Cl(t,!!a,a?[]:"",!1));return;case"textarea":x=y=null;for(r in a)if(n=a[r],a.hasOwnProperty(r)&&n!=null&&!l.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:Et(t,e,r,null,l,n)}for(c in l)if(n=l[c],u=a[c],l.hasOwnProperty(c)&&(n!=null||u!=null))switch(c){case"value":n!==u&&(yt=!0),y=n;break;case"defaultValue":n!==u&&(yt=!0),x=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(s(91));break;default:n!==u&&Et(t,e,c,n,l,u)}fs(t,y,x);return;case"option":for(var U in a)y=a[U],a.hasOwnProperty(U)&&y!=null&&!l.hasOwnProperty(U)&&(U==="selected"?t.selected=!1:Et(t,e,U,null,l,y));for(o in l)y=l[o],x=a[o],l.hasOwnProperty(o)&&y!==x&&(y!=null||x!=null)&&(o==="selected"?(y!==x&&(yt=!0),t.selected=y&&typeof y!="function"&&typeof y!="symbol"):Et(t,e,o,y,l,x));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var q in a)y=a[q],a.hasOwnProperty(q)&&y!=null&&!l.hasOwnProperty(q)&&Et(t,e,q,null,l,y);for(v in l)if(y=l[v],x=a[v],l.hasOwnProperty(v)&&y!==x&&(y!=null||x!=null))switch(v){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(s(137,e));break;default:Et(t,e,v,y,l,x)}return;default:if(ic(e)){for(var lt in a)y=a[lt],a.hasOwnProperty(lt)&&y!==void 0&&!l.hasOwnProperty(lt)&&nf(t,e,lt,void 0,l,y);for(S in l)y=l[S],x=a[S],!l.hasOwnProperty(S)||y===x||y===void 0&&x===void 0||nf(t,e,S,y,l,x);return}}for(var h in a)y=a[h],a.hasOwnProperty(h)&&y!=null&&!l.hasOwnProperty(h)&&Et(t,e,h,null,l,y);for(z in l)y=l[z],x=a[z],!l.hasOwnProperty(z)||y===x||y==null&&x==null||Et(t,e,z,y,l,x)}function b1(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function uy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],u=n.transferSize,c=n.initiatorType,r=n.duration;if(u&&r&&b1(c)){for(c=0,r=n.responseEnd,l+=1;l<a.length;l++){var o=a[l],v=o.startTime;if(v>r)break;var S=o.transferSize,z=o.initiatorType;S&&b1(z)&&(o=o.responseEnd,c+=S*(o<r?1:(r-v)/(o-v)))}if(--l,e+=8*(u+c)/(n.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var uf=null,cf=null;function nu(t){return t.nodeType===9?t:t.ownerDocument}function x1(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function S1(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function T1(t,e,a,l){return a=nu(a).createElement(t),a[$t]=l,a[se]=e,ee(a,t,e),Jt(a),a}function rf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ff=null;function iy(){var t=window.event;return t&&t.type==="popstate"?t===ff?!1:(ff=t,!0):(ff=null,!1)}var sf=typeof setTimeout=="function"?setTimeout:void 0,cy=typeof clearTimeout=="function"?clearTimeout:void 0,E1=typeof Promise=="function"?Promise:void 0,N1=typeof requestAnimationFrame=="function"?requestAnimationFrame:sf,ry=typeof queueMicrotask=="function"?queueMicrotask:typeof E1<"u"?function(t){return E1.resolve(null).then(t).catch(fy)}:sf;function fy(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function O1(t,e){var a=e,l=0;do{var n=a.nextSibling;if(t.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){t.removeChild(n),yn(e);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")pf(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,pf(a);for(var u=a.firstChild;u;){var c=u.nextSibling,r=u.nodeName;u[Tn]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=c}}else a==="body"&&pf(t.ownerDocument.body);a=n}while(a);yn(e)}function z1(t,e){var a=t;t=0;do{var l=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=l}while(a)}function M1(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var l=1;else for(var n=l=0;n<e.length;n++){var u=e[n];0<u.width&&0<u.height&&l++}l===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function _1(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function sy(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function of(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return sy(e,a,t)}function oy(t){return t.documentElement.clientHeight}function gy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function dy(t,e,a,l,n,u,c,r,o){var v=e.nodeType===9?e:e.ownerDocument;try{var S=v.startViewTransition({update:function(){var y=v.defaultView,x=y.navigation&&y.navigation.transition,U=v.fonts.status;l();var q=[];if(U==="loaded"&&(oy(v),v.fonts.status==="loading"&&q.push(v.fonts.ready)),U=q.length,t!==null)for(var lt=t.suspenseyImages,h=0,d=0;d<lt.length;d++){var b=lt[d];if(!b.complete){var O=b.getBoundingClientRect();if(0<O.bottom&&0<O.right&&O.top<y.innerHeight&&O.left<y.innerWidth){if(h+=F1(b),h>Hi){q.length=U;break}b=new Promise(gy.bind(b)),q.push(b)}}}if(0<q.length)return y=Promise.race([Promise.all(q),new Promise(function(H){return setTimeout(H,500)})]).then(n,n),(x?Promise.allSettled([x.finished,y]):y).then(u,u);if(n(),x)return x.finished.then(u,u);u()},types:a});v.__reactViewTransition=S;var z=[];return S.ready.then(function(){for(var y=v.documentElement.getAnimations({subtree:!0}),x=0;x<y.length;x++){var U=y[x],q=U.effect,lt=q.pseudoElement;if(lt!=null&&lt.startsWith("::view-transition")){z.push(U),U=q.getKeyframes();for(var h=lt=void 0,d=!0,b=0;b<U.length;b++){var O=U[b],H=O.width;if(lt===void 0)lt=H;else if(lt!==H){d=!1;break}if(H=O.height,h===void 0)h=H;else if(h!==H){d=!1;break}delete O.width,delete O.height,O.transform==="none"&&delete O.transform}d&&lt!==void 0&&h!==void 0&&(q.setKeyframes(U),d=getComputedStyle(q.target,q.pseudoElement),d.width!==lt||d.height!==h)&&(d=U[0],d.width=lt,d.height=h,d=U[U.length-1],d.width=lt,d.height=h,q.setKeyframes(U))}}c()},function(y){v.__reactViewTransition===S&&(v.__reactViewTransition=null);try{typeof y=="object"&&y!==null&&y.name==="InvalidStateError"&&(y.message==="View transition was skipped because document visibility state is hidden."||y.message==="Skipping view transition because document visibility state has become hidden."||y.message==="Skipping view transition because viewport size changed."||y.message==="Transition was aborted because of invalid state")&&(y=null),y!==null&&o(y)}finally{l(),n(),c()}}),S.finished.finally(function(){for(var y=0;y<z.length;y++)z[y].cancel();v.__reactViewTransition===S&&(v.__reactViewTransition=null),r()}),S}catch{return l(),n(),c(),null}}function Tl(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Tl.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:Z({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Tl.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),l=[],n=0;n<a.length;n++){var u=a[n].effect;u!==null&&u.target===t&&u.pseudoElement===e&&l.push(a[n])}return l},Tl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function A1(t){return{name:t,group:new Tl("group",t),imagePair:new Tl("image-pair",t),old:new Tl("old",t),new:new Tl("new",t)}}function Me(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Me.prototype.addEventListener=function(t,e,a){var l=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(U1(u,t,e,a)===-1){var c=this,r=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(r=function(o){c.removeEventListener(t,e,a),typeof e=="function"?e.call(this,o):e.handleEvent(o)}),l!==null&&(n=c.removeEventListener.bind(c,t,e,a),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=fn(a),u.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:r,cleanup:n}),E(this._fragmentFiber.child,!1,my,t,r,l)}this._eventListeners=u}};function my(t,e,a,l){return R(t).addEventListener(e,a,l),!1}Me.prototype.removeEventListener=function(t,e,a){var l=this._eventListeners;if(l!==null&&(e=U1(l,t,e,a),e!==-1)){var n=l[e];a=n.attachedListener;var u=n.cleanup;n=fn(n.optionsOrUseCapture),E(this._fragmentFiber.child,!1,yy,t,a,n),l.splice(e,1),u!==null&&u()}};function yy(t,e,a,l){return R(t).removeEventListener(e,a,l),!1}function fn(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function C1(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function U1(t,e,a,l){if(t.length===0)return-1;l=C1(l);for(var n=0;n<t.length;n++){var u=t[n];if(u.type===e&&u.listener===a&&C1(u.optionsOrUseCapture)===l)return n}return-1}Me.prototype.dispatchEvent=function(t){var e=A(this._fragmentFiber);if(e===null)return!0;e=R(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var l=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var u=a[n];l.addEventListener(u.type,u.attachedListener,fn(u.optionsOrUseCapture))}if(e.appendChild(l),t=l.dispatchEvent(t),a)for(n=0;n<a.length;n++)u=a[n],l.removeEventListener(u.type,u.attachedListener,fn(u.optionsOrUseCapture));return e.removeChild(l),t}return e.dispatchEvent(t)},Me.prototype.focus=function(t){E(this._fragmentFiber.child,!0,D1,t,void 0,void 0)};function D1(t,e){return t.tag===6?!1:(t=R(t),My(t,e))}Me.prototype.focusLast=function(t){var e=[];E(this._fragmentFiber.child,!0,gf,e,void 0,void 0);for(var a=e.length-1;0<=a&&!D1(e[a],t);a--);};function gf(t,e){return e.push(t),!1}Me.prototype.blur=function(){var t=A(this._fragmentFiber);t!==null&&(t=R(t),t=nu(t).activeElement,t!==null&&E(this._fragmentFiber.child,!1,hy,t,void 0,void 0))};function hy(t,e){return t.tag===6?!1:(t=R(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Me.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),E(this._fragmentFiber.child,!1,vy,t,void 0,void 0)};function vy(t,e){return t.tag===6||(t=R(t),e.observe(t)),!1}Me.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),E(this._fragmentFiber.child,!1,py,t,void 0,void 0);for(var a=e=0;a<Xe.length;a++){var l=Xe[a];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):Xe[e++]=l}Xe.length=e}};function py(t,e){return t.tag===6||(t=R(t),e.unobserve(t)),!1}var Xe=[],df=!1;function by(t,e,a){Xe.push({fragmentInstance:t,observer:e,instance:a}),df||(df=!0,_y(function(){df=!1;var l=Xe;Xe=[];for(var n=0;n<l.length;n++){var u=l[n];u.observer.unobserve(u.instance)}}))}Me.prototype.getClientRects=function(){var t=[];return E(this._fragmentFiber.child,!1,xy,t,void 0,void 0),t};function xy(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=R(t),e.push.apply(e,t.getClientRects());return!1}Me.prototype.getRootNode=function(t){var e=A(this._fragmentFiber);return e===null?this:R(e).getRootNode(t)},Me.prototype.compareDocumentPosition=function(t){var e=A(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];E(this._fragmentFiber.child,!1,gf,a,void 0,void 0);var l=R(e);if(a.length===0){if(a=l,L(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var n=l=a.compareDocumentPosition(t);return a===t?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(e)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(t=R(a).compareDocumentPosition(t),n=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=R(a[0]),n=R(a[a.length-1]);var u=L(this._fragmentFiber)?e.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=e.compareDocumentPosition(t),r=n.compareDocumentPosition(t),o=c&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=l&&u&&c&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,e=l&&e===t||u&&n===t||o||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&e===t||!u&&n===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Sy(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Sy(t,e,a,l,n){var u=el(n);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===e||u.alternate===e)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=n.ownerDocument,n===u||n===u.documentElement||n===u.body;t:{for(u=e,e=A(e);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==e&&u.alternate!==e)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!u)&&!(e=u===a)&&(e=Ht(a,u,xt),e===null?e=!1:(E(e,!0,B,u,a),u=J,J=null,e=u!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!u)&&!(e=u===l)&&(e=Ht(l,u,xt),e===null?e=!1:(E(e,!0,tt,u,l),u=J,it=J=null,e=u!==null)),e):!1}function w1(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Me.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];E(this._fragmentFiber.child,!1,gf,e,void 0,void 0);var a=t!==!1;if(e.length===0){var l=T(this._fragmentFiber);if(l=a?l[1]||l[0]||A(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=R(l),w1(t,a);return}if(l=R(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=a?e.length-1:0;l!==(a?-1:e.length);){var n=e[l];n.tag===6?(n=R(n),w1(n,a)):R(n).scrollIntoView(t),l+=a?-1:1}};function Ty(t,e){return t=R(t),R1(t,e),!1}function R1(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function j1(t,e){var a=e._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];t.addEventListener(n.type,n.attachedListener,fn(n.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(u){for(var c=0,r=0;r<Xe.length;r++){var o=Xe[r];(o.fragmentInstance!==e||o.observer!==u||o.instance!==t)&&(Xe[c++]=o)}Xe.length=c,u.observe(t)}),R1(t,e))}function Ey(t,e){var a=e._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];t.removeEventListener(n.type,n.attachedListener,fn(n.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?by(e,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function mf(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":mf(a),Nu(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Ny(t,e,a,l){for(;t.nodeType===1;){var n=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Tn])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var u=n.name==null?null:""+n.name;if(n.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=je(t.nextSibling),t===null)break}return null}function Oy(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=je(t.nextSibling),t===null))return null;return t}function H1(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=je(t.nextSibling),t===null))return null;return t}function yf(t){return t.data==="$?"||t.data==="$~"}function hf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function zy(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var l=function(){e(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function je(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var vf=null;function B1(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return je(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function q1(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function My(t,e){function a(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return l}function _y(t){N1(function(){N1(function(e){return t(e)})})}function L1(t,e,a){switch(e=nu(a),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Y1(t,e,a){for(var l in a){var n=a[l];a.hasOwnProperty(l)&&n!=null&&Et(t,e,l,null,ly,n)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ze&&(t.onclick=null),Nu(t)}function pf(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Nu(t)}var He=new Map,Q1=new Set;function uu(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ba=I.d;I.d={f:Ay,r:Cy,D:Uy,C:Dy,L:wy,m:Ry,X:Hy,S:jy,M:By};function Ay(){var t=ba.f(),e=Mi();return t||e}function Cy(t){var e=Ml(t);e!==null&&e.tag===5&&e.type==="form"?Xo(e):ba.r(t)}var sn=typeof document>"u"?null:document;function G1(t,e,a){var l=sn;if(l&&typeof e=="string"&&e){var n=_e(e);n='link[rel="'+t+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),Q1.has(n)||(Q1.add(n),t={rel:t,crossOrigin:a,href:e},l.querySelector(n)===null&&(e=l.createElement("link"),ee(e,"link",t),Jt(e),l.head.appendChild(e)))}}function Uy(t){ba.D(t),G1("dns-prefetch",t,null)}function Dy(t,e){ba.C(t,e),G1("preconnect",t,e)}function wy(t,e,a){ba.L(t,e,a);var l=sn;if(l&&t&&e){var n='link[rel="preload"][as="'+_e(e)+'"]';e==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+_e(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+_e(a.imageSizes)+'"]')):n+='[href="'+_e(t)+'"]';var u=n;switch(e){case"style":u=on(t);break;case"script":u=gn(t)}if(!(He.has(u)||(t=Z({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),He.set(u,t),l.querySelector(n)!==null||e==="style"&&l.querySelector(iu(u))||e==="script"&&l.querySelector(cu(u))))){var c=l.createElement("link");ee(c,"link",t),e==="style"&&(c[Eu]=!0,c.onload=c.onerror=function(){ts(c)}),Jt(c),l.head.appendChild(c)}}}function Ry(t,e){ba.m(t,e);var a=sn;if(a&&t){var l=e&&typeof e.as=="string"?e.as:"script",n='link[rel="modulepreload"][as="'+_e(l)+'"][href="'+_e(t)+'"]',u=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=gn(t)}if(!He.has(u)&&(t=Z({rel:"modulepreload",href:t},e),He.set(u,t),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(cu(u)))return}l=a.createElement("link"),ee(l,"link",t),Jt(l),a.head.appendChild(l)}}}function jy(t,e,a){ba.S(t,e,a);var l=sn;if(l&&t){var n=_l(l).hoistableStyles,u=on(t);e=e||"default";var c=n.get(u);if(!c){var r={loading:0,preload:null};if(c=l.querySelector(iu(u)))r.loading=5;else{t=Z({rel:"stylesheet",href:t,"data-precedence":e},a),(a=He.get(u))&&bf(t,a);var o=c=l.createElement("link");Jt(o),ee(o,"link",t),o._p=new Promise(function(v,S){o.onload=v,o.onerror=S}),o.addEventListener("load",function(){r.loading|=1}),o.addEventListener("error",function(){r.loading|=2}),r.loading|=4,Ri(c,e,l)}c={type:"stylesheet",instance:c,count:1,state:r},n.set(u,c)}}}function Hy(t,e){ba.X(t,e);var a=sn;if(a&&t){var l=_l(a).hoistableScripts,n=gn(t),u=l.get(n);u||(u=a.querySelector(cu(n)),u||(t=Z({src:t,async:!0},e),(e=He.get(n))&&xf(t,e),u=a.createElement("script"),Jt(u),ee(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(n,u))}}function By(t,e){ba.M(t,e);var a=sn;if(a&&t){var l=_l(a).hoistableScripts,n=gn(t),u=l.get(n);u||(u=a.querySelector(cu(n)),u||(t=Z({src:t,async:!0,type:"module"},e),(e=He.get(n))&&xf(t,e),u=a.createElement("script"),Jt(u),ee(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(n,u))}}function X1(t,e,a,l){var n=(n=Ta.current)?uu(n):null;if(!n)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=on(a.href),e=_l(n).hoistableStyles,l=e.get(a),l||(l={type:"style",instance:null,count:0,state:null},e.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=on(a.href);var u=_l(n).hoistableStyles,c=u.get(t);if(c||(n=n.ownerDocument||n,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,c),(u=n.querySelector(iu(t)))?u._p||(c.instance=u,c.state.loading=5):(u=He.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},He.set(t,u)),qy(n,t,u,c.state))),e&&l===null)throw Error(s(528,""));return c}if(e&&l!==null)throw Error(s(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=gn(a),e=_l(n).hoistableScripts,l=e.get(a),l||(l={type:"script",instance:null,count:0,state:null},e.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function on(t){return'href="'+_e(t)+'"'}function iu(t){return'link[rel="stylesheet"]['+t+"]"}function V1(t){return Z({},t,{"data-precedence":t.precedence,precedence:null})}function qy(t,e,a,l){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Eu]!==!0){l.loading=1;return}}else e=t.createElement("link"),e[Eu]=!0,e.onload=e.onerror=ts.bind(null,e),ee(e,"link",a),Jt(e),t.head.appendChild(e);l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2})}function gn(t){return'[src="'+_e(t)+'"]'}function cu(t){return"script[async]"+t}function J1(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+_e(a.href)+'"]');if(l)return e.instance=l,Jt(l),l;var n=Z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),Jt(l),ee(l,"style",n),Ri(l,a.precedence,t),e.instance=l;case"stylesheet":n=on(a.href);var u=t.querySelector(iu(n));if(u)return e.state.loading|=4,e.instance=u,Jt(u),u;l=V1(a),(n=He.get(n))&&bf(l,n),u=(t.ownerDocument||t).createElement("link"),Jt(u);var c=u;return c._p=new Promise(function(r,o){c.onload=r,c.onerror=o}),ee(u,"link",l),e.state.loading|=4,Ri(u,a.precedence,t),e.instance=u;case"script":return u=gn(a.src),(n=t.querySelector(cu(u)))?(e.instance=n,Jt(n),n):(l=a,(n=He.get(u))&&(l=Z({},a),xf(l,n)),t=t.ownerDocument||t,n=t.createElement("script"),Jt(n),ee(n,"link",l),t.head.appendChild(n),e.instance=n);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Ri(l,a.precedence,t));return e.instance}function Ri(t,e,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,u=n,c=0;c<l.length;c++){var r=l[c];if(r.dataset.precedence===e)u=r;else if(u!==n)break}u?u.parentNode.insertBefore(t,u.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function bf(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function xf(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var ji=null;function Z1(t,e,a){if(ji===null){var l=new Map,n=ji=new Map;n.set(a,l)}else n=ji,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(t))return l;for(l.set(t,null),a=a.getElementsByTagName(t),n=0;n<a.length;n++){var u=a[n];if(!(u[Tn]||u[$t]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var c=u.getAttribute(e)||"";c=t+c;var r=l.get(c);r?r.push(u):l.set(c,[u])}}return l}function Sf(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function Ly(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function K1(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function k1(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function F1(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $1(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=F1(e),t.suspenseyImages.push(e)),t=Gy.bind(t),e.decode().then(t,t))}function Yy(t,e,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=on(l.href),u=e.querySelector(iu(n));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=ru.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=u,Jt(u);return}u=e.ownerDocument||e,l=V1(l),(n=He.get(n))&&bf(l,n),u=u.createElement("link"),Jt(u);var c=u;c._p=new Promise(function(r,o){c.onload=r,c.onerror=o}),ee(u,"link",l),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ru.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Hi=0;function Qy(t,e){return t.stylesheets&&t.count===0&&qi(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var l=setTimeout(function(){if(t.stylesheets&&qi(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+e);0<t.imgBytes&&Hi===0&&(Hi=62500*uy());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&qi(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Hi?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function W1(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)qi(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function ru(){this.count--,W1(this)}function Gy(){this.imgCount--,W1(this)}var Bi=null;function qi(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Bi=new Map,e.forEach(Xy,t),Bi=null,ru.call(t))}function Xy(t,e){if(!(e.state.loading&4)){var a=Bi.get(t);if(a)var l=a.get(null);else{a=new Map,Bi.set(t,a);for(var n=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<n.length;u++){var c=n[u];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(a.set(c.dataset.precedence,c),l=c)}l&&a.set(null,l)}n=e.instance,c=n.getAttribute("data-precedence"),u=a.get(c)||l,u===l&&a.set(null,n),a.set(c,n),this.count++,l=ru.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),u?u.parentNode.insertBefore(n,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),e.state.loading|=4}}var dn={$$typeof:Vt,Provider:null,Consumer:null,_currentValue:na,_currentValue2:na,_threadCount:0};function Vy(t,e,a,l,n,u,c,r,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=tc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=tc(0),this.hiddenUpdates=tc(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=u,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function I1(t,e,a,l,n,u,c,r,o,v,S,z){return t=new Vy(t,e,a,c,o,v,S,z,r),e=1,u===!0&&(e|=24),u=oe(3,null,null,e),t.current=u,u.stateNode=t,e=jc(),e.refCount++,t.pooledCache=e,e.refCount++,u.memoizedState={element:l,isDehydrated:a,cache:e},Lc(u),t}function P1(t){return t?(t=ql,t):ql}function tg(t,e,a,l,n,u){n=P1(n),l.context===null?l.context=n:l.pendingContext=n,l=wa(e),l.payload={element:a},u=u===void 0?null:u,u!==null&&(l.callback=u),a=Ra(t,l,e),a!==null&&(ye(a,t,e),Ln(a,t,e))}function eg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Tf(t,e){eg(t,e),(t=t.alternate)&&eg(t,e)}function ag(t){if(t.tag===13||t.tag===31){var e=ul(t,67108864);e!==null&&ye(e,t,67108864),Tf(t,67108864)}}function lg(t){if(t.tag===13||t.tag===31){var e=ze();e=ec(e);var a=ul(t,e);a!==null&&ye(a,t,e),Tf(t,e)}}var mn=!0;function Jy(t,e,a,l){var n=Q.T;Q.T=null;var u=I.p;try{I.p=2,Ef(t,e,a,l)}finally{I.p=u,Q.T=n}}function Zy(t,e,a,l){var n=Q.T;Q.T=null;var u=I.p;try{I.p=8,Ef(t,e,a,l)}finally{I.p=u,Q.T=n}}function Ef(t,e,a,l){if(mn){var n=Nf(l);if(n===null)lf(t,e,l,Li,a),ug(t,l);else if(ky(n,t,e,a,l))l.stopPropagation();else if(ug(t,l),e&4&&-1<Ky.indexOf(t)){for(;n!==null;){var u=Ml(n);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var c=tl(u.pendingLanes);if(c!==0){var r=u;for(r.pendingLanes|=2,r.entangledLanes|=2;c;){var o=1<<31-be(c);r.entanglements[1]|=o,c&=~o}aa(u),(vt&6)===0&&(Ni=ve()+500,eu(0))}}break;case 31:case 13:r=ul(u,2),r!==null&&ye(r,u,2),Mi(),Tf(u,2)}if(u=Nf(l),u===null&&lf(t,e,l,Li,a),u===n)break;n=u}n!==null&&l.stopPropagation()}else lf(t,e,l,null,a)}}function Nf(t){return t=rc(t),Of(t)}var Li=null;function Of(t){if(Li=null,t=el(t),t!==null){var e=w(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=Y(e),t!==null)return t;t=null}else if(a===31){if(t=et(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Li=t,null}function ng(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ud()){case Gf:return 2;case Xf:return 8;case pu:case id:return 32;case Vf:return 268435456;default:return 32}default:return 32}}var zf=!1,Za=null,Ka=null,ka=null,fu=new Map,su=new Map,Fa=[],Ky="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ug(t,e){switch(t){case"focusin":case"focusout":Za=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":ka=null;break;case"pointerover":case"pointerout":fu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":su.delete(e.pointerId)}}function ou(t,e,a,l,n,u){return t===null||t.nativeEvent!==u?(t={blockedOn:e,domEventName:a,eventSystemFlags:l,nativeEvent:u,targetContainers:[n]},e!==null&&(e=Ml(e),e!==null&&ag(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,n!==null&&e.indexOf(n)===-1&&e.push(n),t)}function ky(t,e,a,l,n){switch(e){case"focusin":return Za=ou(Za,t,e,a,l,n),!0;case"dragenter":return Ka=ou(Ka,t,e,a,l,n),!0;case"mouseover":return ka=ou(ka,t,e,a,l,n),!0;case"pointerover":var u=n.pointerId;return fu.set(u,ou(fu.get(u)||null,t,e,a,l,n)),!0;case"gotpointercapture":return u=n.pointerId,su.set(u,ou(su.get(u)||null,t,e,a,l,n)),!0}return!1}function ig(t){var e=el(t.target);if(e!==null){var a=w(e);if(a!==null){if(e=a.tag,e===13){if(e=Y(a),e!==null){t.blockedOn=e,Wf(t.priority,function(){lg(a)});return}}else if(e===31){if(e=et(a),e!==null){t.blockedOn=e,Wf(t.priority,function(){lg(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Yi(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Nf(t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);cc=l,a.target.dispatchEvent(l),cc=null}else return e=Ml(a),e!==null&&ag(e),t.blockedOn=a,!1;e.shift()}return!0}function cg(t,e,a){Yi(t)&&a.delete(e)}function Fy(){zf=!1,Za!==null&&Yi(Za)&&(Za=null),Ka!==null&&Yi(Ka)&&(Ka=null),ka!==null&&Yi(ka)&&(ka=null),fu.forEach(cg),su.forEach(cg)}function Qi(t,e){t.blockedOn===e&&(t.blockedOn=null,zf||(zf=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,Fy)))}var Gi=null;function rg(t){Gi!==t&&(Gi=t,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){Gi===t&&(Gi=null);for(var e=0;e<t.length;e+=3){var a=t[e],l=t[e+1],n=t[e+2];if(typeof l!="function"){if(Of(l||a)===null)continue;break}var u=Ml(a);u!==null&&(t.splice(e,3),e-=3,ir(u,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function yn(t){function e(o){return Qi(o,t)}Za!==null&&Qi(Za,t),Ka!==null&&Qi(Ka,t),ka!==null&&Qi(ka,t),fu.forEach(e),su.forEach(e);for(var a=0;a<Fa.length;a++){var l=Fa[a];l.blockedOn===t&&(l.blockedOn=null)}for(;0<Fa.length&&(a=Fa[0],a.blockedOn===null);)ig(a),a.blockedOn===null&&Fa.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],u=a[l+1],c=n[se]||null;if(typeof u=="function")c||rg(a);else if(c){var r=null;if(u&&u.hasAttribute("formAction")){if(n=u,c=u[se]||null)r=c.formAction;else if(Of(n)!==null)continue}else r=c.action;typeof r=="function"?a[l+1]=r:(a.splice(l,3),l-=3),rg(a)}}}function fg(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(c){return n=c})},focusReset:"manual",scroll:"manual"})}function e(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),n!==null&&(n(),n=null)}}}function Mf(t){this._internalRoot=t}Xi.prototype.render=Mf.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var a=e.current,l=ze();tg(a,l,t,e,null,null)},Xi.prototype.unmount=Mf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;tg(t.current,2,null,t,null,null),Mi(),e[zl]=null}};function Xi(t){this._internalRoot=t}Xi.prototype.unstable_scheduleHydration=function(t){if(t){var e=$f();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Fa.length&&e!==0&&e<Fa[a].priority;a++);Fa.splice(a,0,t),a===0&&ig(t)}};var sg=f.version;if(sg!=="19.3.1")throw Error(s(527,sg,"19.3.1"));I.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=N(e),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var $y={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vi.isDisabled&&Vi.supportsFiber)try{bn=Vi.inject($y),pe=Vi}catch{}}return du.createRoot=function(t,e){if(!M(t))throw Error(s(299));var a=!1,l="",n=Po,u=t0,c=e0;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError)),e=I1(t,1,!1,null,null,a,l,null,n,u,c,fg),t[zl]=e.current,af(t),new Mf(e)},du.hydrateRoot=function(t,e,a){if(!M(t))throw Error(s(299));var l=!1,n="",u=Po,c=t0,r=e0,o=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(c=a.onCaughtError),a.onRecoverableError!==void 0&&(r=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),e=I1(t,1,!0,e,a??null,l,n,o,u,c,r,fg),e.context=P1(null),a=e.current,l=ze(),l=ec(l),n=wa(l),n.callback=null,Ra(a,n,l),a=l,e.current.lanes=a,Sn(e,a),aa(e),t[zl]=e.current,af(t),new Xi(e)},du.version="19.3.1",du}var xg;function ih(){if(xg)return Cf.exports;xg=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(f){console.error(f)}}return i(),Cf.exports=uh(),Cf.exports}var ch=ih();const rh=i=>(i.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function fh(i,f,g=[]){if(f==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:rh(i),size:24,node:f,...g.length>0?{aliases:g}:{}}}const sh=i=>{let f="",g=!1;for(const s of i){if(s==="-"||s==="_"||s<=" "){g=f.length>0;continue}f.length===0?f+=s.toLowerCase():f+=g?s.toUpperCase():s,g=!1}return f},oh=i=>{const f=sh(i);return f.charAt(0).toUpperCase()+f.slice(1)},Bf=(...i)=>{const f=new Set;for(const g of i)if(typeof g=="string")for(const s of g.split(/\s+/))s&&f.add(s);return[...f].join(" ")},hn={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Rf(i){return i!=null}function gh(i,f={}){const g=f.attributeNames??{},s=A=>g[A]??A,M=i.size??i.width??hn.width,w=i.size??i.height??hn.height,Y=i.aliases?.filter(A=>typeof A=="string"&&A.trim()!=="").map(A=>`lucide-${A}`)??[],et=[...i.name?[`lucide-${i.name}`]:[],...Y],$=f.className?.split(" ").filter(Boolean)??[],N=f.includeDefaultClasses===!1?Bf(...$):Bf("lucide",...et,...$);let _=f.strokeWidth??hn["stroke-width"];if(f.absoluteStrokeWidth){const A=Number(_)*Number(i.size??i.width??hn.width)/Number(f.size??f.width??hn.width);Number.isFinite(A)&&(_=A)}return["svg",{...Object.entries(hn).reduce((A,[L,T])=>(A[s(L)]=T,A),{}),..."color"in f&&f.color&&{[s("stroke")]:f.color},..."size"in f&&Rf(f.size)&&{[s("width")]:f.size,[s("height")]:f.size},..."width"in f&&Rf(f.width)&&{[s("width")]:f.width},..."height"in f&&Rf(f.height)&&{[s("height")]:f.height},[s("stroke-width")]:_,...N&&{[s("class")]:N},[s("viewBox")]:`0 0 ${M} ${w}`,...f.hasA11yProp===!1?{[s("aria-hidden")]:"true"}:{},..."attributes"in f&&f.attributes},i.node.map(A=>{const[L,T,D]=A,R=f.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...T}:T;return D?[L,R,D]:[L,R]})]}function dh(i,f={}){return gh(i,{...f,attributeNames:{...f.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const mh=i=>{if(i==null||typeof i!="object")return!1;for(const f in i)if(Object.prototype.hasOwnProperty.call(i,f)&&(f.startsWith("aria-")||f==="role"||f==="title")&&i[f]!=null)return!0;return!1},yh=ft.createContext({}),hh=()=>ft.useContext(yh),vh=ft.forwardRef(({color:i,size:f,width:g,height:s,strokeWidth:M,absoluteStrokeWidth:w,nonScalingStroke:Y,className:et="",children:$,iconNode:N=[],icon:_={node:N,aliases:[],size:24},...E},A)=>{const{size:L=24,strokeWidth:T=2,absoluteStrokeWidth:D=!1,nonScalingStroke:R=!1,color:J="currentColor",className:it=""}=hh()??{},B=mh(E),[tt,xt,Ht=[]]=dh(_,{color:i??J,width:g??f??L,height:s??f??L,strokeWidth:M??T,absoluteStrokeWidth:w??D,nonScalingStroke:Y??R,className:Bf(it,et),hasA11yProp:B,attributes:E});return ft.createElement(tt,{ref:A,...xt},[...Ht.map(([Z,nt])=>ft.createElement(Z,nt)),...Array.isArray($)?$:[$]])});function Mt(i,f=[],g=[]){const s=typeof i=="string"?fh(i,f,g):i,M=ft.forwardRef(({className:w,...Y},et)=>ft.createElement(vh,{ref:et,icon:s,className:w,...Y}));return s.name&&(M.displayName=oh(s.name)),M}const Og={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};Og.node;const ph=Mt(Og),zg={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]};zg.node;const bh=Mt(zg),Mg={name:"bookmark",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]]};Mg.node;const Sg=Mt(Mg),_g={name:"boxes",size:24,node:[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z",key:"1qlbk4"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z",key:"5rf302"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z",key:"l0qva1"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]]};_g.node;const xh=Mt(_g),Ag={name:"bug",size:24,node:[["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z",key:"uouzyp"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M21 21a4 4 0 0 0-3.81-4",key:"1b0z45"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97",key:"5cxbf6"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4",key:"1fjd4g"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97",key:"1d7oge"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M9 7.13V6a3 3 0 1 1 6 0v1.13",key:"1vgav8"}]]};Ag.node;const Sh=Mt(Ag),Cg={name:"clock-3",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6h4",key:"135r8i"}]]};Cg.node;const Th=Mt(Cg),Ug={name:"code-xml",size:24,node:[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],aliases:["code-2"]};Ug.node;const Dg=Mt(Ug),wg={name:"cpu",size:24,node:[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]]};wg.node;const Eh=Mt(wg),Rg={name:"database",size:24,node:[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5",key:"aqi0yr"}],["path",{d:"M3 12a9 3 0 0 0 18 0",key:"115u2b"}]]};Rg.node;const Nh=Mt(Rg),jg={name:"dices",size:24,node:[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]]};jg.node;const Oh=Mt(jg),Hg={name:"flask-conical",size:24,node:[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]};Hg.node;const zh=Mt(Hg),Bg={name:"globe",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]};Bg.node;const Mh=Mt(Bg),qg={name:"languages",size:24,node:[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]};qg.node;const _h=Mt(qg),Lg={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};Lg.node;const Ah=Mt(Lg),Yg={name:"layout-grid",size:24,node:[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]};Yg.node;const Ch=Mt(Yg),Qg={name:"list",size:24,node:[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]]};Qg.node;const Uh=Mt(Qg),Gg={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};Gg.node;const Dh=Mt(Gg),Xg={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};Xg.node;const wh=Mt(Xg),Vg={name:"mouse-pointer-click",size:24,node:[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]]};Vg.node;const Rh=Mt(Vg),Jg={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};Jg.node;const jh=Mt(Jg),Zg={name:"ruler",size:24,node:[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]};Zg.node;const Hh=Mt(Zg),Kg={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};Kg.node;const Bh=Mt(Kg),kg={name:"server",size:24,node:[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]]};kg.node;const qh=Mt(kg),Fg={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};Fg.node;const Lh=Mt(Fg),$g={name:"waypoints",size:24,node:[["path",{d:"m10.586 5.414-5.172 5.172",key:"4mc350"}],["path",{d:"m18.586 13.414-5.172 5.172",key:"8c96vv"}],["path",{d:"M6 12h12",key:"8npq4p"}],["circle",{cx:"12",cy:"20",r:"2",key:"144qzu"}],["circle",{cx:"12",cy:"4",r:"2",key:"muu5ef"}],["circle",{cx:"20",cy:"12",r:"2",key:"1xzzfp"}],["circle",{cx:"4",cy:"12",r:"2",key:"1hvhnz"}]]};$g.node;const Yh=Mt($g),Wg={name:"wrench",size:24,node:[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]]};Wg.node;const Qh=Mt(Wg),Ig={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};Ig.node;const Pg=Mt(Ig),td=[{name:"买一件变十一件",category:1,tag:"字符串拼接",description:"给购物车数量加 1。",why:"输入框返回字符串，加号优先拼接。",repair:"先转成数字，再增加数量。",cases:[["1","2"],["20","21"]],bug:i=>i+1,fix:i=>Number(i)+1},{name:"负数走错楼层",category:1,tag:"Math.floor",description:"把负数向零截断。",why:"floor 向负无穷取整，负数会再少一层。",repair:"用 trunc 丢弃小数部分。",cases:[["-1.7","-1"],["3.5","3"]],bug:i=>Math.floor(+i),fix:i=>Math.trunc(+i)},{name:"余额突然变负",category:1,tag:"32 位溢出",description:"取整一个大额积分值。",why:"按位运算会先把数字压到有符号 32 位。",repair:"用 Math.trunc 保留安全整数范围。",cases:[["2147483648","2147483648"],["13.7","13"]],bug:i=>+i|0,fix:i=>Math.trunc(+i)},{name:"倒退的轮播图",category:1,tag:"取模",description:"在 5 张图片中循环定位下标。",why:"余数跟随被除数的符号，负下标取不到图片。",repair:"把余数平移到 0 至 4。",cases:[["-1","4"],["6","1"]],bug:i=>+i%5,fix:i=>(+i%5+5)%5},{name:"混进来的单位",category:1,tag:"parseFloat",description:"只接受完整的十进制数。",why:"parseFloat 遇到非数字后缀就停止。",repair:"先校验整段十进制文本。",cases:[["12px","无效"],["3.5","3.5"]],bug:i=>parseFloat(i),fix:i=>/^[+-]?\d+(\.\d+)?$/.test(i)?+i:"无效"},{name:"空白卷也有分",category:1,tag:"Number",description:"区分未填成绩与零分。",why:"空白字符被 Number 转换为零。",repair:"转换前先检查去掉空白后是否有内容。",cases:[[" ","未填"],["0","0"]],bug:i=>Number(i),fix:i=>i.trim()?Number(i):"未填"},{name:"永远不相等",category:1,tag:"NaN",description:"判断输入能否转成数字。",why:"NaN 与任何值做严格相等比较都为假。",repair:"对转换结果调用 Number.isNaN。",cases:[["abc","无效"],["12","有效"]],bug:i=>+i==+"NaN"?"无效":"有效",fix:i=>Number.isNaN(+i)?"无效":"有效"},{name:"免费的反而最贵",category:1,tag:"默认值",description:"缺省价格为 99，允许零元。",why:"逻辑或会把零当成缺失值。",repair:"只在 null 或 undefined 时取默认值。",cases:[["0","0"],["null","99"]],bug:i=>JSON.parse(i)||99,fix:i=>JSON.parse(i)??99},{name:"失真的百分比",category:1,tag:"运算顺序",description:"把小数换算为整数百分比。",why:"先舍入会把不足一半的比率清零。",repair:"乘以 100 以后再四舍五入。",cases:[["0.42","42"],["1","100"]],bug:i=>Math.round(+i)*100,fix:i=>Math.round(+i*100)},{name:"装不下的末页",category:1,tag:"分页",description:"每页 10 条，计算所需页数。",why:"向下取整丢弃了不满一页的记录。",repair:"用向上取整为余数分配一页。",cases:[["21","3"],["20","2"]],bug:i=>Math.floor(+i/10),fix:i=>Math.ceil(+i/10)},{name:"会说谎的开关",category:1,tag:"Boolean",description:"把 true 或 false 文本读成开关。",why:"所有非空字符串都是真值。",repair:"明确比较协议里的 true 字面量。",cases:[["false","false"],["true","true"]],bug:i=>!!i,fix:i=>i==="true"},{name:"分母消失了",category:1,tag:"除零",description:"把 120 元均分给指定人数。",why:"除数为零时浮点除法返回 Infinity。",repair:"只接受正整数人数。",cases:[["0","人数无效"],["4","30"]],bug:i=>120/+i,fix:i=>Number.isInteger(+i)&&+i>0?120/+i:"人数无效"},{name:"科学计数法缩水",category:1,tag:"parseInt",description:"把科学计数法还原成数字。",why:"parseInt 只读取指数符号之前的整数。",repair:"用 Number 解析完整数字。",cases:[["1e3","1000"],["25","25"]],bug:i=>parseInt(i,10),fix:i=>Number(i)},{name:"被截断的文件",category:1,tag:"字节单位",description:"把 KiB 换算成字节。",why:"把二进制 KiB 当成十进制 kB，容量会偏小。",repair:"按每 KiB 对应 1024 字节换算。",cases:[["2","2048"],["0","0"]],bug:i=>+i*1e3,fix:i=>+i*1024},{name:"负零的倒影",category:1,tag:"Object.is",description:"检测输入是否为负零。",why:"严格相等把正零和负零视为相等。",repair:"用 Object.is 区分符号。",cases:[["0","false"],["-0","true"]],bug:i=>+i==-0,fix:i=>Object.is(+i,-0)},{name:"时薪少算一截",category:1,tag:"进制换算",description:"将小时:分钟换算为十进制小时。",why:"把分钟当作百分位会低估工时。",repair:"将分钟除以 60 后再相加。",cases:[["1:30","1.5"],["2:00","2"]],bug:i=>Number(i.replace(":",".")),fix:i=>Number(i.split(":")[0])+Number(i.split(":")[1])/60},{name:"十比二小",category:5,tag:"Array.sort",description:"把逗号分隔的数字升序排列。",why:"默认排序按字符串逐个比较字符。",repair:"提供数值比较器，让差值决定先后。",cases:[["2,10,1","1,2,10"],["3,1","1,3"]],bug:i=>i.split(",").sort(),fix:i=>i.split(",").sort((f,g)=>+f-+g)},{name:"进制大乱斗",category:5,tag:"map(parseInt)",description:"把逗号分隔的十进制数字转成整数。",why:"map 传入的下标占用了 parseInt 的进制参数。",repair:"用单参数箭头函数，固定十进制。",cases:[["1,2,3","1,2,3"],["9","9"]],bug:i=>i.split(",").map(parseInt),fix:i=>i.split(",").map(f=>parseInt(f,10))},{name:"头号玩家失踪",category:5,tag:"indexOf",description:"在名单中查找小明。",why:"首位索引 0 为假，找不到时的 -1 反而为真。",repair:"直接使用 includes 返回布尔值。",cases:[["小明,小李","true"],["小王","false"]],bug:i=>!!i.split(",").indexOf("小明"),fix:i=>i.split(",").includes("小明")},{name:"被开除的末位",category:5,tag:"splice",description:"从名单中删除小王。",why:"搜索失败得到 -1，传给 splice 就从末尾删。",repair:"确认下标非负再删除。",cases:[["甲,乙","甲,乙"],["甲,小王","甲"]],bug:i=>{const f=i.split(",");return f.splice(f.indexOf("小王"),1),f},fix:i=>{const f=i.split(","),g=f.indexOf("小王");return g>=0&&f.splice(g,1),f}},{name:"影分身座位",category:5,tag:"Array.fill",description:"按姓名分配座位，再把第一座改为 VIP。",why:"fill 让所有位置指向同一个对象。",repair:"为每个座位创建独立对象。",cases:[["甲,乙,丙","VIP,乙,丙"],["甲","VIP"]],bug:i=>{const f=i.split(","),g=Array(f.length).fill({name:""});return f.forEach((s,M)=>g[M].name=s),g[0].name="VIP",g.map(s=>s.name)},fix:i=>{const f=i.split(",").map(g=>({name:g}));return f[0].name="VIP",f.map(g=>g.name)}},{name:"反转后回不去",category:5,tag:"reverse",description:"倒序预览后查看原始队列。",why:"reverse 会直接调换原数组的元素。",repair:"先复制数组再反转预览。",cases:[["a,b,c","a,b,c"],["a","a"]],bug:i=>{const f=i.split(",");return f.reverse(),f},fix:i=>{const f=i.split(",");return[...f].reverse(),f}},{name:"少了一位嘉宾",category:5,tag:"slice",description:"截取前三位嘉宾。",why:"slice 结束下标不包含在结果中。",repair:"传入最后一个需要的下标加一。",cases:[["甲,乙,丙,丁","甲,乙,丙"],["甲,乙","甲,乙"]],bug:i=>i.split(",").slice(0,2),fix:i=>i.split(",").slice(0,3)},{name:"空购物车崩溃",category:5,tag:"reduce",description:"对 JSON 数字数组求和。",why:"空数组没有首项可充当累加器初值。",repair:"提供加法单位元 0，空数组也能求和。",cases:[["[]","0"],["[2,3]","5"]],bug:i=>JSON.parse(i).reduce((f,g)=>f+g),fix:i=>JSON.parse(i).reduce((f,g)=>f+g,0)},{name:"零分被退赛",category:5,tag:"filter",description:"从 JSON 成绩数组中剔除 null。",why:"Boolean 同时过滤掉了零分。",repair:"显式判断要排除的空值。",cases:[["[0,null,8]","0,8"],["[1,2]","1,2"]],bug:i=>JSON.parse(i).filter(Boolean),fix:i=>JSON.parse(i).filter(f=>f!==null)},{name:"漏网的坏苹果",category:5,tag:"遍历时删除",description:"删除所有标记为坏的苹果。",why:"删除后下一个元素左移，下标自增跳过了它。",repair:"用 filter 生成保留项列表。",cases:[["坏,坏,好","好"],["坏,好","好"]],bug:i=>{const f=i.split(",");return f.forEach((g,s)=>{g==="坏"&&f.splice(s,1)}),f},fix:i=>i.split(",").filter(f=>f!=="坏")},{name:"空班全员及格",category:5,tag:"every",description:"检查是否有人且全员及格。",why:"空数组没有反例，every 默认返回真。",repair:"把人数大于零作为额外条件。",cases:[["[]","false"],["[61,99]","true"]],bug:i=>JSON.parse(i).every(f=>f>=60),fix:i=>{const f=JSON.parse(i);return f.length>0&&f.every(g=>g>=60)}},{name:"复制品改写原件",category:5,tag:"浅拷贝",description:"编辑副本作者后读取原作者。",why:"展开运算只复制第一层，内层作者仍然共享。",repair:"用 structuredClone 复制这组纯数据。",cases:[["Alice","Alice"],["Bob","Bob"]],bug:i=>{const f={user:{name:i}},g={...f};return g.user.name="匿名",f.user.name},fix:i=>{const f={user:{name:i}},g=structuredClone(f);return g.user.name="匿名",f.user.name}},{name:"撞名的钥匙",category:5,tag:"对象键",description:"用两个独立对象作键，读取第一个值。",why:"普通对象把两个键都转成相同字符串。",repair:"Map 可以直接使用对象身份作为键。",cases:[["红,蓝","红"],["猫,狗","猫"]],bug:i=>{const[f,g]=i.split(","),s={[String({})]:f};return s[String({})]=g,s[String({})]},fix:i=>{const[f,g]=i.split(","),s={};return new Map([[s,f],[{},g]]).get(s)}},{name:"双胞胎居然不同",category:5,tag:"Set 去重",description:"按同名去重并统计人数。",why:"Set 对对象按引用去重，内容相同的两个对象仍是两项。",repair:"对姓名字符串去重。",cases:[["甲,甲,乙","2"],["甲,乙","2"]],bug:i=>new Set(i.split(",").map(f=>({name:f}))).size,fix:i=>new Set(i.split(",")).size},{name:"隐形的数组项",category:5,tag:"稀疏数组",description:"给每个逗号分隔的项目编号，从 1 开始。",why:"Array(n) 只设置长度，map 跳过空槽。",repair:"用 Array.from 逐个创建编号。",cases:[["a,b,c","1,2,3"],["a","1"]],bug:i=>Array(i.split(",").length).map((f,g)=>g+1),fix:i=>Array.from(i.split(","),(f,g)=>g+1)},{name:"丢失的收藏夹",category:5,tag:"JSON.stringify",description:"把去重后的标签保存成 JSON 数组。",why:"Set 的成员不会作为可枚举属性被序列化。",repair:"先展开为数组再编码。",cases:[["a,b,a",'["a","b"]'],["猫",'["猫"]']],bug:i=>JSON.stringify(new Set(i.split(","))),fix:i=>JSON.stringify([...new Set(i.split(","))])},{name:"无法寄出的巨款",category:5,tag:"BigInt",description:"把大整数编码成 JSON 字符串。",why:"默认 JSON 编码器遇到 BigInt 会抛异常。",repair:"约定以十进制字符串传输。",cases:[["9007199254740993",'"9007199254740993"'],["42",'"42"']],bug:i=>JSON.stringify(BigInt(i)),fix:i=>JSON.stringify(String(BigInt(i)))},{name:"空白的更新单",category:5,tag:"undefined",description:"输入清空指令或昵称，生成 JSON 更新单。",why:"值为 undefined 的对象属性会被 JSON 忽略。",repair:"用约定好的 null 明确表示清空。",cases:[["清空",'{"name":null}'],["小黄",'{"name":"小黄"}']],bug:i=>JSON.stringify({name:i==="清空"?void 0:i}),fix:i=>JSON.stringify({name:i==="清空"?null:i})},{name:"一只猫两个字",category:6,tag:"UTF-16",description:"按用户眼中的字符统计长度。",why:"length 数的是 UTF-16 码元，表情可能由多个码元组成。",repair:"用 Intl.Segmenter 按字素簇分段。",cases:[["🐱","1"],["你好","2"]],bug:i=>i.length,fix:i=>Array.from(new Intl.Segmenter().segment(i)).length},{name:"被拆散的一家人",category:6,tag:"字素簇",description:"截取昵称的第一个可见字符。",why:"按码点拆分仍会打断零宽连接符组成的家庭表情。",repair:"按字素簇取第一段。",cases:[["👨‍👩‍👧‍👦家","👨‍👩‍👧‍👦"],["猫咪","猫"]],bug:i=>Array.from(i)[0],fix:i=>Array.from(new Intl.Segmenter().segment(i))[0]?.segment},{name:"倒着读的表情",category:6,tag:"代理对",description:"反转包含单码点表情的文字。",why:"split 空串会拆开代理对，反转后产生孤立码元。",repair:"先按码点展开，对组合表情则要进一步使用字素分段。",cases:[["A😀","😀A"],["ab","ba"]],bug:i=>i.split("").reverse().join(""),fix:i=>Array.from(i).reverse().join("")},{name:"同名不同人",category:6,tag:"Unicode NFC",description:"判断名字是否等于 café。",why:"重音既能独立组合，也能使用预组合字符。",repair:"比较前统一为 NFC 形式。",cases:[["café","true"],["cafe","false"]],bug:i=>i==="café",fix:i=>i.normalize("NFC")==="café"},{name:"全角优惠码",category:6,tag:"Unicode NFKC",description:"验证优惠码是否等于 A1。",why:"全角字母和半角字母的码点不同。",repair:"允许兼容字符的场景中先用 NFKC 归一化。",cases:[["Ａ１","true"],["B2","false"]],bug:i=>i==="A1",fix:i=>i.normalize("NFKC")==="A1"},{name:"土耳其的字母 I",category:6,tag:"本地化大小写",description:"把土耳其语转为小写。",why:"默认大小写映射不区分土耳其语的点和无点 I。",repair:"显式使用 tr 区域规则。",cases:[["I","ı"],["ABC","abc"]],bug:i=>i.toLowerCase(),fix:i=>i.toLocaleLowerCase("tr")},{name:"装不下的昵称",category:6,tag:"UTF-8",description:"测量文本占用的 UTF-8 字节数。",why:"字符串长度不是编码后的字节数。",repair:"先用 TextEncoder 编码，再读字节长度。",cases:[["汉A","4"],["abc","3"]],bug:i=>i.length,fix:i=>new TextEncoder().encode(i).byteLength},{name:"只换了一只猫",category:6,tag:"replaceAll",description:"把所有猫换成狗。",why:"字符串模式的 replace 只匹配第一次。",repair:"使用 replaceAll 处理全部匹配项。",cases:[["猫和猫","狗和狗"],["猫","狗"]],bug:i=>i.replace("猫","狗"),fix:i=>i.replaceAll("猫","狗")},{name:"忽明忽暗的正则",category:6,tag:"RegExp.lastIndex",description:"连续两次检查是否含数字。",why:"带 g 的正则会记住上次匹配结束位置。",repair:"独立检测不需要全局标志。",cases:[["a1","true,true"],["ab","false,false"]],bug:i=>{const f=/\d/g;return[f.test(i),f.test(i)]},fix:i=>{const f=/\d/;return[f.test(i),f.test(i)]}},{name:"点号变万能",category:6,tag:"正则转义",description:"检查文件名是否以 .png 结尾。",why:"正则中的点号默认匹配任意非换行字符。",repair:"转义点号以匹配字面量。",cases:[["xapng","false"],["x.png","true"]],bug:i=>/.png$/.test(i),fix:i=>/\.png$/.test(i)},{name:"消失的中文名",category:6,tag:"Unicode 属性",description:"检查是否只含各语言字母。",why:"正则里的反斜杠 w 无法覆盖汉字，还会接受下划线。",repair:"用 Unicode 的 Letter 属性匹配字母。",cases:[["小王","true"],["abc","true"]],bug:i=>/^\w+$/.test(i),fix:i=>new RegExp("^\\p{L}+$","u").test(i)},{name:"贪吃的括号",category:6,tag:"贪婪匹配",description:"抽取第一对方括号里的内容。",why:"贪婪匹配会一直吃到最后一个右括号。",repair:"用否定字符集在第一个右括号前停止。",cases:[["[甲][乙]","甲"],["[丙]","丙"]],bug:i=>/\[(.*)\]/.exec(i)?.[1],fix:i=>/\[([^\]]*)\]/.exec(i)?.[1]},{name:"美元符号失踪",category:6,tag:"替换模板",description:"把占位符 X 换成原样文本。",why:"替换串中的 $& 代表完整匹配内容。",repair:"用函数返回文本，绕开替换模板语法。",cases:[["$&","$&"],["abc","abc"]],bug:i=>"X".replace("X",i),fix:i=>"X".replace("X",()=>i)},{name:"虚胖的单词数",category:6,tag:"空白分割",description:"统计以空白分隔的单词数。",why:"逐个空格切分会生成空字符串。",repair:"统计连续非空白片段。",cases:[["a  b","2"],["a b","2"]],bug:i=>i.split(" ").length,fix:i=>i.match(/\S+/g)?.length??0},{name:"消失的扩展名",category:6,tag:"文件路径",description:"获取最后一个点后的文件类型。",why:"按第一个点切分，版本号会冒充扩展名。",repair:"找最后一个点并排除无扩展名和单点隐藏文件。",cases:[["a.v2.png","png"],["notes.txt","txt"]],bug:i=>i.split(".")[1],fix:i=>i.lastIndexOf(".")>0?i.slice(i.lastIndexOf(".")+1):""},{name:"排序混入第十章",category:6,tag:"自然排序",description:"按文件名中的章节号排序。",why:"普通字符串按字符比较，10 会排在 2 前。",repair:"开启 Collator 的数字比较选项。",cases:[["ch2,ch10","ch2,ch10"],["ch3,ch1","ch1,ch3"]],bug:i=>i.split(",").sort(),fix:i=>i.split(",").sort(new Intl.Collator("en",{numeric:!0}).compare)},{name:"不存在的闰日",category:3,tag:"Excel 1900",description:"判断公历年份是否有 2 月 29 日。",why:"简化模拟 Excel 保留的 1900 闰年兼容问题。只看能否被 4 整除会误判世纪年。",repair:"世纪年必须被 400 整除才是闰年。",cases:[["1900","false"],["2000","true"]],bug:i=>+i%4===0,fix:i=>+i%4===0&&(+i%100!==0||+i%400===0)},{name:"零月出生",category:3,tag:"getUTCMonth",description:"从 ISO 日期读取月份。",why:"月份 API 从零计数，展示时差一个月。",repair:"给月份索引加一。",cases:[["2024-01-02","1"],["2024-12-31","12"]],bug:i=>new Date(i).getUTCMonth(),fix:i=>new Date(i).getUTCMonth()+1},{name:"今天是星期几号",category:3,tag:"getUTCDay",description:"读取日期中的几号。",why:"Day 方法返回星期，Date 方法才是日号。",repair:"使用 getUTCDate 读取月内日期。",cases:[["2024-01-15","15"],["2024-02-29","29"]],bug:i=>new Date(i).getUTCDay(),fix:i=>new Date(i).getUTCDate()},{name:"一月直接到三月",category:3,tag:"月末溢出",description:"把账单日期顺延一个月，超出则取月末。",why:"设置月份时保留 31 日，二月放不下就滚到三月。",repair:"从下月一号出发，按该月末日限制日号。",cases:[["2024-01-31","2024-02-29"],["2023-05-10","2023-06-10"]],bug:i=>{const f=new Date(i);return f.setUTCMonth(f.getUTCMonth()+1),f.toISOString().slice(0,10)},fix:i=>{const f=new Date(i),g=f.getUTCDate();return f.setUTCMonth(f.getUTCMonth()+2,0),f.setUTCDate(Math.min(g,f.getUTCDate())),f.toISOString().slice(0,10)}},{name:"回到 1970",category:3,tag:"时间戳单位",description:"把 Unix 秒数转成 UTC 日期。",why:"Date 的数字参数以毫秒计。",repair:"把秒转换成毫秒再构造日期。",cases:[["1704067200","2024-01-01"],["0","1970-01-01"]],bug:i=>new Date(+i).toISOString().slice(0,10),fix:i=>new Date(+i*1e3).toISOString().slice(0,10)},{name:"2038 年倒带",category:3,tag:"Unix 2038",description:"把 Unix 秒数存进有符号整数后读取年份。",why:"32 位有符号秒数越过上限后会翻转成负数。",repair:"在本例中直接保留 Number 秒数，避免位运算。",cases:[["2147483648","2038"],["0","1970"]],bug:i=>new Date((+i|0)*1e3).getUTCFullYear(),fix:i=>new Date(+i*1e3).getUTCFullYear()},{name:"二月三十也通过",category:3,tag:"日期校验",description:"检查 YYYY-MM-DD 是否确实存在。",why:"日期解析器会把部分越界日期归一化。",repair:"转回 ISO 日期后与原文核对。",cases:[["2023-02-29","false"],["2024-02-29","true"]],bug:i=>Number.isFinite(Date.parse(i)),fix:i=>Number.isFinite(Date.parse(i))&&new Date(i).toISOString().slice(0,10)===i},{name:"失踪的 1900 年",category:3,tag:"getYear",description:"读取 UTC 公历年份。",why:"旧式年份偏移规则以 1900 为起点。",repair:"直接取完整年份，不再减去基准年。",cases:[["2025-06-01","2025"],["1999-12-31","1999"]],bug:i=>new Date(i).getUTCFullYear()-1900,fix:i=>new Date(i).getUTCFullYear()},{name:"被偷走的一小时",category:3,tag:"夏令时 DST",description:"计算两个带偏移量的本地午夜相差几个日历日，用逗号隔开。",why:"春季调表时相邻午夜可能只隔 23 小时。",repair:"只比较两个本地日期标签对应的 UTC 日序号。",cases:[["2024-03-10T00:00-05:00,2024-03-11T00:00-04:00","1"],["2024-04-01,2024-04-03","2"]],bug:i=>{const[f,g]=i.split(",").map(Date.parse);return Math.floor((g-f)/864e5)},fix:i=>{const[f,g]=i.split(",").map(s=>Date.parse(s.slice(0,10)));return(g-f)/864e5}},{name:"一天以上的秒表",category:3,tag:"时长格式化",description:"将累计秒数换算成完整小时数。",why:"时钟的小时字段在 24 小时后归零。",repair:"累计时间用秒数做整除。",cases:[["90000","25"],["7200","2"]],bug:i=>new Date(+i*1e3).getUTCHours(),fix:i=>Math.floor(+i/3600)},{name:"过期的最后一秒",category:3,tag:"区间边界",description:"从第 60 秒开始失效，输入已经过的秒数。",why:"严格大于漏掉了边界时刻。",repair:"到达截止值时即判过期。",cases:[["60","true"],["59","false"]],bug:i=>+i>60,fix:i=>+i>=60},{name:"古人穿越近代",category:3,tag:"Date.UTC",description:"生成公元年份对应的元旦，输入 1 至 9999。",why:"Date.UTC 把 0 至 99 的年份映射到 1900 年代。",repair:"用 setUTCFullYear 指定完整年份。",cases:[["42","0042-01-01"],["2024","2024-01-01"]],bug:i=>new Date(Date.UTC(+i,0,1)).toISOString().slice(0,10),fix:i=>{const f=new Date(0);return f.setUTCFullYear(+i),f.toISOString().slice(0,10)}},{name:"加号变空格",category:7,tag:"URLSearchParams",description:"把搜索词放入查询参数再读回。",why:"拼接查询串会让加号按空格解析。",repair:"将原始值作为独立参数传入。",cases:[["C++","C++"],["JS","JS"]],bug:i=>new URLSearchParams("q="+i).get("q"),fix:i=>new URLSearchParams({q:i}).get("q")},{name:"标签只剩一个",category:7,tag:"重复参数",description:"读取查询串中全部 tag。",why:"get 只返回第一个匹配值。",repair:"用 getAll 接收同名参数。",cases:[["tag=猫&tag=狗","猫,狗"],["tag=树","树"]],bug:i=>new URLSearchParams(i).get("tag"),fix:i=>new URLSearchParams(i).getAll("tag")},{name:"多转了一圈",category:7,tag:"双重编码",description:"把参数编码后按标准解析一次。",why:"先手动转义，再交给参数编码器会重复转义百分号。",repair:"只让参数编码器执行一次编码。",cases:[["a b","a b"],["abc","abc"]],bug:i=>new URLSearchParams(new URLSearchParams({q:encodeURIComponent(i)}).toString()).get("q"),fix:i=>new URLSearchParams(new URLSearchParams({q:i}).toString()).get("q")},{name:"斜线拆包",category:7,tag:"路径编码",description:"把名称作为单个 URL 路径段。",why:"encodeURI 会保留斜线等 URL 分隔符。",repair:"对单独的名称使用 encodeURIComponent。",cases:[["a/b","a%2Fb"],["abc","abc"]],bug:i=>encodeURI(i),fix:i=>encodeURIComponent(i)},{name:"被覆盖的目录",category:7,tag:"相对路径",description:"在指定的站内目录下拼接 item。",why:"没有结尾斜杠的基址会被视为文件地址。",repair:"先确保目录以斜杠结束。",cases:[["/shop","/shop/item"],["/app/","/app/item"]],bug:i=>new URL("item","https://example.org"+i).pathname,fix:i=>new URL("item","https://example.org"+i.replace(/\/?$/,"/")).pathname},{name:"假装成功的 404",category:7,tag:"Fetch Response.ok",description:"输入 HTTP 响应状态码判断请求成功。",why:"收到 HTTP 错误响应也可能正常兑现 fetch Promise。",repair:"检查 Response.ok 对应的 2xx 状态范围。",cases:[["404","false"],["201","true"]],bug:i=>!!new Response(null,{status:+i}),fix:i=>new Response(null,{status:+i}).ok},{name:"空响应也读 JSON",category:7,tag:"HTTP 204",description:"输入状态码，读取模拟 JSON 响应。",why:"204 没有正文，直接解析空串会抛异常。",repair:"在解析前单独处理无内容状态。",cases:[["204","无内容"],["200","ok"]],bug:i=>JSON.parse(+i==204?"":'"ok"'),fix:i=>+i==204?"无内容":JSON.parse('"ok"')},{name:"失踪的请求头",category:7,tag:"Headers",description:"用给定名称读取 Content-Type。",why:"普通对象按键名大小写精确查找，HTTP 头名称不区分大小写。",repair:"使用 Headers 的标准查询接口。",cases:[["content-type","text/plain"],["Content-Type","text/plain"]],bug:i=>({"Content-Type":"text/plain"})[i],fix:i=>new Headers({"Content-Type":"text/plain"}).get(i)},{name:"乱码明信片",category:7,tag:"Base64",description:"把 Unicode 短文编码成 Base64。",why:"btoa 接收的是单字节二进制字符串。",repair:"先转成 UTF-8 字节，再编码。",cases:[["中","5Lit"],["abc","YWJj"]],bug:i=>btoa(i),fix:i=>btoa(String.fromCharCode(...new TextEncoder().encode(i)))},{name:"被切碎的饼干",category:7,tag:"Cookie",description:"读取键值对中等号后的完整值。",why:"按所有等号切分会截断含填充符的值。",repair:"只在第一个等号处切开。",cases:[["id=YQ==","YQ=="],["key=a","a"]],bug:i=>i.split("=")[1],fix:i=>i.slice(i.indexOf("=")+1)},{name:"陌生的井号",category:7,tag:"URL hash",description:"读取地址中的查询参数 q。",why:"自己按问号切分会把片段标识也算进参数。",repair:"让 URL 解析器先分离片段和查询。",cases:[["/p?q=cat#top","cat"],["/p?q=dog","dog"]],bug:i=>new URLSearchParams(i.split("?")[1]).get("q"),fix:i=>new URL(i,"https://example.org").searchParams.get("q")},{name:"失去顺序的版本号",category:7,tag:"版本比较",description:"比较两个三段式纯数字版本，前者是否更新。",why:"字典序会把 10 排在 9 前面。",repair:"按数字段比较，示例仅处理标准三段版本。",cases:[["1.10.0,1.9.0","true"],["1.0.0,2.0.0","false"]],bug:i=>{const[f,g]=i.split(",");return f>g},fix:i=>{const[f,g]=i.split(",");return f.localeCompare(g,"en",{numeric:!0})>0}},{name:"最后一班回调",category:2,tag:"闭包 var",description:"依次登记名字，稍后执行回调点名。",why:"所有闭包共享同一个循环变量，执行时下标已经到达末尾。",repair:"用 let 为每次迭代保留独立绑定。",cases:[["甲,乙,丙","甲,乙,丙"],["a","a"]],bug:async i=>{const f=i.split(","),g=[];for(var s=0;s<f.length;s++)g.push(()=>f[s]);return g.map(M=>M())},fix:async i=>{const f=i.split(","),g=[];for(let s=0;s<f.length;s++)g.push(()=>f[s]);return g.map(s=>s())}},{name:"提前散会",category:2,tag:"async forEach",description:"等待所有成员异步签到，再统计人数。",why:"forEach 不会等待异步回调返回的 Promise。",repair:"收集任务后用 Promise.all 等待。",cases:[["A,B,C","3"],["甲","1"]],bug:async i=>{let f=0;return i.split(",").forEach(async()=>{await Promise.resolve(),f++}),f},fix:async i=>{let f=0;return await Promise.all(i.split(",").map(async()=>{await Promise.resolve(),f++})),f}},{name:"承诺的数组",category:2,tag:"async map",description:"把逗号分隔的数字异步翻倍。",why:"异步 map 返回一组 Promise，直接展示会看到对象描述。",repair:"等待数组中所有结果兑现。",cases:[["2,4","4,8"],["1","2"]],bug:async i=>i.split(",").map(async f=>+f*2),fix:async i=>await Promise.all(i.split(",").map(async f=>+f*2))},{name:"全军覆没",category:2,tag:"Promise.all",description:"统计成功任务，输入 ok 或 err 列表。",why:"任意一个拒绝都会让聚合 Promise 拒绝，成功项无法从聚合结果获得。",repair:"用 allSettled 分别统计每个任务的状态。",cases:[["ok,err,ok","2"],["ok","1"]],bug:async i=>(await Promise.all(i.split(",").map(f=>f==="err"?Promise.reject(Error("失败")):Promise.resolve(f)))).length,fix:async i=>(await Promise.allSettled(i.split(",").map(f=>f==="err"?Promise.reject(Error("失败")):Promise.resolve(f)))).filter(f=>f.status==="fulfilled").length},{name:"跑得快却输了",category:2,tag:"Promise.race",description:"按完成顺序输入候选结果，err 表示失败，取首个成功项。",why:"race 会接受最先落定的结果，即使它是失败。",repair:"用 any 等待第一个成功兑现的结果。",cases:[["err,B","B"],["A,B","A"]],bug:async i=>await Promise.race(i.split(",").map(f=>f==="err"?Promise.reject(Error("失败")):Promise.resolve(f))),fix:async i=>await Promise.any(i.split(",").map(f=>f==="err"?Promise.reject(Error("失败")):Promise.resolve(f)))},{name:"失踪的返回值",category:2,tag:"then 链",description:"把任务结果加上感叹号传给下一步。",why:"花括号形式的回调没有显式返回值，下一步收到 undefined。",repair:"把转换结果 return 给后续任务。",cases:[["完成","完成!"],["ok","ok!"]],bug:async i=>await Promise.resolve(i).then(f=>{}),fix:async i=>await Promise.resolve(i).then(f=>f+"!")},{name:"逃跑的异常",category:2,tag:"return await",description:"在 try 内返回拒绝的异步操作并尝试恢复。",why:"直接返回拒绝的 Promise 时，当前 try 已经退出。",repair:"在 try 内 await，让拒绝进入当前 catch。",cases:[["离线","恢复离线"],["超时","恢复超时"]],bug:async i=>{try{return Promise.reject(Error(i))}catch{return"恢复"+i}},fix:async i=>{try{return await Promise.reject(Error(i))}catch{return"恢复"+i}}},{name:"清理工抢话",category:2,tag:"finally",description:"完成清理后保留原任务结果。",why:"finally 中的 return 会覆盖 try 的返回。",repair:"在 finally 里仅释放资源。",cases:[["已保存","已保存"],["完成","完成"]],bug:async i=>{try{return i}finally{return"已清理"}},fix:async i=>{const f=new Set([i]);try{return i}finally{f.clear()}}},{name:"漏算的点赞",category:2,tag:"并发写入",description:"为每个名字并发增加一次点赞。",why:"多个任务在等待前都读到同一个值，再把各自计算的旧值写回。",repair:"在本例的单线程中，等待结束后再同步读改写。",cases:[["甲,乙,丙","3"],["甲","1"]],bug:async i=>{let f=0;return await Promise.all(i.split(",").map(async()=>{const g=f;await Promise.resolve(),f=g+1})),f},fix:async i=>{let f=0;return await Promise.all(i.split(",").map(async()=>{await Promise.resolve(),f++})),f}},{name:"异步筛网漏水",category:2,tag:"async filter",description:"异步判断哪些数字大于 2。",why:"filter 将 Promise 对象视为真值，即使内部最终为假。",repair:"先等待判定结果，再按相同下标过滤。",cases:[["1,3,4","3,4"],["5","5"]],bug:async i=>i.split(",").filter(async f=>+f>2),fix:async i=>{const f=i.split(","),g=await Promise.all(f.map(async s=>+s>2));return f.filter((s,M)=>g[M])}},{name:"连点三次只加一",category:4,tag:"React 状态快照",description:"模拟从指定分数开始，同一批次加三次。",why:"同一次渲染读到的是同一份状态快照，替换操作重复写入旧值加一。",repair:"按顺序把前一次更新的结果传给更新函数。",cases:[["0","3"],["5","8"]],bug:i=>[1,2,3].reduce(()=>+i+1,+i),fix:i=>[1,2,3].reduce(f=>f+1,+i)},{name:"按钮偷偷提交",category:4,tag:"button type",description:"输入按钮文案，判断是否会默认提交表单（1 为会）。",why:"表单内的普通 button 默认会提交。",repair:"非提交操作应显式设置 type 为 button。",cases:[["预览","0"],["取消","0"]],bug:i=>{const f=document.createElement("form"),g=document.createElement("button");return g.textContent=i,f.append(g),+(String(g.type)==="submit")},fix:i=>{const f=document.createElement("button");return f.type="button",f.textContent=i,+(String(f.type)==="submit")}},{name:"关不掉的禁用",category:4,tag:"布尔属性",description:"输入 true 或 false 设置按钮禁用状态。",why:"HTML 布尔属性只关心是否存在，字符串 false 仍会启用禁用状态。",repair:"用 DOM 布尔属性设置状态。",cases:[["false","false"],["true","true"]],bug:i=>{const f=document.createElement("button");return f.setAttribute("disabled",i),f.disabled},fix:i=>{const f=document.createElement("button");return f.disabled=i==="true",f.disabled}},{name:"幽灵监听器",category:4,tag:"removeEventListener",description:"解绑后发送一次事件，检查是否还有消息。",why:"新建箭头函数和注册时的函数不是同一引用。",repair:"保留回调引用，用相同引用解绑。",cases:[["叮","安静"],["响铃","安静"]],bug:i=>{const f=new EventTarget;let g="安静";return f.addEventListener("ping",()=>g=i),f.removeEventListener("ping",()=>g=i),f.dispatchEvent(new Event("ping")),g},fix:i=>{const f=new EventTarget;let g="安静";const s=()=>g=i;return f.addEventListener("ping",s),f.removeEventListener("ping",s),f.dispatchEvent(new Event("ping")),g}},{name:"点击一次响两次",category:4,tag:"事件冒泡",description:"点击内层按钮，外层不应收到消息。",why:"事件会从目标向祖先传播，触发两个监听器。",repair:"在独立内层操作处阻止冒泡。",cases:[["收藏","收藏"],["删除","删除"]],bug:i=>{const f=document.createElement("div"),g=document.createElement("button");f.append(g);let s="";return f.onclick=()=>s+="外层",g.onclick=()=>s+=i,g.click(),s},fix:i=>{const f=document.createElement("div"),g=document.createElement("button");f.append(g);let s="";return f.onclick=()=>s+="外层",g.onclick=M=>{M.stopPropagation(),s+=i},g.click(),s}},{name:"点图标没反应",category:4,tag:"currentTarget",description:"点击按钮内的图标，读取按钮名称。",why:"target 指向最深的点击目标，图标没有按钮名称。",repair:"在同步监听器中使用 currentTarget 读取绑定元素。",cases:[["下载","下载"],["分享","分享"]],bug:i=>{const f=document.createElement("button"),g=document.createElement("i");f.append(g),f.name=i;let s="";return f.onclick=M=>s=M.target.name,g.click(),s},fix:i=>{const f=document.createElement("button"),g=document.createElement("i");f.append(g),f.name=i;let s="";return f.onclick=M=>s=M.currentTarget.name,g.click(),s}},{name:"勾选框在撒谎",category:4,tag:"checked",description:"输入 true 或 false 设置当前勾选值。",why:"checked 内容属性记录默认状态，用户修改后可能与当前值不同。",repair:"读取实时 checked 属性。",cases:[["true","true"],["false","false"]],bug:i=>{const f=document.createElement("input");return f.type="checkbox",f.checked=i==="true",f.hasAttribute("checked")},fix:i=>{const f=document.createElement("input");return f.type="checkbox",f.checked=i==="true",f.checked}},{name:"键盘连发",category:4,tag:"KeyboardEvent.repeat",description:"输入按键序列，down 为首击，repeat 为长按。",why:"按住按键会产生重复 keydown，单次操作被多次触发。",repair:"忽略带 repeat 标志的键盘事件。",cases:[["down,repeat,repeat","1"],["down,down","2"]],bug:i=>i.split(",").length,fix:i=>i.split(",").map(f=>new KeyboardEvent("keydown",{repeat:f==="repeat"})).filter(f=>!f.repeat).length},{name:"过时的输入框",category:4,tag:"input.value",description:"把输入内容从旧值改成新值，再读回。",why:"value 内容属性保存初始值，实时编辑会修改 DOM 属性。",repair:"用输入元素的 value 读取当前内容。",cases:[["新值","新值"],["Alice","Alice"]],bug:i=>{const f=document.createElement("input");return f.defaultValue="旧值",f.value=i,f.getAttribute("value")},fix:i=>{const f=document.createElement("input");return f.defaultValue="旧值",f.value=i,f.value}},{name:"飞错轨道的探测器",category:8,tag:"火星气候轨道器",description:"输入磅力秒，换算为牛顿秒，保留三位小数。",why:"NASA 的任务报告指出英制与公制换算遗漏。本模型仅演示接口两端单位不一致。",repair:"在入口换算冲量并注明单位，每磅力秒约为 4.44822 牛顿秒。",cases:[["10","44.482"],["1","4.448"]],bug:i=>(+i).toFixed(3),fix:i=>(+i*4.44822161526).toFixed(3)},{name:"千年虫",category:8,tag:"Y2K",description:"存入四位年份后读回完整年份。",why:"只保留最后两位并固定补 19，会把 2000 读作 1900。",repair:"存储和传递完整年份。",cases:[["2000","2000"],["1999","1999"]],bug:i=>"19"+i.slice(-2),fix:i=>i},{name:"电梯停在门外",category:8,tag:"二分查找",description:"在已排序的 1,3,5,7 中搜索给定数字。",why:"闭区间相遇时还有一个候选，严格小于会漏查它。",repair:"闭区间循环条件要包含相等。",cases:[["7","true"],["3","true"]],bug:i=>{const f=[1,3,5,7];let g=0,s=f.length-1;for(;g<s;){const M=g+s>>1;if(f[M]===+i)return!0;f[M]<+i?g=M+1:s=M-1}return!1},fix:i=>{const f=[1,3,5,7];let g=0,s=f.length-1;for(;g<=s;){const M=g+s>>1;if(f[M]===+i)return!0;f[M]<+i?g=M+1:s=M-1}return!1}},{name:"背包重复领奖",category:8,tag:"动态规划",description:"背包容量为 4，只有一件重 2 的物品，输入其价值。",why:"正序更新会读到本轮刚更新的状态，同一件物品能被装两遍。",repair:"零一背包按容量倒序更新，只读上一轮状态。",cases:[["10","10"],["0","0"]],bug:i=>{const f=[0,0,0,0,0];for(let g=2;g<=4;g++)f[g]=Math.max(f[g],f[g-2]+ +i);return f[4]},fix:i=>{const f=[0,0,0,0,0];for(let g=4;g>=2;g--)f[g]=Math.max(f[g],f[g-2]+ +i);return f[4]}},{name:"最高气温零度",category:8,tag:"极值初始化",description:"从非空温度列表找最高值。",why:"用零作为最高值起点时，所有负数都会被忽略。",repair:"从负无穷开始比较，或使用第一条记录。",cases:[["-8,-3,-5","-3"],["1,4","4"]],bug:i=>Math.max(0,...i.split(",").map(Number)),fix:i=>Math.max(...i.split(",").map(Number))},{name:"最后一个窗口",category:8,tag:"滑动窗口",description:"在数字列表中找和最大的相邻两项，返回和。",why:"最后一个合法起点是长度减二，循环上限漏掉了它。",repair:"用下一项存在作为继续条件。",cases:[["1,2,8","10"],["9,2,1","11"]],bug:i=>{const f=i.split(",").map(Number);let g=-1/0;for(let s=0;s<f.length-2;s++)g=Math.max(g,f[s]+f[s+1]);return g},fix:i=>{const f=i.split(",").map(Number);let g=-1/0;for(let s=0;s+1<f.length;s++)g=Math.max(g,f[s]+f[s+1]);return g}},{name:"斐波那契错一位",category:8,tag:"递推初值",description:"输入 0 到 70 的整数，求从 0 开始的第 n 项。",why:"两个初值都设为 1 会使序列整体前移。",repair:"按 F(0)=0 和 F(1)=1 初始化。",cases:[["6","8"],["0","0"]],bug:i=>{let f=1,g=1;for(let s=0;s<Math.min(+i,70);s++)[f,g]=[g,f+g];return f},fix:i=>{let f=0,g=1;for(let s=0;s<Math.min(+i,70);s++)[f,g]=[g,f+g];return f}},{name:"越界的卡片",category:9,tag:"CSS box-sizing",description:"输入目标宽度 50 至 500 像素，测量加上内边距后的卡片。",why:"默认 content-box 的宽度不包含左右各 10 像素内边距。",repair:"使用 border-box 把内边距纳入宽度。",cases:[["200","200"],["120","120"]],bug:i=>he(i,"padding:10px"),fix:i=>he(i,"padding:10px;box-sizing:border-box")},{name:"挤不动的列",category:9,tag:"Flex min-width",description:"给 100 像素宽的弹性容器放入指定宽度的固定内容，测量外层子项。",why:"弹性子项默认的最小宽度可能由内容撑开。",repair:"允许子项缩到 0，并在内部处理溢出。",cases:[["240","100"],["80","80"]],bug:i=>he(i,"","flex"),fix:i=>he(i,"min-width:0;overflow:hidden","flex")},{name:"不听话的行内盒",category:9,tag:"display inline",description:"设置一个空 span 的宽度并读回。",why:"普通非替换行内元素不会按 width 属性设置宽度。",repair:"使用 inline-block 建立可调整大小的行内盒。",cases:[["95","95"],["44","44"]],bug:i=>he(i,"display:inline"),fix:i=>he(i,"display:inline-block")},{name:"宽度丢了单位",category:9,tag:"CSS 单位",description:"给宽 100 的父元素内的块设置像素宽度。",why:"非零长度没有单位时，浏览器丢弃这条声明，块会填满父级。",repair:"写入带 px 的合法长度。",cases:[["75","75"],["100","100"]],bug:i=>he(i,"","unit"),fix:i=>he(i,"")},{name:"透明的占位者",category:9,tag:"visibility",description:"隐藏指定宽度的元素，并检查它是否还占空间。",why:"visibility 只隐藏绘制，布局盒仍在。",repair:"需要移出布局时使用 display:none。",cases:[["120","0"],["40","0"]],bug:i=>he(i,"visibility:hidden"),fix:i=>he(i,"display:none")},{name:"变身后的尺寸",category:9,tag:"transform",description:"对指定宽度的元素放大两倍，测量视觉宽度。",why:"offsetWidth 返回布局尺寸，没有计入变换。",repair:"用 getBoundingClientRect 读取变换后的矩形。",cases:[["80","160"],["140","280"]],bug:i=>he(i,"transform:scale(2)"),fix:i=>he(i,"transform:scale(2)","visual")},{name:"被压扁的头像",category:9,tag:"flex-shrink",description:"在 100 像素宽的弹性容器中保持头像宽度不变。",why:"弹性子项默认允许收缩，空间不足时宽度会改变。",repair:"禁止固定尺寸头像收缩，并为剩余内容规划空间。",cases:[["140","140"],["60","60"]],bug:i=>he(i,"","shrink"),fix:i=>he(i,"flex-shrink:0","shrink")},{name:"数不清的空行",category:10,tag:"SQL COUNT",description:"统计 JSON 数组中的总行数，允许空值。",why:"COUNT(列) 跳过值为 NULL 的行。",repair:"需要全部行数时使用 COUNT(*)。",cases:[["[1,null,2]","3"],["[1]","1"]],bug:i=>JSON.parse(i).filter(f=>f!=null).length,fix:i=>JSON.parse(i).length},{name:"黑名单里的空洞",category:10,tag:"SQL NOT IN",description:"检查数字 3 是否不在黑名单，忽略空项。",why:"NOT IN 遇到 NULL 且没有匹配值时结果为未知，WHERE 不会选中该行。",repair:"改用相关 NOT EXISTS 比较实际命中的记录。",cases:[["[1,null]","true"],["[3,4]","false"]],bug:i=>{const f=JSON.parse(i);return!f.includes(null)&&!f.includes(3)},fix:i=>!JSON.parse(i).includes(3)},{name:"无人下单的顾客",category:10,tag:"SQL LEFT JOIN",description:"输入每位顾客的订单数，统计包括零订单在内的顾客数。",why:"把右表必有值的条件放在 WHERE，会剔除左连接生成的空行。",repair:"在 ON 中限定订单，再按顾客统计。",cases:[["0,2,3","3"],["1,1","2"]],bug:i=>i.split(",").filter(f=>+f>0).length,fix:i=>i.split(",").length},{name:"翻倍的营收",category:10,tag:"SQL JOIN",description:"输入每张百元订单的明细条数，求订单总额。",why:"一对多连接复制了订单表上的金额，逐行相加造成重复计费。",repair:"先按订单主键汇总，每单金额只算一次。",cases:[["2,3","200"],["1,1","200"]],bug:i=>i.split(",").reduce((f,g)=>f+100*Number(g),0),fix:i=>i.split(",").length*100},{name:"没有销售的月份",category:10,tag:"SQL SUM",description:"汇总 JSON 数字数组，空月份显示零。",why:"没有输入行时 SUM 返回 NULL。",repair:"用 COALESCE(SUM(amount), 0) 提供业务默认值。",cases:[["[]","0"],["[1,4]","5"]],bug:i=>{const f=JSON.parse(i);return f.length?f.reduce((g,s)=>g+s,0):null},fix:i=>JSON.parse(i).reduce((f,g)=>f+g,0)},{name:"凭空消失的流水",category:10,tag:"SQL UNION",description:"合并两店的交易金额，统计所有流水笔数。",why:"UNION 对投影后的整行去重，相同金额的不同交易可能合并。",repair:"需要保留全部记录时使用 UNION ALL。",cases:[["20,30;20","3"],["10;15","2"]],bug:i=>new Set(i.split(";").flatMap(f=>f.split(","))).size,fix:i=>i.split(";").flatMap(f=>f.split(",")).length},{name:"排不到的第一页",category:10,tag:"SQL OFFSET",description:"每页 10 行，输入从 1 开始的页码，求跳过行数。",why:"直接用页码乘以页大小，跳过了第一页。",repair:"先把页码转换成从零开始的索引。",cases:[["1","0"],["3","20"]],bug:i=>+i*10,fix:i=>(+i-1)*10},{name:"自带历史的购物篮",category:11,tag:"Python 可变默认参数",description:"每次调用添加一种商品，查看最后一只新篮子。",why:"Python 函数的默认列表在定义时创建，多次调用共享同一个对象。",repair:"用 None 表示未传列表，在调用时新建列表。",cases:[["茶,咖啡","咖啡"],["水","水"]],bug:i=>{const f=[];return i.split(",").map(g=>(f.push(g),f)).at(-1)},fix:i=>i.split(",").map(f=>[f]).at(-1)},{name:"结尾少了一对",category:11,tag:"Python zip",description:"配对两列逗号分隔的数据，长度不同时报告错误。",why:"普通 zip 在最短输入耗尽时停止，剩余数据被静默丢弃。",repair:"Python 3.10 起可用 strict=True 要求等长。",cases:[["a,b;1","长度不符"],["a,b;1,2","2"]],bug:i=>Math.min(...i.split(";").map(f=>f.split(",").length)),fix:i=>{const[f,g]=i.split(";").map(s=>s.split(",").length);return f===g?f:"长度不符"}},{name:"文件名被削短",category:11,tag:"Python rstrip",description:"只删除文件名末尾的 .txt。",why:"rstrip 把参数当作字符集合，会继续删除名字末尾的 t 和 x。",repair:"使用 removesuffix 匹配完整后缀。",cases:[["text.txt","text"],["abc.txt","abc"]],bug:i=>i.replace(/[.txt]+$/,""),fix:i=>i.replace(/\.txt$/,"")},{name:"排完序只剩空",category:11,tag:"Python list.sort",description:"获取升序排列的整数列表。",why:"list.sort 原地排序，返回 None。把返回值赋给变量会丢掉结果引用。",repair:"用 sorted 返回新列表，或先原地排序再读取原列表。",cases:[["3,1,2","1,2,3"],["8,2","2,8"]],bug:i=>(i.split(",").map(Number).sort((g,s)=>g-s),"None"),fix:i=>i.split(",").map(Number).sort((f,g)=>f-g)},{name:"陌生的同名字符串",category:11,tag:"Java String",description:"比较两个独立创建的字符串内容。",why:"Java 中引用类型的双等号比较是否为同一对象。",repair:"使用 equals 比较字符串内容，需要处理空值时可以用 Objects.equals。",cases:[["猫,猫","true"],["猫,狗","false"]],bug:i=>{const[f,g]=i.split(",").map(s=>new String(s));return f===g},fix:i=>{const[f,g]=i.split(",");return f===g}},{name:"不够一半就归零",category:11,tag:"Java 整数除法",description:"输入两个逗号分隔的整数，求精确到小数的商。",why:"两个 int 相除先截断，即使接收变量是 double 也无法恢复精度。",repair:"在除法之前把操作数转为 double。",cases:[["1,2","0.5"],["6,3","2"]],bug:i=>{const[f,g]=i.split(",").map(Number);return Math.trunc(f/g)},fix:i=>{const[f,g]=i.split(",").map(Number);return f/g}},{name:"永不为负的库存",category:11,tag:"C 无符号回绕",description:"用 8 位无符号数存储库存，卖出 1 件后最低为零。",why:"零减一再转换成 uint8_t 会绕回 255。",repair:"先判断库存是否足够，再扣减。",cases:[["0","0"],["5","4"]],bug:i=>new Uint8Array([+i-1])[0],fix:i=>+i>0?+i-1:0}];function he(i,f,g=""){const s=Number(i);if(!Number.isFinite(s)||s<0||s>1e4)throw Error("请输入 0 到 10000 的宽度");const M=document.createElement("div"),w=document.createElement("span");M.style.cssText="position:fixed;visibility:hidden;left:-20000px;width:100px;display:"+(g==="flex"||g==="shrink"?"flex":"block"),w.style.cssText="display:block;box-sizing:content-box;"+f;const Y=g==="flex"?document.createElement("div"):w;Y!==w&&w.append(Y),Y.style.width=String(s)+(g==="unit"?"":"px"),M.append(w),document.body.append(M);try{return g==="visual"?w.getBoundingClientRect().width:w.offsetWidth}finally{M.remove()}}const jf=["全部展品","数据处理","异步与并发","日期与时间","用户交互","数组与对象","文本与编码","网络与协议","系统与算法","CSS 布局","数据库","跨语言"],Gh=[["消失的钱",1,"计算 0.1 + 0.2，看看多出来的零钱。","浮点数精度","JavaScript 用二进制浮点数表示 Number。0.1 和 0.2 都无法用有限位二进制精确表示，相加后舍入到了略大于 0.3 的值。","本展品只接受两位小数以内的小额金额。先把每笔金额换成整数分，再求和并转回元。涉及更多小数位时，需要明确舍入规则。",[[[.1,.2],.3],[[1,2],3]]],["薛定谔的订单",2,"快速双击付款，一次消费生成两笔订单。","重复提交","第一次请求还在路上，第二次点击又触发了提交。两个处理器都认为自己可以创建订单。","提交前同步设置忙碌标记，收到响应后释放。实际支付还需要服务端用同一个幂等键识别重试。测试中的 true 表示已有请求在途。",[[[!0],!1],[[!1],!0]]],["穿越时空",3,"切换时区，生日竟然提前了一天。","时区偏移","解析 YYYY-MM-DD 得到的是 UTC 零点。换算到 UTC−8 后，当地才是前一天的下午四点。","生日只表示日历日期，直接保存和展示年月日即可。这里用固定偏移量模拟时区，不涉及夏令时。",[[["2000-01-01",-8],"2000-01-01"],[["2000-01-01",8],"2000-01-01"]]],["中文输入法刺客",4,"按回车确认拼音，消息却提前发出。","输入法合成","输入法选词和发送消息都可能用到回车。只检查按键名，会把正在合成的拼音当成最终消息。","监听合成开始和结束，并检查键盘事件的 isComposing。合成期间把回车交给输入法。不同浏览器的事件顺序仍需实机验证。",[[["Enter",!0],!1],[["Enter",!1],!0],[["a",!1],!1]]],["永远加载中",2,"请求已经失败，加载动画还在转。","异常处理","成功路径会结束加载，失败路径却保留了加载状态。用户看不到结果，也不知道何时重试。","为失败设置明确的错误状态，并允许重试。使用独立的 loading 变量时，可以在 finally 里清理。",[[[!1],"加载失败，请重试"],[[!0],"已完成"]]],["最后的搜索结果",2,"连续搜索，旧请求覆盖了新结果。","竞态条件","请求按输入顺序发出，返回顺序却由网络决定。较早的慢响应可能最后写入页面。","给每次请求分配递增编号，只接受和最新编号相同的响应。也可以同时取消过期请求。",[[[1,2],!1],[[2,2],!0]]],["消失的身份证号",1,"把长 ID 存成数字，末尾几位悄悄变了。","整数精度","Number 的安全整数上限是 2⁵³ − 1。超过上限后，两个相邻整数可能变成同一个数。","标识符无需算术运算，从输入到接口和数据库都用字符串，前导零也能保留。示例仅用虚构号码。",[[["123456789012345678"],"123456789012345678"],[["00123"],"00123"],[["456"],"456"]]]],xa=[...Gh,...td.map(i=>[i.name,i.category,i.description,i.tag,i.why,i.repair,i.cases.map(([f,g])=>[[f],g])])],qf=i=>String(i+1).padStart(3,"0"),ed=i=>i>=114&&i<128||[2,3,4,5,6,58,65,66,75,76,86,92,93,99,101,102].includes(i+1);function Ji({id:i}){const f=ft.useRef(null);return ft.useLayoutEffect(()=>{const g=f.current.getContext("2d"),s="#211e25",M="#fffdf4",w="#ff493e",Y="#ba2532",et="#ffcc33",$="#ff9124",N=(T,D,R,J,it=s)=>{g.fillStyle=it,g.fillRect(T,D,R,J)};function _(T,D,R,J,it=s){for(let B=-J;B<=J;B++){let tt=Math.round(R*Math.sqrt(1-(B/(J+.2))**2));N(T-tt,D+B,2*tt+1,1,it)}}function E(T,D,R=s){N(T-2,D,5,1,R),N(T,D-2,1,5,R),N(T,D,1,1,M)}function A(T,D,R,J,it){N(T+1,D,R-2,J),N(T,D+1,R,J-2),N(T+1,D+1,R-2,J-2,it)}function L(T,D,R){N(T+3,D,1,11,R);for(let J=1;J<=9;J+=4)N(T+1,D+J,5,1,R);N(T,D+2,2,3,R),N(T+5,D+6,2,3,R)}if(g.clearRect(0,0,140,64),i===-1){for(let T of[-1,1]){N(8+4*T,1,2,2),N(8+3*T,3,2,2);for(let D=0;D<3;D++)N(8+7*T,6+D*3,2,2)}_(9,9,7,6),_(9,9,5,5,w),N(5,4,9,3),N(8,6,2,9),N(5,9,2,2),N(11,9,2,2);return}if(i===0){_(69,56,48,2,"#211e2524"),_(91,39,18,16),_(91,39,16,14,Y),_(92,37,14,12,w),_(101,35,3,3),_(98,45,3,3);for(let T=0;T<2;T++){let D=54+T*26;_(D,9,3,3),N(D-1,11,3,4),N(D+(T?-4:1),14,5,5)}_(69,33,24,21),_(69,33,22,19,Y),_(67,31,20,17,w),N(55,19,4,2,"#ff9380"),N(59,17,6,2,"#ff9380");for(let T of[54,72])N(T,25,4,7),N(T,25,1,2,M),N(T-2,33,6,2,"#ff9984");N(61,32,2,2),N(67,32,2,2),N(63,34,4,1),_(84,49,9,6),_(84,49,7,4,w),N(80,49,2,4),N(84,49,2,4);for(let T=0;T<21;T++){let D=31+Math.floor(T/3);N(D,32+T,37,1),T>1&&N(D+2,32+T,33,1,T===2?"#b3b3c1":"#565665")}A(38,52,51,5,"#9998aa"),N(40,53,31,1,"#d0cfd9"),N(49,40,6,6,M),N(48,41,8,4,M),N(50,42,1,2),N(53,42,1,2),N(51,45,2,1),A(21,46,7,7,M),N(23,48,4,3,"#aaa"),A(25,44,10,12,M),N(31,45,3,10,"#ccc6bc"),N(27,43,6,2),N(29,38,1,3,"#999"),N(27,36,2,2,"#999");for(let T=0;T<3;T++)N(21-T*2,17+T*2,2,2,w),N(21-T*2,25-T*2,2,2,w),N(32+T*2,17+T*2,2,2,w),N(32+T*2,25-T*2,2,2,w);for(let T=0;T<5;T++)N(28-T,16+T*2,2,2,w);E(43,10),E(115,38),E(13,35,et),E(94,18,et),N(108,10,3,8),N(108,20,3,3),N(114,13,2,5),N(116,10,2,4);return}if(_(32,35,17,1,"#25183824"),i>7){const T=["#ff697b","#ac85ff","#55c2ed","#f6a442","#56d3a6"][i%5],D=["+","−","±","%","#","×","?","∑","÷","=","!","0","1","B","±",":","[]","()","{}","<>","JS","..","=>","Σ","Ø","↻","∀","&","K","S","?","{}","n","∅"],R=i>=122?"<>":i>=115?"DB":i>=108?"px":D[i-8]??(i<=57?"Aa":i<=69?"31":i<=81?"@":i<=91?"↻":i<=100?"↖":"!"),J=i%3;J===0?(A(16,8,32,26,T),A(18,10,28,19,M),N(28,34,8,3),N(24,37,16,1)):J===1?(A(18,7,28,30,T),A(20,12,24,21,M),N(22,9,3,2),N(27,9,3,2)):(_(32,22,15,15),_(32,22,14,14,T),_(32,22,11,11),_(32,22,10,10,M)),g.fillStyle=s,g.font="bold 13px monospace",g.textAlign="center",g.fillText(R,32,J?26:24),E(12,13),E(52,10),E(51,30,T);return}if(i===1){for(let T=0;T<3;T++){let D=30-T*4;A(15,D,18,6,$),N(17,D+1,14,2,et);for(let R=18;R<32;R+=4)N(R,D+2,1,3,"#cb661e")}_(39,22,12,13),_(39,22,11,12,$),_(37,21,10,11,et),_(37,21,8,9,"#e0851e"),_(37,22,7,8,et),L(34,16,"#99451e"),N(32,12,5,1,M),N(29,14,3,2,M)}else if(i===2){for(let T=0;T<2;T++){let D=17+T*11,R=8+T*4;A(D,R,19,24,T?M:"#62aedf"),N(D+1,R+1,17,4,T?"#67c0ff":"#3989d9");for(let J=0;J<4;J++)N(D+2+J*4,R+22,2,3),N(D+2+J*4,R+22,2,2,M);N(D+4,R+8,11,1),N(D+4,R+11,8,1),N(D+4,R+15,11,2,"#5697da")}_(46,30,6,6),_(46,30,5,5,"#4dde97");for(let T=0;T<5;T++)N(43+T,30+(T<2?T:3-T),2,2)}else if(i===3){A(21,9,6,6,"#8857d6"),A(37,9,6,6,"#8857d6"),A(29,6,6,5,"#bd90ff"),_(32,23,14,13),_(32,23,13,12,"#935ee2"),_(32,22,12,11,"#c19bff"),_(32,22,10,10),_(32,22,9,9,M),N(31,15,2,8);for(let T=0;T<5;T++)N(32+T,22+T,2,2,w);N(31,13,2,2),N(23,21,2,2),N(40,21,2,2),N(31,30,2,2)}else if(i===4)A(17,10,30,22,"#4cd9ac"),N(22,31,6,5),N(23,30,4,4,"#4cd9ac"),N(24,15,2,12),N(31,15,2,12),N(25,20,7,2),N(37,20,2,7),N(37,15,2,2);else if(i===5)for(let T=0;T<10;T++){let D=T*.628;A(30+Math.round(Math.sin(D)*11),20+Math.round(Math.cos(D)*11),5,5,"hsl(355 90% "+(42+T*5)+"%)")}else if(i===6){for(let T=0;T<12;T++)A(33+T,23+T,6,5,$);_(29,19,11,11),_(29,19,10,10,"#55b6e9"),_(29,19,8,8),_(29,19,7,7,"#dafaff"),N(24,16,2,4,M),N(26,14,3,2,M)}else{A(14,12,36,22,M),N(15,13,34,5,w),_(23,23,3,3),N(18,27,10,4);for(let T=0;T<3;T++)N(32,21+4*T,14-T*2,2)}E(13,15),E(52,11),N(54,26,2,2),N(21,6,1,1)},[i]),p.jsx("canvas",{"aria-hidden":!0,ref:f,width:i<0?18:i?64:132,height:i<0?17:i?44:64})}const Tg={115:["SELECT COUNT(amount) FROM sales;","SELECT COUNT(*) FROM sales;"],116:["SELECT 3 WHERE 3 NOT IN (SELECT id FROM blocked);","SELECT 3 WHERE NOT EXISTS (SELECT 1 FROM blocked WHERE id = 3);"],117:["SELECT COUNT(DISTINCT c.id) FROM customers c LEFT JOIN orders o ON o.user_id=c.id WHERE o.id IS NOT NULL;","SELECT COUNT(DISTINCT c.id) FROM customers c LEFT JOIN orders o ON o.user_id=c.id AND o.id IS NOT NULL;"],118:["SELECT SUM(o.amount) FROM orders o JOIN items i ON o.id=i.order_id;","SELECT SUM(amount) FROM orders;"],119:["SELECT SUM(amount) FROM sales;","SELECT COALESCE(SUM(amount), 0) FROM sales;"],120:["SELECT amount FROM a UNION SELECT amount FROM b;","SELECT amount FROM a UNION ALL SELECT amount FROM b;"],121:["SELECT * FROM orders ORDER BY id LIMIT 10 OFFSET ($1 * 10);","SELECT * FROM orders ORDER BY id LIMIT 10 OFFSET (($1 - 1) * 10);"],122:[`def add(item, cart=[]):
    cart.append(item)
    return cart`,`def add(item, cart=None):
    if cart is None:
        cart = []
    cart.append(item)
    return cart`],123:["list(zip(names, scores))","list(zip(names, scores, strict=True))"],124:['name.rstrip(".txt")','name.removesuffix(".txt")'],125:["result = numbers.sort()","result = sorted(numbers)"],126:["new String(a) == new String(b)","java.util.Objects.equals(a, b)"],127:["double ratio = a / b;","double ratio = (double) a / b;"],128:[`uint8_t stock = 0;
stock--;`,`uint8_t stock = 0;
if (stock > 0) stock--;`]},Xh=`export type Experiment = {
  name: string;
  category: number;
  tag: string;
  description: string;
  why: string;
  repair: string;
  cases: [string, string][];
  bug: (x: string) => unknown;
  fix: (x: string) => unknown;
};
export const experiments: Experiment[] = [
  {
    // 8
    name: "买一件变十一件",
    category: 1,
    tag: "字符串拼接",
    description: "给购物车数量加 1。",
    why: "输入框返回字符串，加号优先拼接。",
    repair: "先转成数字，再增加数量。",
    cases: [
      ["1", "2"],
      ["20", "21"],
    ],
    bug: (x: string) => x + 1,
    fix: (x: string) => Number(x) + 1,
  },
  {
    // 9
    name: "负数走错楼层",
    category: 1,
    tag: "Math.floor",
    description: "把负数向零截断。",
    why: "floor 向负无穷取整，负数会再少一层。",
    repair: "用 trunc 丢弃小数部分。",
    cases: [
      ["-1.7", "-1"],
      ["3.5", "3"],
    ],
    bug: (x: string) => Math.floor(+x),
    fix: (x: string) => Math.trunc(+x),
  },
  {
    // 10
    name: "余额突然变负",
    category: 1,
    tag: "32 位溢出",
    description: "取整一个大额积分值。",
    why: "按位运算会先把数字压到有符号 32 位。",
    repair: "用 Math.trunc 保留安全整数范围。",
    cases: [
      ["2147483648", "2147483648"],
      ["13.7", "13"],
    ],
    bug: (x: string) => +x | 0,
    fix: (x: string) => Math.trunc(+x),
  },
  {
    // 11
    name: "倒退的轮播图",
    category: 1,
    tag: "取模",
    description: "在 5 张图片中循环定位下标。",
    why: "余数跟随被除数的符号，负下标取不到图片。",
    repair: "把余数平移到 0 至 4。",
    cases: [
      ["-1", "4"],
      ["6", "1"],
    ],
    bug: (x: string) => +x % 5,
    fix: (x: string) => ((+x % 5) + 5) % 5,
  },
  {
    // 12
    name: "混进来的单位",
    category: 1,
    tag: "parseFloat",
    description: "只接受完整的十进制数。",
    why: "parseFloat 遇到非数字后缀就停止。",
    repair: "先校验整段十进制文本。",
    cases: [
      ["12px", "无效"],
      ["3.5", "3.5"],
    ],
    bug: (x: string) => parseFloat(x),
    fix: (x: string) => (/^[+-]?\\d+(\\.\\d+)?$/.test(x) ? +x : "无效"),
  },
  {
    // 13
    name: "空白卷也有分",
    category: 1,
    tag: "Number",
    description: "区分未填成绩与零分。",
    why: "空白字符被 Number 转换为零。",
    repair: "转换前先检查去掉空白后是否有内容。",
    cases: [
      [" ", "未填"],
      ["0", "0"],
    ],
    bug: (x: string) => Number(x),
    fix: (x: string) => (x.trim() ? Number(x) : "未填"),
  },
  {
    // 14
    name: "永远不相等",
    category: 1,
    tag: "NaN",
    description: "判断输入能否转成数字。",
    why: "NaN 与任何值做严格相等比较都为假。",
    repair: "对转换结果调用 Number.isNaN。",
    cases: [
      ["abc", "无效"],
      ["12", "有效"],
    ],
    bug: (x: string) => (+x === Number("NaN") ? "无效" : "有效"),
    fix: (x: string) => (Number.isNaN(+x) ? "无效" : "有效"),
  },
  {
    // 15
    name: "免费的反而最贵",
    category: 1,
    tag: "默认值",
    description: "缺省价格为 99，允许零元。",
    why: "逻辑或会把零当成缺失值。",
    repair: "只在 null 或 undefined 时取默认值。",
    cases: [
      ["0", "0"],
      ["null", "99"],
    ],
    bug: (x: string) => JSON.parse(x) || 99,
    fix: (x: string) => JSON.parse(x) ?? 99,
  },
  {
    // 16
    name: "失真的百分比",
    category: 1,
    tag: "运算顺序",
    description: "把小数换算为整数百分比。",
    why: "先舍入会把不足一半的比率清零。",
    repair: "乘以 100 以后再四舍五入。",
    cases: [
      ["0.42", "42"],
      ["1", "100"],
    ],
    bug: (x: string) => Math.round(+x) * 100,
    fix: (x: string) => Math.round(+x * 100),
  },
  {
    // 17
    name: "装不下的末页",
    category: 1,
    tag: "分页",
    description: "每页 10 条，计算所需页数。",
    why: "向下取整丢弃了不满一页的记录。",
    repair: "用向上取整为余数分配一页。",
    cases: [
      ["21", "3"],
      ["20", "2"],
    ],
    bug: (x: string) => Math.floor(+x / 10),
    fix: (x: string) => Math.ceil(+x / 10),
  },
  {
    // 18
    name: "会说谎的开关",
    category: 1,
    tag: "Boolean",
    description: "把 true 或 false 文本读成开关。",
    why: "所有非空字符串都是真值。",
    repair: "明确比较协议里的 true 字面量。",
    cases: [
      ["false", "false"],
      ["true", "true"],
    ],
    bug: (x: string) => Boolean(x),
    fix: (x: string) => x === "true",
  },
  {
    // 19
    name: "分母消失了",
    category: 1,
    tag: "除零",
    description: "把 120 元均分给指定人数。",
    why: "除数为零时浮点除法返回 Infinity。",
    repair: "只接受正整数人数。",
    cases: [
      ["0", "人数无效"],
      ["4", "30"],
    ],
    bug: (x: string) => 120 / +x,
    fix: (x: string) =>
      Number.isInteger(+x) && +x > 0 ? 120 / +x : "人数无效",
  },
  {
    // 20
    name: "科学计数法缩水",
    category: 1,
    tag: "parseInt",
    description: "把科学计数法还原成数字。",
    why: "parseInt 只读取指数符号之前的整数。",
    repair: "用 Number 解析完整数字。",
    cases: [
      ["1e3", "1000"],
      ["25", "25"],
    ],
    bug: (x: string) => parseInt(x, 10),
    fix: (x: string) => Number(x),
  },
  {
    // 21
    name: "被截断的文件",
    category: 1,
    tag: "字节单位",
    description: "把 KiB 换算成字节。",
    why: "把二进制 KiB 当成十进制 kB，容量会偏小。",
    repair: "按每 KiB 对应 1024 字节换算。",
    cases: [
      ["2", "2048"],
      ["0", "0"],
    ],
    bug: (x: string) => +x * 1000,
    fix: (x: string) => +x * 1024,
  },
  {
    // 22
    name: "负零的倒影",
    category: 1,
    tag: "Object.is",
    description: "检测输入是否为负零。",
    why: "严格相等把正零和负零视为相等。",
    repair: "用 Object.is 区分符号。",
    cases: [
      ["0", "false"],
      ["-0", "true"],
    ],
    bug: (x: string) => +x === -0,
    fix: (x: string) => Object.is(+x, -0),
  },
  {
    // 23
    name: "时薪少算一截",
    category: 1,
    tag: "进制换算",
    description: "将小时:分钟换算为十进制小时。",
    why: "把分钟当作百分位会低估工时。",
    repair: "将分钟除以 60 后再相加。",
    cases: [
      ["1:30", "1.5"],
      ["2:00", "2"],
    ],
    bug: (x: string) => Number(x.replace(":", ".")),
    fix: (x: string) => Number(x.split(":")[0]) + Number(x.split(":")[1]) / 60,
  },
  {
    // 24
    name: "十比二小",
    category: 5,
    tag: "Array.sort",
    description: "把逗号分隔的数字升序排列。",
    why: "默认排序按字符串逐个比较字符。",
    repair: "提供数值比较器，让差值决定先后。",
    cases: [
      ["2,10,1", "1,2,10"],
      ["3,1", "1,3"],
    ],
    bug: (x: string) => x.split(",").sort(),
    fix: (x: string) => x.split(",").sort((a, b) => +a - +b),
  },
  {
    // 25
    name: "进制大乱斗",
    category: 5,
    tag: "map(parseInt)",
    description: "把逗号分隔的十进制数字转成整数。",
    why: "map 传入的下标占用了 parseInt 的进制参数。",
    repair: "用单参数箭头函数，固定十进制。",
    cases: [
      ["1,2,3", "1,2,3"],
      ["9", "9"],
    ],
    bug: (x: string) => x.split(",").map(parseInt),
    fix: (x: string) => x.split(",").map((v) => parseInt(v, 10)),
  },
  {
    // 26
    name: "头号玩家失踪",
    category: 5,
    tag: "indexOf",
    description: "在名单中查找小明。",
    why: "首位索引 0 为假，找不到时的 -1 反而为真。",
    repair: "直接使用 includes 返回布尔值。",
    cases: [
      ["小明,小李", "true"],
      ["小王", "false"],
    ],
    bug: (x: string) => Boolean(x.split(",").indexOf("小明")),
    fix: (x: string) => x.split(",").includes("小明"),
  },
  {
    // 27
    name: "被开除的末位",
    category: 5,
    tag: "splice",
    description: "从名单中删除小王。",
    why: "搜索失败得到 -1，传给 splice 就从末尾删。",
    repair: "确认下标非负再删除。",
    cases: [
      ["甲,乙", "甲,乙"],
      ["甲,小王", "甲"],
    ],
    bug: (x: string) => {
      const a = x.split(",");
      a.splice(a.indexOf("小王"), 1);
      return a;
    },
    fix: (x: string) => {
      const a = x.split(",");
      const i = a.indexOf("小王");
      if (i >= 0) a.splice(i, 1);
      return a;
    },
  },
  {
    // 28
    name: "影分身座位",
    category: 5,
    tag: "Array.fill",
    description: "按姓名分配座位，再把第一座改为 VIP。",
    why: "fill 让所有位置指向同一个对象。",
    repair: "为每个座位创建独立对象。",
    cases: [
      ["甲,乙,丙", "VIP,乙,丙"],
      ["甲", "VIP"],
    ],
    bug: (x: string) => {
      const n = x.split(","),
        a = Array(n.length).fill({ name: "" });
      n.forEach((v, i) => (a[i].name = v));
      a[0].name = "VIP";
      return a.map((v) => v.name);
    },
    fix: (x: string) => {
      const a = x.split(",").map((name) => ({ name }));
      a[0].name = "VIP";
      return a.map((v) => v.name);
    },
  },
  {
    // 29
    name: "反转后回不去",
    category: 5,
    tag: "reverse",
    description: "倒序预览后查看原始队列。",
    why: "reverse 会直接调换原数组的元素。",
    repair: "先复制数组再反转预览。",
    cases: [
      ["a,b,c", "a,b,c"],
      ["a", "a"],
    ],
    bug: (x: string) => {
      const a = x.split(",");
      a.reverse();
      return a;
    },
    fix: (x: string) => {
      const a = x.split(",");
      [...a].reverse();
      return a;
    },
  },
  {
    // 30
    name: "少了一位嘉宾",
    category: 5,
    tag: "slice",
    description: "截取前三位嘉宾。",
    why: "slice 结束下标不包含在结果中。",
    repair: "传入最后一个需要的下标加一。",
    cases: [
      ["甲,乙,丙,丁", "甲,乙,丙"],
      ["甲,乙", "甲,乙"],
    ],
    bug: (x: string) => x.split(",").slice(0, 2),
    fix: (x: string) => x.split(",").slice(0, 3),
  },
  {
    // 31
    name: "空购物车崩溃",
    category: 5,
    tag: "reduce",
    description: "对 JSON 数字数组求和。",
    why: "空数组没有首项可充当累加器初值。",
    repair: "提供加法单位元 0，空数组也能求和。",
    cases: [
      ["[]", "0"],
      ["[2,3]", "5"],
    ],
    bug: (x: string) => (JSON.parse(x) as number[]).reduce((a, b) => a + b),
    fix: (x: string) => (JSON.parse(x) as number[]).reduce((a, b) => a + b, 0),
  },
  {
    // 32
    name: "零分被退赛",
    category: 5,
    tag: "filter",
    description: "从 JSON 成绩数组中剔除 null。",
    why: "Boolean 同时过滤掉了零分。",
    repair: "显式判断要排除的空值。",
    cases: [
      ["[0,null,8]", "0,8"],
      ["[1,2]", "1,2"],
    ],
    bug: (x: string) => JSON.parse(x).filter(Boolean),
    fix: (x: string) => (JSON.parse(x) as number[]).filter((v) => v !== null),
  },
  {
    // 33
    name: "漏网的坏苹果",
    category: 5,
    tag: "遍历时删除",
    description: "删除所有标记为坏的苹果。",
    why: "删除后下一个元素左移，下标自增跳过了它。",
    repair: "用 filter 生成保留项列表。",
    cases: [
      ["坏,坏,好", "好"],
      ["坏,好", "好"],
    ],
    bug: (x: string) => {
      const a = x.split(",");
      a.forEach((v, i) => {
        if (v === "坏") a.splice(i, 1);
      });
      return a;
    },
    fix: (x: string) => x.split(",").filter((v) => v !== "坏"),
  },
  {
    // 34
    name: "空班全员及格",
    category: 5,
    tag: "every",
    description: "检查是否有人且全员及格。",
    why: "空数组没有反例，every 默认返回真。",
    repair: "把人数大于零作为额外条件。",
    cases: [
      ["[]", "false"],
      ["[61,99]", "true"],
    ],
    bug: (x: string) => (JSON.parse(x) as number[]).every((v) => v >= 60),
    fix: (x: string) => {
      const a = JSON.parse(x) as number[];
      return a.length > 0 && a.every((v) => v >= 60);
    },
  },
  {
    // 35
    name: "复制品改写原件",
    category: 5,
    tag: "浅拷贝",
    description: "编辑副本作者后读取原作者。",
    why: "展开运算只复制第一层，内层作者仍然共享。",
    repair: "用 structuredClone 复制这组纯数据。",
    cases: [
      ["Alice", "Alice"],
      ["Bob", "Bob"],
    ],
    bug: (x: string) => {
      const a = { user: { name: x } },
        b = { ...a };
      b.user.name = "匿名";
      return a.user.name;
    },
    fix: (x: string) => {
      const a = { user: { name: x } },
        b = structuredClone(a);
      b.user.name = "匿名";
      return a.user.name;
    },
  },
  {
    // 36
    name: "撞名的钥匙",
    category: 5,
    tag: "对象键",
    description: "用两个独立对象作键，读取第一个值。",
    why: "普通对象把两个键都转成相同字符串。",
    repair: "Map 可以直接使用对象身份作为键。",
    cases: [
      ["红,蓝", "红"],
      ["猫,狗", "猫"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(","),
        m = { [String({})]: a };
      m[String({})] = b;
      return m[String({})];
    },
    fix: (x: string) => {
      const [a, b] = x.split(","),
        k = {};
      return new Map([
        [k, a],
        [{}, b],
      ]).get(k);
    },
  },
  {
    // 37
    name: "双胞胎居然不同",
    category: 5,
    tag: "Set 去重",
    description: "按同名去重并统计人数。",
    why: "Set 对对象按引用去重，内容相同的两个对象仍是两项。",
    repair: "对姓名字符串去重。",
    cases: [
      ["甲,甲,乙", "2"],
      ["甲,乙", "2"],
    ],
    bug: (x: string) => new Set(x.split(",").map((name) => ({ name }))).size,
    fix: (x: string) => new Set(x.split(",")).size,
  },
  {
    // 38
    name: "隐形的数组项",
    category: 5,
    tag: "稀疏数组",
    description: "给每个逗号分隔的项目编号，从 1 开始。",
    why: "Array(n) 只设置长度，map 跳过空槽。",
    repair: "用 Array.from 逐个创建编号。",
    cases: [
      ["a,b,c", "1,2,3"],
      ["a", "1"],
    ],
    bug: (x: string) => Array(x.split(",").length).map((_, i) => i + 1),
    fix: (x: string) => Array.from(x.split(","), (_, i) => i + 1),
  },
  {
    // 39
    name: "丢失的收藏夹",
    category: 5,
    tag: "JSON.stringify",
    description: "把去重后的标签保存成 JSON 数组。",
    why: "Set 的成员不会作为可枚举属性被序列化。",
    repair: "先展开为数组再编码。",
    cases: [
      ["a,b,a", '["a","b"]'],
      ["猫", '["猫"]'],
    ],
    bug: (x: string) => JSON.stringify(new Set(x.split(","))),
    fix: (x: string) => JSON.stringify([...new Set(x.split(","))]),
  },
  {
    // 40
    name: "无法寄出的巨款",
    category: 5,
    tag: "BigInt",
    description: "把大整数编码成 JSON 字符串。",
    why: "默认 JSON 编码器遇到 BigInt 会抛异常。",
    repair: "约定以十进制字符串传输。",
    cases: [
      ["9007199254740993", '"9007199254740993"'],
      ["42", '"42"'],
    ],
    bug: (x: string) => JSON.stringify(BigInt(x)),
    fix: (x: string) => JSON.stringify(String(BigInt(x))),
  },
  {
    // 41
    name: "空白的更新单",
    category: 5,
    tag: "undefined",
    description: "输入清空指令或昵称，生成 JSON 更新单。",
    why: "值为 undefined 的对象属性会被 JSON 忽略。",
    repair: "用约定好的 null 明确表示清空。",
    cases: [
      ["清空", '{"name":null}'],
      ["小黄", '{"name":"小黄"}'],
    ],
    bug: (x: string) => JSON.stringify({ name: x === "清空" ? undefined : x }),
    fix: (x: string) => JSON.stringify({ name: x === "清空" ? null : x }),
  },
  {
    // 42
    name: "一只猫两个字",
    category: 6,
    tag: "UTF-16",
    description: "按用户眼中的字符统计长度。",
    why: "length 数的是 UTF-16 码元，表情可能由多个码元组成。",
    repair: "用 Intl.Segmenter 按字素簇分段。",
    cases: [
      ["🐱", "1"],
      ["你好", "2"],
    ],
    bug: (x: string) => x.length,
    fix: (x: string) => Array.from(new Intl.Segmenter().segment(x)).length,
  },
  {
    // 43
    name: "被拆散的一家人",
    category: 6,
    tag: "字素簇",
    description: "截取昵称的第一个可见字符。",
    why: "按码点拆分仍会打断零宽连接符组成的家庭表情。",
    repair: "按字素簇取第一段。",
    cases: [
      ["👨‍👩‍👧‍👦家", "👨‍👩‍👧‍👦"],
      ["猫咪", "猫"],
    ],
    bug: (x: string) => Array.from(x)[0],
    fix: (x: string) => Array.from(new Intl.Segmenter().segment(x))[0]?.segment,
  },
  {
    // 44
    name: "倒着读的表情",
    category: 6,
    tag: "代理对",
    description: "反转包含单码点表情的文字。",
    why: "split 空串会拆开代理对，反转后产生孤立码元。",
    repair: "先按码点展开，对组合表情则要进一步使用字素分段。",
    cases: [
      ["A😀", "😀A"],
      ["ab", "ba"],
    ],
    bug: (x: string) => x.split("").reverse().join(""),
    fix: (x: string) => Array.from(x).reverse().join(""),
  },
  {
    // 45
    name: "同名不同人",
    category: 6,
    tag: "Unicode NFC",
    description: "判断名字是否等于 café。",
    why: "重音既能独立组合，也能使用预组合字符。",
    repair: "比较前统一为 NFC 形式。",
    cases: [
      ["café", "true"],
      ["cafe", "false"],
    ],
    bug: (x: string) => x === "café",
    fix: (x: string) => x.normalize("NFC") === "café",
  },
  {
    // 46
    name: "全角优惠码",
    category: 6,
    tag: "Unicode NFKC",
    description: "验证优惠码是否等于 A1。",
    why: "全角字母和半角字母的码点不同。",
    repair: "允许兼容字符的场景中先用 NFKC 归一化。",
    cases: [
      ["Ａ１", "true"],
      ["B2", "false"],
    ],
    bug: (x: string) => x === "A1",
    fix: (x: string) => x.normalize("NFKC") === "A1",
  },
  {
    // 47
    name: "土耳其的字母 I",
    category: 6,
    tag: "本地化大小写",
    description: "把土耳其语转为小写。",
    why: "默认大小写映射不区分土耳其语的点和无点 I。",
    repair: "显式使用 tr 区域规则。",
    cases: [
      ["I", "ı"],
      ["ABC", "abc"],
    ],
    bug: (x: string) => x.toLowerCase(),
    fix: (x: string) => x.toLocaleLowerCase("tr"),
  },
  {
    // 48
    name: "装不下的昵称",
    category: 6,
    tag: "UTF-8",
    description: "测量文本占用的 UTF-8 字节数。",
    why: "字符串长度不是编码后的字节数。",
    repair: "先用 TextEncoder 编码，再读字节长度。",
    cases: [
      ["汉A", "4"],
      ["abc", "3"],
    ],
    bug: (x: string) => x.length,
    fix: (x: string) => new TextEncoder().encode(x).byteLength,
  },
  {
    // 49
    name: "只换了一只猫",
    category: 6,
    tag: "replaceAll",
    description: "把所有猫换成狗。",
    why: "字符串模式的 replace 只匹配第一次。",
    repair: "使用 replaceAll 处理全部匹配项。",
    cases: [
      ["猫和猫", "狗和狗"],
      ["猫", "狗"],
    ],
    bug: (x: string) => x.replace("猫", "狗"),
    fix: (x: string) => x.replaceAll("猫", "狗"),
  },
  {
    // 50
    name: "忽明忽暗的正则",
    category: 6,
    tag: "RegExp.lastIndex",
    description: "连续两次检查是否含数字。",
    why: "带 g 的正则会记住上次匹配结束位置。",
    repair: "独立检测不需要全局标志。",
    cases: [
      ["a1", "true,true"],
      ["ab", "false,false"],
    ],
    bug: (x: string) => {
      const r = /\\d/g;
      return [r.test(x), r.test(x)];
    },
    fix: (x: string) => {
      const r = /\\d/;
      return [r.test(x), r.test(x)];
    },
  },
  {
    // 51
    name: "点号变万能",
    category: 6,
    tag: "正则转义",
    description: "检查文件名是否以 .png 结尾。",
    why: "正则中的点号默认匹配任意非换行字符。",
    repair: "转义点号以匹配字面量。",
    cases: [
      ["xapng", "false"],
      ["x.png", "true"],
    ],
    bug: (x: string) => /.png$/.test(x),
    fix: (x: string) => /\\.png$/.test(x),
  },
  {
    // 52
    name: "消失的中文名",
    category: 6,
    tag: "Unicode 属性",
    description: "检查是否只含各语言字母。",
    why: "正则里的反斜杠 w 无法覆盖汉字，还会接受下划线。",
    repair: "用 Unicode 的 Letter 属性匹配字母。",
    cases: [
      ["小王", "true"],
      ["abc", "true"],
    ],
    bug: (x: string) => /^\\w+$/.test(x),
    fix: (x: string) => /^\\p{L}+$/u.test(x),
  },
  {
    // 53
    name: "贪吃的括号",
    category: 6,
    tag: "贪婪匹配",
    description: "抽取第一对方括号里的内容。",
    why: "贪婪匹配会一直吃到最后一个右括号。",
    repair: "用否定字符集在第一个右括号前停止。",
    cases: [
      ["[甲][乙]", "甲"],
      ["[丙]", "丙"],
    ],
    bug: (x: string) => /\\[(.*)\\]/.exec(x)?.[1],
    fix: (x: string) => /\\[([^\\]]*)\\]/.exec(x)?.[1],
  },
  {
    // 54
    name: "美元符号失踪",
    category: 6,
    tag: "替换模板",
    description: "把占位符 X 换成原样文本。",
    why: "替换串中的 $& 代表完整匹配内容。",
    repair: "用函数返回文本，绕开替换模板语法。",
    cases: [
      ["$&", "$&"],
      ["abc", "abc"],
    ],
    bug: (x: string) => "X".replace("X", x),
    fix: (x: string) => "X".replace("X", () => x),
  },
  {
    // 55
    name: "虚胖的单词数",
    category: 6,
    tag: "空白分割",
    description: "统计以空白分隔的单词数。",
    why: "逐个空格切分会生成空字符串。",
    repair: "统计连续非空白片段。",
    cases: [
      ["a  b", "2"],
      ["a b", "2"],
    ],
    bug: (x: string) => x.split(" ").length,
    fix: (x: string) => x.match(/\\S+/g)?.length ?? 0,
  },
  {
    // 56
    name: "消失的扩展名",
    category: 6,
    tag: "文件路径",
    description: "获取最后一个点后的文件类型。",
    why: "按第一个点切分，版本号会冒充扩展名。",
    repair: "找最后一个点并排除无扩展名和单点隐藏文件。",
    cases: [
      ["a.v2.png", "png"],
      ["notes.txt", "txt"],
    ],
    bug: (x: string) => x.split(".")[1],
    fix: (x: string) =>
      x.lastIndexOf(".") > 0 ? x.slice(x.lastIndexOf(".") + 1) : "",
  },
  {
    // 57
    name: "排序混入第十章",
    category: 6,
    tag: "自然排序",
    description: "按文件名中的章节号排序。",
    why: "普通字符串按字符比较，10 会排在 2 前。",
    repair: "开启 Collator 的数字比较选项。",
    cases: [
      ["ch2,ch10", "ch2,ch10"],
      ["ch3,ch1", "ch1,ch3"],
    ],
    bug: (x: string) => x.split(",").sort(),
    fix: (x: string) =>
      x.split(",").sort(new Intl.Collator("en", { numeric: true }).compare),
  },
  {
    // 58
    name: "不存在的闰日",
    category: 3,
    tag: "Excel 1900",
    description: "判断公历年份是否有 2 月 29 日。",
    why: "简化模拟 Excel 保留的 1900 闰年兼容问题。只看能否被 4 整除会误判世纪年。",
    repair: "世纪年必须被 400 整除才是闰年。",
    cases: [
      ["1900", "false"],
      ["2000", "true"],
    ],
    bug: (x: string) => +x % 4 === 0,
    fix: (x: string) => +x % 4 === 0 && (+x % 100 !== 0 || +x % 400 === 0),
  },
  {
    // 59
    name: "零月出生",
    category: 3,
    tag: "getUTCMonth",
    description: "从 ISO 日期读取月份。",
    why: "月份 API 从零计数，展示时差一个月。",
    repair: "给月份索引加一。",
    cases: [
      ["2024-01-02", "1"],
      ["2024-12-31", "12"],
    ],
    bug: (x: string) => new Date(x).getUTCMonth(),
    fix: (x: string) => new Date(x).getUTCMonth() + 1,
  },
  {
    // 60
    name: "今天是星期几号",
    category: 3,
    tag: "getUTCDay",
    description: "读取日期中的几号。",
    why: "Day 方法返回星期，Date 方法才是日号。",
    repair: "使用 getUTCDate 读取月内日期。",
    cases: [
      ["2024-01-15", "15"],
      ["2024-02-29", "29"],
    ],
    bug: (x: string) => new Date(x).getUTCDay(),
    fix: (x: string) => new Date(x).getUTCDate(),
  },
  {
    // 61
    name: "一月直接到三月",
    category: 3,
    tag: "月末溢出",
    description: "把账单日期顺延一个月，超出则取月末。",
    why: "设置月份时保留 31 日，二月放不下就滚到三月。",
    repair: "从下月一号出发，按该月末日限制日号。",
    cases: [
      ["2024-01-31", "2024-02-29"],
      ["2023-05-10", "2023-06-10"],
    ],
    bug: (x: string) => {
      const d = new Date(x);
      d.setUTCMonth(d.getUTCMonth() + 1);
      return d.toISOString().slice(0, 10);
    },
    fix: (x: string) => {
      const d = new Date(x),
        n = d.getUTCDate();
      d.setUTCMonth(d.getUTCMonth() + 2, 0);
      d.setUTCDate(Math.min(n, d.getUTCDate()));
      return d.toISOString().slice(0, 10);
    },
  },
  {
    // 62
    name: "回到 1970",
    category: 3,
    tag: "时间戳单位",
    description: "把 Unix 秒数转成 UTC 日期。",
    why: "Date 的数字参数以毫秒计。",
    repair: "把秒转换成毫秒再构造日期。",
    cases: [
      ["1704067200", "2024-01-01"],
      ["0", "1970-01-01"],
    ],
    bug: (x: string) => new Date(+x).toISOString().slice(0, 10),
    fix: (x: string) => new Date(+x * 1000).toISOString().slice(0, 10),
  },
  {
    // 63
    name: "2038 年倒带",
    category: 3,
    tag: "Unix 2038",
    description: "把 Unix 秒数存进有符号整数后读取年份。",
    why: "32 位有符号秒数越过上限后会翻转成负数。",
    repair: "在本例中直接保留 Number 秒数，避免位运算。",
    cases: [
      ["2147483648", "2038"],
      ["0", "1970"],
    ],
    bug: (x: string) => new Date((+x | 0) * 1000).getUTCFullYear(),
    fix: (x: string) => new Date(+x * 1000).getUTCFullYear(),
  },
  {
    // 64
    name: "二月三十也通过",
    category: 3,
    tag: "日期校验",
    description: "检查 YYYY-MM-DD 是否确实存在。",
    why: "日期解析器会把部分越界日期归一化。",
    repair: "转回 ISO 日期后与原文核对。",
    cases: [
      ["2023-02-29", "false"],
      ["2024-02-29", "true"],
    ],
    bug: (x: string) => Number.isFinite(Date.parse(x)),
    fix: (x: string) =>
      Number.isFinite(Date.parse(x)) &&
      new Date(x).toISOString().slice(0, 10) === x,
  },
  {
    // 65
    name: "失踪的 1900 年",
    category: 3,
    tag: "getYear",
    description: "读取 UTC 公历年份。",
    why: "旧式年份偏移规则以 1900 为起点。",
    repair: "直接取完整年份，不再减去基准年。",
    cases: [
      ["2025-06-01", "2025"],
      ["1999-12-31", "1999"],
    ],
    bug: (x: string) => new Date(x).getUTCFullYear() - 1900,
    fix: (x: string) => new Date(x).getUTCFullYear(),
  },
  {
    // 66
    name: "被偷走的一小时",
    category: 3,
    tag: "夏令时 DST",
    description: "计算两个带偏移量的本地午夜相差几个日历日，用逗号隔开。",
    why: "春季调表时相邻午夜可能只隔 23 小时。",
    repair: "只比较两个本地日期标签对应的 UTC 日序号。",
    cases: [
      ["2024-03-10T00:00-05:00,2024-03-11T00:00-04:00", "1"],
      ["2024-04-01,2024-04-03", "2"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(",").map(Date.parse);
      return Math.floor((b - a) / 86400000);
    },
    fix: (x: string) => {
      const [a, b] = x.split(",").map((v) => Date.parse(v.slice(0, 10)));
      return (b - a) / 86400000;
    },
  },
  {
    // 67
    name: "一天以上的秒表",
    category: 3,
    tag: "时长格式化",
    description: "将累计秒数换算成完整小时数。",
    why: "时钟的小时字段在 24 小时后归零。",
    repair: "累计时间用秒数做整除。",
    cases: [
      ["90000", "25"],
      ["7200", "2"],
    ],
    bug: (x: string) => new Date(+x * 1000).getUTCHours(),
    fix: (x: string) => Math.floor(+x / 3600),
  },
  {
    // 68
    name: "过期的最后一秒",
    category: 3,
    tag: "区间边界",
    description: "从第 60 秒开始失效，输入已经过的秒数。",
    why: "严格大于漏掉了边界时刻。",
    repair: "到达截止值时即判过期。",
    cases: [
      ["60", "true"],
      ["59", "false"],
    ],
    bug: (x: string) => +x > 60,
    fix: (x: string) => +x >= 60,
  },
  {
    // 69
    name: "古人穿越近代",
    category: 3,
    tag: "Date.UTC",
    description: "生成公元年份对应的元旦，输入 1 至 9999。",
    why: "Date.UTC 把 0 至 99 的年份映射到 1900 年代。",
    repair: "用 setUTCFullYear 指定完整年份。",
    cases: [
      ["42", "0042-01-01"],
      ["2024", "2024-01-01"],
    ],
    bug: (x: string) => new Date(Date.UTC(+x, 0, 1)).toISOString().slice(0, 10),
    fix: (x: string) => {
      const d = new Date(0);
      d.setUTCFullYear(+x);
      return d.toISOString().slice(0, 10);
    },
  },
  {
    // 70
    name: "加号变空格",
    category: 7,
    tag: "URLSearchParams",
    description: "把搜索词放入查询参数再读回。",
    why: "拼接查询串会让加号按空格解析。",
    repair: "将原始值作为独立参数传入。",
    cases: [
      ["C++", "C++"],
      ["JS", "JS"],
    ],
    bug: (x: string) => new URLSearchParams("q=" + x).get("q"),
    fix: (x: string) => new URLSearchParams({ q: x }).get("q"),
  },
  {
    // 71
    name: "标签只剩一个",
    category: 7,
    tag: "重复参数",
    description: "读取查询串中全部 tag。",
    why: "get 只返回第一个匹配值。",
    repair: "用 getAll 接收同名参数。",
    cases: [
      ["tag=猫&tag=狗", "猫,狗"],
      ["tag=树", "树"],
    ],
    bug: (x: string) => new URLSearchParams(x).get("tag"),
    fix: (x: string) => new URLSearchParams(x).getAll("tag"),
  },
  {
    // 72
    name: "多转了一圈",
    category: 7,
    tag: "双重编码",
    description: "把参数编码后按标准解析一次。",
    why: "先手动转义，再交给参数编码器会重复转义百分号。",
    repair: "只让参数编码器执行一次编码。",
    cases: [
      ["a b", "a b"],
      ["abc", "abc"],
    ],
    bug: (x: string) =>
      new URLSearchParams(
        new URLSearchParams({ q: encodeURIComponent(x) }).toString(),
      ).get("q"),
    fix: (x: string) =>
      new URLSearchParams(new URLSearchParams({ q: x }).toString()).get("q"),
  },
  {
    // 73
    name: "斜线拆包",
    category: 7,
    tag: "路径编码",
    description: "把名称作为单个 URL 路径段。",
    why: "encodeURI 会保留斜线等 URL 分隔符。",
    repair: "对单独的名称使用 encodeURIComponent。",
    cases: [
      ["a/b", "a%2Fb"],
      ["abc", "abc"],
    ],
    bug: (x: string) => encodeURI(x),
    fix: (x: string) => encodeURIComponent(x),
  },
  {
    // 74
    name: "被覆盖的目录",
    category: 7,
    tag: "相对路径",
    description: "在指定的站内目录下拼接 item。",
    why: "没有结尾斜杠的基址会被视为文件地址。",
    repair: "先确保目录以斜杠结束。",
    cases: [
      ["/shop", "/shop/item"],
      ["/app/", "/app/item"],
    ],
    bug: (x: string) => new URL("item", "https://example.org" + x).pathname,
    fix: (x: string) =>
      new URL("item", "https://example.org" + x.replace(/\\/?$/, "/")).pathname,
  },
  {
    // 75
    name: "假装成功的 404",
    category: 7,
    tag: "Fetch Response.ok",
    description: "输入 HTTP 响应状态码判断请求成功。",
    why: "收到 HTTP 错误响应也可能正常兑现 fetch Promise。",
    repair: "检查 Response.ok 对应的 2xx 状态范围。",
    cases: [
      ["404", "false"],
      ["201", "true"],
    ],
    bug: (x: string) => Boolean(new Response(null, { status: +x })),
    fix: (x: string) => new Response(null, { status: +x }).ok,
  },
  {
    // 76
    name: "空响应也读 JSON",
    category: 7,
    tag: "HTTP 204",
    description: "输入状态码，读取模拟 JSON 响应。",
    why: "204 没有正文，直接解析空串会抛异常。",
    repair: "在解析前单独处理无内容状态。",
    cases: [
      ["204", "无内容"],
      ["200", "ok"],
    ],
    bug: (x: string) => JSON.parse(+x === 204 ? "" : '"ok"'),
    fix: (x: string) => (+x === 204 ? "无内容" : JSON.parse('"ok"')),
  },
  {
    // 77
    name: "失踪的请求头",
    category: 7,
    tag: "Headers",
    description: "用给定名称读取 Content-Type。",
    why: "普通对象按键名大小写精确查找，HTTP 头名称不区分大小写。",
    repair: "使用 Headers 的标准查询接口。",
    cases: [
      ["content-type", "text/plain"],
      ["Content-Type", "text/plain"],
    ],
    bug: (x: string) =>
      (({ "Content-Type": "text/plain" }) as Record<string, string>)[x],
    fix: (x: string) => new Headers({ "Content-Type": "text/plain" }).get(x),
  },
  {
    // 78
    name: "乱码明信片",
    category: 7,
    tag: "Base64",
    description: "把 Unicode 短文编码成 Base64。",
    why: "btoa 接收的是单字节二进制字符串。",
    repair: "先转成 UTF-8 字节，再编码。",
    cases: [
      ["中", "5Lit"],
      ["abc", "YWJj"],
    ],
    bug: (x: string) => btoa(x),
    fix: (x: string) =>
      btoa(String.fromCharCode(...new TextEncoder().encode(x))),
  },
  {
    // 79
    name: "被切碎的饼干",
    category: 7,
    tag: "Cookie",
    description: "读取键值对中等号后的完整值。",
    why: "按所有等号切分会截断含填充符的值。",
    repair: "只在第一个等号处切开。",
    cases: [
      ["id=YQ==", "YQ=="],
      ["key=a", "a"],
    ],
    bug: (x: string) => x.split("=")[1],
    fix: (x: string) => x.slice(x.indexOf("=") + 1),
  },
  {
    // 80
    name: "陌生的井号",
    category: 7,
    tag: "URL hash",
    description: "读取地址中的查询参数 q。",
    why: "自己按问号切分会把片段标识也算进参数。",
    repair: "让 URL 解析器先分离片段和查询。",
    cases: [
      ["/p?q=cat#top", "cat"],
      ["/p?q=dog", "dog"],
    ],
    bug: (x: string) => new URLSearchParams(x.split("?")[1]).get("q"),
    fix: (x: string) => new URL(x, "https://example.org").searchParams.get("q"),
  },
  {
    // 81
    name: "失去顺序的版本号",
    category: 7,
    tag: "版本比较",
    description: "比较两个三段式纯数字版本，前者是否更新。",
    why: "字典序会把 10 排在 9 前面。",
    repair: "按数字段比较，示例仅处理标准三段版本。",
    cases: [
      ["1.10.0,1.9.0", "true"],
      ["1.0.0,2.0.0", "false"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(",");
      return a > b;
    },
    fix: (x: string) => {
      const [a, b] = x.split(",");
      return a.localeCompare(b, "en", { numeric: true }) > 0;
    },
  },
  {
    // 82
    name: "最后一班回调",
    category: 2,
    tag: "闭包 var",
    description: "依次登记名字，稍后执行回调点名。",
    why: "所有闭包共享同一个循环变量，执行时下标已经到达末尾。",
    repair: "用 let 为每次迭代保留独立绑定。",
    cases: [
      ["甲,乙,丙", "甲,乙,丙"],
      ["a", "a"],
    ],
    bug: async (x: string) => {
      const a = x.split(","),
        jobs = [];
      for (var i = 0; i < a.length; i++) jobs.push(() => a[i]);
      return jobs.map((f) => f());
    },
    fix: async (x: string) => {
      const a = x.split(","),
        jobs = [];
      for (let i = 0; i < a.length; i++) jobs.push(() => a[i]);
      return jobs.map((f) => f());
    },
  },
  {
    // 83
    name: "提前散会",
    category: 2,
    tag: "async forEach",
    description: "等待所有成员异步签到，再统计人数。",
    why: "forEach 不会等待异步回调返回的 Promise。",
    repair: "收集任务后用 Promise.all 等待。",
    cases: [
      ["A,B,C", "3"],
      ["甲", "1"],
    ],
    bug: async (x: string) => {
      let n = 0;
      x.split(",").forEach(async () => {
        await Promise.resolve();
        n++;
      });
      return n;
    },
    fix: async (x: string) => {
      let n = 0;
      await Promise.all(
        x.split(",").map(async () => {
          await Promise.resolve();
          n++;
        }),
      );
      return n;
    },
  },
  {
    // 84
    name: "承诺的数组",
    category: 2,
    tag: "async map",
    description: "把逗号分隔的数字异步翻倍。",
    why: "异步 map 返回一组 Promise，直接展示会看到对象描述。",
    repair: "等待数组中所有结果兑现。",
    cases: [
      ["2,4", "4,8"],
      ["1", "2"],
    ],
    bug: async (x: string) => x.split(",").map(async (v) => +v * 2),
    fix: async (x: string) =>
      await Promise.all(x.split(",").map(async (v) => +v * 2)),
  },
  {
    // 85
    name: "全军覆没",
    category: 2,
    tag: "Promise.all",
    description: "统计成功任务，输入 ok 或 err 列表。",
    why: "任意一个拒绝都会让聚合 Promise 拒绝，成功项无法从聚合结果获得。",
    repair: "用 allSettled 分别统计每个任务的状态。",
    cases: [
      ["ok,err,ok", "2"],
      ["ok", "1"],
    ],
    bug: async (x: string) =>
      (
        await Promise.all(
          x
            .split(",")
            .map((v) =>
              v === "err" ? Promise.reject(Error("失败")) : Promise.resolve(v),
            ),
        )
      ).length,
    fix: async (x: string) =>
      (
        await Promise.allSettled(
          x
            .split(",")
            .map((v) =>
              v === "err" ? Promise.reject(Error("失败")) : Promise.resolve(v),
            ),
        )
      ).filter((r) => r.status === "fulfilled").length,
  },
  {
    // 86
    name: "跑得快却输了",
    category: 2,
    tag: "Promise.race",
    description: "按完成顺序输入候选结果，err 表示失败，取首个成功项。",
    why: "race 会接受最先落定的结果，即使它是失败。",
    repair: "用 any 等待第一个成功兑现的结果。",
    cases: [
      ["err,B", "B"],
      ["A,B", "A"],
    ],
    bug: async (x: string) =>
      await Promise.race(
        x
          .split(",")
          .map((v) =>
            v === "err" ? Promise.reject(Error("失败")) : Promise.resolve(v),
          ),
      ),
    fix: async (x: string) =>
      await Promise.any(
        x
          .split(",")
          .map((v) =>
            v === "err" ? Promise.reject(Error("失败")) : Promise.resolve(v),
          ),
      ),
  },
  {
    // 87
    name: "失踪的返回值",
    category: 2,
    tag: "then 链",
    description: "把任务结果加上感叹号传给下一步。",
    why: "花括号形式的回调没有显式返回值，下一步收到 undefined。",
    repair: "把转换结果 return 给后续任务。",
    cases: [
      ["完成", "完成!"],
      ["ok", "ok!"],
    ],
    bug: async (x: string) =>
      await Promise.resolve(x).then((v) => {
        v + "!";
      }),
    fix: async (x: string) => await Promise.resolve(x).then((v) => v + "!"),
  },
  {
    // 88
    name: "逃跑的异常",
    category: 2,
    tag: "return await",
    description: "在 try 内返回拒绝的异步操作并尝试恢复。",
    why: "直接返回拒绝的 Promise 时，当前 try 已经退出。",
    repair: "在 try 内 await，让拒绝进入当前 catch。",
    cases: [
      ["离线", "恢复离线"],
      ["超时", "恢复超时"],
    ],
    bug: async (x: string) => {
      try {
        return Promise.reject(Error(x));
      } catch {
        return "恢复" + x;
      }
    },
    fix: async (x: string) => {
      try {
        return await Promise.reject(Error(x));
      } catch {
        return "恢复" + x;
      }
    },
  },
  {
    // 89
    name: "清理工抢话",
    category: 2,
    tag: "finally",
    description: "完成清理后保留原任务结果。",
    why: "finally 中的 return 会覆盖 try 的返回。",
    repair: "在 finally 里仅释放资源。",
    cases: [
      ["已保存", "已保存"],
      ["完成", "完成"],
    ],
    bug: async (x: string) => {
      try {
        return x;
      } finally {
        return "已清理";
      }
    },
    fix: async (x: string) => {
      const cache = new Set([x]);
      try {
        return x;
      } finally {
        cache.clear();
      }
    },
  },
  {
    // 90
    name: "漏算的点赞",
    category: 2,
    tag: "并发写入",
    description: "为每个名字并发增加一次点赞。",
    why: "多个任务在等待前都读到同一个值，再把各自计算的旧值写回。",
    repair: "在本例的单线程中，等待结束后再同步读改写。",
    cases: [
      ["甲,乙,丙", "3"],
      ["甲", "1"],
    ],
    bug: async (x: string) => {
      let n = 0;
      await Promise.all(
        x.split(",").map(async () => {
          const old = n;
          await Promise.resolve();
          n = old + 1;
        }),
      );
      return n;
    },
    fix: async (x: string) => {
      let n = 0;
      await Promise.all(
        x.split(",").map(async () => {
          await Promise.resolve();
          n++;
        }),
      );
      return n;
    },
  },
  {
    // 91
    name: "异步筛网漏水",
    category: 2,
    tag: "async filter",
    description: "异步判断哪些数字大于 2。",
    why: "filter 将 Promise 对象视为真值，即使内部最终为假。",
    repair: "先等待判定结果，再按相同下标过滤。",
    cases: [
      ["1,3,4", "3,4"],
      ["5", "5"],
    ],
    bug: async (x: string) => x.split(",").filter(async (v) => +v > 2),
    fix: async (x: string) => {
      const a = x.split(","),
        ok = await Promise.all(a.map(async (v) => +v > 2));
      return a.filter((_, i) => ok[i]);
    },
  },
  {
    // 92
    name: "连点三次只加一",
    category: 4,
    tag: "React 状态快照",
    description: "模拟从指定分数开始，同一批次加三次。",
    why: "同一次渲染读到的是同一份状态快照，替换操作重复写入旧值加一。",
    repair: "按顺序把前一次更新的结果传给更新函数。",
    cases: [
      ["0", "3"],
      ["5", "8"],
    ],
    bug: (x: string) => [1, 2, 3].reduce(() => +x + 1, +x),
    fix: (x: string) => [1, 2, 3].reduce((prev) => prev + 1, +x),
  },
  {
    // 93
    name: "按钮偷偷提交",
    category: 4,
    tag: "button type",
    description: "输入按钮文案，判断是否会默认提交表单（1 为会）。",
    why: "表单内的普通 button 默认会提交。",
    repair: "非提交操作应显式设置 type 为 button。",
    cases: [
      ["预览", "0"],
      ["取消", "0"],
    ],
    bug: (x: string) => {
      const f = document.createElement("form"),
        b = document.createElement("button");
      b.textContent = x;
      f.append(b);
      return Number(String(b.type) === "submit");
    },
    fix: (x: string) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = x;
      return Number(String(b.type) === "submit");
    },
  },
  {
    // 94
    name: "关不掉的禁用",
    category: 4,
    tag: "布尔属性",
    description: "输入 true 或 false 设置按钮禁用状态。",
    why: "HTML 布尔属性只关心是否存在，字符串 false 仍会启用禁用状态。",
    repair: "用 DOM 布尔属性设置状态。",
    cases: [
      ["false", "false"],
      ["true", "true"],
    ],
    bug: (x: string) => {
      const b = document.createElement("button");
      b.setAttribute("disabled", x);
      return b.disabled;
    },
    fix: (x: string) => {
      const b = document.createElement("button");
      b.disabled = x === "true";
      return b.disabled;
    },
  },
  {
    // 95
    name: "幽灵监听器",
    category: 4,
    tag: "removeEventListener",
    description: "解绑后发送一次事件，检查是否还有消息。",
    why: "新建箭头函数和注册时的函数不是同一引用。",
    repair: "保留回调引用，用相同引用解绑。",
    cases: [
      ["叮", "安静"],
      ["响铃", "安静"],
    ],
    bug: (x: string) => {
      const t = new EventTarget();
      let s = "安静";
      t.addEventListener("ping", () => (s = x));
      t.removeEventListener("ping", () => (s = x));
      t.dispatchEvent(new Event("ping"));
      return s;
    },
    fix: (x: string) => {
      const t = new EventTarget();
      let s = "安静";
      const fn = () => (s = x);
      t.addEventListener("ping", fn);
      t.removeEventListener("ping", fn);
      t.dispatchEvent(new Event("ping"));
      return s;
    },
  },
  {
    // 96
    name: "点击一次响两次",
    category: 4,
    tag: "事件冒泡",
    description: "点击内层按钮，外层不应收到消息。",
    why: "事件会从目标向祖先传播，触发两个监听器。",
    repair: "在独立内层操作处阻止冒泡。",
    cases: [
      ["收藏", "收藏"],
      ["删除", "删除"],
    ],
    bug: (x: string) => {
      const d = document.createElement("div"),
        b = document.createElement("button");
      d.append(b);
      let s = "";
      d.onclick = () => (s += "外层");
      b.onclick = () => (s += x);
      b.click();
      return s;
    },
    fix: (x: string) => {
      const d = document.createElement("div"),
        b = document.createElement("button");
      d.append(b);
      let s = "";
      d.onclick = () => (s += "外层");
      b.onclick = (e) => {
        e.stopPropagation();
        s += x;
      };
      b.click();
      return s;
    },
  },
  {
    // 97
    name: "点图标没反应",
    category: 4,
    tag: "currentTarget",
    description: "点击按钮内的图标，读取按钮名称。",
    why: "target 指向最深的点击目标，图标没有按钮名称。",
    repair: "在同步监听器中使用 currentTarget 读取绑定元素。",
    cases: [
      ["下载", "下载"],
      ["分享", "分享"],
    ],
    bug: (x: string) => {
      const b = document.createElement("button"),
        i = document.createElement("i");
      b.append(i);
      b.name = x;
      let s = "";
      b.onclick = (e) => (s = (e.target as HTMLButtonElement).name);
      i.click();
      return s;
    },
    fix: (x: string) => {
      const b = document.createElement("button"),
        i = document.createElement("i");
      b.append(i);
      b.name = x;
      let s = "";
      b.onclick = (e) => (s = (e.currentTarget as HTMLButtonElement).name);
      i.click();
      return s;
    },
  },
  {
    // 98
    name: "勾选框在撒谎",
    category: 4,
    tag: "checked",
    description: "输入 true 或 false 设置当前勾选值。",
    why: "checked 内容属性记录默认状态，用户修改后可能与当前值不同。",
    repair: "读取实时 checked 属性。",
    cases: [
      ["true", "true"],
      ["false", "false"],
    ],
    bug: (x: string) => {
      const b = document.createElement("input");
      b.type = "checkbox";
      b.checked = x === "true";
      return b.hasAttribute("checked");
    },
    fix: (x: string) => {
      const b = document.createElement("input");
      b.type = "checkbox";
      b.checked = x === "true";
      return b.checked;
    },
  },
  {
    // 99
    name: "键盘连发",
    category: 4,
    tag: "KeyboardEvent.repeat",
    description: "输入按键序列，down 为首击，repeat 为长按。",
    why: "按住按键会产生重复 keydown，单次操作被多次触发。",
    repair: "忽略带 repeat 标志的键盘事件。",
    cases: [
      ["down,repeat,repeat", "1"],
      ["down,down", "2"],
    ],
    bug: (x: string) => x.split(",").length,
    fix: (x: string) =>
      x
        .split(",")
        .map((v) => new KeyboardEvent("keydown", { repeat: v === "repeat" }))
        .filter((e) => !e.repeat).length,
  },
  {
    // 100
    name: "过时的输入框",
    category: 4,
    tag: "input.value",
    description: "把输入内容从旧值改成新值，再读回。",
    why: "value 内容属性保存初始值，实时编辑会修改 DOM 属性。",
    repair: "用输入元素的 value 读取当前内容。",
    cases: [
      ["新值", "新值"],
      ["Alice", "Alice"],
    ],
    bug: (x: string) => {
      const el = document.createElement("input");
      el.defaultValue = "旧值";
      el.value = x;
      return el.getAttribute("value");
    },
    fix: (x: string) => {
      const el = document.createElement("input");
      el.defaultValue = "旧值";
      el.value = x;
      return el.value;
    },
  },
  {
    // 101
    name: "飞错轨道的探测器",
    category: 8,
    tag: "火星气候轨道器",
    description: "输入磅力秒，换算为牛顿秒，保留三位小数。",
    why: "NASA 的任务报告指出英制与公制换算遗漏。本模型仅演示接口两端单位不一致。",
    repair: "在入口换算冲量并注明单位，每磅力秒约为 4.44822 牛顿秒。",
    cases: [
      ["10", "44.482"],
      ["1", "4.448"],
    ],
    bug: (x: string) => (+x).toFixed(3),
    fix: (x: string) => (+x * 4.44822161526).toFixed(3),
  },
  {
    // 102
    name: "千年虫",
    category: 8,
    tag: "Y2K",
    description: "存入四位年份后读回完整年份。",
    why: "只保留最后两位并固定补 19，会把 2000 读作 1900。",
    repair: "存储和传递完整年份。",
    cases: [
      ["2000", "2000"],
      ["1999", "1999"],
    ],
    bug: (x: string) => "19" + x.slice(-2),
    fix: (x: string) => x,
  },
  {
    // 103
    name: "电梯停在门外",
    category: 8,
    tag: "二分查找",
    description: "在已排序的 1,3,5,7 中搜索给定数字。",
    why: "闭区间相遇时还有一个候选，严格小于会漏查它。",
    repair: "闭区间循环条件要包含相等。",
    cases: [
      ["7", "true"],
      ["3", "true"],
    ],
    bug: (x: string) => {
      const a = [1, 3, 5, 7];
      let l = 0,
        r = a.length - 1;
      while (l < r) {
        const m = (l + r) >> 1;
        if (a[m] === +x) return true;
        if (a[m] < +x) l = m + 1;
        else r = m - 1;
      }
      return false;
    },
    fix: (x: string) => {
      const a = [1, 3, 5, 7];
      let l = 0,
        r = a.length - 1;
      while (l <= r) {
        const m = (l + r) >> 1;
        if (a[m] === +x) return true;
        if (a[m] < +x) l = m + 1;
        else r = m - 1;
      }
      return false;
    },
  },
  {
    // 104
    name: "背包重复领奖",
    category: 8,
    tag: "动态规划",
    description: "背包容量为 4，只有一件重 2 的物品，输入其价值。",
    why: "正序更新会读到本轮刚更新的状态，同一件物品能被装两遍。",
    repair: "零一背包按容量倒序更新，只读上一轮状态。",
    cases: [
      ["10", "10"],
      ["0", "0"],
    ],
    bug: (x: string) => {
      const d = [0, 0, 0, 0, 0];
      for (let i = 2; i <= 4; i++) d[i] = Math.max(d[i], d[i - 2] + +x);
      return d[4];
    },
    fix: (x: string) => {
      const d = [0, 0, 0, 0, 0];
      for (let i = 4; i >= 2; i--) d[i] = Math.max(d[i], d[i - 2] + +x);
      return d[4];
    },
  },
  {
    // 105
    name: "最高气温零度",
    category: 8,
    tag: "极值初始化",
    description: "从非空温度列表找最高值。",
    why: "用零作为最高值起点时，所有负数都会被忽略。",
    repair: "从负无穷开始比较，或使用第一条记录。",
    cases: [
      ["-8,-3,-5", "-3"],
      ["1,4", "4"],
    ],
    bug: (x: string) => Math.max(0, ...x.split(",").map(Number)),
    fix: (x: string) => Math.max(...x.split(",").map(Number)),
  },
  {
    // 106
    name: "最后一个窗口",
    category: 8,
    tag: "滑动窗口",
    description: "在数字列表中找和最大的相邻两项，返回和。",
    why: "最后一个合法起点是长度减二，循环上限漏掉了它。",
    repair: "用下一项存在作为继续条件。",
    cases: [
      ["1,2,8", "10"],
      ["9,2,1", "11"],
    ],
    bug: (x: string) => {
      const a = x.split(",").map(Number);
      let m = -Infinity;
      for (let i = 0; i < a.length - 2; i++) m = Math.max(m, a[i] + a[i + 1]);
      return m;
    },
    fix: (x: string) => {
      const a = x.split(",").map(Number);
      let m = -Infinity;
      for (let i = 0; i + 1 < a.length; i++) m = Math.max(m, a[i] + a[i + 1]);
      return m;
    },
  },
  {
    // 107
    name: "斐波那契错一位",
    category: 8,
    tag: "递推初值",
    description: "输入 0 到 70 的整数，求从 0 开始的第 n 项。",
    why: "两个初值都设为 1 会使序列整体前移。",
    repair: "按 F(0)=0 和 F(1)=1 初始化。",
    cases: [
      ["6", "8"],
      ["0", "0"],
    ],
    bug: (x: string) => {
      let a = 1,
        b = 1;
      for (let i = 0; i < Math.min(+x, 70); i++) [a, b] = [b, a + b];
      return a;
    },
    fix: (x: string) => {
      let a = 0,
        b = 1;
      for (let i = 0; i < Math.min(+x, 70); i++) [a, b] = [b, a + b];
      return a;
    },
  },
  {
    // 108
    name: "越界的卡片",
    category: 9,
    tag: "CSS box-sizing",
    description: "输入目标宽度 50 至 500 像素，测量加上内边距后的卡片。",
    why: "默认 content-box 的宽度不包含左右各 10 像素内边距。",
    repair: "使用 border-box 把内边距纳入宽度。",
    cases: [
      ["200", "200"],
      ["120", "120"],
    ],
    bug: (x: string) => measure(x, "padding:10px"),
    fix: (x: string) => measure(x, "padding:10px;box-sizing:border-box"),
  },
  {
    // 109
    name: "挤不动的列",
    category: 9,
    tag: "Flex min-width",
    description:
      "给 100 像素宽的弹性容器放入指定宽度的固定内容，测量外层子项。",
    why: "弹性子项默认的最小宽度可能由内容撑开。",
    repair: "允许子项缩到 0，并在内部处理溢出。",
    cases: [
      ["240", "100"],
      ["80", "80"],
    ],
    bug: (x: string) => measure(x, "", "flex"),
    fix: (x: string) => measure(x, "min-width:0;overflow:hidden", "flex"),
  },
  {
    // 110
    name: "不听话的行内盒",
    category: 9,
    tag: "display inline",
    description: "设置一个空 span 的宽度并读回。",
    why: "普通非替换行内元素不会按 width 属性设置宽度。",
    repair: "使用 inline-block 建立可调整大小的行内盒。",
    cases: [
      ["95", "95"],
      ["44", "44"],
    ],
    bug: (x: string) => measure(x, "display:inline"),
    fix: (x: string) => measure(x, "display:inline-block"),
  },
  {
    // 111
    name: "宽度丢了单位",
    category: 9,
    tag: "CSS 单位",
    description: "给宽 100 的父元素内的块设置像素宽度。",
    why: "非零长度没有单位时，浏览器丢弃这条声明，块会填满父级。",
    repair: "写入带 px 的合法长度。",
    cases: [
      ["75", "75"],
      ["100", "100"],
    ],
    bug: (x: string) => measure(x, "", "unit"),
    fix: (x: string) => measure(x, ""),
  },
  {
    // 112
    name: "透明的占位者",
    category: 9,
    tag: "visibility",
    description: "隐藏指定宽度的元素，并检查它是否还占空间。",
    why: "visibility 只隐藏绘制，布局盒仍在。",
    repair: "需要移出布局时使用 display:none。",
    cases: [
      ["120", "0"],
      ["40", "0"],
    ],
    bug: (x: string) => measure(x, "visibility:hidden"),
    fix: (x: string) => measure(x, "display:none"),
  },
  {
    // 113
    name: "变身后的尺寸",
    category: 9,
    tag: "transform",
    description: "对指定宽度的元素放大两倍，测量视觉宽度。",
    why: "offsetWidth 返回布局尺寸，没有计入变换。",
    repair: "用 getBoundingClientRect 读取变换后的矩形。",
    cases: [
      ["80", "160"],
      ["140", "280"],
    ],
    bug: (x: string) => measure(x, "transform:scale(2)"),
    fix: (x: string) => measure(x, "transform:scale(2)", "visual"),
  },
  {
    // 114
    name: "被压扁的头像",
    category: 9,
    tag: "flex-shrink",
    description: "在 100 像素宽的弹性容器中保持头像宽度不变。",
    why: "弹性子项默认允许收缩，空间不足时宽度会改变。",
    repair: "禁止固定尺寸头像收缩，并为剩余内容规划空间。",
    cases: [
      ["140", "140"],
      ["60", "60"],
    ],
    bug: (x: string) => measure(x, "", "shrink"),
    fix: (x: string) => measure(x, "flex-shrink:0", "shrink"),
  },
  {
    // 115
    name: "数不清的空行",
    category: 10,
    tag: "SQL COUNT",
    description: "统计 JSON 数组中的总行数，允许空值。",
    why: "COUNT(列) 跳过值为 NULL 的行。",
    repair: "需要全部行数时使用 COUNT(*)。",
    cases: [
      ["[1,null,2]", "3"],
      ["[1]", "1"],
    ],
    bug: (x: string) =>
      (JSON.parse(x) as unknown[]).filter((v) => v != null).length,
    fix: (x: string) => JSON.parse(x).length,
  },
  {
    // 116
    name: "黑名单里的空洞",
    category: 10,
    tag: "SQL NOT IN",
    description: "检查数字 3 是否不在黑名单，忽略空项。",
    why: "NOT IN 遇到 NULL 且没有匹配值时结果为未知，WHERE 不会选中该行。",
    repair: "改用相关 NOT EXISTS 比较实际命中的记录。",
    cases: [
      ["[1,null]", "true"],
      ["[3,4]", "false"],
    ],
    bug: (x: string) => {
      const a = JSON.parse(x);
      return !a.includes(null) && !a.includes(3);
    },
    fix: (x: string) => !JSON.parse(x).includes(3),
  },
  {
    // 117
    name: "无人下单的顾客",
    category: 10,
    tag: "SQL LEFT JOIN",
    description: "输入每位顾客的订单数，统计包括零订单在内的顾客数。",
    why: "把右表必有值的条件放在 WHERE，会剔除左连接生成的空行。",
    repair: "在 ON 中限定订单，再按顾客统计。",
    cases: [
      ["0,2,3", "3"],
      ["1,1", "2"],
    ],
    bug: (x: string) => x.split(",").filter((v) => +v > 0).length,
    fix: (x: string) => x.split(",").length,
  },
  {
    // 118
    name: "翻倍的营收",
    category: 10,
    tag: "SQL JOIN",
    description: "输入每张百元订单的明细条数，求订单总额。",
    why: "一对多连接复制了订单表上的金额，逐行相加造成重复计费。",
    repair: "先按订单主键汇总，每单金额只算一次。",
    cases: [
      ["2,3", "200"],
      ["1,1", "200"],
    ],
    bug: (x: string) => x.split(",").reduce((s, n) => s + 100 * Number(n), 0),
    fix: (x: string) => x.split(",").length * 100,
  },
  {
    // 119
    name: "没有销售的月份",
    category: 10,
    tag: "SQL SUM",
    description: "汇总 JSON 数字数组，空月份显示零。",
    why: "没有输入行时 SUM 返回 NULL。",
    repair: "用 COALESCE(SUM(amount), 0) 提供业务默认值。",
    cases: [
      ["[]", "0"],
      ["[1,4]", "5"],
    ],
    bug: (x: string) => {
      const a = JSON.parse(x) as number[];
      return a.length ? a.reduce((s, v) => s + v, 0) : null;
    },
    fix: (x: string) => (JSON.parse(x) as number[]).reduce((s, v) => s + v, 0),
  },
  {
    // 120
    name: "凭空消失的流水",
    category: 10,
    tag: "SQL UNION",
    description: "合并两店的交易金额，统计所有流水笔数。",
    why: "UNION 对投影后的整行去重，相同金额的不同交易可能合并。",
    repair: "需要保留全部记录时使用 UNION ALL。",
    cases: [
      ["20,30;20", "3"],
      ["10;15", "2"],
    ],
    bug: (x: string) => new Set(x.split(";").flatMap((v) => v.split(","))).size,
    fix: (x: string) => x.split(";").flatMap((v) => v.split(",")).length,
  },
  {
    // 121
    name: "排不到的第一页",
    category: 10,
    tag: "SQL OFFSET",
    description: "每页 10 行，输入从 1 开始的页码，求跳过行数。",
    why: "直接用页码乘以页大小，跳过了第一页。",
    repair: "先把页码转换成从零开始的索引。",
    cases: [
      ["1", "0"],
      ["3", "20"],
    ],
    bug: (x: string) => +x * 10,
    fix: (x: string) => (+x - 1) * 10,
  },
  {
    // 122
    name: "自带历史的购物篮",
    category: 11,
    tag: "Python 可变默认参数",
    description: "每次调用添加一种商品，查看最后一只新篮子。",
    why: "Python 函数的默认列表在定义时创建，多次调用共享同一个对象。",
    repair: "用 None 表示未传列表，在调用时新建列表。",
    cases: [
      ["茶,咖啡", "咖啡"],
      ["水", "水"],
    ],
    bug: (x: string) => {
      const shared: string[] = [];
      return x
        .split(",")
        .map((v) => {
          shared.push(v);
          return shared;
        })
        .at(-1);
    },
    fix: (x: string) =>
      x
        .split(",")
        .map((v) => [v])
        .at(-1),
  },
  {
    // 123
    name: "结尾少了一对",
    category: 11,
    tag: "Python zip",
    description: "配对两列逗号分隔的数据，长度不同时报告错误。",
    why: "普通 zip 在最短输入耗尽时停止，剩余数据被静默丢弃。",
    repair: "Python 3.10 起可用 strict=True 要求等长。",
    cases: [
      ["a,b;1", "长度不符"],
      ["a,b;1,2", "2"],
    ],
    bug: (x: string) =>
      Math.min(...x.split(";").map((s) => s.split(",").length)),
    fix: (x: string) => {
      const [a, b] = x.split(";").map((s) => s.split(",").length);
      return a === b ? a : "长度不符";
    },
  },
  {
    // 124
    name: "文件名被削短",
    category: 11,
    tag: "Python rstrip",
    description: "只删除文件名末尾的 .txt。",
    why: "rstrip 把参数当作字符集合，会继续删除名字末尾的 t 和 x。",
    repair: "使用 removesuffix 匹配完整后缀。",
    cases: [
      ["text.txt", "text"],
      ["abc.txt", "abc"],
    ],
    bug: (x: string) => x.replace(/[.txt]+$/, ""),
    fix: (x: string) => x.replace(/\\.txt$/, ""),
  },
  {
    // 125
    name: "排完序只剩空",
    category: 11,
    tag: "Python list.sort",
    description: "获取升序排列的整数列表。",
    why: "list.sort 原地排序，返回 None。把返回值赋给变量会丢掉结果引用。",
    repair: "用 sorted 返回新列表，或先原地排序再读取原列表。",
    cases: [
      ["3,1,2", "1,2,3"],
      ["8,2", "2,8"],
    ],
    bug: (x: string) => {
      const a = x.split(",").map(Number);
      a.sort((a, b) => a - b);
      return "None";
    },
    fix: (x: string) =>
      x
        .split(",")
        .map(Number)
        .sort((a, b) => a - b),
  },
  {
    // 126
    name: "陌生的同名字符串",
    category: 11,
    tag: "Java String",
    description: "比较两个独立创建的字符串内容。",
    why: "Java 中引用类型的双等号比较是否为同一对象。",
    repair: "使用 equals 比较字符串内容，需要处理空值时可以用 Objects.equals。",
    cases: [
      ["猫,猫", "true"],
      ["猫,狗", "false"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(",").map((s) => new String(s));
      return a === b;
    },
    fix: (x: string) => {
      const [a, b] = x.split(",");
      return a === b;
    },
  },
  {
    // 127
    name: "不够一半就归零",
    category: 11,
    tag: "Java 整数除法",
    description: "输入两个逗号分隔的整数，求精确到小数的商。",
    why: "两个 int 相除先截断，即使接收变量是 double 也无法恢复精度。",
    repair: "在除法之前把操作数转为 double。",
    cases: [
      ["1,2", "0.5"],
      ["6,3", "2"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(",").map(Number);
      return Math.trunc(a / b);
    },
    fix: (x: string) => {
      const [a, b] = x.split(",").map(Number);
      return a / b;
    },
  },
  {
    // 128
    name: "永不为负的库存",
    category: 11,
    tag: "C 无符号回绕",
    description: "用 8 位无符号数存储库存，卖出 1 件后最低为零。",
    why: "零减一再转换成 uint8_t 会绕回 255。",
    repair: "先判断库存是否足够，再扣减。",
    cases: [
      ["0", "0"],
      ["5", "4"],
    ],
    bug: (x: string) => new Uint8Array([+x - 1])[0],
    fix: (x: string) => (+x > 0 ? +x - 1 : 0),
  },
];
function measure(x: string, style: string, mode = "") {
  const width = Number(x);
  if (!Number.isFinite(width) || width < 0 || width > 10000)
    throw Error("请输入 0 到 10000 的宽度");
  const host = document.createElement("div"),
    box = document.createElement("span");
  host.style.cssText =
    "position:fixed;visibility:hidden;left:-20000px;width:100px;display:" +
    (mode === "flex" || mode === "shrink" ? "flex" : "block");
  box.style.cssText = "display:block;box-sizing:content-box;" + style;
  const target = mode === "flex" ? document.createElement("div") : box;
  if (target !== box) box.append(target);
  target.style.width = String(width) + (mode === "unit" ? "" : "px");
  host.append(box);
  document.body.append(host);
  try {
    return mode === "visual"
      ? box.getBoundingClientRect().width
      : box.offsetWidth;
  } finally {
    host.remove();
  }
}
`,Vh=Xh.split(/^    bug: /m).slice(1).map(i=>i.split(/^  \},/m)[0].trim().replace(/,$/,"").split(/,\r?\n    fix: /));async function Eg(i,f){try{return String(await i(f))}catch(g){return g instanceof Error?g.name+" · "+g.message:String(g)}}const mu=i=>i.trim()?i:JSON.stringify(i);function Jh({i,tab:f}){const g=td[i-7],[s,M]=ft.useState(g.cases[0][0]),[w,Y]=ft.useState([]),[et,$]=ft.useState([]),[N,_]=ft.useState(0),E=L=>Promise.all([Eg(g.bug,L),Eg(g.fix,L)]);if(f===2)return p.jsxs(p.Fragment,{children:[Tg[i+1]&&p.jsx("p",{children:"以下是原语言示例，试玩与断言使用本地 TypeScript 模型。"}),(Tg[i+1]??Vh[i-7]).map((L,T)=>p.jsxs("div",{children:[p.jsx("b",{children:T?"修复版本":"Bug 版本"}),p.jsx("pre",{children:L.trim().replace(/\n    /g,`
`)})]},T))]});if(f===4)return p.jsxs(p.Fragment,{children:[p.jsx("p",{children:"同一组输入分别运行两个版本。首个用例用来触发 Bug。"}),p.jsx("button",{className:"cta",onClick:async()=>{$(await Promise.all(g.cases.map(([L])=>E(L)))),_(N+1)},children:"运行测试"}),N>0&&p.jsxs("p",{children:["第 ",N," 轮 · 修复通过"," ",et.filter((L,T)=>L[1]===g.cases[T][1]).length," /"," ",et.length]}),et.map((L,T)=>p.jsxs("div",{className:"case",children:["输入 ",JSON.stringify(g.cases[T][0])," → 预期 ",mu(g.cases[T][1]),L.map((D,R)=>p.jsxs("div",{className:D===g.cases[T][1]?"pass":"fail",children:[R?"修复版本":"Bug 版本"," ·"," ",D===g.cases[T][1]?"通过":"失败","　",mu(D)]},R))]},T))]});function A(L){M(L),Y([])}return p.jsxs(p.Fragment,{children:[p.jsxs("div",{className:"row",children:[p.jsx("strong",{children:g.description}),p.jsx("button",{className:"reset",onClick:()=>A(g.cases[0][0]),children:"重置"})]}),p.jsxs("div",{className:"demo",children:[p.jsx("div",{className:"row",children:g.cases.map(([L],T)=>p.jsxs("button",{"aria-pressed":L===s,onClick:()=>A(L),children:[T?"样例二":"触发样例"," · ",mu(L)]},T))}),p.jsxs("form",{className:"row",onSubmit:async L=>{L.preventDefault(),Y(await E(s))},children:[p.jsx("input",{"aria-label":"实验输入",maxLength:256,value:s,onChange:L=>A(L.target.value)}),p.jsx("button",{className:"cta",children:"运行实验"})]}),g.category===9&&w.length>0&&w.every(L=>Number.isFinite(+L))&&p.jsx("div",{className:"ruler",children:w.map((L,T)=>p.jsxs("div",{children:[T?"修复":"Bug"," · ",L," px",p.jsx("div",{style:{height:12,background:T?"#31b078":"#ee5245",width:+L/Math.max(1,...w.map(Number))*100+"%"}})]},T))}),w.length>0&&p.jsxs(p.Fragment,{children:[p.jsx("output",{"aria-live":"polite",children:mu(w[f])}),p.jsx("p",{className:"comparison",children:w[0]===w[1]?"两个版本结果相同":(f?"Bug 版本":"修复版本")+" → "+mu(w[1-f])})]})]}),p.jsxs("p",{className:"hint",children:[ed(i)?"简化模拟":"浏览器实测"," · 可修改输入，切换版本时保留本次结果。"]})]})}const vn="https://developer.mozilla.org/en-US/docs/Web/",El=vn+"JavaScript/Reference/Global_Objects/",Sa={4:["Paseo · 输入法选词误发送 #312","https://github.com/getpaseo/paseo/issues/312"],24:["MDN · Array",El+"Array"],25:["MDN · map 与 parseInt",El+"Array/map"],50:["MDN · RegExp.test",El+"RegExp/test"],58:["Microsoft · Excel 的 1900 年兼容问题","https://learn.microsoft.com/en-us/office/troubleshoot/excel/wrongly-assumes-1900-is-leap-year"],59:["MDN · 月份索引",El+"Date/getMonth"],75:["MDN · fetch",vn+"API/Window/fetch"],82:["MDN · 闭包",vn+"JavaScript/Guide/Closures"],85:["MDN · Promise.allSettled",El+"Promise/allSettled"],92:["React · 状态快照与更新队列","https://react.dev/learn/adding-interactivity"],101:["NASA JPL · Mars Climate Orbiter","https://www.jpl.nasa.gov/missions/mars-climate-orbiter/"]};for(const i of[39,40,41])Sa[i]=["MDN · JSON.stringify",El+"JSON/stringify"];for(const i of[42,43,44])Sa[i]=["MDN · Intl.Segmenter",El+"Intl/Segmenter"];for(const i of[70,71,72])Sa[i]=["MDN · URLSearchParams",vn+"API/URLSearchParams"];Sa[108]=["MDN · box-sizing",vn+"CSS/Reference/Properties/box-sizing"];Sa[109]=["MDN · min-width",vn+"CSS/Reference/Properties/min-width"];Sa[116]=["PostgreSQL · NOT IN","https://www.postgresql.org/docs/18/functions-subquery.html"];Sa[122]=["Python · 可变默认值","https://docs.python.org/3/faq/programming.html"];Sa[126]=["Java · 引用相等","https://docs.oracle.com/javase/specs/jls/se26/jls26.pdf#page=717"];const Wa=[{bug:(i,f)=>i+f,fix:(i,f)=>(Math.round(i*100)+Math.round(f*100))/100},{bug:i=>!0,fix:i=>!i},{bug:(i,f)=>{const g=Date.parse(i);return new Date(g+f*36e5).toISOString().slice(0,10)},fix:(i,f)=>i},{bug:(i,f)=>i==="Enter",fix:(i,f)=>i==="Enter"&&!f},{bug:i=>i?"已完成":"加载中…",fix:i=>i?"已完成":"加载失败，请重试"},{bug:(i,f)=>!0,fix:(i,f)=>i===f},{bug:i=>String(Number(i)),fix:i=>i}],Zh=`export const exhibits = [
  {
    bug: (a: number, b: number) => a + b,
    fix: (a: number, b: number) =>
      (Math.round(a * 100) + Math.round(b * 100)) / 100,
  },
  {
    bug: (pending: boolean) => true,
    fix: (pending: boolean) => !pending,
  },
  {
    bug: (birthday: string, offset: number) => {
      const midnight = Date.parse(birthday)
      return new Date(midnight + offset * 3600000)
        .toISOString().slice(0, 10)
    },
    fix: (birthday: string, offset: number) => birthday,
  },
  {
    bug: (key: string, composing: boolean) => key === 'Enter',
    fix: (key: string, composing: boolean) =>
      key === 'Enter' && !composing,
  },
  {
    bug: (success: boolean) => success ? '已完成' : '加载中…',
    fix: (success: boolean) => success ? '已完成' : '加载失败，请重试',
  },
  {
    bug: (responseId: number, latestId: number) => true,
    fix: (responseId: number, latestId: number) =>
      responseId === latestId,
  },
  {
    bug: (id: string) => String(Number(id)),
    fix: (id: string) => id,
  },
] as const\r
`;function Kh({i,fixed:f}){const g=f?"fix":"bug",[s,M]=ft.useState(["","","2000-01-01","","","","123456789012345678"][i]),[w,Y]=ft.useState(""),[et,$]=ft.useState(!1),[N,_]=ft.useState([]),E=ft.useRef(!1),A=ft.useRef(0),L=ft.useRef([]);function T(K,Ut){L.current.push(window.setTimeout(Ut,K))}ft.useEffect(()=>()=>L.current.forEach(clearTimeout),[]);function D(){if(!Wa[1][g](et))return;$(!0);const K=++A.current;_(Ut=>[...Ut,"模拟订单 #00"+K]),T(1e3,()=>$(!1))}function R(K,Ut,Bt){return Bt.trim()&&Wa[3][g](K,Ut)?(_(ue=>[...ue,"已发送："+Bt]),M(""),!0):!1}function J(K){Y("加载中…"),$(!0),T(700,()=>{Y(Wa[4][g](K)),$(!1)})}function it(K,Ut=K.length===1?1400:250){M(K);const Bt=++A.current;if(!K){Y("");return}Y("搜索中…"),T(Ut,()=>{_(ue=>[...ue,"#"+Bt+" 「"+K+"」返回 · "+Ut+" ms"]),Wa[5][g](Bt,A.current)&&Y("搜索结果："+K)})}const[B,tt]=ft.useState("0.1"),[xt,Ht]=ft.useState("0.2"),[Z,nt]=ft.useState(8),ne=(K,Ut,Bt)=>p.jsx("input",{"aria-label":Bt,className:"amount",inputMode:"decimal",value:K,onChange:ue=>{/^\d{0,6}(\.\d{0,2})?$/.test(ue.target.value)&&(Ut(ue.target.value),Y(""))}});return p.jsxs("div",{className:"demo",children:[[p.jsxs(p.Fragment,{children:[p.jsx("p",{children:"输入两笔金额（元），点击计算。"}),p.jsxs("div",{className:"row",children:[ne(B,tt,"第一笔")," + ",ne(xt,Ht,"第二笔"),p.jsx("button",{className:"cta",disabled:!B||!xt||isNaN(+B+ +xt),onClick:()=>Y(String(Wa[0][g](+B,+xt))),children:"计算"})]})]}),p.jsxs(p.Fragment,{children:[p.jsx("p",{children:"在一秒内双击付款。这里只生成虚构订单。"}),p.jsx("button",{className:"cta",disabled:et&&f,onClick:D,children:"模拟付款 ¥ 9.90"}),p.jsxs("p",{children:["订单数量：",N.length," ",et?"· 处理中…":""]})]}),p.jsxs(p.Fragment,{children:[p.jsx("p",{children:"选择生日，再切换到 UTC−8。"}),p.jsxs("div",{className:"row",children:[p.jsx("input",{type:"date","aria-label":"生日",value:s,onChange:K=>M(K.target.value)}),p.jsx("select",{"aria-label":"模拟时区",value:Z,onChange:K=>nt(+K.target.value),children:[8,0,-8].map(K=>p.jsxs("option",{value:K,children:["UTC",K>0?"+":"",K]},K))})]}),p.jsxs("output",{children:["显示生日：",i===2&&s&&Wa[2][g](s,Z)]})]}),p.jsxs(p.Fragment,{children:[p.jsx("p",{children:"用拼音输入并按回车选词，或点击按钮模拟选词。普通回车发送。"}),p.jsxs("div",{className:"row",children:[p.jsx("input",{"aria-label":"消息",placeholder:"输入消息",value:s,onChange:K=>M(K.target.value),onCompositionStart:()=>E.current=!0,onCompositionEnd:()=>E.current=!1,onKeyDown:K=>R(K.key,K.nativeEvent.isComposing||E.current,K.currentTarget.value)}),p.jsx("button",{className:"cta",onClick:()=>{R("Enter",!0,"nihao")||M("你好")},children:"模拟 nihao + 回车"})]}),p.jsxs("p",{children:["已发送 ",N.length," 条"]})]}),p.jsxs(p.Fragment,{children:[p.jsx("p",{children:"模拟请求失败，观察 700 毫秒后界面是否退出加载。"}),p.jsxs("div",{className:"row",children:[p.jsx("button",{className:"cta",disabled:et||w==="加载中…",onClick:()=>J(!1),children:"模拟请求失败"}),p.jsx("button",{disabled:et||w==="加载中…",onClick:()=>J(!0),children:"重试成功请求"})]}),!et&&w==="加载中…"&&p.jsx("p",{children:"网络日志：请求已失败（500）"})]}),p.jsxs(p.Fragment,{children:[p.jsx("p",{children:"快速输入两个字符。单字请求慢，后续请求快。"}),p.jsxs("div",{className:"row",children:[p.jsx("input",{"aria-label":"关键词",placeholder:"搜索关键词",value:s,onChange:K=>it(K.target.value)}),p.jsx("button",{className:"cta",onClick:()=>{it("猫"),T(100,()=>it("猫咪"))},children:"模拟连续搜索"})]})]}),p.jsxs(p.Fragment,{children:[p.jsx("p",{children:"使用虚构的长 ID，观察存储后的尾数。请勿填写真实证件号。"}),p.jsxs("div",{className:"row",children:[p.jsx("input",{"aria-label":"虚构 ID",value:s,inputMode:"numeric",onChange:K=>{/^\d{0,24}$/.test(K.target.value)&&(M(K.target.value),Y(""))}}),p.jsx("button",{className:"cta",disabled:!s,onClick:()=>Y(Wa[6][g](s)),children:"存储 ID"})]})]})][i],w&&p.jsxs("output",{"aria-live":"polite",children:[w==="加载中…"&&p.jsx(Dh,{className:"spin"}),w]}),N.map((K,Ut)=>p.jsx("p",{children:K},Ut))]})}const Hf=["Bug 版本","修复版本","源代码对比","原理讲解","自动化测试"];function kh({i,items:f,close:g}){const s=ft.useRef(null);ft.useEffect(()=>(s.current?.showModal(),()=>s.current?.close()),[]);const[M,w]=ft.useState(0),[Y,et]=ft.useState(0),[$,,N,_,E,A,L]=xa[i],T=f.includes(i)?f:xa.map((it,B)=>B),D=T.indexOf(i),R=Sa[i+1],J=i>=7?[]:Zh.split(/\r?\n  \{\r?\n/)[i+1].split(/\r?\n  \},/)[0].trim().split(/,\r?\n    fix: /);return p.jsx("dialog",{"aria-label":$,ref:s,onCancel:g,onClick:it=>{it.target===s.current&&g()},children:p.jsxs("article",{children:[p.jsxs("div",{className:"labhead bg"+i%7,children:[p.jsx(Ji,{id:i+1}),p.jsxs("div",{children:[p.jsxs("small",{children:["NO. ",qf(i)," / ",_," ·"," ",ed(i)?"简化模拟":"浏览器实测"]}),p.jsx("h2",{children:$})]}),p.jsx("button",{className:"icon","aria-label":"关闭",onClick:g,children:p.jsx(Pg,{})})]}),p.jsx("div",{className:"tabs",children:[Sh,Qh,Dg,bh,zh].map((it,B)=>p.jsxs("button",{"aria-pressed":M===B,onClick:()=>{w(B),et(0)},children:[p.jsx(it,{}),Hf[B]]},B))}),p.jsx("section",{children:i>=7&&M!==3?p.jsx(Jh,{i,tab:M}):M<2?p.jsxs(p.Fragment,{children:[p.jsxs("div",{className:"row",children:[p.jsx("strong",{children:N}),p.jsxs("button",{className:"reset",onClick:()=>et(Y+1),children:[p.jsx(jh,{}),"重置"]})]}),p.jsx(Kh,{i,fixed:M===1},M+"-"+Y)]}):M===2?J.map((it,B)=>p.jsxs("div",{children:[p.jsx("b",{children:Hf[B]}),p.jsx("pre",{children:it.replace(/^bug: /,"").replace(/,$/,"").replaceAll(`
      `,`
  `)})]},B)):M===3?p.jsxs(p.Fragment,{children:[p.jsx("b",{children:"为什么会出错？"}),p.jsx("p",{children:E}),p.jsx("b",{children:"如何修复？"}),p.jsx("p",{children:A}),R&&p.jsxs("a",{target:"_blank",rel:"noopener noreferrer",href:R[1],children:["延伸阅读 · ",R[0]," ↗"]})]}):p.jsxs(p.Fragment,{children:[p.jsx("p",{children:"对两个版本运行相同的断言，检查是否符合预期。"}),p.jsx("button",{className:"cta",onClick:()=>et(Y+1),children:"运行测试"}),Y>0&&p.jsxs("div",{children:[p.jsxs("p",{children:["第 ",Y," 轮 · ",L.length," 组用例"]}),L.map(([it,B],tt)=>p.jsxs("div",{className:"case",children:["输入 ",JSON.stringify(it)," → 预期"," ",JSON.stringify(B),["bug","fix"].map((xt,Ht)=>{const Z=Reflect.apply(Wa[i][xt],null,it),nt=Object.is(Z,B);return p.jsxs("div",{className:nt?"pass":"fail",children:[Hf[Ht]," · ",nt?"通过":"失败",JSON.stringify(Z)]},xt)})]},tt))]},Y)]})}),T.length>1&&p.jsxs("div",{className:"pager",children:[p.jsx("button",{onClick:()=>location.replace("#bug-"+(T[(D+T.length-1)%T.length]+1)),children:"← 上一件"}),p.jsxs("span",{children:[D+1," / ",T.length]}),p.jsx("button",{onClick:()=>location.replace("#bug-"+(T[(D+1)%T.length]+1)),children:"下一件 →"})]})]})})}const Ng=()=>xa.findIndex((i,f)=>location.hash==="#bug-"+(f+1));function Fh(){const[i,f]=ft.useState(Ng),[g,s]=ft.useState(localStorage.theme==="dark"),[M,w]=ft.useState(()=>JSON.parse(localStorage.bugs||"[]")),[Y,et]=ft.useState(!1),[$,N]=ft.useState(0),[_,E]=ft.useState(""),[A,L]=ft.useState(!1),T=ft.useRef(null);ft.useEffect(()=>{function B(){f(Ng())}function tt(xt){(xt.metaKey||xt.ctrlKey)&&xt.key==="k"&&(xt.preventDefault(),T.current?.focus())}window.addEventListener("hashchange",B),window.addEventListener("keydown",tt)},[]);function D(){et(!1),E(""),N(0)}function R(B){location.hash="bug-"+(B+1)}const J=xa.map((B,tt)=>tt).filter(B=>(!Y||M.includes(B))&&(!$||$===xa[B][1])&&[...xa[B].slice(0,4),jf[xa[B][1]],qf(B),"#bug-"+(B+1)].join(" ").toLowerCase().includes(_.trim().toLowerCase())),it=B=>xa.filter((tt,xt)=>(!B||tt[1]===B)&&(!Y||M.includes(xt))).length;return p.jsxs("div",{className:g?"dark app":"app",children:[p.jsx("header",{children:p.jsxs("nav",{children:[p.jsxs("button",{className:"brand",onClick:D,children:[p.jsx(Ji,{id:-1}),"BugMuseum"]}),p.jsxs("label",{children:[p.jsx(Bh,{}),p.jsx("input",{ref:T,type:"search","aria-label":"搜索展品",placeholder:"搜索展品...",value:_,onChange:B=>E(B.target.value)}),!_&&p.jsx("kbd",{children:"Ctrl K"})]}),p.jsxs("button",{className:"saved","aria-pressed":Y,onClick:()=>{D(),et(!Y)},children:[p.jsx(Sg,{fill:Y?"currentColor":"none"}),p.jsx("span",{children:"我的收藏"}),M.length>0&&M.length]}),p.jsx("button",{className:"icon","aria-label":"切换主题",onClick:()=>{localStorage.theme=g?"light":"dark",s(!g)},children:g?p.jsx(Lh,{}):p.jsx(wh,{})})]})}),p.jsxs("main",{children:[p.jsxs("div",{className:"hero",children:[p.jsxs("div",{children:[p.jsxs("h1",{children:["互联网 ",p.jsx("em",{children:"Bug"})," 博物馆"]}),p.jsx("p",{children:"一个你可以亲手把程序搞崩的博物馆。"}),p.jsxs("button",{className:"cta",disabled:!J.length,onClick:()=>R(J[Math.floor(Math.random()*J.length)]),children:[p.jsx(Oh,{}),"随机体验"]})]}),p.jsx(Ji,{id:0})]}),p.jsxs("div",{className:"toolbar",children:[p.jsx("select",{"aria-label":"分类",className:"mobileFilter",value:$,onChange:B=>N(+B.target.value),children:jf.map((B,tt)=>p.jsxs("option",{value:tt,children:[tt===0&&Y?"我的收藏":B,"(",it(tt),")"]},tt))}),p.jsx("div",{className:"filters",children:[Ah,Nh,Yh,Th,Rh,xh,_h,Mh,Eh,Hh,qh,Dg].map((B,tt)=>p.jsxs("button",{"aria-pressed":$===tt,onClick:()=>N(tt),children:[p.jsx(B,{}),tt===0&&Y?"我的收藏":jf[tt],p.jsx("small",{children:it(tt)})]},tt))}),p.jsx("div",{className:"switch",children:[Ch,Uh].map((B,tt)=>p.jsx("button",{"aria-label":tt?"列表视图":"网格视图","aria-pressed":A===!!tt,onClick:()=>L(!!tt),children:p.jsx(B,{})},tt))})]}),(_||Y||$!==0)&&p.jsxs("div",{className:"results",children:["找到 ",J.length," 件展品 ",p.jsx("button",{onClick:D,children:"清除筛选"})]}),p.jsx("div",{className:A?"grid list":"grid",children:J.map(B=>{const[tt,,xt,Ht]=xa[B],Z=M.includes(B);return p.jsxs("div",{className:"card",children:[p.jsxs("button",{className:"entry",onClick:()=>R(B),children:[p.jsxs("div",{className:"cover bg"+B%7,children:[p.jsxs("small",{children:["NO. ",qf(B)]}),p.jsx(Ji,{id:B+1})]}),p.jsxs("div",{className:"copy",children:[p.jsxs("h2",{children:[tt,p.jsx(ph,{})]}),p.jsx("p",{children:xt}),p.jsx("span",{children:Ht})]})]}),p.jsx("button",{"aria-label":(Z?"取消收藏":"收藏")+tt,"aria-pressed":Z,className:"mark icon",onClick:()=>{let nt=Z?M.filter(ne=>ne!==B):[...M,B];w(nt),localStorage.bugs=JSON.stringify(nt)},children:p.jsx(Sg,{fill:Z?"currentColor":"none"})})]},B)})}),!J.length&&p.jsxs("div",{className:"empty",children:[p.jsx("p",{children:Y&&!M.length?"还没有收藏，点击展品右上角的书签即可收藏。":"没有找到匹配的展品"}),p.jsxs("button",{onClick:D,children:[p.jsx(Pg,{}),"清除筛选"]})]}),p.jsx("footer",{children:"BugMuseum　 /　 A museum of bugs you can actually play with."})]}),i>=0&&p.jsx(kh,{items:J,i,close:()=>{history.replaceState(null,"",location.pathname+location.search),f(-1)}},i)]})}ch.createRoot(document.getElementById("root")).render(p.jsx(Fh,{}));
