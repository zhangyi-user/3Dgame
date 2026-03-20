var Bd=Object.defineProperty;var zd=(n,t,e)=>t in n?Bd(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Kt=(n,t,e)=>zd(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ja(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const oe={},ms=[],An=()=>{},ku=()=>!1,lo=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),$a=n=>n.startsWith("onUpdate:"),Te=Object.assign,Ka=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},Hd=Object.prototype.hasOwnProperty,Qt=(n,t)=>Hd.call(n,t),Bt=Array.isArray,gs=n=>er(n)==="[object Map]",Wu=n=>er(n)==="[object Set]",Rl=n=>er(n)==="[object Date]",Gt=n=>typeof n=="function",ve=n=>typeof n=="string",wn=n=>typeof n=="symbol",se=n=>n!==null&&typeof n=="object",Xu=n=>(se(n)||Gt(n))&&Gt(n.then)&&Gt(n.catch),qu=Object.prototype.toString,er=n=>qu.call(n),Gd=n=>er(n).slice(8,-1),Yu=n=>er(n)==="[object Object]",Za=n=>ve(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Vs=ja(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),co=n=>{const t=Object.create(null);return e=>t[e]||(t[e]=n(e))},Vd=/-\w/g,pn=co(n=>n.replace(Vd,t=>t.slice(1).toUpperCase())),kd=/\B([A-Z])/g,Fi=co(n=>n.replace(kd,"-$1").toLowerCase()),ju=co(n=>n.charAt(0).toUpperCase()+n.slice(1)),Po=co(n=>n?`on${ju(n)}`:""),bn=(n,t)=>!Object.is(n,t),Hr=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},$u=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},Ja=n=>{const t=parseFloat(n);return isNaN(t)?n:t};let Cl;const uo=()=>Cl||(Cl=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ho(n){if(Bt(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=ve(i)?Yd(i):ho(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(ve(n)||se(n))return n}const Wd=/;(?![^(]*\))/g,Xd=/:([^]+)/,qd=/\/\*[^]*?\*\//g;function Yd(n){const t={};return n.replace(qd,"").split(Wd).forEach(e=>{if(e){const i=e.split(Xd);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function sn(n){let t="";if(ve(n))t=n;else if(Bt(n))for(let e=0;e<n.length;e++){const i=sn(n[e]);i&&(t+=i+" ")}else if(se(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const jd="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",$d=ja(jd);function Ku(n){return!!n||n===""}function Kd(n,t){if(n.length!==t.length)return!1;let e=!0;for(let i=0;e&&i<n.length;i++)e=Qa(n[i],t[i]);return e}function Qa(n,t){if(n===t)return!0;let e=Rl(n),i=Rl(t);if(e||i)return e&&i?n.getTime()===t.getTime():!1;if(e=wn(n),i=wn(t),e||i)return n===t;if(e=Bt(n),i=Bt(t),e||i)return e&&i?Kd(n,t):!1;if(e=se(n),i=se(t),e||i){if(!e||!i)return!1;const s=Object.keys(n).length,r=Object.keys(t).length;if(s!==r)return!1;for(const a in n){const o=n.hasOwnProperty(a),l=t.hasOwnProperty(a);if(o&&!l||!o&&l||!Qa(n[a],t[a]))return!1}}return String(n)===String(t)}const Zu=n=>!!(n&&n.__v_isRef===!0),Ve=n=>ve(n)?n:n==null?"":Bt(n)||se(n)&&(n.toString===qu||!Gt(n.toString))?Zu(n)?Ve(n.value):JSON.stringify(n,Ju,2):String(n),Ju=(n,t)=>Zu(t)?Ju(n,t.value):gs(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[Lo(i,r)+" =>"]=s,e),{})}:Wu(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Lo(e))}:wn(t)?Lo(t):se(t)&&!Bt(t)&&!Yu(t)?String(t):t,Lo=(n,t="")=>{var e;return wn(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};/**
* @vue/reactivity v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let We;class Zd{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=We,!t&&We&&(this.index=(We.scopes||(We.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes)for(t=0,e=this.scopes.length;t<e;t++)this.scopes[t].pause();for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes)for(t=0,e=this.scopes.length;t<e;t++)this.scopes[t].resume();for(t=0,e=this.effects.length;t<e;t++)this.effects[t].resume()}}run(t){if(this._active){const e=We;try{return We=this,t()}finally{We=e}}}on(){++this._on===1&&(this.prevScope=We,We=this)}off(){this._on>0&&--this._on===0&&(We=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){for(e=0,i=this.scopes.length;e<i;e++)this.scopes[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Jd(){return We}let ae;const Do=new WeakSet;class Qu{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,We&&We.active&&We.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Do.has(this)&&(Do.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||eh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Pl(this),nh(this);const t=ae,e=mn;ae=this,mn=!0;try{return this.fn()}finally{ih(this),ae=t,mn=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)nl(t);this.deps=this.depsTail=void 0,Pl(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Do.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ba(this)&&this.run()}get dirty(){return ba(this)}}let th=0,ks,Ws;function eh(n,t=!1){if(n.flags|=8,t){n.next=Ws,Ws=n;return}n.next=ks,ks=n}function tl(){th++}function el(){if(--th>0)return;if(Ws){let t=Ws;for(Ws=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;ks;){let t=ks;for(ks=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function nh(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ih(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),nl(i),Qd(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function ba(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(sh(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function sh(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===$s)||(n.globalVersion=$s,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!ba(n))))return;n.flags|=2;const t=n.dep,e=ae,i=mn;ae=n,mn=!0;try{nh(n);const s=n.fn(n._value);(t.version===0||bn(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{ae=e,mn=i,ih(n),n.flags&=-3}}function nl(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)nl(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function Qd(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let mn=!0;const rh=[];function jn(){rh.push(mn),mn=!1}function $n(){const n=rh.pop();mn=n===void 0?!0:n}function Pl(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=ae;ae=void 0;try{t()}finally{ae=e}}}let $s=0;class tf{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class il{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ae||!mn||ae===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==ae)e=this.activeLink=new tf(ae,this),ae.deps?(e.prevDep=ae.depsTail,ae.depsTail.nextDep=e,ae.depsTail=e):ae.deps=ae.depsTail=e,oh(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=ae.depsTail,e.nextDep=void 0,ae.depsTail.nextDep=e,ae.depsTail=e,ae.deps===e&&(ae.deps=i)}return e}trigger(t){this.version++,$s++,this.notify(t)}notify(t){tl();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{el()}}}function oh(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)oh(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const Ta=new WeakMap,Di=Symbol(""),Aa=Symbol(""),Ks=Symbol("");function Le(n,t,e){if(mn&&ae){let i=Ta.get(n);i||Ta.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new il),s.map=i,s.key=e),s.track()}}function Vn(n,t,e,i,s,r){const a=Ta.get(n);if(!a){$s++;return}const o=l=>{l&&l.trigger()};if(tl(),t==="clear")a.forEach(o);else{const l=Bt(n),c=l&&Za(e);if(l&&e==="length"){const u=Number(i);a.forEach((h,f)=>{(f==="length"||f===Ks||!wn(f)&&f>=u)&&o(h)})}else switch((e!==void 0||a.has(void 0))&&o(a.get(e)),c&&o(a.get(Ks)),t){case"add":l?c&&o(a.get("length")):(o(a.get(Di)),gs(n)&&o(a.get(Aa)));break;case"delete":l||(o(a.get(Di)),gs(n)&&o(a.get(Aa)));break;case"set":gs(n)&&o(a.get(Di));break}}el()}function Hi(n){const t=Jt(n);return t===n?t:(Le(t,"iterate",Ks),on(n)?t:t.map(_n))}function fo(n){return Le(n=Jt(n),"iterate",Ks),n}function yn(n,t){return Kn(n)?ys(Ii(n)?_n(t):t):_n(t)}const ef={__proto__:null,[Symbol.iterator](){return Io(this,Symbol.iterator,n=>yn(this,n))},concat(...n){return Hi(this).concat(...n.map(t=>Bt(t)?Hi(t):t))},entries(){return Io(this,"entries",n=>(n[1]=yn(this,n[1]),n))},every(n,t){return Dn(this,"every",n,t,void 0,arguments)},filter(n,t){return Dn(this,"filter",n,t,e=>e.map(i=>yn(this,i)),arguments)},find(n,t){return Dn(this,"find",n,t,e=>yn(this,e),arguments)},findIndex(n,t){return Dn(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return Dn(this,"findLast",n,t,e=>yn(this,e),arguments)},findLastIndex(n,t){return Dn(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return Dn(this,"forEach",n,t,void 0,arguments)},includes(...n){return Uo(this,"includes",n)},indexOf(...n){return Uo(this,"indexOf",n)},join(n){return Hi(this).join(n)},lastIndexOf(...n){return Uo(this,"lastIndexOf",n)},map(n,t){return Dn(this,"map",n,t,void 0,arguments)},pop(){return Cs(this,"pop")},push(...n){return Cs(this,"push",n)},reduce(n,...t){return Ll(this,"reduce",n,t)},reduceRight(n,...t){return Ll(this,"reduceRight",n,t)},shift(){return Cs(this,"shift")},some(n,t){return Dn(this,"some",n,t,void 0,arguments)},splice(...n){return Cs(this,"splice",n)},toReversed(){return Hi(this).toReversed()},toSorted(n){return Hi(this).toSorted(n)},toSpliced(...n){return Hi(this).toSpliced(...n)},unshift(...n){return Cs(this,"unshift",n)},values(){return Io(this,"values",n=>yn(this,n))}};function Io(n,t,e){const i=fo(n),s=i[t]();return i!==n&&!on(n)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=e(r.value)),r}),s}const nf=Array.prototype;function Dn(n,t,e,i,s,r){const a=fo(n),o=a!==n&&!on(n),l=a[t];if(l!==nf[t]){const h=l.apply(n,r);return o?_n(h):h}let c=e;a!==n&&(o?c=function(h,f){return e.call(this,yn(n,h),f,n)}:e.length>2&&(c=function(h,f){return e.call(this,h,f,n)}));const u=l.call(a,c,i);return o&&s?s(u):u}function Ll(n,t,e,i){const s=fo(n),r=s!==n&&!on(n);let a=e,o=!1;s!==n&&(r?(o=i.length===0,a=function(c,u,h){return o&&(o=!1,c=yn(n,c)),e.call(this,c,yn(n,u),h,n)}):e.length>3&&(a=function(c,u,h){return e.call(this,c,u,h,n)}));const l=s[t](a,...i);return o?yn(n,l):l}function Uo(n,t,e){const i=Jt(n);Le(i,"iterate",Ks);const s=i[t](...e);return(s===-1||s===!1)&&al(e[0])?(e[0]=Jt(e[0]),i[t](...e)):s}function Cs(n,t,e=[]){jn(),tl();const i=Jt(n)[t].apply(n,e);return el(),$n(),i}const sf=ja("__proto__,__v_isRef,__isVue"),ah=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(wn));function rf(n){wn(n)||(n=String(n));const t=Jt(this);return Le(t,"has",n),t.hasOwnProperty(n)}class lh{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?mf:dh:r?hh:uh).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const a=Bt(t);if(!s){let l;if(a&&(l=ef[e]))return l;if(e==="hasOwnProperty")return rf}const o=Reflect.get(t,e,Ie(t)?t:i);if((wn(e)?ah.has(e):sf(e))||(s||Le(t,"get",e),r))return o;if(Ie(o)){const l=a&&Za(e)?o:o.value;return s&&se(l)?Ra(l):l}return se(o)?s?Ra(o):rl(o):o}}class ch extends lh{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const a=Bt(t)&&Za(e);if(!this._isShallow){const c=Kn(r);if(!on(i)&&!Kn(i)&&(r=Jt(r),i=Jt(i)),!a&&Ie(r)&&!Ie(i))return c||(r.value=i),!0}const o=a?Number(e)<t.length:Qt(t,e),l=Reflect.set(t,e,i,Ie(t)?t:s);return t===Jt(s)&&(o?bn(i,r)&&Vn(t,"set",e,i):Vn(t,"add",e,i)),l}deleteProperty(t,e){const i=Qt(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&Vn(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!wn(e)||!ah.has(e))&&Le(t,"has",e),i}ownKeys(t){return Le(t,"iterate",Bt(t)?"length":Di),Reflect.ownKeys(t)}}class of extends lh{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const af=new ch,lf=new of,cf=new ch(!0);const wa=n=>n,cr=n=>Reflect.getPrototypeOf(n);function uf(n,t,e){return function(...i){const s=this.__v_raw,r=Jt(s),a=gs(r),o=n==="entries"||n===Symbol.iterator&&a,l=n==="keys"&&a,c=s[n](...i),u=e?wa:t?ys:_n;return!t&&Le(r,"iterate",l?Aa:Di),Te(Object.create(c),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:o?[u(h[0]),u(h[1])]:u(h),done:f}}})}}function ur(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function hf(n,t){const e={get(s){const r=this.__v_raw,a=Jt(r),o=Jt(s);n||(bn(s,o)&&Le(a,"get",s),Le(a,"get",o));const{has:l}=cr(a),c=t?wa:n?ys:_n;if(l.call(a,s))return c(r.get(s));if(l.call(a,o))return c(r.get(o));r!==a&&r.get(s)},get size(){const s=this.__v_raw;return!n&&Le(Jt(s),"iterate",Di),s.size},has(s){const r=this.__v_raw,a=Jt(r),o=Jt(s);return n||(bn(s,o)&&Le(a,"has",s),Le(a,"has",o)),s===o?r.has(s):r.has(s)||r.has(o)},forEach(s,r){const a=this,o=a.__v_raw,l=Jt(o),c=t?wa:n?ys:_n;return!n&&Le(l,"iterate",Di),o.forEach((u,h)=>s.call(r,c(u),c(h),a))}};return Te(e,n?{add:ur("add"),set:ur("set"),delete:ur("delete"),clear:ur("clear")}:{add(s){const r=Jt(this),a=cr(r),o=Jt(s),l=!t&&!on(s)&&!Kn(s)?o:s;return a.has.call(r,l)||bn(s,l)&&a.has.call(r,s)||bn(o,l)&&a.has.call(r,o)||(r.add(l),Vn(r,"add",l,l)),this},set(s,r){!t&&!on(r)&&!Kn(r)&&(r=Jt(r));const a=Jt(this),{has:o,get:l}=cr(a);let c=o.call(a,s);c||(s=Jt(s),c=o.call(a,s));const u=l.call(a,s);return a.set(s,r),c?bn(r,u)&&Vn(a,"set",s,r):Vn(a,"add",s,r),this},delete(s){const r=Jt(this),{has:a,get:o}=cr(r);let l=a.call(r,s);l||(s=Jt(s),l=a.call(r,s)),o&&o.call(r,s);const c=r.delete(s);return l&&Vn(r,"delete",s,void 0),c},clear(){const s=Jt(this),r=s.size!==0,a=s.clear();return r&&Vn(s,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=uf(s,n,t)}),e}function sl(n,t){const e=hf(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_raw"?i:Reflect.get(Qt(e,s)&&s in i?e:i,s,r)}const df={get:sl(!1,!1)},ff={get:sl(!1,!0)},pf={get:sl(!0,!1)};const uh=new WeakMap,hh=new WeakMap,dh=new WeakMap,mf=new WeakMap;function gf(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function _f(n){return n.__v_skip||!Object.isExtensible(n)?0:gf(Gd(n))}function rl(n){return Kn(n)?n:ol(n,!1,af,df,uh)}function vf(n){return ol(n,!1,cf,ff,hh)}function Ra(n){return ol(n,!0,lf,pf,dh)}function ol(n,t,e,i,s){if(!se(n)||n.__v_raw&&!(t&&n.__v_isReactive))return n;const r=_f(n);if(r===0)return n;const a=s.get(n);if(a)return a;const o=new Proxy(n,r===2?i:e);return s.set(n,o),o}function Ii(n){return Kn(n)?Ii(n.__v_raw):!!(n&&n.__v_isReactive)}function Kn(n){return!!(n&&n.__v_isReadonly)}function on(n){return!!(n&&n.__v_isShallow)}function al(n){return n?!!n.__v_raw:!1}function Jt(n){const t=n&&n.__v_raw;return t?Jt(t):n}function xf(n){return!Qt(n,"__v_skip")&&Object.isExtensible(n)&&$u(n,"__v_skip",!0),n}const _n=n=>se(n)?rl(n):n,ys=n=>se(n)?Ra(n):n;function Ie(n){return n?n.__v_isRef===!0:!1}function Pe(n){return Mf(n,!1)}function Mf(n,t){return Ie(n)?n:new yf(n,t)}class yf{constructor(t,e){this.dep=new il,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:Jt(t),this._value=e?t:_n(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||on(t)||Kn(t);t=i?t:Jt(t),bn(t,e)&&(this._rawValue=t,this._value=i?t:_n(t),this.dep.trigger())}}function fh(n){return Ie(n)?n.value:n}const Sf={get:(n,t,e)=>t==="__v_raw"?n:fh(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return Ie(s)&&!Ie(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function ph(n){return Ii(n)?n:new Proxy(n,Sf)}class Ef{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new il(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=$s-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&ae!==this)return eh(this,!0),!0}get value(){const t=this.dep.track();return sh(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function bf(n,t,e=!1){let i,s;return Gt(n)?i=n:(i=n.get,s=n.set),new Ef(i,s,e)}const hr={},Yr=new WeakMap;let Ai;function Tf(n,t=!1,e=Ai){if(e){let i=Yr.get(e);i||Yr.set(e,i=[]),i.push(n)}}function Af(n,t,e=oe){const{immediate:i,deep:s,once:r,scheduler:a,augmentJob:o,call:l}=e,c=b=>s?b:on(b)||s===!1||s===0?kn(b,1):kn(b);let u,h,f,m,v=!1,y=!1;if(Ie(n)?(h=()=>n.value,v=on(n)):Ii(n)?(h=()=>c(n),v=!0):Bt(n)?(y=!0,v=n.some(b=>Ii(b)||on(b)),h=()=>n.map(b=>{if(Ie(b))return b.value;if(Ii(b))return c(b);if(Gt(b))return l?l(b,2):b()})):Gt(n)?t?h=l?()=>l(n,2):n:h=()=>{if(f){jn();try{f()}finally{$n()}}const b=Ai;Ai=u;try{return l?l(n,3,[m]):n(m)}finally{Ai=b}}:h=An,t&&s){const b=h,I=s===!0?1/0:s;h=()=>kn(b(),I)}const p=Jd(),d=()=>{u.stop(),p&&p.active&&Ka(p.effects,u)};if(r&&t){const b=t;t=(...I)=>{b(...I),d()}}let A=y?new Array(n.length).fill(hr):hr;const S=b=>{if(!(!(u.flags&1)||!u.dirty&&!b))if(t){const I=u.run();if(s||v||(y?I.some((w,T)=>bn(w,A[T])):bn(I,A))){f&&f();const w=Ai;Ai=u;try{const T=[I,A===hr?void 0:y&&A[0]===hr?[]:A,m];A=I,l?l(t,3,T):t(...T)}finally{Ai=w}}}else u.run()};return o&&o(S),u=new Qu(h),u.scheduler=a?()=>a(S,!1):S,m=b=>Tf(b,!1,u),f=u.onStop=()=>{const b=Yr.get(u);if(b){if(l)l(b,4);else for(const I of b)I();Yr.delete(u)}},t?i?S(!0):A=u.run():a?a(S.bind(null,!0),!0):u.run(),d.pause=u.pause.bind(u),d.resume=u.resume.bind(u),d.stop=d,d}function kn(n,t=1/0,e){if(t<=0||!se(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,Ie(n))kn(n.value,t,e);else if(Bt(n))for(let i=0;i<n.length;i++)kn(n[i],t,e);else if(Wu(n)||gs(n))n.forEach(i=>{kn(i,t,e)});else if(Yu(n)){for(const i in n)kn(n[i],t,e);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&kn(n[i],t,e)}return n}/**
* @vue/runtime-core v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function nr(n,t,e,i){try{return i?n(...i):n()}catch(s){po(s,t,e)}}function Rn(n,t,e,i){if(Gt(n)){const s=nr(n,t,e,i);return s&&Xu(s)&&s.catch(r=>{po(r,t,e)}),s}if(Bt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(Rn(n[r],t,e,i));return s}}function po(n,t,e,i=!0){const s=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||oe;if(t){let o=t.parent;const l=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${e}`;for(;o;){const u=o.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](n,l,c)===!1)return}o=o.parent}if(r){jn(),nr(r,null,10,[n,l,c]),$n();return}}wf(n,e,s,i,a)}function wf(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const Be=[];let xn=-1;const _s=[];let si=null,us=0;const mh=Promise.resolve();let jr=null;function Rf(n){const t=jr||mh;return n?t.then(this?n.bind(this):n):t}function Cf(n){let t=xn+1,e=Be.length;for(;t<e;){const i=t+e>>>1,s=Be[i],r=Zs(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function ll(n){if(!(n.flags&1)){const t=Zs(n),e=Be[Be.length-1];!e||!(n.flags&2)&&t>=Zs(e)?Be.push(n):Be.splice(Cf(t),0,n),n.flags|=1,gh()}}function gh(){jr||(jr=mh.then(vh))}function Pf(n){Bt(n)?_s.push(...n):si&&n.id===-1?si.splice(us+1,0,n):n.flags&1||(_s.push(n),n.flags|=1),gh()}function Dl(n,t,e=xn+1){for(;e<Be.length;e++){const i=Be[e];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;Be.splice(e,1),e--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function _h(n){if(_s.length){const t=[...new Set(_s)].sort((e,i)=>Zs(e)-Zs(i));if(_s.length=0,si){si.push(...t);return}for(si=t,us=0;us<si.length;us++){const e=si[us];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}si=null,us=0}}const Zs=n=>n.id==null?n.flags&2?-1:1/0:n.id;function vh(n){try{for(xn=0;xn<Be.length;xn++){const t=Be[xn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),nr(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;xn<Be.length;xn++){const t=Be[xn];t&&(t.flags&=-2)}xn=-1,Be.length=0,_h(),jr=null,(Be.length||_s.length)&&vh()}}let rn=null,xh=null;function $r(n){const t=rn;return rn=n,xh=n&&n.type.__scopeId||null,t}function Lf(n,t=rn,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&kl(-1);const r=$r(t);let a;try{a=n(...s)}finally{$r(r),i._d&&kl(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function Df(n,t){if(rn===null)return n;const e=vo(rn),i=n.dirs||(n.dirs=[]);for(let s=0;s<t.length;s++){let[r,a,o,l=oe]=t[s];r&&(Gt(r)&&(r={mounted:r,updated:r}),r.deep&&kn(a),i.push({dir:r,instance:e,value:a,oldValue:void 0,arg:o,modifiers:l}))}return n}function vi(n,t,e,i){const s=n.dirs,r=t&&t.dirs;for(let a=0;a<s.length;a++){const o=s[a];r&&(o.oldValue=r[a].value);let l=o.dir[i];l&&(jn(),Rn(l,e,8,[n.el,o,n,t]),$n())}}function If(n,t){if(He){let e=He.provides;const i=He.parent&&He.parent.provides;i===e&&(e=He.provides=Object.create(i)),e[n]=t}}function Gr(n,t,e=!1){const i=Ip();if(i||vs){let s=vs?vs._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&Gt(t)?t.call(i&&i.proxy):t}}const Uf=Symbol.for("v-scx"),Nf=()=>Gr(Uf);function No(n,t,e){return Mh(n,t,e)}function Mh(n,t,e=oe){const{immediate:i,deep:s,flush:r,once:a}=e,o=Te({},e),l=t&&i||!t&&r!=="post";let c;if(Qs){if(r==="sync"){const m=Nf();c=m.__watcherHandles||(m.__watcherHandles=[])}else if(!l){const m=()=>{};return m.stop=An,m.resume=An,m.pause=An,m}}const u=He;o.call=(m,v,y)=>Rn(m,u,v,y);let h=!1;r==="post"?o.scheduler=m=>{ke(m,u&&u.suspense)}:r!=="sync"&&(h=!0,o.scheduler=(m,v)=>{v?m():ll(m)}),o.augmentJob=m=>{t&&(m.flags|=4),h&&(m.flags|=2,u&&(m.id=u.uid,m.i=u))};const f=Af(n,t,o);return Qs&&(c?c.push(f):l&&f()),f}function Of(n,t,e){const i=this.proxy,s=ve(n)?n.includes(".")?yh(i,n):()=>i[n]:n.bind(i,i);let r;Gt(t)?r=t:(r=t.handler,e=t);const a=ir(this),o=Mh(s,r.bind(i),e);return a(),o}function yh(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const Ff=Symbol("_vte"),Bf=n=>n.__isTeleport,zf=Symbol("_leaveCb");function cl(n,t){n.shapeFlag&6&&n.component?(n.transition=t,cl(n.component.subTree,t)):n.shapeFlag&128?(n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)):n.transition=t}function ul(n,t){return Gt(n)?Te({name:n.name},t,{setup:n}):n}function Sh(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Il(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const Kr=new WeakMap;function Xs(n,t,e,i,s=!1){if(Bt(n)){n.forEach((y,p)=>Xs(y,t&&(Bt(t)?t[p]:t),e,i,s));return}if(qs(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Xs(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?vo(i.component):i.el,a=s?null:r,{i:o,r:l}=n,c=t&&t.r,u=o.refs===oe?o.refs={}:o.refs,h=o.setupState,f=Jt(h),m=h===oe?ku:y=>Il(u,y)?!1:Qt(f,y),v=(y,p)=>!(p&&Il(u,p));if(c!=null&&c!==l){if(Ul(t),ve(c))u[c]=null,m(c)&&(h[c]=null);else if(Ie(c)){const y=t;v(c,y.k)&&(c.value=null),y.k&&(u[y.k]=null)}}if(Gt(l))nr(l,o,12,[a,u]);else{const y=ve(l),p=Ie(l);if(y||p){const d=()=>{if(n.f){const A=y?m(l)?h[l]:u[l]:v()||!n.k?l.value:u[n.k];if(s)Bt(A)&&Ka(A,r);else if(Bt(A))A.includes(r)||A.push(r);else if(y)u[l]=[r],m(l)&&(h[l]=u[l]);else{const S=[r];v(l,n.k)&&(l.value=S),n.k&&(u[n.k]=S)}}else y?(u[l]=a,m(l)&&(h[l]=a)):p&&(v(l,n.k)&&(l.value=a),n.k&&(u[n.k]=a))};if(a){const A=()=>{d(),Kr.delete(n)};A.id=-1,Kr.set(n,A),ke(A,e)}else Ul(n),d()}}}function Ul(n){const t=Kr.get(n);t&&(t.flags|=8,Kr.delete(n))}uo().requestIdleCallback;uo().cancelIdleCallback;const qs=n=>!!n.type.__asyncLoader,Eh=n=>n.type.__isKeepAlive;function Hf(n,t){bh(n,"a",t)}function Gf(n,t){bh(n,"da",t)}function bh(n,t,e=He){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(mo(t,i,e),e){let s=e.parent;for(;s&&s.parent;)Eh(s.parent.vnode)&&Vf(i,t,e,s),s=s.parent}}function Vf(n,t,e,i){const s=mo(t,n,i,!0);hl(()=>{Ka(i[t],s)},e)}function mo(n,t,e=He,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...a)=>{jn();const o=ir(e),l=Rn(t,e,n,a);return o(),$n(),l});return i?s.unshift(r):s.push(r),r}}const Zn=n=>(t,e=He)=>{(!Qs||n==="sp")&&mo(n,(...i)=>t(...i),e)},kf=Zn("bm"),Th=Zn("m"),Wf=Zn("bu"),Xf=Zn("u"),qf=Zn("bum"),hl=Zn("um"),Yf=Zn("sp"),jf=Zn("rtg"),$f=Zn("rtc");function Kf(n,t=He){mo("ec",n,t)}const Zf=Symbol.for("v-ndc");function dr(n,t,e,i){let s;const r=e,a=Bt(n);if(a||ve(n)){const o=a&&Ii(n);let l=!1,c=!1;o&&(l=!on(n),c=Kn(n),n=fo(n)),s=new Array(n.length);for(let u=0,h=n.length;u<h;u++)s[u]=t(l?c?ys(_n(n[u])):_n(n[u]):n[u],u,void 0,r)}else if(typeof n=="number"){s=new Array(n);for(let o=0;o<n;o++)s[o]=t(o+1,o,void 0,r)}else if(se(n))if(n[Symbol.iterator])s=Array.from(n,(o,l)=>t(o,l,void 0,r));else{const o=Object.keys(n);s=new Array(o.length);for(let l=0,c=o.length;l<c;l++){const u=o[l];s[l]=t(n[u],u,l,r)}}else s=[];return s}const Ca=n=>n?qh(n)?vo(n):Ca(n.parent):null,Ys=Te(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Ca(n.parent),$root:n=>Ca(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>wh(n),$forceUpdate:n=>n.f||(n.f=()=>{ll(n.update)}),$nextTick:n=>n.n||(n.n=Rf.bind(n.proxy)),$watch:n=>Of.bind(n)}),Oo=(n,t)=>n!==oe&&!n.__isScriptSetup&&Qt(n,t),Jf={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:a,type:o,appContext:l}=n;if(t[0]!=="$"){const f=a[t];if(f!==void 0)switch(f){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(Oo(i,t))return a[t]=1,i[t];if(s!==oe&&Qt(s,t))return a[t]=2,s[t];if(Qt(r,t))return a[t]=3,r[t];if(e!==oe&&Qt(e,t))return a[t]=4,e[t];Pa&&(a[t]=0)}}const c=Ys[t];let u,h;if(c)return t==="$attrs"&&Le(n.attrs,"get",""),c(n);if((u=o.__cssModules)&&(u=u[t]))return u;if(e!==oe&&Qt(e,t))return a[t]=4,e[t];if(h=l.config.globalProperties,Qt(h,t))return h[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return Oo(s,t)?(s[t]=e,!0):i!==oe&&Qt(i,t)?(i[t]=e,!0):Qt(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:a}},o){let l;return!!(e[o]||n!==oe&&o[0]!=="$"&&Qt(n,o)||Oo(t,o)||Qt(r,o)||Qt(i,o)||Qt(Ys,o)||Qt(s.config.globalProperties,o)||(l=a.__cssModules)&&l[o])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:Qt(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function Nl(n){return Bt(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let Pa=!0;function Qf(n){const t=wh(n),e=n.proxy,i=n.ctx;Pa=!1,t.beforeCreate&&Ol(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:a,watch:o,provide:l,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:m,updated:v,activated:y,deactivated:p,beforeDestroy:d,beforeUnmount:A,destroyed:S,unmounted:b,render:I,renderTracked:w,renderTriggered:T,errorCaptured:G,serverPrefetch:J,expose:x,inheritAttrs:R,components:st,directives:rt,filters:U}=t;if(c&&tp(c,i,null),a)for(const O in a){const F=a[O];Gt(F)&&(i[O]=F.bind(e))}if(s){const O=s.call(e,e);se(O)&&(n.data=rl(O))}if(Pa=!0,r)for(const O in r){const F=r[O],tt=Gt(F)?F.bind(e,e):Gt(F.get)?F.get.bind(e,e):An,ot=!Gt(F)&&Gt(F.set)?F.set.bind(e):An,ft=zp({get:tt,set:ot});Object.defineProperty(i,O,{enumerable:!0,configurable:!0,get:()=>ft.value,set:vt=>ft.value=vt})}if(o)for(const O in o)Ah(o[O],i,e,O);if(l){const O=Gt(l)?l.call(e):l;Reflect.ownKeys(O).forEach(F=>{If(F,O[F])})}u&&Ol(u,n,"c");function z(O,F){Bt(F)?F.forEach(tt=>O(tt.bind(e))):F&&O(F.bind(e))}if(z(kf,h),z(Th,f),z(Wf,m),z(Xf,v),z(Hf,y),z(Gf,p),z(Kf,G),z($f,w),z(jf,T),z(qf,A),z(hl,b),z(Yf,J),Bt(x))if(x.length){const O=n.exposed||(n.exposed={});x.forEach(F=>{Object.defineProperty(O,F,{get:()=>e[F],set:tt=>e[F]=tt,enumerable:!0})})}else n.exposed||(n.exposed={});I&&n.render===An&&(n.render=I),R!=null&&(n.inheritAttrs=R),st&&(n.components=st),rt&&(n.directives=rt),J&&Sh(n)}function tp(n,t,e=An){Bt(n)&&(n=La(n));for(const i in n){const s=n[i];let r;se(s)?"default"in s?r=Gr(s.from||i,s.default,!0):r=Gr(s.from||i):r=Gr(s),Ie(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:a=>r.value=a}):t[i]=r}}function Ol(n,t,e){Rn(Bt(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function Ah(n,t,e,i){let s=i.includes(".")?yh(e,i):()=>e[i];if(ve(n)){const r=t[n];Gt(r)&&No(s,r)}else if(Gt(n))No(s,n.bind(e));else if(se(n))if(Bt(n))n.forEach(r=>Ah(r,t,e,i));else{const r=Gt(n.handler)?n.handler.bind(e):t[n.handler];Gt(r)&&No(s,r,n)}}function wh(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:a}}=n.appContext,o=r.get(t);let l;return o?l=o:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(c=>Zr(l,c,a,!0)),Zr(l,t,a)),se(t)&&r.set(t,l),l}function Zr(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&Zr(n,r,e,!0),s&&s.forEach(a=>Zr(n,a,e,!0));for(const a in t)if(!(i&&a==="expose")){const o=ep[a]||e&&e[a];n[a]=o?o(n[a],t[a]):t[a]}return n}const ep={data:Fl,props:Bl,emits:Bl,methods:Hs,computed:Hs,beforeCreate:Ne,created:Ne,beforeMount:Ne,mounted:Ne,beforeUpdate:Ne,updated:Ne,beforeDestroy:Ne,beforeUnmount:Ne,destroyed:Ne,unmounted:Ne,activated:Ne,deactivated:Ne,errorCaptured:Ne,serverPrefetch:Ne,components:Hs,directives:Hs,watch:ip,provide:Fl,inject:np};function Fl(n,t){return t?n?function(){return Te(Gt(n)?n.call(this,this):n,Gt(t)?t.call(this,this):t)}:t:n}function np(n,t){return Hs(La(n),La(t))}function La(n){if(Bt(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function Ne(n,t){return n?[...new Set([].concat(n,t))]:t}function Hs(n,t){return n?Te(Object.create(null),n,t):t}function Bl(n,t){return n?Bt(n)&&Bt(t)?[...new Set([...n,...t])]:Te(Object.create(null),Nl(n),Nl(t??{})):t}function ip(n,t){if(!n)return t;if(!t)return n;const e=Te(Object.create(null),n);for(const i in t)e[i]=Ne(n[i],t[i]);return e}function Rh(){return{app:null,config:{isNativeTag:ku,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let sp=0;function rp(n,t){return function(i,s=null){Gt(i)||(i=Te({},i)),s!=null&&!se(s)&&(s=null);const r=Rh(),a=new WeakSet,o=[];let l=!1;const c=r.app={_uid:sp++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Hp,get config(){return r.config},set config(u){},use(u,...h){return a.has(u)||(u&&Gt(u.install)?(a.add(u),u.install(c,...h)):Gt(u)&&(a.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!l){const m=c._ceVNode||gn(i,s);return m.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(m,u,f),l=!0,c._container=u,u.__vue_app__=c,vo(m.component)}},onUnmount(u){o.push(u)},unmount(){l&&(Rn(o,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=vs;vs=c;try{return u()}finally{vs=h}}};return c}}let vs=null;const op=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${pn(t)}Modifiers`]||n[`${Fi(t)}Modifiers`];function ap(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||oe;let s=e;const r=t.startsWith("update:"),a=r&&op(i,t.slice(7));a&&(a.trim&&(s=e.map(u=>ve(u)?u.trim():u)),a.number&&(s=e.map(Ja)));let o,l=i[o=Po(t)]||i[o=Po(pn(t))];!l&&r&&(l=i[o=Po(Fi(t))]),l&&Rn(l,n,6,s);const c=i[o+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[o])return;n.emitted[o]=!0,Rn(c,n,6,s)}}const lp=new WeakMap;function Ch(n,t,e=!1){const i=e?lp:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let a={},o=!1;if(!Gt(n)){const l=c=>{const u=Ch(c,t,!0);u&&(o=!0,Te(a,u))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!o?(se(n)&&i.set(n,null),null):(Bt(r)?r.forEach(l=>a[l]=null):Te(a,r),se(n)&&i.set(n,a),a)}function go(n,t){return!n||!lo(t)?!1:(t=t.slice(2).replace(/Once$/,""),Qt(n,t[0].toLowerCase()+t.slice(1))||Qt(n,Fi(t))||Qt(n,t))}function zl(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:a,attrs:o,emit:l,render:c,renderCache:u,props:h,data:f,setupState:m,ctx:v,inheritAttrs:y}=n,p=$r(n);let d,A;try{if(e.shapeFlag&4){const b=s||i,I=b;d=Sn(c.call(I,b,u,h,m,f,v)),A=o}else{const b=t;d=Sn(b.length>1?b(h,{attrs:o,slots:a,emit:l}):b(h,null)),A=t.props?o:cp(o)}}catch(b){js.length=0,po(b,n,1),d=gn(hi)}let S=d;if(A&&y!==!1){const b=Object.keys(A),{shapeFlag:I}=S;b.length&&I&7&&(r&&b.some($a)&&(A=up(A,r)),S=Ss(S,A,!1,!0))}return e.dirs&&(S=Ss(S,null,!1,!0),S.dirs=S.dirs?S.dirs.concat(e.dirs):e.dirs),e.transition&&cl(S,e.transition),d=S,$r(p),d}const cp=n=>{let t;for(const e in n)(e==="class"||e==="style"||lo(e))&&((t||(t={}))[e]=n[e]);return t},up=(n,t)=>{const e={};for(const i in n)(!$a(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function hp(n,t,e){const{props:i,children:s,component:r}=n,{props:a,children:o,patchFlag:l}=t,c=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?Hl(i,a,c):!!a;if(l&8){const u=t.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(Ph(a,i,f)&&!go(c,f))return!0}}}else return(s||o)&&(!o||!o.$stable)?!0:i===a?!1:i?a?Hl(i,a,c):!0:!!a;return!1}function Hl(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(Ph(t,n,r)&&!go(e,r))return!0}return!1}function Ph(n,t,e){const i=n[e],s=t[e];return e==="style"&&se(i)&&se(s)?!Qa(i,s):i!==s}function dp({vnode:n,parent:t},e){for(;t;){const i=t.subTree;if(i.suspense&&i.suspense.activeBranch===n&&(i.el=n.el),i===n)(n=t.vnode).el=e,t=t.parent;else break}}const Lh={},Dh=()=>Object.create(Lh),Ih=n=>Object.getPrototypeOf(n)===Lh;function fp(n,t,e,i=!1){const s={},r=Dh();n.propsDefaults=Object.create(null),Uh(n,t,s,r);for(const a in n.propsOptions[0])a in s||(s[a]=void 0);e?n.props=i?s:vf(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function pp(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:a}}=n,o=Jt(s),[l]=n.propsOptions;let c=!1;if((i||a>0)&&!(a&16)){if(a&8){const u=n.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(go(n.emitsOptions,f))continue;const m=t[f];if(l)if(Qt(r,f))m!==r[f]&&(r[f]=m,c=!0);else{const v=pn(f);s[v]=Da(l,o,v,m,n,!1)}else m!==r[f]&&(r[f]=m,c=!0)}}}else{Uh(n,t,s,r)&&(c=!0);let u;for(const h in o)(!t||!Qt(t,h)&&((u=Fi(h))===h||!Qt(t,u)))&&(l?e&&(e[h]!==void 0||e[u]!==void 0)&&(s[h]=Da(l,o,h,void 0,n,!0)):delete s[h]);if(r!==o)for(const h in r)(!t||!Qt(t,h))&&(delete r[h],c=!0)}c&&Vn(n.attrs,"set","")}function Uh(n,t,e,i){const[s,r]=n.propsOptions;let a=!1,o;if(t)for(let l in t){if(Vs(l))continue;const c=t[l];let u;s&&Qt(s,u=pn(l))?!r||!r.includes(u)?e[u]=c:(o||(o={}))[u]=c:go(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,a=!0)}if(r){const l=Jt(e),c=o||oe;for(let u=0;u<r.length;u++){const h=r[u];e[h]=Da(s,l,h,c[h],n,!Qt(c,h))}}return a}function Da(n,t,e,i,s,r){const a=n[e];if(a!=null){const o=Qt(a,"default");if(o&&i===void 0){const l=a.default;if(a.type!==Function&&!a.skipFactory&&Gt(l)){const{propsDefaults:c}=s;if(e in c)i=c[e];else{const u=ir(s);i=c[e]=l.call(null,t),u()}}else i=l;s.ce&&s.ce._setProp(e,i)}a[0]&&(r&&!o?i=!1:a[1]&&(i===""||i===Fi(e))&&(i=!0))}return i}const mp=new WeakMap;function Nh(n,t,e=!1){const i=e?mp:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,a={},o=[];let l=!1;if(!Gt(n)){const u=h=>{l=!0;const[f,m]=Nh(h,t,!0);Te(a,f),m&&o.push(...m)};!e&&t.mixins.length&&t.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return se(n)&&i.set(n,ms),ms;if(Bt(r))for(let u=0;u<r.length;u++){const h=pn(r[u]);Gl(h)&&(a[h]=oe)}else if(r)for(const u in r){const h=pn(u);if(Gl(h)){const f=r[u],m=a[h]=Bt(f)||Gt(f)?{type:f}:Te({},f),v=m.type;let y=!1,p=!0;if(Bt(v))for(let d=0;d<v.length;++d){const A=v[d],S=Gt(A)&&A.name;if(S==="Boolean"){y=!0;break}else S==="String"&&(p=!1)}else y=Gt(v)&&v.name==="Boolean";m[0]=y,m[1]=p,(y||Qt(m,"default"))&&o.push(h)}}const c=[a,o];return se(n)&&i.set(n,c),c}function Gl(n){return n[0]!=="$"&&!Vs(n)}const dl=n=>n==="_"||n==="_ctx"||n==="$stable",fl=n=>Bt(n)?n.map(Sn):[Sn(n)],gp=(n,t,e)=>{if(t._n)return t;const i=Lf((...s)=>fl(t(...s)),e);return i._c=!1,i},Oh=(n,t,e)=>{const i=n._ctx;for(const s in n){if(dl(s))continue;const r=n[s];if(Gt(r))t[s]=gp(s,r,i);else if(r!=null){const a=fl(r);t[s]=()=>a}}},Fh=(n,t)=>{const e=fl(t);n.slots.default=()=>e},Bh=(n,t,e)=>{for(const i in t)(e||!dl(i))&&(n[i]=t[i])},_p=(n,t,e)=>{const i=n.slots=Dh();if(n.vnode.shapeFlag&32){const s=t._;s?(Bh(i,t,e),e&&$u(i,"_",s,!0)):Oh(t,i)}else t&&Fh(n,t)},vp=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,a=oe;if(i.shapeFlag&32){const o=t._;o?e&&o===1?r=!1:Bh(s,t,e):(r=!t.$stable,Oh(t,s)),a=t}else t&&(Fh(n,t),a={default:1});if(r)for(const o in s)!dl(o)&&a[o]==null&&delete s[o]},ke=Ep;function xp(n){return Mp(n)}function Mp(n,t){const e=uo();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:a,createText:o,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:m=An,insertStaticContent:v}=n,y=(_,D,B,Y=null,k=null,Z=null,it=void 0,nt=null,lt=!!D.dynamicChildren)=>{if(_===D)return;_&&!Ps(_,D)&&(Y=It(_),vt(_,k,Z,!0),_=null),D.patchFlag===-2&&(lt=!1,D.dynamicChildren=null);const{type:M,ref:g,shapeFlag:N}=D;switch(M){case _o:p(_,D,B,Y);break;case hi:d(_,D,B,Y);break;case Bo:_==null&&A(D,B,Y,it);break;case Ze:st(_,D,B,Y,k,Z,it,nt,lt);break;default:N&1?I(_,D,B,Y,k,Z,it,nt,lt):N&6?rt(_,D,B,Y,k,Z,it,nt,lt):(N&64||N&128)&&M.process(_,D,B,Y,k,Z,it,nt,lt,Yt)}g!=null&&k?Xs(g,_&&_.ref,Z,D||_,!D):g==null&&_&&_.ref!=null&&Xs(_.ref,null,Z,_,!0)},p=(_,D,B,Y)=>{if(_==null)i(D.el=o(D.children),B,Y);else{const k=D.el=_.el;D.children!==_.children&&c(k,D.children)}},d=(_,D,B,Y)=>{_==null?i(D.el=l(D.children||""),B,Y):D.el=_.el},A=(_,D,B,Y)=>{[_.el,_.anchor]=v(_.children,D,B,Y,_.el,_.anchor)},S=({el:_,anchor:D},B,Y)=>{let k;for(;_&&_!==D;)k=f(_),i(_,B,Y),_=k;i(D,B,Y)},b=({el:_,anchor:D})=>{let B;for(;_&&_!==D;)B=f(_),s(_),_=B;s(D)},I=(_,D,B,Y,k,Z,it,nt,lt)=>{if(D.type==="svg"?it="svg":D.type==="math"&&(it="mathml"),_==null)w(D,B,Y,k,Z,it,nt,lt);else{const M=_.el&&_.el._isVueCE?_.el:null;try{M&&M._beginPatch(),J(_,D,k,Z,it,nt,lt)}finally{M&&M._endPatch()}}},w=(_,D,B,Y,k,Z,it,nt)=>{let lt,M;const{props:g,shapeFlag:N,transition:H,dirs:j}=_;if(lt=_.el=a(_.type,Z,g&&g.is,g),N&8?u(lt,_.children):N&16&&G(_.children,lt,null,Y,k,Fo(_,Z),it,nt),j&&vi(_,null,Y,"created"),T(lt,_,_.scopeId,it,Y),g){for(const Et in g)Et!=="value"&&!Vs(Et)&&r(lt,Et,null,g[Et],Z,Y);"value"in g&&r(lt,"value",null,g.value,Z),(M=g.onVnodeBeforeMount)&&vn(M,Y,_)}j&&vi(_,null,Y,"beforeMount");const Q=yp(k,H);Q&&H.beforeEnter(lt),i(lt,D,B),((M=g&&g.onVnodeMounted)||Q||j)&&ke(()=>{M&&vn(M,Y,_),Q&&H.enter(lt),j&&vi(_,null,Y,"mounted")},k)},T=(_,D,B,Y,k)=>{if(B&&m(_,B),Y)for(let Z=0;Z<Y.length;Z++)m(_,Y[Z]);if(k){let Z=k.subTree;if(D===Z||Vh(Z.type)&&(Z.ssContent===D||Z.ssFallback===D)){const it=k.vnode;T(_,it,it.scopeId,it.slotScopeIds,k.parent)}}},G=(_,D,B,Y,k,Z,it,nt,lt=0)=>{for(let M=lt;M<_.length;M++){const g=_[M]=nt?Hn(_[M]):Sn(_[M]);y(null,g,D,B,Y,k,Z,it,nt)}},J=(_,D,B,Y,k,Z,it)=>{const nt=D.el=_.el;let{patchFlag:lt,dynamicChildren:M,dirs:g}=D;lt|=_.patchFlag&16;const N=_.props||oe,H=D.props||oe;let j;if(B&&xi(B,!1),(j=H.onVnodeBeforeUpdate)&&vn(j,B,D,_),g&&vi(D,_,B,"beforeUpdate"),B&&xi(B,!0),(N.innerHTML&&H.innerHTML==null||N.textContent&&H.textContent==null)&&u(nt,""),M?x(_.dynamicChildren,M,nt,B,Y,Fo(D,k),Z):it||F(_,D,nt,null,B,Y,Fo(D,k),Z,!1),lt>0){if(lt&16)R(nt,N,H,B,k);else if(lt&2&&N.class!==H.class&&r(nt,"class",null,H.class,k),lt&4&&r(nt,"style",N.style,H.style,k),lt&8){const Q=D.dynamicProps;for(let Et=0;Et<Q.length;Et++){const gt=Q[Et],ct=N[gt],pt=H[gt];(pt!==ct||gt==="value")&&r(nt,gt,ct,pt,k,B)}}lt&1&&_.children!==D.children&&u(nt,D.children)}else!it&&M==null&&R(nt,N,H,B,k);((j=H.onVnodeUpdated)||g)&&ke(()=>{j&&vn(j,B,D,_),g&&vi(D,_,B,"updated")},Y)},x=(_,D,B,Y,k,Z,it)=>{for(let nt=0;nt<D.length;nt++){const lt=_[nt],M=D[nt],g=lt.el&&(lt.type===Ze||!Ps(lt,M)||lt.shapeFlag&198)?h(lt.el):B;y(lt,M,g,null,Y,k,Z,it,!0)}},R=(_,D,B,Y,k)=>{if(D!==B){if(D!==oe)for(const Z in D)!Vs(Z)&&!(Z in B)&&r(_,Z,D[Z],null,k,Y);for(const Z in B){if(Vs(Z))continue;const it=B[Z],nt=D[Z];it!==nt&&Z!=="value"&&r(_,Z,nt,it,k,Y)}"value"in B&&r(_,"value",D.value,B.value,k)}},st=(_,D,B,Y,k,Z,it,nt,lt)=>{const M=D.el=_?_.el:o(""),g=D.anchor=_?_.anchor:o("");let{patchFlag:N,dynamicChildren:H,slotScopeIds:j}=D;j&&(nt=nt?nt.concat(j):j),_==null?(i(M,B,Y),i(g,B,Y),G(D.children||[],B,g,k,Z,it,nt,lt)):N>0&&N&64&&H&&_.dynamicChildren&&_.dynamicChildren.length===H.length?(x(_.dynamicChildren,H,B,k,Z,it,nt),(D.key!=null||k&&D===k.subTree)&&zh(_,D,!0)):F(_,D,B,g,k,Z,it,nt,lt)},rt=(_,D,B,Y,k,Z,it,nt,lt)=>{D.slotScopeIds=nt,_==null?D.shapeFlag&512?k.ctx.activate(D,B,Y,it,lt):U(D,B,Y,k,Z,it,lt):et(_,D,lt)},U=(_,D,B,Y,k,Z,it)=>{const nt=_.component=Dp(_,Y,k);if(Eh(_)&&(nt.ctx.renderer=Yt),Up(nt,!1,it),nt.asyncDep){if(k&&k.registerDep(nt,z,it),!_.el){const lt=nt.subTree=gn(hi);d(null,lt,D,B),_.placeholder=lt.el}}else z(nt,_,D,B,k,Z,it)},et=(_,D,B)=>{const Y=D.component=_.component;if(hp(_,D,B))if(Y.asyncDep&&!Y.asyncResolved){O(Y,D,B);return}else Y.next=D,Y.update();else D.el=_.el,Y.vnode=D},z=(_,D,B,Y,k,Z,it)=>{const nt=()=>{if(_.isMounted){let{next:N,bu:H,u:j,parent:Q,vnode:Et}=_;{const ut=Hh(_);if(ut){N&&(N.el=Et.el,O(_,N,it)),ut.asyncDep.then(()=>{ke(()=>{_.isUnmounted||M()},k)});return}}let gt=N,ct;xi(_,!1),N?(N.el=Et.el,O(_,N,it)):N=Et,H&&Hr(H),(ct=N.props&&N.props.onVnodeBeforeUpdate)&&vn(ct,Q,N,Et),xi(_,!0);const pt=zl(_),Dt=_.subTree;_.subTree=pt,y(Dt,pt,h(Dt.el),It(Dt),_,k,Z),N.el=pt.el,gt===null&&dp(_,pt.el),j&&ke(j,k),(ct=N.props&&N.props.onVnodeUpdated)&&ke(()=>vn(ct,Q,N,Et),k)}else{let N;const{el:H,props:j}=D,{bm:Q,m:Et,parent:gt,root:ct,type:pt}=_,Dt=qs(D);xi(_,!1),Q&&Hr(Q),!Dt&&(N=j&&j.onVnodeBeforeMount)&&vn(N,gt,D),xi(_,!0);{ct.ce&&ct.ce._hasShadowRoot()&&ct.ce._injectChildStyle(pt,_.parent?_.parent.type:void 0);const ut=_.subTree=zl(_);y(null,ut,B,Y,_,k,Z),D.el=ut.el}if(Et&&ke(Et,k),!Dt&&(N=j&&j.onVnodeMounted)){const ut=D;ke(()=>vn(N,gt,ut),k)}(D.shapeFlag&256||gt&&qs(gt.vnode)&&gt.vnode.shapeFlag&256)&&_.a&&ke(_.a,k),_.isMounted=!0,D=B=Y=null}};_.scope.on();const lt=_.effect=new Qu(nt);_.scope.off();const M=_.update=lt.run.bind(lt),g=_.job=lt.runIfDirty.bind(lt);g.i=_,g.id=_.uid,lt.scheduler=()=>ll(g),xi(_,!0),M()},O=(_,D,B)=>{D.component=_;const Y=_.vnode.props;_.vnode=D,_.next=null,pp(_,D.props,Y,B),vp(_,D.children,B),jn(),Dl(_),$n()},F=(_,D,B,Y,k,Z,it,nt,lt=!1)=>{const M=_&&_.children,g=_?_.shapeFlag:0,N=D.children,{patchFlag:H,shapeFlag:j}=D;if(H>0){if(H&128){ot(M,N,B,Y,k,Z,it,nt,lt);return}else if(H&256){tt(M,N,B,Y,k,Z,it,nt,lt);return}}j&8?(g&16&&yt(M,k,Z),N!==M&&u(B,N)):g&16?j&16?ot(M,N,B,Y,k,Z,it,nt,lt):yt(M,k,Z,!0):(g&8&&u(B,""),j&16&&G(N,B,Y,k,Z,it,nt,lt))},tt=(_,D,B,Y,k,Z,it,nt,lt)=>{_=_||ms,D=D||ms;const M=_.length,g=D.length,N=Math.min(M,g);let H;for(H=0;H<N;H++){const j=D[H]=lt?Hn(D[H]):Sn(D[H]);y(_[H],j,B,null,k,Z,it,nt,lt)}M>g?yt(_,k,Z,!0,!1,N):G(D,B,Y,k,Z,it,nt,lt,N)},ot=(_,D,B,Y,k,Z,it,nt,lt)=>{let M=0;const g=D.length;let N=_.length-1,H=g-1;for(;M<=N&&M<=H;){const j=_[M],Q=D[M]=lt?Hn(D[M]):Sn(D[M]);if(Ps(j,Q))y(j,Q,B,null,k,Z,it,nt,lt);else break;M++}for(;M<=N&&M<=H;){const j=_[N],Q=D[H]=lt?Hn(D[H]):Sn(D[H]);if(Ps(j,Q))y(j,Q,B,null,k,Z,it,nt,lt);else break;N--,H--}if(M>N){if(M<=H){const j=H+1,Q=j<g?D[j].el:Y;for(;M<=H;)y(null,D[M]=lt?Hn(D[M]):Sn(D[M]),B,Q,k,Z,it,nt,lt),M++}}else if(M>H)for(;M<=N;)vt(_[M],k,Z,!0),M++;else{const j=M,Q=M,Et=new Map;for(M=Q;M<=H;M++){const bt=D[M]=lt?Hn(D[M]):Sn(D[M]);bt.key!=null&&Et.set(bt.key,M)}let gt,ct=0;const pt=H-Q+1;let Dt=!1,ut=0;const ee=new Array(pt);for(M=0;M<pt;M++)ee[M]=0;for(M=j;M<=N;M++){const bt=_[M];if(ct>=pt){vt(bt,k,Z,!0);continue}let xt;if(bt.key!=null)xt=Et.get(bt.key);else for(gt=Q;gt<=H;gt++)if(ee[gt-Q]===0&&Ps(bt,D[gt])){xt=gt;break}xt===void 0?vt(bt,k,Z,!0):(ee[xt-Q]=M+1,xt>=ut?ut=xt:Dt=!0,y(bt,D[xt],B,null,k,Z,it,nt,lt),ct++)}const zt=Dt?Sp(ee):ms;for(gt=zt.length-1,M=pt-1;M>=0;M--){const bt=Q+M,xt=D[bt],Rt=D[bt+1],C=bt+1<g?Rt.el||Gh(Rt):Y;ee[M]===0?y(null,xt,B,C,k,Z,it,nt,lt):Dt&&(gt<0||M!==zt[gt]?ft(xt,B,C,2):gt--)}}},ft=(_,D,B,Y,k=null)=>{const{el:Z,type:it,transition:nt,children:lt,shapeFlag:M}=_;if(M&6){ft(_.component.subTree,D,B,Y);return}if(M&128){_.suspense.move(D,B,Y);return}if(M&64){it.move(_,D,B,Yt);return}if(it===Ze){i(Z,D,B);for(let N=0;N<lt.length;N++)ft(lt[N],D,B,Y);i(_.anchor,D,B);return}if(it===Bo){S(_,D,B);return}if(Y!==2&&M&1&&nt)if(Y===0)nt.beforeEnter(Z),i(Z,D,B),ke(()=>nt.enter(Z),k);else{const{leave:N,delayLeave:H,afterLeave:j}=nt,Q=()=>{_.ctx.isUnmounted?s(Z):i(Z,D,B)},Et=()=>{Z._isLeaving&&Z[zf](!0),N(Z,()=>{Q(),j&&j()})};H?H(Z,Q,Et):Et()}else i(Z,D,B)},vt=(_,D,B,Y=!1,k=!1)=>{const{type:Z,props:it,ref:nt,children:lt,dynamicChildren:M,shapeFlag:g,patchFlag:N,dirs:H,cacheIndex:j}=_;if(N===-2&&(k=!1),nt!=null&&(jn(),Xs(nt,null,B,_,!0),$n()),j!=null&&(D.renderCache[j]=void 0),g&256){D.ctx.deactivate(_);return}const Q=g&1&&H,Et=!qs(_);let gt;if(Et&&(gt=it&&it.onVnodeBeforeUnmount)&&vn(gt,D,_),g&6)ht(_.component,B,Y);else{if(g&128){_.suspense.unmount(B,Y);return}Q&&vi(_,null,D,"beforeUnmount"),g&64?_.type.remove(_,D,B,Yt,Y):M&&!M.hasOnce&&(Z!==Ze||N>0&&N&64)?yt(M,D,B,!1,!0):(Z===Ze&&N&384||!k&&g&16)&&yt(lt,D,B),Y&&Ut(_)}(Et&&(gt=it&&it.onVnodeUnmounted)||Q)&&ke(()=>{gt&&vn(gt,D,_),Q&&vi(_,null,D,"unmounted")},B)},Ut=_=>{const{type:D,el:B,anchor:Y,transition:k}=_;if(D===Ze){$(B,Y);return}if(D===Bo){b(_);return}const Z=()=>{s(B),k&&!k.persisted&&k.afterLeave&&k.afterLeave()};if(_.shapeFlag&1&&k&&!k.persisted){const{leave:it,delayLeave:nt}=k,lt=()=>it(B,Z);nt?nt(_.el,Z,lt):lt()}else Z()},$=(_,D)=>{let B;for(;_!==D;)B=f(_),s(_),_=B;s(D)},ht=(_,D,B)=>{const{bum:Y,scope:k,job:Z,subTree:it,um:nt,m:lt,a:M}=_;Vl(lt),Vl(M),Y&&Hr(Y),k.stop(),Z&&(Z.flags|=8,vt(it,_,D,B)),nt&&ke(nt,D),ke(()=>{_.isUnmounted=!0},D)},yt=(_,D,B,Y=!1,k=!1,Z=0)=>{for(let it=Z;it<_.length;it++)vt(_[it],D,B,Y,k)},It=_=>{if(_.shapeFlag&6)return It(_.component.subTree);if(_.shapeFlag&128)return _.suspense.next();const D=f(_.anchor||_.el),B=D&&D[Ff];return B?f(B):D};let Pt=!1;const At=(_,D,B)=>{let Y;_==null?D._vnode&&(vt(D._vnode,null,null,!0),Y=D._vnode.component):y(D._vnode||null,_,D,null,null,null,B),D._vnode=_,Pt||(Pt=!0,Dl(Y),_h(),Pt=!1)},Yt={p:y,um:vt,m:ft,r:Ut,mt:U,mc:G,pc:F,pbc:x,n:It,o:n};return{render:At,hydrate:void 0,createApp:rp(At)}}function Fo({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function xi({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function yp(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function zh(n,t,e=!1){const i=n.children,s=t.children;if(Bt(i)&&Bt(s))for(let r=0;r<i.length;r++){const a=i[r];let o=s[r];o.shapeFlag&1&&!o.dynamicChildren&&((o.patchFlag<=0||o.patchFlag===32)&&(o=s[r]=Hn(s[r]),o.el=a.el),!e&&o.patchFlag!==-2&&zh(a,o)),o.type===_o&&(o.patchFlag===-1&&(o=s[r]=Hn(o)),o.el=a.el),o.type===hi&&!o.el&&(o.el=a.el)}}function Sp(n){const t=n.slice(),e=[0];let i,s,r,a,o;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=e[e.length-1],n[s]<c){t[i]=s,e.push(i);continue}for(r=0,a=e.length-1;r<a;)o=r+a>>1,n[e[o]]<c?r=o+1:a=o;c<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,a=e[r-1];r-- >0;)e[r]=a,a=t[a];return e}function Hh(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Hh(t)}function Vl(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function Gh(n){if(n.placeholder)return n.placeholder;const t=n.component;return t?Gh(t.subTree):null}const Vh=n=>n.__isSuspense;function Ep(n,t){t&&t.pendingBranch?Bt(n)?t.effects.push(...n):t.effects.push(n):Pf(n)}const Ze=Symbol.for("v-fgt"),_o=Symbol.for("v-txt"),hi=Symbol.for("v-cmt"),Bo=Symbol.for("v-stc"),js=[];let Je=null;function xe(n=!1){js.push(Je=n?null:[])}function bp(){js.pop(),Je=js[js.length-1]||null}let Js=1;function kl(n,t=!1){Js+=n,n<0&&Je&&t&&(Je.hasOnce=!0)}function kh(n){return n.dynamicChildren=Js>0?Je||ms:null,bp(),Js>0&&Je&&Je.push(n),n}function be(n,t,e,i,s,r){return kh(Mt(n,t,e,i,s,r,!0))}function Tp(n,t,e,i,s){return kh(gn(n,t,e,i,s,!0))}function Wh(n){return n?n.__v_isVNode===!0:!1}function Ps(n,t){return n.type===t.type&&n.key===t.key}const Xh=({key:n})=>n??null,Vr=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?ve(n)||Ie(n)||Gt(n)?{i:rn,r:n,k:t,f:!!e}:n:null);function Mt(n,t=null,e=null,i=0,s=null,r=n===Ze?0:1,a=!1,o=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&Xh(t),ref:t&&Vr(t),scopeId:xh,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:rn};return o?(pl(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=ve(e)?8:16),Js>0&&!a&&Je&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Je.push(l),l}const gn=Ap;function Ap(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===Zf)&&(n=hi),Wh(n)){const o=Ss(n,t,!0);return e&&pl(o,e),Js>0&&!r&&Je&&(o.shapeFlag&6?Je[Je.indexOf(n)]=o:Je.push(o)),o.patchFlag=-2,o}if(Bp(n)&&(n=n.__vccOpts),t){t=wp(t);let{class:o,style:l}=t;o&&!ve(o)&&(t.class=sn(o)),se(l)&&(al(l)&&!Bt(l)&&(l=Te({},l)),t.style=ho(l))}const a=ve(n)?1:Vh(n)?128:Bf(n)?64:se(n)?4:Gt(n)?2:0;return Mt(n,t,e,i,s,a,r,!0)}function wp(n){return n?al(n)||Ih(n)?Te({},n):n:null}function Ss(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:a,children:o,transition:l}=n,c=t?Cp(s||{},t):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Xh(c),ref:t&&t.ref?e&&r?Bt(r)?r.concat(Vr(t)):[r,Vr(t)]:Vr(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:o,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==Ze?a===-1?16:a|16:a,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Ss(n.ssContent),ssFallback:n.ssFallback&&Ss(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&cl(u,l.clone(u)),u}function Rp(n=" ",t=0){return gn(_o,null,n,t)}function Gi(n="",t=!1){return t?(xe(),Tp(hi,null,n)):gn(hi,null,n)}function Sn(n){return n==null||typeof n=="boolean"?gn(hi):Bt(n)?gn(Ze,null,n.slice()):Wh(n)?Hn(n):gn(_o,null,String(n))}function Hn(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Ss(n)}function pl(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if(Bt(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),pl(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!Ih(t)?t._ctx=rn:s===3&&rn&&(rn.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else Gt(t)?(t={default:t,_ctx:rn},e=32):(t=String(t),i&64?(e=16,t=[Rp(t)]):e=8);n.children=t,n.shapeFlag|=e}function Cp(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=sn([t.class,i.class]));else if(s==="style")t.style=ho([t.style,i.style]);else if(lo(s)){const r=t[s],a=i[s];a&&r!==a&&!(Bt(r)&&r.includes(a))&&(t[s]=r?[].concat(r,a):a)}else s!==""&&(t[s]=i[s])}return t}function vn(n,t,e,i=null){Rn(n,t,7,[e,i])}const Pp=Rh();let Lp=0;function Dp(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||Pp,r={uid:Lp++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Zd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Nh(i,s),emitsOptions:Ch(i,s),emit:null,emitted:null,propsDefaults:oe,inheritAttrs:i.inheritAttrs,ctx:oe,data:oe,props:oe,attrs:oe,slots:oe,refs:oe,setupState:oe,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=ap.bind(null,r),n.ce&&n.ce(r),r}let He=null;const Ip=()=>He||rn;let Jr,Ia;{const n=uo(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(a=>a(r)):s[0](r)}};Jr=t("__VUE_INSTANCE_SETTERS__",e=>He=e),Ia=t("__VUE_SSR_SETTERS__",e=>Qs=e)}const ir=n=>{const t=He;return Jr(n),n.scope.on(),()=>{n.scope.off(),Jr(t)}},Wl=()=>{He&&He.scope.off(),Jr(null)};function qh(n){return n.vnode.shapeFlag&4}let Qs=!1;function Up(n,t=!1,e=!1){t&&Ia(t);const{props:i,children:s}=n.vnode,r=qh(n);fp(n,i,r,t),_p(n,s,e||t);const a=r?Np(n,t):void 0;return t&&Ia(!1),a}function Np(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Jf);const{setup:i}=e;if(i){jn();const s=n.setupContext=i.length>1?Fp(n):null,r=ir(n),a=nr(i,n,0,[n.props,s]),o=Xu(a);if($n(),r(),(o||n.sp)&&!qs(n)&&Sh(n),o){if(a.then(Wl,Wl),t)return a.then(l=>{Xl(n,l)}).catch(l=>{po(l,n,0)});n.asyncDep=a}else Xl(n,a)}else Yh(n)}function Xl(n,t,e){Gt(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:se(t)&&(n.setupState=ph(t)),Yh(n)}function Yh(n,t,e){const i=n.type;n.render||(n.render=i.render||An);{const s=ir(n);jn();try{Qf(n)}finally{$n(),s()}}}const Op={get(n,t){return Le(n,"get",""),n[t]}};function Fp(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,Op),slots:n.slots,emit:n.emit,expose:t}}function vo(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(ph(xf(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in Ys)return Ys[e](n)},has(t,e){return e in t||e in Ys}})):n.proxy}function Bp(n){return Gt(n)&&"__vccOpts"in n}const zp=(n,t)=>bf(n,t,Qs),Hp="3.5.30";/**
* @vue/runtime-dom v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ua;const ql=typeof window<"u"&&window.trustedTypes;if(ql)try{Ua=ql.createPolicy("vue",{createHTML:n=>n})}catch{}const jh=Ua?n=>Ua.createHTML(n):n=>n,Gp="http://www.w3.org/2000/svg",Vp="http://www.w3.org/1998/Math/MathML",zn=typeof document<"u"?document:null,Yl=zn&&zn.createElement("template"),kp={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?zn.createElementNS(Gp,n):t==="mathml"?zn.createElementNS(Vp,n):e?zn.createElement(n,{is:e}):zn.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>zn.createTextNode(n),createComment:n=>zn.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>zn.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const a=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{Yl.innerHTML=jh(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const o=Yl.content;if(i==="svg"||i==="mathml"){const l=o.firstChild;for(;l.firstChild;)o.appendChild(l.firstChild);o.removeChild(l)}t.insertBefore(o,e)}return[a?a.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},Wp=Symbol("_vtc");function Xp(n,t,e){const i=n[Wp];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const jl=Symbol("_vod"),qp=Symbol("_vsh"),Yp=Symbol(""),jp=/(?:^|;)\s*display\s*:/;function $p(n,t,e){const i=n.style,s=ve(e);let r=!1;if(e&&!s){if(t)if(ve(t))for(const a of t.split(";")){const o=a.slice(0,a.indexOf(":")).trim();e[o]==null&&kr(i,o,"")}else for(const a in t)e[a]==null&&kr(i,a,"");for(const a in e)a==="display"&&(r=!0),kr(i,a,e[a])}else if(s){if(t!==e){const a=i[Yp];a&&(e+=";"+a),i.cssText=e,r=jp.test(e)}}else t&&n.removeAttribute("style");jl in n&&(n[jl]=r?i.display:"",n[qp]&&(i.display="none"))}const $l=/\s*!important$/;function kr(n,t,e){if(Bt(e))e.forEach(i=>kr(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))n.setProperty(t,e);else{const i=Kp(n,t);$l.test(e)?n.setProperty(Fi(i),e.replace($l,""),"important"):n[i]=e}}const Kl=["Webkit","Moz","ms"],zo={};function Kp(n,t){const e=zo[t];if(e)return e;let i=pn(t);if(i!=="filter"&&i in n)return zo[t]=i;i=ju(i);for(let s=0;s<Kl.length;s++){const r=Kl[s]+i;if(r in n)return zo[t]=r}return t}const Zl="http://www.w3.org/1999/xlink";function Jl(n,t,e,i,s,r=$d(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(Zl,t.slice(6,t.length)):n.setAttributeNS(Zl,t,e):e==null||r&&!Ku(e)?n.removeAttribute(t):n.setAttribute(t,r?"":wn(e)?String(e):e)}function Ql(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?jh(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const o=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(o!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let a=!1;if(e===""||e==null){const o=typeof n[t];o==="boolean"?e=Ku(e):e==null&&o==="string"?(e="",a=!0):o==="number"&&(e=0,a=!0)}try{n[t]=e}catch{}a&&n.removeAttribute(s||t)}function hs(n,t,e,i){n.addEventListener(t,e,i)}function Zp(n,t,e,i){n.removeEventListener(t,e,i)}const tc=Symbol("_vei");function Jp(n,t,e,i,s=null){const r=n[tc]||(n[tc]={}),a=r[t];if(i&&a)a.value=i;else{const[o,l]=Qp(t);if(i){const c=r[t]=nm(i,s);hs(n,o,c,l)}else a&&(Zp(n,o,a,l),r[t]=void 0)}}const ec=/(?:Once|Passive|Capture)$/;function Qp(n){let t;if(ec.test(n)){t={};let i;for(;i=n.match(ec);)n=n.slice(0,n.length-i[0].length),t[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Fi(n.slice(2)),t]}let Ho=0;const tm=Promise.resolve(),em=()=>Ho||(tm.then(()=>Ho=0),Ho=Date.now());function nm(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;Rn(im(i,e.value),t,5,[i])};return e.value=n,e.attached=em(),e}function im(n,t){if(Bt(t)){const e=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{e.call(n),n._stopped=!0},t.map(i=>s=>!s._stopped&&i&&i(s))}else return t}const nc=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,sm=(n,t,e,i,s,r)=>{const a=s==="svg";t==="class"?Xp(n,i,a):t==="style"?$p(n,e,i):lo(t)?$a(t)||Jp(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):rm(n,t,i,a))?(Ql(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Jl(n,t,i,a,r,t!=="value")):n._isVueCE&&(om(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!ve(i)))?Ql(n,pn(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),Jl(n,t,i,a))};function rm(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&nc(t)&&Gt(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return nc(t)&&ve(e)?!1:t in n}function om(n,t){const e=n._def.props;if(!e)return!1;const i=pn(t);return Array.isArray(e)?e.some(s=>pn(s)===i):Object.keys(e).some(s=>pn(s)===i)}const ic=n=>{const t=n.props["onUpdate:modelValue"]||!1;return Bt(t)?e=>Hr(t,e):t};function am(n){n.target.composing=!0}function sc(n){const t=n.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const Go=Symbol("_assign");function rc(n,t,e){return t&&(n=n.trim()),e&&(n=Ja(n)),n}const lm={created(n,{modifiers:{lazy:t,trim:e,number:i}},s){n[Go]=ic(s);const r=i||s.props&&s.props.type==="number";hs(n,t?"change":"input",a=>{a.target.composing||n[Go](rc(n.value,e,r))}),(e||r)&&hs(n,"change",()=>{n.value=rc(n.value,e,r)}),t||(hs(n,"compositionstart",am),hs(n,"compositionend",sc),hs(n,"change",sc))},mounted(n,{value:t}){n.value=t??""},beforeUpdate(n,{value:t,oldValue:e,modifiers:{lazy:i,trim:s,number:r}},a){if(n[Go]=ic(a),n.composing)return;const o=(r||n.type==="number")&&!/^0\d/.test(n.value)?Ja(n.value):n.value,l=t??"";o!==l&&(document.activeElement===n&&n.type!=="range"&&(i&&t===e||s&&n.value.trim()===l)||(n.value=l))}},cm=Te({patchProp:sm},kp);let oc;function um(){return oc||(oc=xp(cm))}const hm=(...n)=>{const t=um().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=fm(i);if(!s)return;const r=t._component;!Gt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const a=e(s,!1,dm(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),a},t};function dm(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function fm(n){return ve(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ml="162",Vi={ROTATE:0,DOLLY:1,PAN:2},ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pm=0,ac=1,mm=2,$h=1,Kh=2,Bn=3,di=0,Ye=1,Wn=2,ai=0,xs=1,lc=2,cc=3,uc=4,gm=5,Ri=100,_m=101,vm=102,hc=103,dc=104,xm=200,Mm=201,ym=202,Sm=203,Na=204,Oa=205,Em=206,bm=207,Tm=208,Am=209,wm=210,Rm=211,Cm=212,Pm=213,Lm=214,Dm=0,Im=1,Um=2,Qr=3,Nm=4,Om=5,Fm=6,Bm=7,Zh=0,zm=1,Hm=2,li=0,Gm=1,Vm=2,km=3,Wm=4,Xm=5,qm=6,Ym=7,Jh=300,Es=301,bs=302,Fa=303,Ba=304,xo=306,za=1e3,hn=1001,Ha=1002,Fe=1003,fc=1004,Ls=1005,Xe=1006,Vo=1007,Pi=1008,ci=1009,jm=1010,$m=1011,gl=1012,Qh=1013,oi=1014,Xn=1015,tr=1016,td=1017,ed=1018,Ui=1020,Km=1021,dn=1023,Zm=1024,Jm=1025,Ni=1026,Ts=1027,Qm=1028,nd=1029,tg=1030,id=1031,sd=1033,ko=33776,Wo=33777,Xo=33778,qo=33779,pc=35840,mc=35841,gc=35842,_c=35843,rd=36196,vc=37492,xc=37496,Mc=37808,yc=37809,Sc=37810,Ec=37811,bc=37812,Tc=37813,Ac=37814,wc=37815,Rc=37816,Cc=37817,Pc=37818,Lc=37819,Dc=37820,Ic=37821,Yo=36492,Uc=36494,Nc=36495,eg=36283,Oc=36284,Fc=36285,Bc=36286,ng=3200,ig=3201,od=0,sg=1,ri="",Mn="srgb",pi="srgb-linear",_l="display-p3",Mo="display-p3-linear",to="linear",ce="srgb",eo="rec709",no="p3",Wi=7680,zc=519,rg=512,og=513,ag=514,ad=515,lg=516,cg=517,ug=518,hg=519,Ga=35044,Hc="300 es",Va=1035,Yn=2e3,io=2001;class Bi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wr=Math.PI/180,so=180/Math.PI;function ui(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function dg(n,t){return(n%t+t)%t}function jo(n,t,e){return(1-e)*n+e*t}function Gc(n){return(n&n-1)===0&&n!==0}function ka(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const fg={DEG2RAD:Wr};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,i,s,r,a,o,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],v=i[8],y=s[0],p=s[3],d=s[6],A=s[1],S=s[4],b=s[7],I=s[2],w=s[5],T=s[8];return r[0]=a*y+o*A+l*I,r[3]=a*p+o*S+l*w,r[6]=a*d+o*b+l*T,r[1]=c*y+u*A+h*I,r[4]=c*p+u*S+h*w,r[7]=c*d+u*b+h*T,r[2]=f*y+m*A+v*I,r[5]=f*p+m*S+v*w,r[8]=f*d+m*b+v*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,m=c*r-a*l,v=e*h+i*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return t[0]=h*y,t[1]=(s*c-u*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $o=new Xt;function ld(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pg(){const n=ro("canvas");return n.style.display="block",n}const Vc={};function cd(n){n in Vc||(Vc[n]=!0,console.warn(n))}const kc=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wc=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fr={[pi]:{transfer:to,primaries:eo,toReference:n=>n,fromReference:n=>n},[Mn]:{transfer:ce,primaries:eo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Mo]:{transfer:to,primaries:no,toReference:n=>n.applyMatrix3(Wc),fromReference:n=>n.applyMatrix3(kc)},[_l]:{transfer:ce,primaries:no,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Wc),fromReference:n=>n.applyMatrix3(kc).convertLinearToSRGB()}},mg=new Set([pi,Mo]),ie={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!mg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=fr[t].toReference,s=fr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return fr[n].primaries},getTransfer:function(n){return n===ri?to:fr[n].transfer}};function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xi;class ud{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=ro("canvas")),Xi.width=t.width,Xi.height=t.height;const i=Xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ro("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ms(e[i]/255)*255):e[i]=Ms(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gg=0;class hd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zo(s[a].image)):r.push(Zo(s[a]))}else r=Zo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ud.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _g=0;class Ge extends Bi{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,i=hn,s=hn,r=Xe,a=Pi,o=dn,l=ci,c=Ge.DEFAULT_ANISOTROPY,u=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=ui(),this.name="",this.source=new hd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Jh;Ge.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],v=l[9],y=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,b=(m+1)/2,I=(d+1)/2,w=(u+f)/4,T=(h+y)/4,G=(v+p)/4;return S>b&&S>I?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=T/i):b>I?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=G/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=T/r,s=G/r),this.set(i,s,r,e),this}let A=Math.sqrt((p-v)*(p-v)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(p-v)/A,this.y=(h-y)/A,this.z=(f-u)/A,this.w=Math.acos((c+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vg extends Bi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);const r=new Ge(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new hd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends vg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class dd extends Ge{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xg extends Ge{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[a+0],m=r[a+1],v=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=v,t[e+3]=y;return}if(h!==y||l!==f||c!==m||u!==v){let p=1-o;const d=l*f+c*m+u*v+h*y,A=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const I=Math.sqrt(S),w=Math.atan2(I,d*A);p=Math.sin(p*w)/I,o=Math.sin(o*w)/I}const b=o*A;if(l=l*p+f*b,c=c*p+m*b,u=u*p+v*b,h=h*p+y*b,p===1-o){const I=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=I,c*=I,u*=I,h*=I}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+u*h+l*m-c*f,t[e+1]=l*v+u*f+c*h-o*m,t[e+2]=c*v+u*m+o*f-l*h,t[e+3]=u*v-o*h-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"YXZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"ZXY":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"ZYX":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"YZX":this._x=f*u*h+c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h-f*m*v;break;case"XZY":this._x=f*u*h-c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jo=new L,Xc=new Cn;class sr{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pr.copy(i.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),mr.subVectors(this.max,Ds),qi.subVectors(t.a,Ds),Yi.subVectors(t.b,Ds),ji.subVectors(t.c,Ds),Jn.subVectors(Yi,qi),Qn.subVectors(ji,Yi),Mi.subVectors(qi,ji);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-Mi.z,Mi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,Mi.z,0,-Mi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-Mi.y,Mi.x,0];return!Qo(e,qi,Yi,ji,mr)||(e=[1,0,0,0,1,0,0,0,1],!Qo(e,qi,Yi,ji,mr))?!1:(gr.crossVectors(Jn,Qn),e=[gr.x,gr.y,gr.z],Qo(e,qi,Yi,ji,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const In=[new L,new L,new L,new L,new L,new L,new L,new L],ln=new L,pr=new sr,qi=new L,Yi=new L,ji=new L,Jn=new L,Qn=new L,Mi=new L,Ds=new L,mr=new L,gr=new L,yi=new L;function Qo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){yi.fromArray(n,r);const o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=t.dot(yi),c=e.dot(yi),u=i.dot(yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Mg=new sr,Is=new L,ta=new L;class yo{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Mg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Is,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(ta)),this.expandByPoint(Is.copy(t.center).sub(ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new L,ea=new L,_r=new L,ti=new L,na=new L,vr=new L,ia=new L;class So{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ea.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(ea);const r=t.distanceTo(e)*.5,a=-this.direction.dot(_r),o=ti.dot(this.direction),l=-ti.dot(_r),c=ti.lengthSq(),u=Math.abs(1-a*a);let h,f,m,v;if(u>0)if(h=a*l-o,f=a*o-l,v=r*u,h>=0)if(f>=-v)if(f<=v){const y=1/u;h*=y,f*=y,m=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ea).addScaledVector(_r,f),m}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const i=Un.dot(this.direction),s=Un.dot(Un)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,i,s,r){na.subVectors(e,t),vr.subVectors(i,t),ia.crossVectors(na,vr);let a=this.direction.dot(ia),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,t);const l=o*this.direction.dot(vr.crossVectors(ti,vr));if(l<0)return null;const c=o*this.direction.dot(na.cross(ti));if(c<0||l+c>a)return null;const u=-o*ti.dot(ia);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,i,s,r,a,o,l,c,u,h,f,m,v,y,p){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,f,m,v,y,p)}set(t,e,i,s,r,a,o,l,c,u,h,f,m,v,y,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=v,d[11]=y,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*u,m=a*h,v=o*u,y=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+v*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=v+m*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*u,m=l*h,v=c*u,y=c*h;e[0]=f+y*o,e[4]=v*o-m,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=m*o-v,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*u,m=l*h,v=c*u,y=c*h;e[0]=f-y*o,e[4]=-a*h,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*u,m=a*h,v=o*u,y=o*h;e[0]=l*u,e[4]=v*c-m,e[8]=f*c+y,e[1]=l*h,e[5]=y*c+f,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,m=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=y-f*h,e[8]=v*h+m,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*h+v,e[10]=f-y*h}else if(t.order==="XZY"){const f=a*l,m=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+y,e[5]=a*u,e[9]=m*h-v,e[2]=v*h-m,e[6]=o*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yg,t,Sg)}lookAt(t,e,i){const s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),ei.crossVectors(i,$e),ei.lengthSq()===0&&(Math.abs(i.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),ei.crossVectors(i,$e)),ei.normalize(),xr.crossVectors($e,ei),s[0]=ei.x,s[4]=xr.x,s[8]=$e.x,s[1]=ei.y,s[5]=xr.y,s[9]=$e.y,s[2]=ei.z,s[6]=xr.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],v=i[2],y=i[6],p=i[10],d=i[14],A=i[3],S=i[7],b=i[11],I=i[15],w=s[0],T=s[4],G=s[8],J=s[12],x=s[1],R=s[5],st=s[9],rt=s[13],U=s[2],et=s[6],z=s[10],O=s[14],F=s[3],tt=s[7],ot=s[11],ft=s[15];return r[0]=a*w+o*x+l*U+c*F,r[4]=a*T+o*R+l*et+c*tt,r[8]=a*G+o*st+l*z+c*ot,r[12]=a*J+o*rt+l*O+c*ft,r[1]=u*w+h*x+f*U+m*F,r[5]=u*T+h*R+f*et+m*tt,r[9]=u*G+h*st+f*z+m*ot,r[13]=u*J+h*rt+f*O+m*ft,r[2]=v*w+y*x+p*U+d*F,r[6]=v*T+y*R+p*et+d*tt,r[10]=v*G+y*st+p*z+d*ot,r[14]=v*J+y*rt+p*O+d*ft,r[3]=A*w+S*x+b*U+I*F,r[7]=A*T+S*R+b*et+I*tt,r[11]=A*G+S*st+b*z+I*ot,r[15]=A*J+S*rt+b*O+I*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],m=t[14],v=t[3],y=t[7],p=t[11],d=t[15];return v*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*m-i*l*m)+y*(+e*l*m-e*c*f+r*a*f-s*a*m+s*c*u-r*l*u)+p*(+e*c*h-e*o*m-r*a*h+i*a*m+r*o*u-i*c*u)+d*(-s*o*u-e*l*h+e*o*f+s*a*h-i*a*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],m=t[11],v=t[12],y=t[13],p=t[14],d=t[15],A=h*p*c-y*f*c+y*l*m-o*p*m-h*l*d+o*f*d,S=v*f*c-u*p*c-v*l*m+a*p*m+u*l*d-a*f*d,b=u*y*c-v*h*c+v*o*m-a*y*m-u*o*d+a*h*d,I=v*h*l-u*y*l-v*o*f+a*y*f+u*o*p-a*h*p,w=e*A+i*S+s*b+r*I;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=A*T,t[1]=(y*f*r-h*p*r-y*s*m+i*p*m+h*s*d-i*f*d)*T,t[2]=(o*p*r-y*l*r+y*s*c-i*p*c-o*s*d+i*l*d)*T,t[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*m-i*l*m)*T,t[4]=S*T,t[5]=(u*p*r-v*f*r+v*s*m-e*p*m-u*s*d+e*f*d)*T,t[6]=(v*l*r-a*p*r-v*s*c+e*p*c+a*s*d-e*l*d)*T,t[7]=(a*f*r-u*l*r+u*s*c-e*f*c-a*s*m+e*l*m)*T,t[8]=b*T,t[9]=(v*h*r-u*y*r-v*i*m+e*y*m+u*i*d-e*h*d)*T,t[10]=(a*y*r-v*o*r+v*i*c-e*y*c-a*i*d+e*o*d)*T,t[11]=(u*o*r-a*h*r-u*i*c+e*h*c+a*i*m-e*o*m)*T,t[12]=I*T,t[13]=(u*y*s-v*h*s+v*i*f-e*y*f-u*i*p+e*h*p)*T,t[14]=(v*o*s-a*y*s-v*i*l+e*y*l+a*i*p-e*o*p)*T,t[15]=(a*h*s-u*o*s+u*i*l-e*h*l-a*i*f+e*o*f)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,m=r*u,v=r*h,y=a*u,p=a*h,d=o*h,A=l*c,S=l*u,b=l*h,I=i.x,w=i.y,T=i.z;return s[0]=(1-(y+d))*I,s[1]=(m+b)*I,s[2]=(v-S)*I,s[3]=0,s[4]=(m-b)*w,s[5]=(1-(f+d))*w,s[6]=(p+A)*w,s[7]=0,s[8]=(v+S)*T,s[9]=(p-A)*T,s[10]=(1-(f+y))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);const c=1/r,u=1/a,h=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,e.setFromRotationMatrix(cn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Yn){const l=this.elements,c=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s);let m,v;if(o===Yn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===io)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Yn){const l=this.elements,c=1/(e-t),u=1/(i-s),h=1/(a-r),f=(e+t)*c,m=(i+s)*u;let v,y;if(o===Yn)v=(a+r)*h,y=-2*h;else if(o===io)v=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const $i=new L,cn=new ue,yg=new L(0,0,0),Sg=new L(1,1,1),ei=new L,xr=new L,$e=new L,qc=new ue,Yc=new Cn;class Pn{constructor(t=0,e=0,i=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Eg=0;const jc=new L,Ki=new Cn,Nn=new ue,Mr=new L,Us=new L,bg=new L,Tg=new Cn,$c=new L(1,0,0),Kc=new L(0,1,0),Zc=new L(0,0,1),Ag={type:"added"},wg={type:"removed"},sa={type:"childadded",child:null},ra={type:"childremoved",child:null};class _e extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new L,e=new Pn,i=new Cn,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Xt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mr.copy(t):Mr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Us,Mr,this.up):Nn.lookAt(Mr,Us,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ag),sa.child=t,this.dispatchEvent(sa),sa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wg),ra.child=t,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,bg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}_e.DEFAULT_UP=new L(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new L,On=new L,oa=new L,Fn=new L,Zi=new L,Ji=new L,Jc=new L,aa=new L,la=new L,ca=new L;class fn{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),un.subVectors(t,e),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){un.subVectors(s,e),On.subVectors(i,e),oa.subVectors(t,e);const a=un.dot(un),o=un.dot(On),l=un.dot(oa),c=On.dot(On),u=On.dot(oa),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,m=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-m-v,v,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static isFrontFacing(t,e,i,s){return un.subVectors(i,e),On.subVectors(t,e),un.cross(On).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),On.subVectors(this.a,this.b),un.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return fn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Zi.subVectors(s,i),Ji.subVectors(r,i),aa.subVectors(t,i);const l=Zi.dot(aa),c=Ji.dot(aa);if(l<=0&&c<=0)return e.copy(i);la.subVectors(t,s);const u=Zi.dot(la),h=Ji.dot(la);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(Zi,a);ca.subVectors(t,r);const m=Zi.dot(ca),v=Ji.dot(ca);if(v>=0&&m<=v)return e.copy(r);const y=m*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(Ji,o);const p=u*v-m*h;if(p<=0&&h-u>=0&&m-v>=0)return Jc.subVectors(r,s),o=(h-u)/(h-u+(m-v)),e.copy(s).addScaledVector(Jc,o);const d=1/(p+y+f);return a=y*d,o=f*d,e.copy(i).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},yr={h:0,s:0,l:0};function ua(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class $t{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=dg(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ua(a,r,t+1/3),this.g=ua(a,r,t),this.b=ua(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){const i=fd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ie.fromWorkingColorSpace(Ce.copy(this),t),Math.round(De(Ce.r*255,0,255))*65536+Math.round(De(Ce.g*255,0,255))*256+Math.round(De(Ce.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ce.copy(this),e);const i=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Mn){ie.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,i=Ce.g,s=Ce.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(yr);const i=jo(ni.h,yr.h,e),s=jo(ni.s,yr.s,e),r=jo(ni.l,yr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new $t;$t.NAMES=fd;let Rg=0;class zi extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=xs,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Oa,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(i.blending=this.blending),this.side!==di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Na&&(i.blendSrc=this.blendSrc),this.blendDst!==Oa&&(i.blendDst=this.blendDst),this.blendEquation!==Ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class oo extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new L,Sr=new Ct;class Qe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ga,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return cd("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Tn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ga&&(t.usage=this.usage),t}}class pd extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class md extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class tn extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Cg=0;const nn=new ue,ha=new _e,Qi=new L,Ke=new sr,Ns=new sr,Ee=new L;class an extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?md:pd)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,i){return nn.makeTranslation(t,e,i),this.applyMatrix4(nn),this}scale(t,e,i){return nn.makeScale(t,e,i),this.applyMatrix4(nn),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new tn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Ke.min,Ns.min),Ke.expandByPoint(Ee),Ee.addVectors(Ke.max,Ns.max),Ke.expandByPoint(Ee)):(Ke.expandByPoint(Ns.min),Ke.expandByPoint(Ns.max))}Ke.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ee.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),Ee.add(Qi)),s=Math.max(s,i.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let G=0;G<i.count;G++)o[G]=new L,l[G]=new L;const c=new L,u=new L,h=new L,f=new Ct,m=new Ct,v=new Ct,y=new L,p=new L;function d(G,J,x){c.fromBufferAttribute(i,G),u.fromBufferAttribute(i,J),h.fromBufferAttribute(i,x),f.fromBufferAttribute(r,G),m.fromBufferAttribute(r,J),v.fromBufferAttribute(r,x),u.sub(c),h.sub(c),m.sub(f),v.sub(f);const R=1/(m.x*v.y-v.x*m.y);isFinite(R)&&(y.copy(u).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(R),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(R),o[G].add(y),o[J].add(y),o[x].add(y),l[G].add(p),l[J].add(p),l[x].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let G=0,J=A.length;G<J;++G){const x=A[G],R=x.start,st=x.count;for(let rt=R,U=R+st;rt<U;rt+=3)d(t.getX(rt+0),t.getX(rt+1),t.getX(rt+2))}const S=new L,b=new L,I=new L,w=new L;function T(G){I.fromBufferAttribute(s,G),w.copy(I);const J=o[G];S.copy(J),S.sub(I.multiplyScalar(I.dot(J))).normalize(),b.crossVectors(w,J);const R=b.dot(l[G])<0?-1:1;a.setXYZW(G,S.x,S.y,S.z,R)}for(let G=0,J=A.length;G<J;++G){const x=A[G],R=x.start,st=x.count;for(let rt=R,U=R+st;rt<U;rt+=3)T(t.getX(rt+0)),T(t.getX(rt+1)),T(t.getX(rt+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let f=0,m=t.count;f<m;f+=3){const v=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let m=0,v=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*u;for(let d=0;d<u;d++)f[v++]=c[m++]}return new Qe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=t(f,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new ue,Si=new So,Er=new yo,tu=new L,ts=new L,es=new L,ns=new L,da=new L,br=new L,Tr=new Ct,Ar=new Ct,wr=new Ct,eu=new L,nu=new L,iu=new L,Rr=new L,Cr=new L;class ze extends _e{constructor(t=new an,e=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(da.fromBufferAttribute(h,t),a?br.addScaledVector(da,u):br.addScaledVector(da.sub(e),u))}e.add(br)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Er.copy(i.boundingSphere),Er.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Er.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Er,tu)===null||Si.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),Si.copy(t.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){const p=f[v],d=a[p.materialIndex],A=Math.max(p.start,m.start),S=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=A,I=S;b<I;b+=3){const w=o.getX(b),T=o.getX(b+1),G=o.getX(b+2);s=Pr(this,d,t,i,c,u,h,w,T,G),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let p=v,d=y;p<d;p+=3){const A=o.getX(p),S=o.getX(p+1),b=o.getX(p+2);s=Pr(this,a,t,i,c,u,h,A,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){const p=f[v],d=a[p.materialIndex],A=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=A,I=S;b<I;b+=3){const w=b,T=b+1,G=b+2;s=Pr(this,d,t,i,c,u,h,w,T,G),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let p=v,d=y;p<d;p+=3){const A=p,S=p+1,b=p+2;s=Pr(this,a,t,i,c,u,h,A,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Pg(n,t,e,i,s,r,a,o){let l;if(t.side===Ye?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===di,o),l===null)return null;Cr.copy(o),Cr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Cr);return c<e.near||c>e.far?null:{distance:c,point:Cr.clone(),object:n}}function Pr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ts),n.getVertexPosition(l,es),n.getVertexPosition(c,ns);const u=Pg(n,t,e,i,ts,es,ns,Rr);if(u){s&&(Tr.fromBufferAttribute(s,o),Ar.fromBufferAttribute(s,l),wr.fromBufferAttribute(s,c),u.uv=fn.getInterpolation(Rr,ts,es,ns,Tr,Ar,wr,new Ct)),r&&(Tr.fromBufferAttribute(r,o),Ar.fromBufferAttribute(r,l),wr.fromBufferAttribute(r,c),u.uv1=fn.getInterpolation(Rr,ts,es,ns,Tr,Ar,wr,new Ct)),a&&(eu.fromBufferAttribute(a,o),nu.fromBufferAttribute(a,l),iu.fromBufferAttribute(a,c),u.normal=fn.getInterpolation(Rr,ts,es,ns,eu,nu,iu,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new L,materialIndex:0};fn.getNormal(ts,es,ns,h.normal),u.face=h}return u}class rr extends an{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,m=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(h,2));function v(y,p,d,A,S,b,I,w,T,G,J){const x=b/T,R=I/G,st=b/2,rt=I/2,U=w/2,et=T+1,z=G+1;let O=0,F=0;const tt=new L;for(let ot=0;ot<z;ot++){const ft=ot*R-rt;for(let vt=0;vt<et;vt++){const Ut=vt*x-st;tt[y]=Ut*A,tt[p]=ft*S,tt[d]=U,c.push(tt.x,tt.y,tt.z),tt[y]=0,tt[p]=0,tt[d]=w>0?1:-1,u.push(tt.x,tt.y,tt.z),h.push(vt/T),h.push(1-ot/G),O+=1}}for(let ot=0;ot<G;ot++)for(let ft=0;ft<T;ft++){const vt=f+ft+et*ot,Ut=f+ft+et*(ot+1),$=f+(ft+1)+et*(ot+1),ht=f+(ft+1)+et*ot;l.push(vt,Ut,ht),l.push(Ut,$,ht),F+=6}o.addGroup(m,F,J),m+=F,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Oe(n){const t={};for(let e=0;e<n.length;e++){const i=As(n[e]);for(const s in i)t[s]=i[s]}return t}function Lg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gd(n){return n.getRenderTarget()===null?n.outputColorSpace:ie.workingColorSpace}const Dg={clone:As,merge:Oe};var Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class _d extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new L,su=new Ct,ru=new Ct;class qe extends _d{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const is=-90,ss=1;class Ng extends _e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(is,ss,t,e);s.layers=this.layers,this.add(s);const r=new qe(is,ss,t,e);r.layers=this.layers,this.add(r);const a=new qe(is,ss,t,e);a.layers=this.layers,this.add(a);const o=new qe(is,ss,t,e);o.layers=this.layers,this.add(o);const l=new qe(is,ss,t,e);l.layers=this.layers,this.add(l);const c=new qe(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class vd extends Ge{constructor(t,e,i,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Es,super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Og extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rr(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:ai});r.uniforms.tEquirect.value=e;const a=new ze(s,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Xe),new Ng(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const fa=new L,Fg=new L,Bg=new Xt;class Gn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=fa.subVectors(i,e).cross(Fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(fa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Bg.getNormalMatrix(t),s=this.coplanarPoint(fa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ei=new yo,Lr=new L;class xl{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],v=s[9],y=s[10],p=s[11],d=s[12],A=s[13],S=s[14],b=s[15];if(i[0].setComponents(l-r,f-c,p-m,b-d).normalize(),i[1].setComponents(l+r,f+c,p+m,b+d).normalize(),i[2].setComponents(l+a,f+u,p+v,b+A).normalize(),i[3].setComponents(l-a,f-u,p-v,b-A).normalize(),i[4].setComponents(l-o,f-h,p-y,b-S).normalize(),e===Yn)i[5].setComponents(l+o,f+h,p+y,b+S).normalize();else if(e===io)i[5].setComponents(o,h,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Lr.x=s.normal.x>0?t.max.x:t.min.x,Lr.y=s.normal.y>0?t.max.y:t.min.y,Lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function xd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zg(n,t){const e=t.isWebGL2,i=new WeakMap;function s(c,u){const h=c.array,f=c.usage,m=h.byteLength,v=n.createBuffer();n.bindBuffer(u,v),n.bufferData(u,h,f),c.onUploadCallback();let y;if(h instanceof Float32Array)y=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=n.SHORT;else if(h instanceof Uint32Array)y=n.UNSIGNED_INT;else if(h instanceof Int32Array)y=n.INT;else if(h instanceof Int8Array)y=n.BYTE;else if(h instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,u,h){const f=u.array,m=u._updateRange,v=u.updateRanges;if(n.bindBuffer(h,c),m.count===-1&&v.length===0&&n.bufferSubData(h,0,f),v.length!==0){for(let y=0,p=v.length;y<p;y++){const d=v[y];e?n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(h,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(h,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}class Eo extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,m=[],v=[],y=[],p=[];for(let d=0;d<u;d++){const A=d*f-a;for(let S=0;S<c;S++){const b=S*h-r;v.push(b,-A,0),y.push(0,0,1),p.push(S/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let A=0;A<o;A++){const S=A+c*d,b=A+c*(d+1),I=A+1+c*(d+1),w=A+1+c*d;m.push(S,b,w),m.push(b,I,w)}this.setIndex(m),this.setAttribute("position",new tn(v,3)),this.setAttribute("normal",new tn(y,3)),this.setAttribute("uv",new tn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.width,t.height,t.widthSegments,t.heightSegments)}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qg=`#ifdef USE_AOMAP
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
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jg=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,$g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qg=`#ifdef USE_IRIDESCENCE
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
#endif`,t_=`#ifdef USE_BUMPMAP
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,c_=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,u_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h_=`vec3 transformedNormal = objectNormal;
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
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g_="gl_FragColor = linearToOutputTexel( gl_FragColor );",__=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,v_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w_=`#ifdef USE_GRADIENTMAP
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
}`,R_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,C_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D_=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,U_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B_=`PhysicalMaterial material;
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
#endif`,z_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,H_=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,G_=`#if defined( RE_IndirectDiffuse )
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
#endif`,V_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,q_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K_=`#if defined( USE_POINTS_UV )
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
#endif`,Z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,n0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,N0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
	#endif
}`,j0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,av=`#define NORMAL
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
}`,lv=`#define PHONG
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
}`,cv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,hv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,fv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,xv=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Hg,alphahash_pars_fragment:Gg,alphamap_fragment:Vg,alphamap_pars_fragment:kg,alphatest_fragment:Wg,alphatest_pars_fragment:Xg,aomap_fragment:qg,aomap_pars_fragment:Yg,batching_pars_vertex:jg,batching_vertex:$g,begin_vertex:Kg,beginnormal_vertex:Zg,bsdfs:Jg,iridescence_fragment:Qg,bumpmap_pars_fragment:t_,clipping_planes_fragment:e_,clipping_planes_pars_fragment:n_,clipping_planes_pars_vertex:i_,clipping_planes_vertex:s_,color_fragment:r_,color_pars_fragment:o_,color_pars_vertex:a_,color_vertex:l_,common:c_,cube_uv_reflection_fragment:u_,defaultnormal_vertex:h_,displacementmap_pars_vertex:d_,displacementmap_vertex:f_,emissivemap_fragment:p_,emissivemap_pars_fragment:m_,colorspace_fragment:g_,colorspace_pars_fragment:__,envmap_fragment:v_,envmap_common_pars_fragment:x_,envmap_pars_fragment:M_,envmap_pars_vertex:y_,envmap_physical_pars_fragment:I_,envmap_vertex:S_,fog_vertex:E_,fog_pars_vertex:b_,fog_fragment:T_,fog_pars_fragment:A_,gradientmap_pars_fragment:w_,lightmap_fragment:R_,lightmap_pars_fragment:C_,lights_lambert_fragment:P_,lights_lambert_pars_fragment:L_,lights_pars_begin:D_,lights_toon_fragment:U_,lights_toon_pars_fragment:N_,lights_phong_fragment:O_,lights_phong_pars_fragment:F_,lights_physical_fragment:B_,lights_physical_pars_fragment:z_,lights_fragment_begin:H_,lights_fragment_maps:G_,lights_fragment_end:V_,logdepthbuf_fragment:k_,logdepthbuf_pars_fragment:W_,logdepthbuf_pars_vertex:X_,logdepthbuf_vertex:q_,map_fragment:Y_,map_pars_fragment:j_,map_particle_fragment:$_,map_particle_pars_fragment:K_,metalnessmap_fragment:Z_,metalnessmap_pars_fragment:J_,morphinstance_vertex:Q_,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:o0,normal_pars_vertex:a0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:f0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:_0,dithering_fragment:v0,dithering_pars_fragment:x0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:E0,shadowmap_vertex:b0,shadowmask_pars_fragment:T0,skinbase_vertex:A0,skinning_pars_vertex:w0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:P0,specularmap_pars_fragment:L0,tonemapping_fragment:D0,tonemapping_pars_fragment:I0,transmission_fragment:U0,transmission_pars_fragment:N0,uv_pars_fragment:O0,uv_pars_vertex:F0,uv_vertex:B0,worldpos_vertex:z0,background_vert:H0,background_frag:G0,backgroundCube_vert:V0,backgroundCube_frag:k0,cube_vert:W0,cube_frag:X0,depth_vert:q0,depth_frag:Y0,distanceRGBA_vert:j0,distanceRGBA_frag:$0,equirect_vert:K0,equirect_frag:Z0,linedashed_vert:J0,linedashed_frag:Q0,meshbasic_vert:tv,meshbasic_frag:ev,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:ov,meshnormal_frag:av,meshphong_vert:lv,meshphong_frag:cv,meshphysical_vert:uv,meshphysical_frag:hv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:_v,sprite_vert:vv,sprite_frag:xv},_t={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},En={basic:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new $t(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Oe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Oe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new $t(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Oe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Oe([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Oe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Oe([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Oe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Oe([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Oe([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Oe([_t.lights,_t.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};En.physical={uniforms:Oe([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Dr={r:0,b:0,g:0},bi=new Pn,Mv=new ue;function yv(n,t,e,i,s,r,a){const o=new $t(0);let l=r===!0?0:1,c,u,h=null,f=0,m=null;function v(p,d){let A=!1,S=d.isScene===!0?d.background:null;S&&S.isTexture&&(S=(d.backgroundBlurriness>0?e:t).get(S)),S===null?y(o,l):S&&S.isColor&&(y(S,1),A=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||A)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),S&&(S.isCubeTexture||S.mapping===xo)?(u===void 0&&(u=new ze(new rr(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:As(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),bi.copy(d.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(bi)),u.material.toneMapped=ie.getTransfer(S.colorSpace)!==ce,(h!==S||f!==S.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,m=n.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ze(new Eo(2,2),new fi({name:"BackgroundMaterial",uniforms:As(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=ie.getTransfer(S.colorSpace)!==ce,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,m=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function y(p,d){p.getRGB(Dr,gd(n)),i.buffers.color.setClear(Dr.r,Dr.g,Dr.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(p,d=1){o.set(p),l=d,y(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,y(o,l)},render:v}}function Sv(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null);let c=l,u=!1;function h(U,et,z,O,F){let tt=!1;if(a){const ot=y(O,z,et);c!==ot&&(c=ot,m(c.object)),tt=d(U,O,z,F),tt&&A(U,O,z,F)}else{const ot=et.wireframe===!0;(c.geometry!==O.id||c.program!==z.id||c.wireframe!==ot)&&(c.geometry=O.id,c.program=z.id,c.wireframe=ot,tt=!0)}F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(tt||u)&&(u=!1,G(U,et,z,O),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function v(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function y(U,et,z){const O=z.wireframe===!0;let F=o[U.id];F===void 0&&(F={},o[U.id]=F);let tt=F[et.id];tt===void 0&&(tt={},F[et.id]=tt);let ot=tt[O];return ot===void 0&&(ot=p(f()),tt[O]=ot),ot}function p(U){const et=[],z=[],O=[];for(let F=0;F<s;F++)et[F]=0,z[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:z,attributeDivisors:O,object:U,attributes:{},index:null}}function d(U,et,z,O){const F=c.attributes,tt=et.attributes;let ot=0;const ft=z.getAttributes();for(const vt in ft)if(ft[vt].location>=0){const $=F[vt];let ht=tt[vt];if(ht===void 0&&(vt==="instanceMatrix"&&U.instanceMatrix&&(ht=U.instanceMatrix),vt==="instanceColor"&&U.instanceColor&&(ht=U.instanceColor)),$===void 0||$.attribute!==ht||ht&&$.data!==ht.data)return!0;ot++}return c.attributesNum!==ot||c.index!==O}function A(U,et,z,O){const F={},tt=et.attributes;let ot=0;const ft=z.getAttributes();for(const vt in ft)if(ft[vt].location>=0){let $=tt[vt];$===void 0&&(vt==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),vt==="instanceColor"&&U.instanceColor&&($=U.instanceColor));const ht={};ht.attribute=$,$&&$.data&&(ht.data=$.data),F[vt]=ht,ot++}c.attributes=F,c.attributesNum=ot,c.index=O}function S(){const U=c.newAttributes;for(let et=0,z=U.length;et<z;et++)U[et]=0}function b(U){I(U,0)}function I(U,et){const z=c.newAttributes,O=c.enabledAttributes,F=c.attributeDivisors;z[U]=1,O[U]===0&&(n.enableVertexAttribArray(U),O[U]=1),F[U]!==et&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,et),F[U]=et)}function w(){const U=c.newAttributes,et=c.enabledAttributes;for(let z=0,O=et.length;z<O;z++)et[z]!==U[z]&&(n.disableVertexAttribArray(z),et[z]=0)}function T(U,et,z,O,F,tt,ot){ot===!0?n.vertexAttribIPointer(U,et,z,F,tt):n.vertexAttribPointer(U,et,z,O,F,tt)}function G(U,et,z,O){if(i.isWebGL2===!1&&(U.isInstancedMesh||O.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;S();const F=O.attributes,tt=z.getAttributes(),ot=et.defaultAttributeValues;for(const ft in tt){const vt=tt[ft];if(vt.location>=0){let Ut=F[ft];if(Ut===void 0&&(ft==="instanceMatrix"&&U.instanceMatrix&&(Ut=U.instanceMatrix),ft==="instanceColor"&&U.instanceColor&&(Ut=U.instanceColor)),Ut!==void 0){const $=Ut.normalized,ht=Ut.itemSize,yt=e.get(Ut);if(yt===void 0)continue;const It=yt.buffer,Pt=yt.type,At=yt.bytesPerElement,Yt=i.isWebGL2===!0&&(Pt===n.INT||Pt===n.UNSIGNED_INT||Ut.gpuType===Qh);if(Ut.isInterleavedBufferAttribute){const Ot=Ut.data,_=Ot.stride,D=Ut.offset;if(Ot.isInstancedInterleavedBuffer){for(let B=0;B<vt.locationSize;B++)I(vt.location+B,Ot.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let B=0;B<vt.locationSize;B++)b(vt.location+B);n.bindBuffer(n.ARRAY_BUFFER,It);for(let B=0;B<vt.locationSize;B++)T(vt.location+B,ht/vt.locationSize,Pt,$,_*At,(D+ht/vt.locationSize*B)*At,Yt)}else{if(Ut.isInstancedBufferAttribute){for(let Ot=0;Ot<vt.locationSize;Ot++)I(vt.location+Ot,Ut.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Ot=0;Ot<vt.locationSize;Ot++)b(vt.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,It);for(let Ot=0;Ot<vt.locationSize;Ot++)T(vt.location+Ot,ht/vt.locationSize,Pt,$,ht*At,ht/vt.locationSize*Ot*At,Yt)}}else if(ot!==void 0){const $=ot[ft];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(vt.location,$);break;case 3:n.vertexAttrib3fv(vt.location,$);break;case 4:n.vertexAttrib4fv(vt.location,$);break;default:n.vertexAttrib1fv(vt.location,$)}}}}w()}function J(){st();for(const U in o){const et=o[U];for(const z in et){const O=et[z];for(const F in O)v(O[F].object),delete O[F];delete et[z]}delete o[U]}}function x(U){if(o[U.id]===void 0)return;const et=o[U.id];for(const z in et){const O=et[z];for(const F in O)v(O[F].object),delete O[F];delete et[z]}delete o[U.id]}function R(U){for(const et in o){const z=o[et];if(z[U.id]===void 0)continue;const O=z[U.id];for(const F in O)v(O[F].object),delete O[F];delete z[U.id]}}function st(){rt(),u=!0,c!==l&&(c=l,m(c.object))}function rt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:st,resetDefaultState:rt,dispose:J,releaseStatesOfGeometry:x,releaseStatesOfProgram:R,initAttributes:S,enableAttribute:b,disableUnusedAttributes:w}}function Ev(n,t,e,i){const s=i.isWebGL2;let r;function a(u){r=u}function o(u,h){n.drawArrays(r,u,h),e.update(h,r,1)}function l(u,h,f){if(f===0)return;let m,v;if(s)m=n,v="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[v](r,u,h,f),e.update(h,r,f)}function c(u,h,f){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<f;v++)this.render(u[v],h[v]);else{m.multiDrawArraysWEBGL(r,u,0,h,0,f);let v=0;for(let y=0;y<f;y++)v+=h[y];e.update(v,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function bv(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=f>0,b=a||t.has("OES_texture_float"),I=S&&b,w=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:A,vertexTextures:S,floatFragmentTextures:b,floatVertexTextures:I,maxSamples:w}}function Tv(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Gn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const v=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{const A=r?0:i,S=A*4;let b=d.clippingState||null;l.value=b,b=u(v,f,S,m);for(let I=0;I!==S;++I)b[I]=e[I];d.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,m,v){const y=h!==null?h.length:0;let p=null;if(y!==0){if(p=l.value,v!==!0||p===null){const d=m+y*4,A=f.matrixWorldInverse;o.getNormalMatrix(A),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,b=m;S!==y;++S,b+=4)a.copy(h[S]).applyMatrix4(A,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function Av(n){let t=new WeakMap;function e(a,o){return o===Fa?a.mapping=Es:o===Ba&&(a.mapping=bs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fa||o===Ba)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Og(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Md extends _d{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ds=4,ou=[.125,.215,.35,.446,.526,.582],Ci=20,pa=new Md,au=new $t;let ma=null,ga=0,_a=0;const wi=(1+Math.sqrt(5))/2,rs=1/wi,lu=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,wi,rs),new L(0,wi,-rs),new L(rs,0,wi),new L(-rs,0,wi),new L(wi,rs,0),new L(-wi,rs,0)];class cu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ma,ga,_a),t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:tr,format:dn,colorSpace:pi,depthBuffer:!1},s=uu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wv(r)),this._blurMaterial=Rv(r,t,e)}return s}_compileMaterial(t){const e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,pa)}_sceneToCubeUV(t,e,i,s){const o=new qe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(au),u.toneMapping=li,u.autoClear=!1;const m=new oo({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),v=new ze(new rr,m);let y=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,y=!0):(m.color.copy(au),y=!0);for(let d=0;d<6;d++){const A=d%3;A===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):A===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const S=this._cubeSize;Ir(s,A*S,d>2?S:0,S,S),u.setRenderTarget(s),y&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Es||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ir(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,pa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lu[(s-1)%lu.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ze(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ci-1),y=r/v,p=isFinite(r)?1+Math.floor(u*y):Ci;p>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ci}`);const d=[];let A=0;for(let T=0;T<Ci;++T){const G=T/y,J=Math.exp(-G*G/2);d.push(J),T===0?A+=J:T<p&&(A+=2*J)}for(let T=0;T<d.length;T++)d[T]=d[T]/A;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=v,f.mipInt.value=S-i;const b=this._sizeLods[s],I=3*b*(s>S-ds?s-S+ds:0),w=4*(this._cubeSize-b);Ir(e,I,w,3*b,2*b),l.setRenderTarget(e),l.render(h,pa)}}function wv(n){const t=[],e=[],i=[];let s=n;const r=n-ds+1+ou.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ds?l=ou[a-n+ds-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,v=6,y=3,p=2,d=1,A=new Float32Array(y*v*m),S=new Float32Array(p*v*m),b=new Float32Array(d*v*m);for(let w=0;w<m;w++){const T=w%3*2/3-1,G=w>2?0:-1,J=[T,G,0,T+2/3,G,0,T+2/3,G+1,0,T,G,0,T+2/3,G+1,0,T,G+1,0];A.set(J,y*v*w),S.set(f,p*v*w);const x=[w,w,w,w,w,w];b.set(x,d*v*w)}const I=new an;I.setAttribute("position",new Qe(A,y)),I.setAttribute("uv",new Qe(S,p)),I.setAttribute("faceIndex",new Qe(b,d)),t.push(I),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function uu(n,t,e){const i=new Oi(n,t,e);return i.texture.mapping=xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ir(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rv(n,t,e){const i=new Float32Array(Ci),s=new L(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function hu(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function du(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function Cv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Fa||l===Ba,u=l===Es||l===bs;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=t.get(o);return e===null&&(e=new cu(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),t.set(o,h),h.texture}else{if(t.has(o))return t.get(o).texture;{const h=o.image;if(c&&h&&h.height>0||u&&h&&s(h)){e===null&&(e=new cu(n));const f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Pv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Lv(n,t,e,i){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);for(const v in f.morphAttributes){const y=f.morphAttributes[v];for(let p=0,d=y.length;p<d;p++)t.remove(y[p])}f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const v in f)t.update(f[v],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const v in m){const y=m[v];for(let p=0,d=y.length;p<d;p++)t.update(y[p],n.ARRAY_BUFFER)}}function c(h){const f=[],m=h.index,v=h.attributes.position;let y=0;if(m!==null){const A=m.array;y=m.version;for(let S=0,b=A.length;S<b;S+=3){const I=A[S+0],w=A[S+1],T=A[S+2];f.push(I,w,w,T,T,I)}}else if(v!==void 0){const A=v.array;y=v.version;for(let S=0,b=A.length/3-1;S<b;S+=3){const I=S+0,w=S+1,T=S+2;f.push(I,w,w,T,T,I)}}else return;const p=new(ld(f)?md:pd)(f,1);p.version=y;const d=r.get(h);d&&t.remove(d),r.set(h,p)}function u(h){const f=r.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Dv(n,t,e,i){const s=i.isWebGL2;let r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function u(m,v){n.drawElements(r,v,o,m*l),e.update(v,r,1)}function h(m,v,y){if(y===0)return;let p,d;if(s)p=n,d="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,v,o,m*l,y),e.update(v,r,y)}function f(m,v,y){if(y===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<y;d++)this.render(m[d]/l,v[d]);else{p.multiDrawElementsWEBGL(r,v,0,o,m,0,y);let d=0;for(let A=0;A<y;A++)d+=v[A];e.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function Iv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Uv(n,t){return n[0]-t[0]}function Nv(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Ov(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,a=new de,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){const f=c.morphTargetInfluences;if(t.isWebGL2===!0){const v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=v!==void 0?v.length:0;let p=r.get(u);if(p===void 0||p.count!==y){let rt=function(){R.dispose(),r.delete(u),u.removeEventListener("dispose",rt)};var m=rt;p!==void 0&&p.texture.dispose();const d=u.morphAttributes.position!==void 0,A=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,b=u.morphAttributes.position||[],I=u.morphAttributes.normal||[],w=u.morphAttributes.color||[];let T=0;d===!0&&(T=1),A===!0&&(T=2),S===!0&&(T=3);let G=u.attributes.position.count*T,J=1;G>t.maxTextureSize&&(J=Math.ceil(G/t.maxTextureSize),G=t.maxTextureSize);const x=new Float32Array(G*J*4*y),R=new dd(x,G,J,y);R.type=Xn,R.needsUpdate=!0;const st=T*4;for(let U=0;U<y;U++){const et=b[U],z=I[U],O=w[U],F=G*J*4*U;for(let tt=0;tt<et.count;tt++){const ot=tt*st;d===!0&&(a.fromBufferAttribute(et,tt),x[F+ot+0]=a.x,x[F+ot+1]=a.y,x[F+ot+2]=a.z,x[F+ot+3]=0),A===!0&&(a.fromBufferAttribute(z,tt),x[F+ot+4]=a.x,x[F+ot+5]=a.y,x[F+ot+6]=a.z,x[F+ot+7]=0),S===!0&&(a.fromBufferAttribute(O,tt),x[F+ot+8]=a.x,x[F+ot+9]=a.y,x[F+ot+10]=a.z,x[F+ot+11]=O.itemSize===4?a.w:1)}}p={count:y,texture:R,size:new Ct(G,J)},r.set(u,p),u.addEventListener("dispose",rt)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let d=0;for(let S=0;S<f.length;S++)d+=f[S];const A=u.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",A),h.getUniforms().setValue(n,"morphTargetInfluences",f)}h.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}else{const v=f===void 0?0:f.length;let y=i[u.id];if(y===void 0||y.length!==v){y=[];for(let b=0;b<v;b++)y[b]=[b,0];i[u.id]=y}for(let b=0;b<v;b++){const I=y[b];I[0]=b,I[1]=f[b]}y.sort(Nv);for(let b=0;b<8;b++)b<v&&y[b][1]?(o[b][0]=y[b][0],o[b][1]=y[b][1]):(o[b][0]=Number.MAX_SAFE_INTEGER,o[b][1]=0);o.sort(Uv);const p=u.morphAttributes.position,d=u.morphAttributes.normal;let A=0;for(let b=0;b<8;b++){const I=o[b],w=I[0],T=I[1];w!==Number.MAX_SAFE_INTEGER&&T?(p&&u.getAttribute("morphTarget"+b)!==p[w]&&u.setAttribute("morphTarget"+b,p[w]),d&&u.getAttribute("morphNormal"+b)!==d[w]&&u.setAttribute("morphNormal"+b,d[w]),s[b]=T,A+=T):(p&&u.hasAttribute("morphTarget"+b)===!0&&u.deleteAttribute("morphTarget"+b),d&&u.hasAttribute("morphNormal"+b)===!0&&u.deleteAttribute("morphNormal"+b),s[b]=0)}const S=u.morphTargetsRelative?1:1-A;h.getUniforms().setValue(n,"morphTargetBaseInfluence",S),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Fv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class yd extends Ge{constructor(t,e,i,s,r,a,o,l,c,u){if(u=u!==void 0?u:Ni,u!==Ni&&u!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ni&&(i=oi),i===void 0&&u===Ts&&(i=Ui),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=l!==void 0?l:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Sd=new Ge,Ed=new yd(1,1);Ed.compareFunction=ad;const bd=new dd,Td=new xg,Ad=new vd,fu=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),_u=new Float32Array(4);function ws(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Me(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bo(n,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2fv(this.addr,t),ye(e,t)}}function Hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;n.uniform3fv(this.addr,t),ye(e,t)}}function Gv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4fv(this.addr,t),ye(e,t)}}function Vv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,i))return;_u.set(i),n.uniformMatrix2fv(this.addr,!1,_u),ye(e,i)}}function kv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,i))return;gu.set(i),n.uniformMatrix3fv(this.addr,!1,gu),ye(e,i)}}function Wv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,i))return;mu.set(i),n.uniformMatrix4fv(this.addr,!1,mu),ye(e,i)}}function Xv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2iv(this.addr,t),ye(e,t)}}function Yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;n.uniform3iv(this.addr,t),ye(e,t)}}function jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4iv(this.addr,t),ye(e,t)}}function $v(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2uiv(this.addr,t),ye(e,t)}}function Zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;n.uniform3uiv(this.addr,t),ye(e,t)}}function Jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4uiv(this.addr,t),ye(e,t)}}function Qv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?Ed:Sd;e.setTexture2D(t||r,s)}function tx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Td,s)}function ex(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ad,s)}function nx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bd,s)}function ix(n){switch(n){case 5126:return Bv;case 35664:return zv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return kv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return jv;case 5125:return $v;case 36294:return Kv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(n,t){n.uniform1fv(this.addr,t)}function rx(n,t){const e=ws(t,this.size,2);n.uniform2fv(this.addr,e)}function ox(n,t){const e=ws(t,this.size,3);n.uniform3fv(this.addr,e)}function ax(n,t){const e=ws(t,this.size,4);n.uniform4fv(this.addr,e)}function lx(n,t){const e=ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cx(n,t){const e=ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ux(n,t){const e=ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hx(n,t){n.uniform1iv(this.addr,t)}function dx(n,t){n.uniform2iv(this.addr,t)}function fx(n,t){n.uniform3iv(this.addr,t)}function px(n,t){n.uniform4iv(this.addr,t)}function mx(n,t){n.uniform1uiv(this.addr,t)}function gx(n,t){n.uniform2uiv(this.addr,t)}function _x(n,t){n.uniform3uiv(this.addr,t)}function vx(n,t){n.uniform4uiv(this.addr,t)}function xx(n,t,e){const i=this.cache,s=t.length,r=bo(e,s);Me(i,r)||(n.uniform1iv(this.addr,r),ye(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Sd,r[a])}function Mx(n,t,e){const i=this.cache,s=t.length,r=bo(e,s);Me(i,r)||(n.uniform1iv(this.addr,r),ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Td,r[a])}function yx(n,t,e){const i=this.cache,s=t.length,r=bo(e,s);Me(i,r)||(n.uniform1iv(this.addr,r),ye(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ad,r[a])}function Sx(n,t,e){const i=this.cache,s=t.length,r=bo(e,s);Me(i,r)||(n.uniform1iv(this.addr,r),ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bd,r[a])}function Ex(n){switch(n){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return ux;case 5124:case 35670:return hx;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Sx}}class bx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}}class Tx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ex(e.type)}}class Ax{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const va=/(\w+)(\])?(\[|\.)?/g;function vu(n,t){n.seq.push(t),n.map[t.id]=t}function wx(n,t,e){const i=n.name,s=i.length;for(va.lastIndex=0;;){const r=va.exec(i),a=va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vu(e,c===void 0?new bx(o,n,t):new Tx(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Ax(o),vu(e,h)),e=h}}}class Xr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);wx(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function xu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Rx=37297;let Cx=0;function Px(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Lx(n){const t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(n);let i;switch(t===e?i="":t===no&&e===eo?i="LinearDisplayP3ToLinearSRGB":t===eo&&e===no&&(i="LinearSRGBToLinearDisplayP3"),n){case pi:case Mo:return[i,"LinearTransferOETF"];case Mn:case _l:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Mu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Px(n.getShaderSource(t),a)}else return s}function Dx(n,t){const e=Lx(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ix(n,t){let e;switch(t){case Gm:e="Linear";break;case Vm:e="Reinhard";break;case km:e="OptimizedCineon";break;case Wm:e="ACESFilmic";break;case qm:e="AgX";break;case Ym:e="Neutral";break;case Xm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ux(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(fs).join(`
`)}function Nx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function Ox(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function fs(n){return n!==""}function yu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Su(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wa(n){return n.replace(Bx,Hx)}const zx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Hx(n,t){let e=Wt[t];if(e===void 0){const i=zx.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wa(e)}const Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(n){return n.replace(Gx,Vx)}function Vx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(t+=`precision ${n.precision} sampler3D;
		precision ${n.precision} sampler2DArray;
		precision ${n.precision} sampler2DShadow;
		precision ${n.precision} samplerCubeShadow;
		precision ${n.precision} sampler2DArrayShadow;
		precision ${n.precision} isampler2D;
		precision ${n.precision} isampler3D;
		precision ${n.precision} isamplerCube;
		precision ${n.precision} isampler2DArray;
		precision ${n.precision} usampler2D;
		precision ${n.precision} usampler3D;
		precision ${n.precision} usamplerCube;
		precision ${n.precision} usampler2DArray;
		`),n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function kx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function Wx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Es:case bs:t="ENVMAP_TYPE_CUBE";break;case xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function qx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zh:t="ENVMAP_BLENDING_MULTIPLY";break;case zm:t="ENVMAP_BLENDING_MIX";break;case Hm:t="ENVMAP_BLENDING_ADD";break}return t}function Yx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function jx(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=kx(e),c=Wx(e),u=Xx(e),h=qx(e),f=Yx(e),m=e.isWebGL2?"":Ux(e),v=Nx(e),y=Ox(r),p=s.createProgram();let d,A,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(fs).join(`
`),d.length>0&&(d+=`
`),A=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(fs).join(`
`),A.length>0&&(A+=`
`)):(d=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),A=[m,bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Wt.tonemapping_pars_fragment:"",e.toneMapping!==li?Ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Dx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),a=Wa(a),a=yu(a,e),a=Su(a,e),o=Wa(o),o=yu(o,e),o=Su(o,e),a=Eu(a),o=Eu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,A=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);const b=S+d+a,I=S+A+o,w=xu(s,s.VERTEX_SHADER,b),T=xu(s,s.FRAGMENT_SHADER,I);s.attachShader(p,w),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function G(st){if(n.debug.checkShaderErrors){const rt=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(w).trim(),et=s.getShaderInfoLog(T).trim();let z=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,T);else{const F=Mu(s,w,"vertex"),tt=Mu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+st.name+`
Material Type: `+st.type+`

Program Info Log: `+rt+`
`+F+`
`+tt)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(U===""||et==="")&&(O=!1);O&&(st.diagnostics={runnable:z,programLog:rt,vertexShader:{log:U,prefix:d},fragmentShader:{log:et,prefix:A}})}s.deleteShader(w),s.deleteShader(T),J=new Xr(s,p),x=Fx(s,p)}let J;this.getUniforms=function(){return J===void 0&&G(this),J};let x;this.getAttributes=function(){return x===void 0&&G(this),x};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Rx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=T,this}let $x=0;class Kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Zx(t),e.set(t,i)),i}}class Zx{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}}function Jx(n,t,e,i,s,r,a){const o=new vl,l=new Kx,c=new Set,u=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,m=s.vertexTextures;let v=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function d(x,R,st,rt,U){const et=rt.fog,z=U.geometry,O=x.isMeshStandardMaterial?rt.environment:null,F=(x.isMeshStandardMaterial?e:t).get(x.envMap||O),tt=F&&F.mapping===xo?F.image.height:null,ot=y[x.type];x.precision!==null&&(v=s.getMaxPrecision(x.precision),v!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",v,"instead."));const ft=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=ft!==void 0?ft.length:0;let Ut=0;z.morphAttributes.position!==void 0&&(Ut=1),z.morphAttributes.normal!==void 0&&(Ut=2),z.morphAttributes.color!==void 0&&(Ut=3);let $,ht,yt,It;if(ot){const te=En[ot];$=te.vertexShader,ht=te.fragmentShader}else $=x.vertexShader,ht=x.fragmentShader,l.update(x),yt=l.getVertexShaderID(x),It=l.getFragmentShaderID(x);const Pt=n.getRenderTarget(),At=U.isInstancedMesh===!0,Yt=U.isBatchedMesh===!0,Ot=!!x.map,_=!!x.matcap,D=!!F,B=!!x.aoMap,Y=!!x.lightMap,k=!!x.bumpMap,Z=!!x.normalMap,it=!!x.displacementMap,nt=!!x.emissiveMap,lt=!!x.metalnessMap,M=!!x.roughnessMap,g=x.anisotropy>0,N=x.clearcoat>0,H=x.iridescence>0,j=x.sheen>0,Q=x.transmission>0,Et=g&&!!x.anisotropyMap,gt=N&&!!x.clearcoatMap,ct=N&&!!x.clearcoatNormalMap,pt=N&&!!x.clearcoatRoughnessMap,Dt=H&&!!x.iridescenceMap,ut=H&&!!x.iridescenceThicknessMap,ee=j&&!!x.sheenColorMap,zt=j&&!!x.sheenRoughnessMap,bt=!!x.specularMap,xt=!!x.specularColorMap,Rt=!!x.specularIntensityMap,C=Q&&!!x.transmissionMap,at=Q&&!!x.thicknessMap,wt=!!x.gradientMap,P=!!x.alphaMap,mt=x.alphaTest>0,W=!!x.alphaHash,dt=!!x.extensions;let St=li;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(St=n.toneMapping);const jt={isWebGL2:h,shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:ht,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:v,batching:Yt,instancing:At,instancingColor:At&&U.instanceColor!==null,instancingMorph:At&&U.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:pi,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:_,envMap:D,envMapMode:D&&F.mapping,envMapCubeUVHeight:tt,aoMap:B,lightMap:Y,bumpMap:k,normalMap:Z,displacementMap:m&&it,emissiveMap:nt,normalMapObjectSpace:Z&&x.normalMapType===sg,normalMapTangentSpace:Z&&x.normalMapType===od,metalnessMap:lt,roughnessMap:M,anisotropy:g,anisotropyMap:Et,clearcoat:N,clearcoatMap:gt,clearcoatNormalMap:ct,clearcoatRoughnessMap:pt,iridescence:H,iridescenceMap:Dt,iridescenceThicknessMap:ut,sheen:j,sheenColorMap:ee,sheenRoughnessMap:zt,specularMap:bt,specularColorMap:xt,specularIntensityMap:Rt,transmission:Q,transmissionMap:C,thicknessMap:at,gradientMap:wt,opaque:x.transparent===!1&&x.blending===xs&&x.alphaToCoverage===!1,alphaMap:P,alphaTest:mt,alphaHash:W,combine:x.combine,mapUv:Ot&&p(x.map.channel),aoMapUv:B&&p(x.aoMap.channel),lightMapUv:Y&&p(x.lightMap.channel),bumpMapUv:k&&p(x.bumpMap.channel),normalMapUv:Z&&p(x.normalMap.channel),displacementMapUv:it&&p(x.displacementMap.channel),emissiveMapUv:nt&&p(x.emissiveMap.channel),metalnessMapUv:lt&&p(x.metalnessMap.channel),roughnessMapUv:M&&p(x.roughnessMap.channel),anisotropyMapUv:Et&&p(x.anisotropyMap.channel),clearcoatMapUv:gt&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:ct&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:zt&&p(x.sheenRoughnessMap.channel),specularMapUv:bt&&p(x.specularMap.channel),specularColorMapUv:xt&&p(x.specularColorMap.channel),specularIntensityMapUv:Rt&&p(x.specularIntensityMap.channel),transmissionMapUv:C&&p(x.transmissionMap.channel),thicknessMapUv:at&&p(x.thicknessMap.channel),alphaMapUv:P&&p(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Z||g),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Ot||P),fog:!!et,useFog:x.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ut,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&st.length>0,shadowMapType:n.shadowMap.type,toneMapping:St,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wn,flipSided:x.side===Ye,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:dt&&x.extensions.derivatives===!0,extensionFragDepth:dt&&x.extensions.fragDepth===!0,extensionDrawBuffers:dt&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:dt&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:dt&&x.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function A(x){const R=[];if(x.shaderID?R.push(x.shaderID):(R.push(x.customVertexShaderID),R.push(x.customFragmentShaderID)),x.defines!==void 0)for(const st in x.defines)R.push(st),R.push(x.defines[st]);return x.isRawShaderMaterial===!1&&(S(R,x),b(R,x),R.push(n.outputColorSpace)),R.push(x.customProgramCacheKey),R.join()}function S(x,R){x.push(R.precision),x.push(R.outputColorSpace),x.push(R.envMapMode),x.push(R.envMapCubeUVHeight),x.push(R.mapUv),x.push(R.alphaMapUv),x.push(R.lightMapUv),x.push(R.aoMapUv),x.push(R.bumpMapUv),x.push(R.normalMapUv),x.push(R.displacementMapUv),x.push(R.emissiveMapUv),x.push(R.metalnessMapUv),x.push(R.roughnessMapUv),x.push(R.anisotropyMapUv),x.push(R.clearcoatMapUv),x.push(R.clearcoatNormalMapUv),x.push(R.clearcoatRoughnessMapUv),x.push(R.iridescenceMapUv),x.push(R.iridescenceThicknessMapUv),x.push(R.sheenColorMapUv),x.push(R.sheenRoughnessMapUv),x.push(R.specularMapUv),x.push(R.specularColorMapUv),x.push(R.specularIntensityMapUv),x.push(R.transmissionMapUv),x.push(R.thicknessMapUv),x.push(R.combine),x.push(R.fogExp2),x.push(R.sizeAttenuation),x.push(R.morphTargetsCount),x.push(R.morphAttributeCount),x.push(R.numDirLights),x.push(R.numPointLights),x.push(R.numSpotLights),x.push(R.numSpotLightMaps),x.push(R.numHemiLights),x.push(R.numRectAreaLights),x.push(R.numDirLightShadows),x.push(R.numPointLightShadows),x.push(R.numSpotLightShadows),x.push(R.numSpotLightShadowsWithMaps),x.push(R.numLightProbes),x.push(R.shadowMapType),x.push(R.toneMapping),x.push(R.numClippingPlanes),x.push(R.numClipIntersection),x.push(R.depthPacking)}function b(x,R){o.disableAll(),R.isWebGL2&&o.enable(0),R.supportsVertexTextures&&o.enable(1),R.instancing&&o.enable(2),R.instancingColor&&o.enable(3),R.instancingMorph&&o.enable(4),R.matcap&&o.enable(5),R.envMap&&o.enable(6),R.normalMapObjectSpace&&o.enable(7),R.normalMapTangentSpace&&o.enable(8),R.clearcoat&&o.enable(9),R.iridescence&&o.enable(10),R.alphaTest&&o.enable(11),R.vertexColors&&o.enable(12),R.vertexAlphas&&o.enable(13),R.vertexUv1s&&o.enable(14),R.vertexUv2s&&o.enable(15),R.vertexUv3s&&o.enable(16),R.vertexTangents&&o.enable(17),R.anisotropy&&o.enable(18),R.alphaHash&&o.enable(19),R.batching&&o.enable(20),x.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.skinning&&o.enable(4),R.morphTargets&&o.enable(5),R.morphNormals&&o.enable(6),R.morphColors&&o.enable(7),R.premultipliedAlpha&&o.enable(8),R.shadowMapEnabled&&o.enable(9),R.useLegacyLights&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.alphaToCoverage&&o.enable(20),x.push(o.mask)}function I(x){const R=y[x.type];let st;if(R){const rt=En[R];st=Dg.clone(rt.uniforms)}else st=x.uniforms;return st}function w(x,R){let st;for(let rt=0,U=u.length;rt<U;rt++){const et=u[rt];if(et.cacheKey===R){st=et,++st.usedTimes;break}}return st===void 0&&(st=new jx(n,R,x,r),u.push(st)),st}function T(x){if(--x.usedTimes===0){const R=u.indexOf(x);u[R]=u[u.length-1],u.pop(),x.destroy()}}function G(x){l.remove(x)}function J(){l.dispose()}return{getParameters:d,getProgramCacheKey:A,getUniforms:I,acquireProgram:w,releaseProgram:T,releaseShaderCache:G,programs:u,dispose:J}}function Qx(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function tM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Tu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Au(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h,f,m,v,y,p){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:v,renderOrder:h.renderOrder,z:y,group:p},n[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=v,d.renderOrder=h.renderOrder,d.z=y,d.group=p),t++,d}function o(h,f,m,v,y,p){const d=a(h,f,m,v,y,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(h,f,m,v,y,p){const d=a(h,f,m,v,y,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(h,f){e.length>1&&e.sort(h||tM),i.length>1&&i.sort(f||Tu),s.length>1&&s.sort(f||Tu)}function u(){for(let h=t,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function eM(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Au,n.set(i,[a])):s>=r.length?(a=new Au,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function nM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new $t};break;case"SpotLight":e={position:new L,direction:new L,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function iM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let sM=0;function rM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function oM(n,t){const e=new nM,i=iM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new L);const r=new L,a=new ue,o=new ue;function l(u,h){let f=0,m=0,v=0;for(let st=0;st<9;st++)s.probe[st].set(0,0,0);let y=0,p=0,d=0,A=0,S=0,b=0,I=0,w=0,T=0,G=0,J=0;u.sort(rM);const x=h===!0?Math.PI:1;for(let st=0,rt=u.length;st<rt;st++){const U=u[st],et=U.color,z=U.intensity,O=U.distance,F=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=et.r*z*x,m+=et.g*z*x,v+=et.b*z*x;else if(U.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(U.sh.coefficients[tt],z);J++}else if(U.isDirectionalLight){const tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*x),U.castShadow){const ot=U.shadow,ft=i.get(U);ft.shadowBias=ot.bias,ft.shadowNormalBias=ot.normalBias,ft.shadowRadius=ot.radius,ft.shadowMapSize=ot.mapSize,s.directionalShadow[y]=ft,s.directionalShadowMap[y]=F,s.directionalShadowMatrix[y]=U.shadow.matrix,b++}s.directional[y]=tt,y++}else if(U.isSpotLight){const tt=e.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(et).multiplyScalar(z*x),tt.distance=O,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,s.spot[d]=tt;const ot=U.shadow;if(U.map&&(s.spotLightMap[T]=U.map,T++,ot.updateMatrices(U),U.castShadow&&G++),s.spotLightMatrix[d]=ot.matrix,U.castShadow){const ft=i.get(U);ft.shadowBias=ot.bias,ft.shadowNormalBias=ot.normalBias,ft.shadowRadius=ot.radius,ft.shadowMapSize=ot.mapSize,s.spotShadow[d]=ft,s.spotShadowMap[d]=F,w++}d++}else if(U.isRectAreaLight){const tt=e.get(U);tt.color.copy(et).multiplyScalar(z),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),s.rectArea[A]=tt,A++}else if(U.isPointLight){const tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*x),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){const ot=U.shadow,ft=i.get(U);ft.shadowBias=ot.bias,ft.shadowNormalBias=ot.normalBias,ft.shadowRadius=ot.radius,ft.shadowMapSize=ot.mapSize,ft.shadowCameraNear=ot.camera.near,ft.shadowCameraFar=ot.camera.far,s.pointShadow[p]=ft,s.pointShadowMap[p]=F,s.pointShadowMatrix[p]=U.shadow.matrix,I++}s.point[p]=tt,p++}else if(U.isHemisphereLight){const tt=e.get(U);tt.skyColor.copy(U.color).multiplyScalar(z*x),tt.groundColor.copy(U.groundColor).multiplyScalar(z*x),s.hemi[S]=tt,S++}}A>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=v;const R=s.hash;(R.directionalLength!==y||R.pointLength!==p||R.spotLength!==d||R.rectAreaLength!==A||R.hemiLength!==S||R.numDirectionalShadows!==b||R.numPointShadows!==I||R.numSpotShadows!==w||R.numSpotMaps!==T||R.numLightProbes!==J)&&(s.directional.length=y,s.spot.length=d,s.rectArea.length=A,s.point.length=p,s.hemi.length=S,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=w+T-G,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=J,R.directionalLength=y,R.pointLength=p,R.spotLength=d,R.rectAreaLength=A,R.hemiLength=S,R.numDirectionalShadows=b,R.numPointShadows=I,R.numSpotShadows=w,R.numSpotMaps=T,R.numLightProbes=J,s.version=sM++)}function c(u,h){let f=0,m=0,v=0,y=0,p=0;const d=h.matrixWorldInverse;for(let A=0,S=u.length;A<S;A++){const b=u[A];if(b.isDirectionalLight){const I=s.directional[f];I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(d),f++}else if(b.isSpotLight){const I=s.spot[v];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(d),I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(d),v++}else if(b.isRectAreaLight){const I=s.rectArea[y];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(d),o.identity(),a.copy(b.matrixWorld),a.premultiply(d),o.extractRotation(a),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){const I=s.point[m];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(d),m++}else if(b.isHemisphereLight){const I=s.hemi[p];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(d),p++}}}return{setup:l,setupView:c,state:s}}function wu(n,t){const e=new oM(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(h){i.push(h)}function o(h){s.push(h)}function l(h){e.setup(i,h)}function c(h){e.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function aM(n,t){let e=new WeakMap;function i(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new wu(n,t),e.set(r,[l])):a>=o.length?(l=new wu(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}class lM extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cM extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const uM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hM=`uniform sampler2D shadow_pass;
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
}`;function dM(n,t,e){let i=new xl;const s=new Ct,r=new Ct,a=new de,o=new lM({depthPacking:ig}),l=new cM,c={},u=e.maxTextureSize,h={[di]:Ye,[Ye]:di,[Wn]:Wn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:uM,fragmentShader:hM}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new an;v.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ze(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let d=this.type;this.render=function(w,T,G){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const J=n.getRenderTarget(),x=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),st=n.state;st.setBlending(ai),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);const rt=d!==Bn&&this.type===Bn,U=d===Bn&&this.type!==Bn;for(let et=0,z=w.length;et<z;et++){const O=w[et],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const tt=F.getFrameExtents();if(s.multiply(tt),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,F.mapSize.y=r.y)),F.map===null||rt===!0||U===!0){const ft=this.type!==Bn?{minFilter:Fe,magFilter:Fe}:{};F.map!==null&&F.map.dispose(),F.map=new Oi(s.x,s.y,ft),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const ot=F.getViewportCount();for(let ft=0;ft<ot;ft++){const vt=F.getViewport(ft);a.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),st.viewport(a),F.updateMatrices(O,ft),i=F.getFrustum(),b(T,G,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===Bn&&A(F,G),F.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(J,x,R)};function A(w,T){const G=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Oi(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,G,f,y,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,G,m,y,null)}function S(w,T,G,J){let x=null;const R=G.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)x=R;else if(x=G.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const st=x.uuid,rt=T.uuid;let U=c[st];U===void 0&&(U={},c[st]=U);let et=U[rt];et===void 0&&(et=x.clone(),U[rt]=et,T.addEventListener("dispose",I)),x=et}if(x.visible=T.visible,x.wireframe=T.wireframe,J===Bn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,G.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const st=n.properties.get(x);st.light=G}return x}function b(w,T,G,J,x){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Bn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld);const rt=t.update(w),U=w.material;if(Array.isArray(U)){const et=rt.groups;for(let z=0,O=et.length;z<O;z++){const F=et[z],tt=U[F.materialIndex];if(tt&&tt.visible){const ot=S(w,tt,J,x);w.onBeforeShadow(n,w,T,G,rt,ot,F),n.renderBufferDirect(G,null,rt,ot,w,F),w.onAfterShadow(n,w,T,G,rt,ot,F)}}}else if(U.visible){const et=S(w,U,J,x);w.onBeforeShadow(n,w,T,G,rt,et,null),n.renderBufferDirect(G,null,rt,et,w,null),w.onAfterShadow(n,w,T,G,rt,et,null)}}const st=w.children;for(let rt=0,U=st.length;rt<U;rt++)b(st[rt],T,G,J,x)}function I(w){w.target.removeEventListener("dispose",I);for(const G in c){const J=c[G],x=w.target.uuid;x in J&&(J[x].dispose(),delete J[x])}}}function fM(n,t,e){const i=e.isWebGL2;function s(){let P=!1;const mt=new de;let W=null;const dt=new de(0,0,0,0);return{setMask:function(St){W!==St&&!P&&(n.colorMask(St,St,St,St),W=St)},setLocked:function(St){P=St},setClear:function(St,jt,te,re,pe){pe===!0&&(St*=re,jt*=re,te*=re),mt.set(St,jt,te,re),dt.equals(mt)===!1&&(n.clearColor(St,jt,te,re),dt.copy(mt))},reset:function(){P=!1,W=null,dt.set(-1,0,0,0)}}}function r(){let P=!1,mt=null,W=null,dt=null;return{setTest:function(St){St?At(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(St){mt!==St&&!P&&(n.depthMask(St),mt=St)},setFunc:function(St){if(W!==St){switch(St){case Dm:n.depthFunc(n.NEVER);break;case Im:n.depthFunc(n.ALWAYS);break;case Um:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case Nm:n.depthFunc(n.EQUAL);break;case Om:n.depthFunc(n.GEQUAL);break;case Fm:n.depthFunc(n.GREATER);break;case Bm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=St}},setLocked:function(St){P=St},setClear:function(St){dt!==St&&(n.clearDepth(St),dt=St)},reset:function(){P=!1,mt=null,W=null,dt=null}}}function a(){let P=!1,mt=null,W=null,dt=null,St=null,jt=null,te=null,re=null,pe=null;return{setTest:function(Zt){P||(Zt?At(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(Zt){mt!==Zt&&!P&&(n.stencilMask(Zt),mt=Zt)},setFunc:function(Zt,le,Ae){(W!==Zt||dt!==le||St!==Ae)&&(n.stencilFunc(Zt,le,Ae),W=Zt,dt=le,St=Ae)},setOp:function(Zt,le,Ae){(jt!==Zt||te!==le||re!==Ae)&&(n.stencilOp(Zt,le,Ae),jt=Zt,te=le,re=Ae)},setLocked:function(Zt){P=Zt},setClear:function(Zt){pe!==Zt&&(n.clearStencil(Zt),pe=Zt)},reset:function(){P=!1,mt=null,W=null,dt=null,St=null,jt=null,te=null,re=null,pe=null}}}const o=new s,l=new r,c=new a,u=new WeakMap,h=new WeakMap;let f={},m={},v=new WeakMap,y=[],p=null,d=!1,A=null,S=null,b=null,I=null,w=null,T=null,G=null,J=new $t(0,0,0),x=0,R=!1,st=null,rt=null,U=null,et=null,z=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,tt=0;const ot=n.getParameter(n.VERSION);ot.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),F=tt>=1):ot.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),F=tt>=2);let ft=null,vt={};const Ut=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),ht=new de().fromArray(Ut),yt=new de().fromArray($);function It(P,mt,W,dt){const St=new Uint8Array(4),jt=n.createTexture();n.bindTexture(P,jt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<W;te++)i&&(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)?n.texImage3D(mt,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(mt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return jt}const Pt={};Pt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Pt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),At(n.DEPTH_TEST),l.setFunc(Qr),it(!1),nt(ac),At(n.CULL_FACE),k(ai);function At(P){f[P]!==!0&&(n.enable(P),f[P]=!0)}function Yt(P){f[P]!==!1&&(n.disable(P),f[P]=!1)}function Ot(P,mt){return m[P]!==mt?(n.bindFramebuffer(P,mt),m[P]=mt,i&&(P===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=mt),P===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=mt)),!0):!1}function _(P,mt){let W=y,dt=!1;if(P){W=v.get(mt),W===void 0&&(W=[],v.set(mt,W));const St=P.textures;if(W.length!==St.length||W[0]!==n.COLOR_ATTACHMENT0){for(let jt=0,te=St.length;jt<te;jt++)W[jt]=n.COLOR_ATTACHMENT0+jt;W.length=St.length,dt=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,dt=!0);if(dt)if(e.isWebGL2)n.drawBuffers(W);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(W);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function D(P){return p!==P?(n.useProgram(P),p=P,!0):!1}const B={[Ri]:n.FUNC_ADD,[_m]:n.FUNC_SUBTRACT,[vm]:n.FUNC_REVERSE_SUBTRACT};if(i)B[hc]=n.MIN,B[dc]=n.MAX;else{const P=t.get("EXT_blend_minmax");P!==null&&(B[hc]=P.MIN_EXT,B[dc]=P.MAX_EXT)}const Y={[xm]:n.ZERO,[Mm]:n.ONE,[ym]:n.SRC_COLOR,[Na]:n.SRC_ALPHA,[wm]:n.SRC_ALPHA_SATURATE,[Tm]:n.DST_COLOR,[Em]:n.DST_ALPHA,[Sm]:n.ONE_MINUS_SRC_COLOR,[Oa]:n.ONE_MINUS_SRC_ALPHA,[Am]:n.ONE_MINUS_DST_COLOR,[bm]:n.ONE_MINUS_DST_ALPHA,[Rm]:n.CONSTANT_COLOR,[Cm]:n.ONE_MINUS_CONSTANT_COLOR,[Pm]:n.CONSTANT_ALPHA,[Lm]:n.ONE_MINUS_CONSTANT_ALPHA};function k(P,mt,W,dt,St,jt,te,re,pe,Zt){if(P===ai){d===!0&&(Yt(n.BLEND),d=!1);return}if(d===!1&&(At(n.BLEND),d=!0),P!==gm){if(P!==A||Zt!==R){if((S!==Ri||w!==Ri)&&(n.blendEquation(n.FUNC_ADD),S=Ri,w=Ri),Zt)switch(P){case xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lc:n.blendFunc(n.ONE,n.ONE);break;case cc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}b=null,I=null,T=null,G=null,J.set(0,0,0),x=0,A=P,R=Zt}return}St=St||mt,jt=jt||W,te=te||dt,(mt!==S||St!==w)&&(n.blendEquationSeparate(B[mt],B[St]),S=mt,w=St),(W!==b||dt!==I||jt!==T||te!==G)&&(n.blendFuncSeparate(Y[W],Y[dt],Y[jt],Y[te]),b=W,I=dt,T=jt,G=te),(re.equals(J)===!1||pe!==x)&&(n.blendColor(re.r,re.g,re.b,pe),J.copy(re),x=pe),A=P,R=!1}function Z(P,mt){P.side===Wn?Yt(n.CULL_FACE):At(n.CULL_FACE);let W=P.side===Ye;mt&&(W=!W),it(W),P.blending===xs&&P.transparent===!1?k(ai):k(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),l.setFunc(P.depthFunc),l.setTest(P.depthTest),l.setMask(P.depthWrite),o.setMask(P.colorWrite);const dt=P.stencilWrite;c.setTest(dt),dt&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),M(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(P){st!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),st=P)}function nt(P){P!==pm?(At(n.CULL_FACE),P!==rt&&(P===ac?n.cullFace(n.BACK):P===mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),rt=P}function lt(P){P!==U&&(F&&n.lineWidth(P),U=P)}function M(P,mt,W){P?(At(n.POLYGON_OFFSET_FILL),(et!==mt||z!==W)&&(n.polygonOffset(mt,W),et=mt,z=W)):Yt(n.POLYGON_OFFSET_FILL)}function g(P){P?At(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function N(P){P===void 0&&(P=n.TEXTURE0+O-1),ft!==P&&(n.activeTexture(P),ft=P)}function H(P,mt,W){W===void 0&&(ft===null?W=n.TEXTURE0+O-1:W=ft);let dt=vt[W];dt===void 0&&(dt={type:void 0,texture:void 0},vt[W]=dt),(dt.type!==P||dt.texture!==mt)&&(ft!==W&&(n.activeTexture(W),ft=W),n.bindTexture(P,mt||Pt[P]),dt.type=P,dt.texture=mt)}function j(){const P=vt[ft];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ct(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ut(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function zt(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xt(P){ht.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),ht.copy(P))}function Rt(P){yt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),yt.copy(P))}function C(P,mt){let W=h.get(mt);W===void 0&&(W=new WeakMap,h.set(mt,W));let dt=W.get(P);dt===void 0&&(dt=n.getUniformBlockIndex(mt,P.name),W.set(P,dt))}function at(P,mt){const dt=h.get(mt).get(P);u.get(mt)!==dt&&(n.uniformBlockBinding(mt,dt,P.__bindingPointIndex),u.set(mt,dt))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ft=null,vt={},m={},v=new WeakMap,y=[],p=null,d=!1,A=null,S=null,b=null,I=null,w=null,T=null,G=null,J=new $t(0,0,0),x=0,R=!1,st=null,rt=null,U=null,et=null,z=null,ht.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:At,disable:Yt,bindFramebuffer:Ot,drawBuffers:_,useProgram:D,setBlending:k,setMaterial:Z,setFlipSided:it,setCullFace:nt,setLineWidth:lt,setPolygonOffset:M,setScissorTest:g,activeTexture:N,bindTexture:H,unbindTexture:j,compressedTexImage2D:Q,compressedTexImage3D:Et,texImage2D:zt,texImage3D:bt,updateUBOMapping:C,uniformBlockBinding:at,texStorage2D:ut,texStorage3D:ee,texSubImage2D:gt,texSubImage3D:ct,compressedTexSubImage2D:pt,compressedTexSubImage3D:Dt,scissor:xt,viewport:Rt,reset:wt}}function pM(n,t,e,i,s,r,a){const o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ct,h=new WeakMap;let f;const m=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(M,g){return v?new OffscreenCanvas(M,g):ro("canvas")}function p(M,g,N,H){let j=1;const Q=lt(M);if((Q.width>H||Q.height>H)&&(j=H/Math.max(Q.width,Q.height)),j<1||g===!0)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const Et=g?ka:Math.floor,gt=Et(j*Q.width),ct=Et(j*Q.height);f===void 0&&(f=y(gt,ct));const pt=N?y(gt,ct):f;return pt.width=gt,pt.height=ct,pt.getContext("2d").drawImage(M,0,0,gt,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+gt+"x"+ct+")."),pt}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),M;return M}function d(M){const g=lt(M);return Gc(g.width)&&Gc(g.height)}function A(M){return o?!1:M.wrapS!==hn||M.wrapT!==hn||M.minFilter!==Fe&&M.minFilter!==Xe}function S(M,g){return M.generateMipmaps&&g&&M.minFilter!==Fe&&M.minFilter!==Xe}function b(M){n.generateMipmap(M)}function I(M,g,N,H,j=!1){if(o===!1)return g;if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let Q=g;if(g===n.RED&&(N===n.FLOAT&&(Q=n.R32F),N===n.HALF_FLOAT&&(Q=n.R16F),N===n.UNSIGNED_BYTE&&(Q=n.R8)),g===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(Q=n.R8UI),N===n.UNSIGNED_SHORT&&(Q=n.R16UI),N===n.UNSIGNED_INT&&(Q=n.R32UI),N===n.BYTE&&(Q=n.R8I),N===n.SHORT&&(Q=n.R16I),N===n.INT&&(Q=n.R32I)),g===n.RG&&(N===n.FLOAT&&(Q=n.RG32F),N===n.HALF_FLOAT&&(Q=n.RG16F),N===n.UNSIGNED_BYTE&&(Q=n.RG8)),g===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(Q=n.RG8UI),N===n.UNSIGNED_SHORT&&(Q=n.RG16UI),N===n.UNSIGNED_INT&&(Q=n.RG32UI),N===n.BYTE&&(Q=n.RG8I),N===n.SHORT&&(Q=n.RG16I),N===n.INT&&(Q=n.RG32I)),g===n.RGBA){const Et=j?to:ie.getTransfer(H);N===n.FLOAT&&(Q=n.RGBA32F),N===n.HALF_FLOAT&&(Q=n.RGBA16F),N===n.UNSIGNED_BYTE&&(Q=Et===ce?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function w(M,g,N){return S(M,N)===!0||M.isFramebufferTexture&&M.minFilter!==Fe&&M.minFilter!==Xe?Math.log2(Math.max(g.width,g.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?g.mipmaps.length:1}function T(M){return M===Fe||M===fc||M===Ls?n.NEAREST:n.LINEAR}function G(M){const g=M.target;g.removeEventListener("dispose",G),x(g),g.isVideoTexture&&h.delete(g)}function J(M){const g=M.target;g.removeEventListener("dispose",J),st(g)}function x(M){const g=i.get(M);if(g.__webglInit===void 0)return;const N=M.source,H=m.get(N);if(H){const j=H[g.__cacheKey];j.usedTimes--,j.usedTimes===0&&R(M),Object.keys(H).length===0&&m.delete(N)}i.remove(M)}function R(M){const g=i.get(M);n.deleteTexture(g.__webglTexture);const N=M.source,H=m.get(N);delete H[g.__cacheKey],a.memory.textures--}function st(M){const g=i.get(M);if(M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(g.__webglFramebuffer[H]))for(let j=0;j<g.__webglFramebuffer[H].length;j++)n.deleteFramebuffer(g.__webglFramebuffer[H][j]);else n.deleteFramebuffer(g.__webglFramebuffer[H]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[H])}else{if(Array.isArray(g.__webglFramebuffer))for(let H=0;H<g.__webglFramebuffer.length;H++)n.deleteFramebuffer(g.__webglFramebuffer[H]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let H=0;H<g.__webglColorRenderbuffer.length;H++)g.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[H]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const N=M.textures;for(let H=0,j=N.length;H<j;H++){const Q=i.get(N[H]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(N[H])}i.remove(M)}let rt=0;function U(){rt=0}function et(){const M=rt;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),rt+=1,M}function z(M){const g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function O(M,g){const N=i.get(M);if(M.isVideoTexture&&it(M),M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){const H=M.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(N,M,g);return}}e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+g)}function F(M,g){const N=i.get(M);if(M.version>0&&N.__version!==M.version){yt(N,M,g);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+g)}function tt(M,g){const N=i.get(M);if(M.version>0&&N.__version!==M.version){yt(N,M,g);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+g)}function ot(M,g){const N=i.get(M);if(M.version>0&&N.__version!==M.version){It(N,M,g);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+g)}const ft={[za]:n.REPEAT,[hn]:n.CLAMP_TO_EDGE,[Ha]:n.MIRRORED_REPEAT},vt={[Fe]:n.NEAREST,[fc]:n.NEAREST_MIPMAP_NEAREST,[Ls]:n.NEAREST_MIPMAP_LINEAR,[Xe]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},Ut={[rg]:n.NEVER,[hg]:n.ALWAYS,[og]:n.LESS,[ad]:n.LEQUAL,[ag]:n.EQUAL,[ug]:n.GEQUAL,[lg]:n.GREATER,[cg]:n.NOTEQUAL};function $(M,g,N){if(g.type===Xn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Xe||g.magFilter===Vo||g.magFilter===Ls||g.magFilter===Pi||g.minFilter===Xe||g.minFilter===Vo||g.minFilter===Ls||g.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),N?(n.texParameteri(M,n.TEXTURE_WRAP_S,ft[g.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,ft[g.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,ft[g.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,vt[g.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,vt[g.minFilter])):(n.texParameteri(M,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(M,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(g.wrapS!==hn||g.wrapT!==hn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(M,n.TEXTURE_MAG_FILTER,T(g.magFilter)),n.texParameteri(M,n.TEXTURE_MIN_FILTER,T(g.minFilter)),g.minFilter!==Fe&&g.minFilter!==Xe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),g.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,Ut[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Fe||g.minFilter!==Ls&&g.minFilter!==Pi||g.type===Xn&&t.has("OES_texture_float_linear")===!1||o===!1&&g.type===tr&&t.has("OES_texture_half_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(M,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function ht(M,g){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,g.addEventListener("dispose",G));const H=g.source;let j=m.get(H);j===void 0&&(j={},m.set(H,j));const Q=z(g);if(Q!==M.__cacheKey){j[Q]===void 0&&(j[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),j[Q].usedTimes++;const Et=j[M.__cacheKey];Et!==void 0&&(j[M.__cacheKey].usedTimes--,Et.usedTimes===0&&R(g)),M.__cacheKey=Q,M.__webglTexture=j[Q].texture}return N}function yt(M,g,N){let H=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(H=n.TEXTURE_3D);const j=ht(M,g),Q=g.source;e.bindTexture(H,M.__webglTexture,n.TEXTURE0+N);const Et=i.get(Q);if(Q.version!==Et.__version||j===!0){e.activeTexture(n.TEXTURE0+N);const gt=ie.getPrimaries(ie.workingColorSpace),ct=g.colorSpace===ri?null:ie.getPrimaries(g.colorSpace),pt=g.colorSpace===ri||gt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Dt=A(g)&&d(g.image)===!1;let ut=p(g.image,Dt,!1,s.maxTextureSize);ut=nt(g,ut);const ee=d(ut)||o,zt=r.convert(g.format,g.colorSpace);let bt=r.convert(g.type),xt=I(g.internalFormat,zt,bt,g.colorSpace,g.isVideoTexture);$(H,g,ee);let Rt;const C=g.mipmaps,at=o&&g.isVideoTexture!==!0&&xt!==rd,wt=Et.__version===void 0||j===!0,P=Q.dataReady,mt=w(g,ut,ee);if(g.isDepthTexture)xt=n.DEPTH_COMPONENT,o?g.type===Xn?xt=n.DEPTH_COMPONENT32F:g.type===oi?xt=n.DEPTH_COMPONENT24:g.type===Ui?xt=n.DEPTH24_STENCIL8:xt=n.DEPTH_COMPONENT16:g.type===Xn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),g.format===Ni&&xt===n.DEPTH_COMPONENT&&g.type!==gl&&g.type!==oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),g.type=oi,bt=r.convert(g.type)),g.format===Ts&&xt===n.DEPTH_COMPONENT&&(xt=n.DEPTH_STENCIL,g.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),g.type=Ui,bt=r.convert(g.type))),wt&&(at?e.texStorage2D(n.TEXTURE_2D,1,xt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,xt,ut.width,ut.height,0,zt,bt,null));else if(g.isDataTexture)if(C.length>0&&ee){at&&wt&&e.texStorage2D(n.TEXTURE_2D,mt,xt,C[0].width,C[0].height);for(let W=0,dt=C.length;W<dt;W++)Rt=C[W],at?P&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,Rt.width,Rt.height,zt,bt,Rt.data):e.texImage2D(n.TEXTURE_2D,W,xt,Rt.width,Rt.height,0,zt,bt,Rt.data);g.generateMipmaps=!1}else at?(wt&&e.texStorage2D(n.TEXTURE_2D,mt,xt,ut.width,ut.height),P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,zt,bt,ut.data)):e.texImage2D(n.TEXTURE_2D,0,xt,ut.width,ut.height,0,zt,bt,ut.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){at&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,xt,C[0].width,C[0].height,ut.depth);for(let W=0,dt=C.length;W<dt;W++)Rt=C[W],g.format!==dn?zt!==null?at?P&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Rt.width,Rt.height,ut.depth,zt,Rt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,xt,Rt.width,Rt.height,ut.depth,0,Rt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?P&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Rt.width,Rt.height,ut.depth,zt,bt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,xt,Rt.width,Rt.height,ut.depth,0,zt,bt,Rt.data)}else{at&&wt&&e.texStorage2D(n.TEXTURE_2D,mt,xt,C[0].width,C[0].height);for(let W=0,dt=C.length;W<dt;W++)Rt=C[W],g.format!==dn?zt!==null?at?P&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,Rt.width,Rt.height,zt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,W,xt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?P&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,Rt.width,Rt.height,zt,bt,Rt.data):e.texImage2D(n.TEXTURE_2D,W,xt,Rt.width,Rt.height,0,zt,bt,Rt.data)}else if(g.isDataArrayTexture)at?(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,xt,ut.width,ut.height,ut.depth),P&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,zt,bt,ut.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,ut.width,ut.height,ut.depth,0,zt,bt,ut.data);else if(g.isData3DTexture)at?(wt&&e.texStorage3D(n.TEXTURE_3D,mt,xt,ut.width,ut.height,ut.depth),P&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,zt,bt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,xt,ut.width,ut.height,ut.depth,0,zt,bt,ut.data);else if(g.isFramebufferTexture){if(wt)if(at)e.texStorage2D(n.TEXTURE_2D,mt,xt,ut.width,ut.height);else{let W=ut.width,dt=ut.height;for(let St=0;St<mt;St++)e.texImage2D(n.TEXTURE_2D,St,xt,W,dt,0,zt,bt,null),W>>=1,dt>>=1}}else if(C.length>0&&ee){if(at&&wt){const W=lt(C[0]);e.texStorage2D(n.TEXTURE_2D,mt,xt,W.width,W.height)}for(let W=0,dt=C.length;W<dt;W++)Rt=C[W],at?P&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,zt,bt,Rt):e.texImage2D(n.TEXTURE_2D,W,xt,zt,bt,Rt);g.generateMipmaps=!1}else if(at){if(wt){const W=lt(ut);e.texStorage2D(n.TEXTURE_2D,mt,xt,W.width,W.height)}P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,zt,bt,ut)}else e.texImage2D(n.TEXTURE_2D,0,xt,zt,bt,ut);S(g,ee)&&b(H),Et.__version=Q.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function It(M,g,N){if(g.image.length!==6)return;const H=ht(M,g),j=g.source;e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+N);const Q=i.get(j);if(j.version!==Q.__version||H===!0){e.activeTexture(n.TEXTURE0+N);const Et=ie.getPrimaries(ie.workingColorSpace),gt=g.colorSpace===ri?null:ie.getPrimaries(g.colorSpace),ct=g.colorSpace===ri||Et===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const pt=g.isCompressedTexture||g.image[0].isCompressedTexture,Dt=g.image[0]&&g.image[0].isDataTexture,ut=[];for(let W=0;W<6;W++)!pt&&!Dt?ut[W]=p(g.image[W],!1,!0,s.maxCubemapSize):ut[W]=Dt?g.image[W].image:g.image[W],ut[W]=nt(g,ut[W]);const ee=ut[0],zt=d(ee)||o,bt=r.convert(g.format,g.colorSpace),xt=r.convert(g.type),Rt=I(g.internalFormat,bt,xt,g.colorSpace),C=o&&g.isVideoTexture!==!0,at=Q.__version===void 0||H===!0,wt=j.dataReady;let P=w(g,ee,zt);$(n.TEXTURE_CUBE_MAP,g,zt);let mt;if(pt){C&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,P,Rt,ee.width,ee.height);for(let W=0;W<6;W++){mt=ut[W].mipmaps;for(let dt=0;dt<mt.length;dt++){const St=mt[dt];g.format!==dn?bt!==null?C?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt,0,0,St.width,St.height,bt,St.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt,Rt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt,0,0,St.width,St.height,bt,xt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt,Rt,St.width,St.height,0,bt,xt,St.data)}}}else{if(mt=g.mipmaps,C&&at){mt.length>0&&P++;const W=lt(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,P,Rt,W.width,W.height)}for(let W=0;W<6;W++)if(Dt){C?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ut[W].width,ut[W].height,bt,xt,ut[W].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Rt,ut[W].width,ut[W].height,0,bt,xt,ut[W].data);for(let dt=0;dt<mt.length;dt++){const jt=mt[dt].image[W].image;C?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt+1,0,0,jt.width,jt.height,bt,xt,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt+1,Rt,jt.width,jt.height,0,bt,xt,jt.data)}}else{C?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,bt,xt,ut[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Rt,bt,xt,ut[W]);for(let dt=0;dt<mt.length;dt++){const St=mt[dt];C?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt+1,0,0,bt,xt,St.image[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt+1,Rt,bt,xt,St.image[W])}}}S(g,zt)&&b(n.TEXTURE_CUBE_MAP),Q.__version=j.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function Pt(M,g,N,H,j,Q){const Et=r.convert(N.format,N.colorSpace),gt=r.convert(N.type),ct=I(N.internalFormat,Et,gt,N.colorSpace);if(!i.get(g).__hasExternalTextures){const Dt=Math.max(1,g.width>>Q),ut=Math.max(1,g.height>>Q);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,Q,ct,Dt,ut,g.depth,0,Et,gt,null):e.texImage2D(j,Q,ct,Dt,ut,0,Et,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,M),Z(g)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,j,i.get(N).__webglTexture,0,k(g)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,j,i.get(N).__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(M,g,N){if(n.bindRenderbuffer(n.RENDERBUFFER,M),g.depthBuffer&&!g.stencilBuffer){let H=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(N||Z(g)){const j=g.depthTexture;j&&j.isDepthTexture&&(j.type===Xn?H=n.DEPTH_COMPONENT32F:j.type===oi&&(H=n.DEPTH_COMPONENT24));const Q=k(g);Z(g)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,H,g.width,g.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,H,g.width,g.height)}else n.renderbufferStorage(n.RENDERBUFFER,H,g.width,g.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,M)}else if(g.depthBuffer&&g.stencilBuffer){const H=k(g);N&&Z(g)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,n.DEPTH24_STENCIL8,g.width,g.height):Z(g)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,n.DEPTH24_STENCIL8,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,M)}else{const H=g.textures;for(let j=0;j<H.length;j++){const Q=H[j],Et=r.convert(Q.format,Q.colorSpace),gt=r.convert(Q.type),ct=I(Q.internalFormat,Et,gt,Q.colorSpace),pt=k(g);N&&Z(g)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,ct,g.width,g.height):Z(g)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,ct,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,ct,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(M,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(g.depthTexture).__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),O(g.depthTexture,0);const H=i.get(g.depthTexture).__webglTexture,j=k(g);if(g.depthTexture.format===Ni)Z(g)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0);else if(g.depthTexture.format===Ts)Z(g)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function Ot(M){const g=i.get(M),N=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!g.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Yt(g.__webglFramebuffer,M)}else if(N){g.__webglDepthbuffer=[];for(let H=0;H<6;H++)e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[H]),g.__webglDepthbuffer[H]=n.createRenderbuffer(),At(g.__webglDepthbuffer[H],M,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer=n.createRenderbuffer(),At(g.__webglDepthbuffer,M,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function _(M,g,N){const H=i.get(M);g!==void 0&&Pt(H.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Ot(M)}function D(M){const g=M.texture,N=i.get(M),H=i.get(g);M.addEventListener("dispose",J);const j=M.textures,Q=M.isWebGLCubeRenderTarget===!0,Et=j.length>1,gt=d(M)||o;if(Et||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=g.version,a.memory.textures++),Q){N.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(o&&g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer[ct]=[];for(let pt=0;pt<g.mipmaps.length;pt++)N.__webglFramebuffer[ct][pt]=n.createFramebuffer()}else N.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(o&&g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer=[];for(let ct=0;ct<g.mipmaps.length;ct++)N.__webglFramebuffer[ct]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(Et)if(s.drawBuffers)for(let ct=0,pt=j.length;ct<pt;ct++){const Dt=i.get(j[ct]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&M.samples>0&&Z(M)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){const pt=j[ct];N.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[ct]);const Dt=r.convert(pt.format,pt.colorSpace),ut=r.convert(pt.type),ee=I(pt.internalFormat,Dt,ut,pt.colorSpace,M.isXRRenderTarget===!0),zt=k(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,ee,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,N.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),At(N.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),$(n.TEXTURE_CUBE_MAP,g,gt);for(let ct=0;ct<6;ct++)if(o&&g.mipmaps&&g.mipmaps.length>0)for(let pt=0;pt<g.mipmaps.length;pt++)Pt(N.__webglFramebuffer[ct][pt],M,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else Pt(N.__webglFramebuffer[ct],M,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);S(g,gt)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ct=0,pt=j.length;ct<pt;ct++){const Dt=j[ct],ut=i.get(Dt);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),$(n.TEXTURE_2D,Dt,gt),Pt(N.__webglFramebuffer,M,Dt,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),S(Dt,gt)&&b(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(o?ct=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ct,H.__webglTexture),$(ct,g,gt),o&&g.mipmaps&&g.mipmaps.length>0)for(let pt=0;pt<g.mipmaps.length;pt++)Pt(N.__webglFramebuffer[pt],M,g,n.COLOR_ATTACHMENT0,ct,pt);else Pt(N.__webglFramebuffer,M,g,n.COLOR_ATTACHMENT0,ct,0);S(g,gt)&&b(ct),e.unbindTexture()}M.depthBuffer&&Ot(M)}function B(M){const g=d(M)||o,N=M.textures;for(let H=0,j=N.length;H<j;H++){const Q=N[H];if(S(Q,g)){const Et=M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,gt=i.get(Q).__webglTexture;e.bindTexture(Et,gt),b(Et),e.unbindTexture()}}}function Y(M){if(o&&M.samples>0&&Z(M)===!1){const g=M.textures,N=M.width,H=M.height;let j=n.COLOR_BUFFER_BIT;const Q=[],Et=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(M),ct=g.length>1;if(ct)for(let pt=0;pt<g.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<g.length;pt++){Q.push(n.COLOR_ATTACHMENT0+pt),M.depthBuffer&&Q.push(Et);const Dt=gt.__ignoreDepthValues!==void 0?gt.__ignoreDepthValues:!1;if(Dt===!1&&(M.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ct&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]),Dt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Et]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Et])),ct){const ut=i.get(g[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,N,H,0,0,N,H,j,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<g.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);const Dt=i.get(g[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}}function k(M){return Math.min(s.maxSamples,M.samples)}function Z(M){const g=i.get(M);return o&&M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function it(M){const g=a.render.frame;h.get(M)!==g&&(h.set(M,g),M.update())}function nt(M,g){const N=M.colorSpace,H=M.format,j=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||M.format===Va||N!==pi&&N!==ri&&(ie.getTransfer(N)===ce?o===!1?t.has("EXT_sRGB")===!0&&H===dn?(M.format=Va,M.minFilter=Xe,M.generateMipmaps=!1):g=ud.sRGBToLinear(g):(H!==dn||j!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),g}function lt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(u.width=M.naturalWidth||M.width,u.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(u.width=M.displayWidth,u.height=M.displayHeight):(u.width=M.width,u.height=M.height),u}this.allocateTextureUnit=et,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=tt,this.setTextureCube=ot,this.rebindTextures=_,this.setupRenderTarget=D,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=Z}function mM(n,t,e){const i=e.isWebGL2;function s(r,a=ri){let o;const l=ie.getTransfer(a);if(r===ci)return n.UNSIGNED_BYTE;if(r===td)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ed)return n.UNSIGNED_SHORT_5_5_5_1;if(r===jm)return n.BYTE;if(r===$m)return n.SHORT;if(r===gl)return n.UNSIGNED_SHORT;if(r===Qh)return n.INT;if(r===oi)return n.UNSIGNED_INT;if(r===Xn)return n.FLOAT;if(r===tr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Km)return n.ALPHA;if(r===dn)return n.RGBA;if(r===Zm)return n.LUMINANCE;if(r===Jm)return n.LUMINANCE_ALPHA;if(r===Ni)return n.DEPTH_COMPONENT;if(r===Ts)return n.DEPTH_STENCIL;if(r===Va)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Qm)return n.RED;if(r===nd)return n.RED_INTEGER;if(r===tg)return n.RG;if(r===id)return n.RG_INTEGER;if(r===sd)return n.RGBA_INTEGER;if(r===ko||r===Wo||r===Xo||r===qo)if(l===ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ko)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Wo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ko)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Wo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Xo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===pc||r===mc||r===gc||r===_c)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===pc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_c)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rd)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===vc||r===xc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===vc)return l===ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===xc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Mc||r===yc||r===Sc||r===Ec||r===bc||r===Tc||r===Ac||r===wc||r===Rc||r===Cc||r===Pc||r===Lc||r===Dc||r===Ic)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Mc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===yc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Sc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ec)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Tc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ac)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Cc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Pc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Lc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Dc)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ic)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Yo||r===Uc||r===Nc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Yo)return l===ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Uc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Nc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===eg||r===Oc||r===Fc||r===Bc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Yo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Oc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Bc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ui?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class gM extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class qn extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _M={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const y of t.hand.values()){const p=e.getJointPose(y,i),d=this._getHandJoint(c,y);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_M)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new qn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class MM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){const i=e.cameras[0].viewport,s=new fi({extensions:{fragDepth:!0},vertexShader:vM,fragmentShader:xM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ze(new Eo(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}}class yM extends Bi{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,v=null;const y=new MM,p=e.getContextAttributes();let d=null,A=null;const S=[],b=[],I=new Ct;let w=null;const T=new qe;T.layers.enable(1),T.viewport=new de;const G=new qe;G.layers.enable(2),G.viewport=new de;const J=[T,G],x=new gM;x.layers.enable(1),x.layers.enable(2);let R=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ht=S[$];return ht===void 0&&(ht=new xa,S[$]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function($){let ht=S[$];return ht===void 0&&(ht=new xa,S[$]=ht),ht.getGripSpace()},this.getHand=function($){let ht=S[$];return ht===void 0&&(ht=new xa,S[$]=ht),ht.getHandSpace()};function rt($){const ht=b.indexOf($.inputSource);if(ht===-1)return;const yt=S[ht];yt!==void 0&&(yt.update($.inputSource,$.frame,c||a),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",et);for(let $=0;$<S.length;$++){const ht=b[$];ht!==null&&(b[$]=null,S[$].disconnect(ht))}R=null,st=null,y.reset(),t.setRenderTarget(d),m=null,f=null,h=null,s=null,A=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",U),s.addEventListener("inputsourceschange",et),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const ht={antialias:s.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new Oi(m.framebufferWidth,m.framebufferHeight,{format:dn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let ht=null,yt=null,It=null;p.depth&&(It=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=p.stencil?Ts:Ni,yt=p.stencil?Ui:oi);const Pt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new Oi(f.textureWidth,f.textureHeight,{format:dn,type:ci,depthTexture:new yd(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});const At=t.properties.get(A);At.__ignoreDepthValues=f.ignoreDepthValues}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function et($){for(let ht=0;ht<$.removed.length;ht++){const yt=$.removed[ht],It=b.indexOf(yt);It>=0&&(b[It]=null,S[It].disconnect(yt))}for(let ht=0;ht<$.added.length;ht++){const yt=$.added[ht];let It=b.indexOf(yt);if(It===-1){for(let At=0;At<S.length;At++)if(At>=b.length){b.push(yt),It=At;break}else if(b[At]===null){b[At]=yt,It=At;break}if(It===-1)break}const Pt=S[It];Pt&&Pt.connect(yt)}}const z=new L,O=new L;function F($,ht,yt){z.setFromMatrixPosition(ht.matrixWorld),O.setFromMatrixPosition(yt.matrixWorld);const It=z.distanceTo(O),Pt=ht.projectionMatrix.elements,At=yt.projectionMatrix.elements,Yt=Pt[14]/(Pt[10]-1),Ot=Pt[14]/(Pt[10]+1),_=(Pt[9]+1)/Pt[5],D=(Pt[9]-1)/Pt[5],B=(Pt[8]-1)/Pt[0],Y=(At[8]+1)/At[0],k=Yt*B,Z=Yt*Y,it=It/(-B+Y),nt=it*-B;ht.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(nt),$.translateZ(it),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();const lt=Yt+it,M=Ot+it,g=k-nt,N=Z+(It-nt),H=_*Ot/M*lt,j=D*Ot/M*lt;$.projectionMatrix.makePerspective(g,N,H,j,lt,M),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function tt($,ht){ht===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ht.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;y.texture!==null&&($.near=y.depthNear,$.far=y.depthFar),x.near=G.near=T.near=$.near,x.far=G.far=T.far=$.far,(R!==x.near||st!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,st=x.far,T.near=R,T.far=st,G.near=R,G.far=st,T.updateProjectionMatrix(),G.updateProjectionMatrix(),$.updateProjectionMatrix());const ht=$.parent,yt=x.cameras;tt(x,ht);for(let It=0;It<yt.length;It++)tt(yt[It],ht);yt.length===2?F(x,T,G):x.projectionMatrix.copy(T.projectionMatrix),ot($,x,ht)};function ot($,ht,yt){yt===null?$.matrix.copy(ht.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ht.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=so*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null};let ft=null;function vt($,ht){if(u=ht.getViewerPose(c||a),v=ht,u!==null){const yt=u.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let It=!1;yt.length!==x.cameras.length&&(x.cameras.length=0,It=!0);for(let At=0;At<yt.length;At++){const Yt=yt[At];let Ot=null;if(m!==null)Ot=m.getViewport(Yt);else{const D=h.getViewSubImage(f,Yt);Ot=D.viewport,At===0&&(t.setRenderTargetTextures(A,D.colorTexture,f.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(A))}let _=J[At];_===void 0&&(_=new qe,_.layers.enable(At),_.viewport=new de,J[At]=_),_.matrix.fromArray(Yt.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.projectionMatrix.fromArray(Yt.projectionMatrix),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),_.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),At===0&&(x.matrix.copy(_.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),It===!0&&x.cameras.push(_)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const At=h.getDepthInformation(yt[0]);At&&At.isValid&&At.texture&&y.init(t,At,s.renderState)}}for(let yt=0;yt<S.length;yt++){const It=b[yt],Pt=S[yt];It!==null&&Pt!==void 0&&Pt.update(It,ht,c||a)}y.render(t,x),ft&&ft($,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),v=null}const Ut=new xd;Ut.setAnimationLoop(vt),this.setAnimationLoop=function($){ft=$},this.dispose=function(){}}}const Ti=new Pn,SM=new ue;function EM(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,gd(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,A,S,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),y(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,A,S):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ye&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ye&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const A=t.get(d),S=A.envMap,b=A.envMapRotation;if(S&&(p.envMap.value=S,Ti.copy(b),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),p.envMapRotation.value.setFromMatrix4(SM.makeRotationFromEuler(Ti)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;const I=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*I,e(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,A,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*A,p.scale.value=S*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),t.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,A){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ye&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function y(p,d){const A=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bM(n,t,e,i){let s={},r={},a=[];const o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(A,S){const b=S.program;i.uniformBlockBinding(A,b)}function c(A,S){let b=s[A.id];b===void 0&&(v(A),b=u(A),s[A.id]=b,A.addEventListener("dispose",p));const I=S.program;i.updateUBOMapping(A,I);const w=t.render.frame;r[A.id]!==w&&(f(A),r[A.id]=w)}function u(A){const S=h();A.__bindingPointIndex=S;const b=n.createBuffer(),I=A.__size,w=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,I,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,b),b}function h(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){const S=s[A.id],b=A.uniforms,I=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,T=b.length;w<T;w++){const G=Array.isArray(b[w])?b[w]:[b[w]];for(let J=0,x=G.length;J<x;J++){const R=G[J];if(m(R,w,J,I)===!0){const st=R.__offset,rt=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let et=0;et<rt.length;et++){const z=rt[et],O=y(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,st+U,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,st,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(A,S,b,I){const w=A.value,T=S+"_"+b;if(I[T]===void 0)return typeof w=="number"||typeof w=="boolean"?I[T]=w:I[T]=w.clone(),!0;{const G=I[T];if(typeof w=="number"||typeof w=="boolean"){if(G!==w)return I[T]=w,!0}else if(G.equals(w)===!1)return G.copy(w),!0}return!1}function v(A){const S=A.uniforms;let b=0;const I=16;for(let T=0,G=S.length;T<G;T++){const J=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,R=J.length;x<R;x++){const st=J[x],rt=Array.isArray(st.value)?st.value:[st.value];for(let U=0,et=rt.length;U<et;U++){const z=rt[U],O=y(z),F=b%I;F!==0&&I-F<O.boundary&&(b+=I-F),st.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=b,b+=O.storage}}}const w=b%I;return w>0&&(b+=I-w),A.__size=b,A.__cache={},this}function y(A){const S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function p(A){const S=A.target;S.removeEventListener("dispose",p);const b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(const A in s)n.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class wd{constructor(t={}){const{canvas:e=pg(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;const m=new Uint32Array(4),v=new Int32Array(4);let y=null,p=null;const d=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this._useLegacyLights=!1,this.toneMapping=li,this.toneMappingExposure=1;const S=this;let b=!1,I=0,w=0,T=null,G=-1,J=null;const x=new de,R=new de;let st=null;const rt=new $t(0);let U=0,et=e.width,z=e.height,O=1,F=null,tt=null;const ot=new de(0,0,et,z),ft=new de(0,0,et,z);let vt=!1;const Ut=new xl;let $=!1,ht=!1,yt=null;const It=new ue,Pt=new Ct,At=new L,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ot(){return T===null?O:1}let _=i;function D(E,V){for(let q=0;q<E.length;q++){const K=E[q],X=e.getContext(K,V);if(X!==null)return X}return null}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ml}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",P,!1),e.addEventListener("webglcontextcreationerror",mt,!1),_===null){const V=["webgl2","webgl","experimental-webgl"];if(S.isWebGL1Renderer===!0&&V.shift(),_=D(V,E),_===null)throw D(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&_ instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),_.getShaderPrecisionFormat===void 0&&(_.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let B,Y,k,Z,it,nt,lt,M,g,N,H,j,Q,Et,gt,ct,pt,Dt,ut,ee,zt,bt,xt,Rt;function C(){B=new Pv(_),Y=new bv(_,B,t),B.init(Y),bt=new mM(_,B,Y),k=new fM(_,B,Y),Z=new Iv(_),it=new Qx,nt=new pM(_,B,k,it,Y,bt,Z),lt=new Av(S),M=new Cv(S),g=new zg(_,Y),xt=new Sv(_,B,g,Y),N=new Lv(_,g,Z,xt),H=new Fv(_,N,g,Z),ut=new Ov(_,Y,nt),ct=new Tv(it),j=new Jx(S,lt,M,B,Y,xt,ct),Q=new EM(S,it),Et=new eM,gt=new aM(B,Y),Dt=new yv(S,lt,M,k,H,f,l),pt=new dM(S,H,Y),Rt=new bM(_,Z,Y,k),ee=new Ev(_,B,Z,Y),zt=new Dv(_,B,Z,Y),Z.programs=j.programs,S.capabilities=Y,S.extensions=B,S.properties=it,S.renderLists=Et,S.shadowMap=pt,S.state=k,S.info=Z}C();const at=new yM(S,_);this.xr=at,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){const E=B.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=B.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(et,z,!1))},this.getSize=function(E){return E.set(et,z)},this.setSize=function(E,V,q=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=E,z=V,e.width=Math.floor(E*O),e.height=Math.floor(V*O),q===!0&&(e.style.width=E+"px",e.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(et*O,z*O).floor()},this.setDrawingBufferSize=function(E,V,q){et=E,z=V,O=q,e.width=Math.floor(E*q),e.height=Math.floor(V*q),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(x)},this.getViewport=function(E){return E.copy(ot)},this.setViewport=function(E,V,q,K){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,V,q,K),k.viewport(x.copy(ot).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(ft)},this.setScissor=function(E,V,q,K){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,V,q,K),k.scissor(R.copy(ft).multiplyScalar(O).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(E){k.setScissorTest(vt=E)},this.setOpaqueSort=function(E){F=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(E=!0,V=!0,q=!0){let K=0;if(E){let X=!1;if(T!==null){const Tt=T.texture.format;X=Tt===sd||Tt===id||Tt===nd}if(X){const Tt=T.texture.type,Lt=Tt===ci||Tt===oi||Tt===gl||Tt===Ui||Tt===td||Tt===ed,Nt=Dt.getClearColor(),Ft=Dt.getClearAlpha(),qt=Nt.r,Ht=Nt.g,Vt=Nt.b;Lt?(m[0]=qt,m[1]=Ht,m[2]=Vt,m[3]=Ft,_.clearBufferuiv(_.COLOR,0,m)):(v[0]=qt,v[1]=Ht,v[2]=Vt,v[3]=Ft,_.clearBufferiv(_.COLOR,0,v))}else K|=_.COLOR_BUFFER_BIT}V&&(K|=_.DEPTH_BUFFER_BIT),q&&(K|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",P,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Et.dispose(),gt.dispose(),it.dispose(),lt.dispose(),M.dispose(),H.dispose(),xt.dispose(),Rt.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",pe),at.removeEventListener("sessionend",Zt),yt&&(yt.dispose(),yt=null),le.stop()};function wt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function P(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const E=Z.autoReset,V=pt.enabled,q=pt.autoUpdate,K=pt.needsUpdate,X=pt.type;C(),Z.autoReset=E,pt.enabled=V,pt.autoUpdate=q,pt.needsUpdate=K,pt.type=X}function mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function W(E){const V=E.target;V.removeEventListener("dispose",W),dt(V)}function dt(E){St(E),it.remove(E)}function St(E){const V=it.get(E).programs;V!==void 0&&(V.forEach(function(q){j.releaseProgram(q)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,q,K,X,Tt){V===null&&(V=Yt);const Lt=X.isMesh&&X.matrixWorld.determinant()<0,Nt=Ud(E,V,q,K,X);k.setMaterial(K,Lt);let Ft=q.index,qt=1;if(K.wireframe===!0){if(Ft=N.getWireframeAttribute(q),Ft===void 0)return;qt=2}const Ht=q.drawRange,Vt=q.attributes.position;let me=Ht.start*qt,je=(Ht.start+Ht.count)*qt;Tt!==null&&(me=Math.max(me,Tt.start*qt),je=Math.min(je,(Tt.start+Tt.count)*qt)),Ft!==null?(me=Math.max(me,0),je=Math.min(je,Ft.count)):Vt!=null&&(me=Math.max(me,0),je=Math.min(je,Vt.count));const Se=je-me;if(Se<0||Se===1/0)return;xt.setup(X,K,Nt,q,Ft);let Ln,fe=ee;if(Ft!==null&&(Ln=g.get(Ft),fe=zt,fe.setIndex(Ln)),X.isMesh)K.wireframe===!0?(k.setLineWidth(K.wireframeLinewidth*Ot()),fe.setMode(_.LINES)):fe.setMode(_.TRIANGLES);else if(X.isLine){let kt=K.linewidth;kt===void 0&&(kt=1),k.setLineWidth(kt*Ot()),X.isLineSegments?fe.setMode(_.LINES):X.isLineLoop?fe.setMode(_.LINE_LOOP):fe.setMode(_.LINE_STRIP)}else X.isPoints?fe.setMode(_.POINTS):X.isSprite&&fe.setMode(_.TRIANGLES);if(X.isBatchedMesh)fe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)fe.renderInstances(me,Se,X.count);else if(q.isInstancedBufferGeometry){const kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ao=Math.min(q.instanceCount,kt);fe.renderInstances(me,Se,Ao)}else fe.render(me,Se)};function jt(E,V,q){E.transparent===!0&&E.side===Wn&&E.forceSinglePass===!1?(E.side=Ye,E.needsUpdate=!0,lr(E,V,q),E.side=di,E.needsUpdate=!0,lr(E,V,q),E.side=Wn):lr(E,V,q)}this.compile=function(E,V,q=null){q===null&&(q=E),p=gt.get(q),p.init(),A.push(p),q.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),E!==q&&E.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights(S._useLegacyLights);const K=new Set;return E.traverse(function(X){const Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let Lt=0;Lt<Tt.length;Lt++){const Nt=Tt[Lt];jt(Nt,q,X),K.add(Nt)}else jt(Tt,q,X),K.add(Tt)}),A.pop(),p=null,K},this.compileAsync=function(E,V,q=null){const K=this.compile(E,V,q);return new Promise(X=>{function Tt(){if(K.forEach(function(Lt){it.get(Lt).currentProgram.isReady()&&K.delete(Lt)}),K.size===0){X(E);return}setTimeout(Tt,10)}B.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let te=null;function re(E){te&&te(E)}function pe(){le.stop()}function Zt(){le.start()}const le=new xd;le.setAnimationLoop(re),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(E){te=E,at.setAnimationLoop(E),E===null?le.stop():le.start()},at.addEventListener("sessionstart",pe),at.addEventListener("sessionend",Zt),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(V),V=at.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,V,T),p=gt.get(E,A.length),p.init(),A.push(p),It.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ut.setFromProjectionMatrix(It),ht=this.localClippingEnabled,$=ct.init(this.clippingPlanes,ht),y=Et.get(E,d.length),y.init(),d.push(y),Ae(E,V,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(F,tt),this.info.render.frame++,$===!0&&ct.beginShadows();const q=p.state.shadowsArray;if(pt.render(q,E,V),$===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset(),(at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1)&&Dt.render(y,E),p.setupLights(S._useLegacyLights),V.isArrayCamera){const K=V.cameras;for(let X=0,Tt=K.length;X<Tt;X++){const Lt=K[X];mi(y,E,Lt,Lt.viewport)}}else mi(y,E,V);T!==null&&(nt.updateMultisampleRenderTarget(T),nt.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(S,E,V),xt.resetDefaultState(),G=-1,J=null,A.pop(),A.length>0?p=A[A.length-1]:p=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function Ae(E,V,q,K){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ut.intersectsSprite(E)){K&&At.setFromMatrixPosition(E.matrixWorld).applyMatrix4(It);const Lt=H.update(E),Nt=E.material;Nt.visible&&y.push(E,Lt,Nt,q,At.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ut.intersectsObject(E))){const Lt=H.update(E),Nt=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),At.copy(E.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),At.copy(Lt.boundingSphere.center)),At.applyMatrix4(E.matrixWorld).applyMatrix4(It)),Array.isArray(Nt)){const Ft=Lt.groups;for(let qt=0,Ht=Ft.length;qt<Ht;qt++){const Vt=Ft[qt],me=Nt[Vt.materialIndex];me&&me.visible&&y.push(E,Lt,me,q,At.z,Vt)}}else Nt.visible&&y.push(E,Lt,Nt,q,At.z,null)}}const Tt=E.children;for(let Lt=0,Nt=Tt.length;Lt<Nt;Lt++)Ae(Tt[Lt],V,q,K)}function mi(E,V,q,K){const X=E.opaque,Tt=E.transmissive,Lt=E.transparent;p.setupLightsView(q),$===!0&&ct.setGlobalState(S.clippingPlanes,q),Tt.length>0&&or(X,Tt,V,q),K&&k.viewport(x.copy(K)),X.length>0&&ar(X,V,q),Tt.length>0&&ar(Tt,V,q),Lt.length>0&&ar(Lt,V,q),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function or(E,V,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;const Tt=Y.isWebGL2;yt===null&&(yt=new Oi(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")?tr:ci,minFilter:Pi,samples:Tt?4:0})),S.getDrawingBufferSize(Pt),Tt?yt.setSize(Pt.x,Pt.y):yt.setSize(ka(Pt.x),ka(Pt.y));const Lt=S.getRenderTarget();S.setRenderTarget(yt),S.getClearColor(rt),U=S.getClearAlpha(),U<1&&S.setClearColor(16777215,.5),S.clear();const Nt=S.toneMapping;S.toneMapping=li,ar(E,q,K),nt.updateMultisampleRenderTarget(yt),nt.updateRenderTargetMipmap(yt);let Ft=!1;for(let qt=0,Ht=V.length;qt<Ht;qt++){const Vt=V[qt],me=Vt.object,je=Vt.geometry,Se=Vt.material,Ln=Vt.group;if(Se.side===Wn&&me.layers.test(K.layers)){const fe=Se.side;Se.side=Ye,Se.needsUpdate=!0,El(me,q,K,je,Se,Ln),Se.side=fe,Se.needsUpdate=!0,Ft=!0}}Ft===!0&&(nt.updateMultisampleRenderTarget(yt),nt.updateRenderTargetMipmap(yt)),S.setRenderTarget(Lt),S.setClearColor(rt,U),S.toneMapping=Nt}function ar(E,V,q){const K=V.isScene===!0?V.overrideMaterial:null;for(let X=0,Tt=E.length;X<Tt;X++){const Lt=E[X],Nt=Lt.object,Ft=Lt.geometry,qt=K===null?Lt.material:K,Ht=Lt.group;Nt.layers.test(q.layers)&&El(Nt,V,q,Ft,qt,Ht)}}function El(E,V,q,K,X,Tt){E.onBeforeRender(S,V,q,K,X,Tt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(S,V,q,K,E,Tt),X.transparent===!0&&X.side===Wn&&X.forceSinglePass===!1?(X.side=Ye,X.needsUpdate=!0,S.renderBufferDirect(q,V,K,X,E,Tt),X.side=di,X.needsUpdate=!0,S.renderBufferDirect(q,V,K,X,E,Tt),X.side=Wn):S.renderBufferDirect(q,V,K,X,E,Tt),E.onAfterRender(S,V,q,K,X,Tt)}function lr(E,V,q){V.isScene!==!0&&(V=Yt);const K=it.get(E),X=p.state.lights,Tt=p.state.shadowsArray,Lt=X.state.version,Nt=j.getParameters(E,X.state,Tt,V,q),Ft=j.getProgramCacheKey(Nt);let qt=K.programs;K.environment=E.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(E.isMeshStandardMaterial?M:lt).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",W),qt=new Map,K.programs=qt);let Ht=qt.get(Ft);if(Ht!==void 0){if(K.currentProgram===Ht&&K.lightsStateVersion===Lt)return Tl(E,Nt),Ht}else Nt.uniforms=j.getUniforms(E),E.onBuild(q,Nt,S),E.onBeforeCompile(Nt,S),Ht=j.acquireProgram(Nt,Ft),qt.set(Ft,Ht),K.uniforms=Nt.uniforms;const Vt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=ct.uniform),Tl(E,Nt),K.needsLights=Od(E),K.lightsStateVersion=Lt,K.needsLights&&(Vt.ambientLightColor.value=X.state.ambient,Vt.lightProbe.value=X.state.probe,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.directionalShadowMap.value=X.state.directionalShadowMap,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotShadowMap.value=X.state.spotShadowMap,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMap.value=X.state.pointShadowMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=Ht,K.uniformsList=null,Ht}function bl(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=Xr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Tl(E,V){const q=it.get(E);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function Ud(E,V,q,K,X){V.isScene!==!0&&(V=Yt),nt.resetTextureUnits();const Tt=V.fog,Lt=K.isMeshStandardMaterial?V.environment:null,Nt=T===null?S.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:pi,Ft=(K.isMeshStandardMaterial?M:lt).get(K.envMap||Lt),qt=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ht=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Vt=!!q.morphAttributes.position,me=!!q.morphAttributes.normal,je=!!q.morphAttributes.color;let Se=li;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Se=S.toneMapping);const Ln=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=Ln!==void 0?Ln.length:0,kt=it.get(K),Ao=p.state.lights;if($===!0&&(ht===!0||E!==J)){const en=E===J&&K.id===G;ct.setState(K,E,en)}let he=!1;K.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ao.state.version||kt.outputColorSpace!==Nt||X.isBatchedMesh&&kt.batching===!1||!X.isBatchedMesh&&kt.batching===!0||X.isInstancedMesh&&kt.instancing===!1||!X.isInstancedMesh&&kt.instancing===!0||X.isSkinnedMesh&&kt.skinning===!1||!X.isSkinnedMesh&&kt.skinning===!0||X.isInstancedMesh&&kt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&kt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&kt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&kt.instancingMorph===!1&&X.morphTexture!==null||kt.envMap!==Ft||K.fog===!0&&kt.fog!==Tt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ct.numPlanes||kt.numIntersection!==ct.numIntersection)||kt.vertexAlphas!==qt||kt.vertexTangents!==Ht||kt.morphTargets!==Vt||kt.morphNormals!==me||kt.morphColors!==je||kt.toneMapping!==Se||Y.isWebGL2===!0&&kt.morphTargetsCount!==fe)&&(he=!0):(he=!0,kt.__version=K.version);let gi=kt.currentProgram;he===!0&&(gi=lr(K,V,X));let Al=!1,Rs=!1,wo=!1;const we=gi.getUniforms(),_i=kt.uniforms;if(k.useProgram(gi.program)&&(Al=!0,Rs=!0,wo=!0),K.id!==G&&(G=K.id,Rs=!0),Al||J!==E){we.setValue(_,"projectionMatrix",E.projectionMatrix),we.setValue(_,"viewMatrix",E.matrixWorldInverse);const en=we.map.cameraPosition;en!==void 0&&en.setValue(_,At.setFromMatrixPosition(E.matrixWorld)),Y.logarithmicDepthBuffer&&we.setValue(_,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&we.setValue(_,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Rs=!0,wo=!0)}if(X.isSkinnedMesh){we.setOptional(_,X,"bindMatrix"),we.setOptional(_,X,"bindMatrixInverse");const en=X.skeleton;en&&(Y.floatVertexTextures?(en.boneTexture===null&&en.computeBoneTexture(),we.setValue(_,"boneTexture",en.boneTexture,nt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(we.setOptional(_,X,"batchingTexture"),we.setValue(_,"batchingTexture",X._matricesTexture,nt));const Ro=q.morphAttributes;if((Ro.position!==void 0||Ro.normal!==void 0||Ro.color!==void 0&&Y.isWebGL2===!0)&&ut.update(X,q,gi),(Rs||kt.receiveShadow!==X.receiveShadow)&&(kt.receiveShadow=X.receiveShadow,we.setValue(_,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(_i.envMap.value=Ft,_i.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Rs&&(we.setValue(_,"toneMappingExposure",S.toneMappingExposure),kt.needsLights&&Nd(_i,wo),Tt&&K.fog===!0&&Q.refreshFogUniforms(_i,Tt),Q.refreshMaterialUniforms(_i,K,O,z,yt),Xr.upload(_,bl(kt),_i,nt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Xr.upload(_,bl(kt),_i,nt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&we.setValue(_,"center",X.center),we.setValue(_,"modelViewMatrix",X.modelViewMatrix),we.setValue(_,"normalMatrix",X.normalMatrix),we.setValue(_,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const en=K.uniformsGroups;for(let Co=0,Fd=en.length;Co<Fd;Co++)if(Y.isWebGL2){const wl=en[Co];Rt.update(wl,gi),Rt.bind(wl,gi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gi}function Nd(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Od(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,V,q){it.get(E.texture).__webglTexture=V,it.get(E.depthTexture).__webglTexture=q;const K=it.get(E);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=q===void 0,K.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,V){const q=it.get(E);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,q=0){T=E,I=V,w=q;let K=!0,X=null,Tt=!1,Lt=!1;if(E){const Ft=it.get(E);Ft.__useDefaultFramebuffer!==void 0?(k.bindFramebuffer(_.FRAMEBUFFER,null),K=!1):Ft.__webglFramebuffer===void 0?nt.setupRenderTarget(E):Ft.__hasExternalTextures&&nt.rebindTextures(E,it.get(E.texture).__webglTexture,it.get(E.depthTexture).__webglTexture);const qt=E.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Lt=!0);const Ht=it.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[V])?X=Ht[V][q]:X=Ht[V],Tt=!0):Y.isWebGL2&&E.samples>0&&nt.useMultisampledRTT(E)===!1?X=it.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?X=Ht[q]:X=Ht,x.copy(E.viewport),R.copy(E.scissor),st=E.scissorTest}else x.copy(ot).multiplyScalar(O).floor(),R.copy(ft).multiplyScalar(O).floor(),st=vt;if(k.bindFramebuffer(_.FRAMEBUFFER,X)&&Y.drawBuffers&&K&&k.drawBuffers(E,X),k.viewport(x),k.scissor(R),k.setScissorTest(st),Tt){const Ft=it.get(E.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ft.__webglTexture,q)}else if(Lt){const Ft=it.get(E.texture),qt=V||0;_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,Ft.__webglTexture,q||0,qt)}G=-1},this.readRenderTargetPixels=function(E,V,q,K,X,Tt,Lt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=it.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){k.bindFramebuffer(_.FRAMEBUFFER,Nt);try{const Ft=E.texture,qt=Ft.format,Ht=Ft.type;if(qt!==dn&&bt.convert(qt)!==_.getParameter(_.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Vt=Ht===tr&&(B.has("EXT_color_buffer_half_float")||Y.isWebGL2&&B.has("EXT_color_buffer_float"));if(Ht!==ci&&bt.convert(Ht)!==_.getParameter(_.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ht===Xn&&(Y.isWebGL2||B.has("OES_texture_float")||B.has("WEBGL_color_buffer_float")))&&!Vt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-K&&q>=0&&q<=E.height-X&&_.readPixels(V,q,K,X,bt.convert(qt),bt.convert(Ht),Tt)}finally{const Ft=T!==null?it.get(T).__webglFramebuffer:null;k.bindFramebuffer(_.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(E,V,q=0){const K=Math.pow(2,-q),X=Math.floor(V.image.width*K),Tt=Math.floor(V.image.height*K);nt.setTexture2D(V,0),_.copyTexSubImage2D(_.TEXTURE_2D,q,0,0,E.x,E.y,X,Tt),k.unbindTexture()},this.copyTextureToTexture=function(E,V,q,K=0){const X=V.image.width,Tt=V.image.height,Lt=bt.convert(q.format),Nt=bt.convert(q.type);nt.setTexture2D(q,0),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,q.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,q.unpackAlignment),V.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,K,E.x,E.y,X,Tt,Lt,Nt,V.image.data):V.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,K,E.x,E.y,V.mipmaps[0].width,V.mipmaps[0].height,Lt,V.mipmaps[0].data):_.texSubImage2D(_.TEXTURE_2D,K,E.x,E.y,Lt,Nt,V.image),K===0&&q.generateMipmaps&&_.generateMipmap(_.TEXTURE_2D),k.unbindTexture()},this.copyTextureToTexture3D=function(E,V,q,K,X=0){if(S.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Tt=Math.round(E.max.x-E.min.x),Lt=Math.round(E.max.y-E.min.y),Nt=E.max.z-E.min.z+1,Ft=bt.convert(K.format),qt=bt.convert(K.type);let Ht;if(K.isData3DTexture)nt.setTexture3D(K,0),Ht=_.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)nt.setTexture2DArray(K,0),Ht=_.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,K.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,K.unpackAlignment);const Vt=_.getParameter(_.UNPACK_ROW_LENGTH),me=_.getParameter(_.UNPACK_IMAGE_HEIGHT),je=_.getParameter(_.UNPACK_SKIP_PIXELS),Se=_.getParameter(_.UNPACK_SKIP_ROWS),Ln=_.getParameter(_.UNPACK_SKIP_IMAGES),fe=q.isCompressedTexture?q.mipmaps[X]:q.image;_.pixelStorei(_.UNPACK_ROW_LENGTH,fe.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,fe.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,E.min.x),_.pixelStorei(_.UNPACK_SKIP_ROWS,E.min.y),_.pixelStorei(_.UNPACK_SKIP_IMAGES,E.min.z),q.isDataTexture||q.isData3DTexture?_.texSubImage3D(Ht,X,V.x,V.y,V.z,Tt,Lt,Nt,Ft,qt,fe.data):K.isCompressedArrayTexture?_.compressedTexSubImage3D(Ht,X,V.x,V.y,V.z,Tt,Lt,Nt,Ft,fe.data):_.texSubImage3D(Ht,X,V.x,V.y,V.z,Tt,Lt,Nt,Ft,qt,fe),_.pixelStorei(_.UNPACK_ROW_LENGTH,Vt),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,me),_.pixelStorei(_.UNPACK_SKIP_PIXELS,je),_.pixelStorei(_.UNPACK_SKIP_ROWS,Se),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Ln),X===0&&K.generateMipmaps&&_.generateMipmap(Ht),k.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?nt.setTextureCube(E,0):E.isData3DTexture?nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?nt.setTexture2DArray(E,0):nt.setTexture2D(E,0),k.unbindTexture()},this.resetState=function(){I=0,w=0,T=null,k.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===_l?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===Mo?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class TM extends wd{}TM.prototype.isWebGL1Renderer=!0;class AM extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ga,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return cd("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new L;class ao{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Tn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ao(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rd extends zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let os;const Os=new L,as=new L,ls=new L,cs=new Ct,Fs=new Ct,Cd=new ue,Ur=new L,Bs=new L,Nr=new L,Ru=new Ct,Ma=new Ct,Cu=new Ct;class RM extends _e{constructor(t=new Rd){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wM(e,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new ao(i,3,0,!1)),os.setAttribute("uv",new ao(i,2,3,!1))}this.geometry=os,this.material=t,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),Cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-ls.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Or(Ur.set(-.5,-.5,0),ls,a,as,s,r),Or(Bs.set(.5,-.5,0),ls,a,as,s,r),Or(Nr.set(.5,.5,0),ls,a,as,s,r),Ru.set(0,0),Ma.set(1,0),Cu.set(1,1);let o=t.ray.intersectTriangle(Ur,Bs,Nr,!1,Os);if(o===null&&(Or(Bs.set(-.5,.5,0),ls,a,as,s,r),Ma.set(0,1),o=t.ray.intersectTriangle(Ur,Nr,Bs,!1,Os),o===null))return;const l=t.ray.origin.distanceTo(Os);l<t.near||l>t.far||e.push({distance:l,point:Os.clone(),uv:fn.getInterpolation(Os,Ur,Bs,Nr,Ru,Ma,Cu,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Or(n,t,e,i,s,r){cs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Fs.x=r*cs.x-s*cs.y,Fs.y=s*cs.x+r*cs.y):Fs.copy(cs),n.copy(t),n.x+=Fs.x,n.y+=Fs.y,n.applyMatrix4(Cd)}class Pd extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Pu=new ue,Xa=new So,Fr=new yo,Br=new L;class CM extends _e{constructor(t=new an,e=new Pd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,t.ray.intersectsSphere(Fr)===!1)return;Pu.copy(s).invert(),Xa.copy(t.ray).applyMatrix4(Pu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=f,y=m;v<y;v++){const p=c.getX(v);Br.fromBufferAttribute(h,p),Lu(Br,p,l,s,t,e,this)}}else{const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,y=m;v<y;v++)Br.fromBufferAttribute(h,v),Lu(Br,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lu(n,t,e,i,s,r,a){const o=Xa.distanceSqToPoint(n);if(o<e){const l=new L;Xa.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}class PM extends Ge{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yl extends an{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],m=[];let v=0;const y=[],p=i/2;let d=0;A(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(m,2));function A(){const b=new L,I=new L;let w=0;const T=(e-t)/i;for(let G=0;G<=r;G++){const J=[],x=G/r,R=x*(e-t)+t;for(let st=0;st<=s;st++){const rt=st/s,U=rt*l+o,et=Math.sin(U),z=Math.cos(U);I.x=R*et,I.y=-x*i+p,I.z=R*z,h.push(I.x,I.y,I.z),b.set(et,T,z).normalize(),f.push(b.x,b.y,b.z),m.push(rt,1-x),J.push(v++)}y.push(J)}for(let G=0;G<s;G++)for(let J=0;J<r;J++){const x=y[J][G],R=y[J+1][G],st=y[J+1][G+1],rt=y[J][G+1];u.push(x,R,rt),u.push(R,st,rt),w+=6}c.addGroup(d,w,0),d+=w}function S(b){const I=v,w=new Ct,T=new L;let G=0;const J=b===!0?t:e,x=b===!0?1:-1;for(let st=1;st<=s;st++)h.push(0,p*x,0),f.push(0,x,0),m.push(.5,.5),v++;const R=v;for(let st=0;st<=s;st++){const U=st/s*l+o,et=Math.cos(U),z=Math.sin(U);T.x=J*z,T.y=p*x,T.z=J*et,h.push(T.x,T.y,T.z),f.push(0,x,0),w.x=et*.5+.5,w.y=z*.5*x+.5,m.push(w.x,w.y),v++}for(let st=0;st<s;st++){const rt=I+st,U=R+st;b===!0?u.push(U,U+1,rt):u.push(U+1,U,rt),G+=3}c.addGroup(d,G,b===!0?1:2),d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ps extends an{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new L,f=new L,m=[],v=[],y=[],p=[];for(let d=0;d<=i;d++){const A=[],S=d/i;let b=0;d===0&&a===0?b=.5/e:d===i&&l===Math.PI&&(b=-.5/e);for(let I=0;I<=e;I++){const w=I/e;h.x=-t*Math.cos(s+w*r)*Math.sin(a+S*o),h.y=t*Math.cos(a+S*o),h.z=t*Math.sin(s+w*r)*Math.sin(a+S*o),v.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),p.push(w+b,1-S),A.push(c++)}u.push(A)}for(let d=0;d<i;d++)for(let A=0;A<e;A++){const S=u[d][A+1],b=u[d][A],I=u[d+1][A],w=u[d+1][A+1];(d!==0||a>0)&&m.push(S,b,w),(d!==i-1||l<Math.PI)&&m.push(b,I,w)}this.setIndex(m),this.setAttribute("position",new tn(v,3)),this.setAttribute("normal",new tn(y,3)),this.setAttribute("uv",new tn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class LM extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=od,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Du extends LM{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return De(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class To extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}const ya=new ue,Iu=new L,Uu=new L;class Sl{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class DM extends Sl{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=so*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class IM extends To{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new DM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Nu=new ue,zs=new L,Sa=new L;class UM extends Sl{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),zs.setFromMatrixPosition(t.matrixWorld),i.position.copy(zs),Sa.copy(i.position),Sa.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Sa),i.updateMatrixWorld(),s.makeTranslation(-zs.x,-zs.y,-zs.z),Nu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu)}}class Ou extends To{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new UM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class NM extends Sl{constructor(){super(new Md(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class OM extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new NM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class FM extends To{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Fu=new ue;class Ld{constructor(t,e,i=0,s=1/0){this.ray=new So(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(t,e=!0,i=[]){return qa(t,this,i,e),i.sort(Bu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)qa(t[s],this,i,e);return i.sort(Bu),i}}function Bu(n,t){return n.distance-t.distance}function qa(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){const s=n.children;for(let r=0,a=s.length;r<a;r++)qa(s[r],t,e,!0)}}class zu{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(De(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);const Hu={type:"change"},Ea={type:"start"},Gu={type:"end"},zr=new So,Vu=new Gn,BM=Math.cos(70*fg.DEG2RAD);class zM extends Bi{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:ki.ROTATE,TWO:ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(C){C.addEventListener("keydown",gt),this._domElementKeyEvents=C},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",gt),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(Hu),i.update(),r=s.NONE},this.update=function(){const C=new L,at=new Cn().setFromUnitVectors(t.up,new L(0,1,0)),wt=at.clone().invert(),P=new L,mt=new Cn,W=new L,dt=2*Math.PI;return function(jt=null){const te=i.object.position;C.copy(te).sub(i.target),C.applyQuaternion(at),o.setFromVector3(C),i.autoRotate&&r===s.NONE&&st(x(jt)),i.enableDamping?(o.theta+=l.theta*i.dampingFactor,o.phi+=l.phi*i.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let re=i.minAzimuthAngle,pe=i.maxAzimuthAngle;isFinite(re)&&isFinite(pe)&&(re<-Math.PI?re+=dt:re>Math.PI&&(re-=dt),pe<-Math.PI?pe+=dt:pe>Math.PI&&(pe-=dt),re<=pe?o.theta=Math.max(re,Math.min(pe,o.theta)):o.theta=o.theta>(re+pe)/2?Math.max(re,o.theta):Math.min(pe,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor);let Zt=!1;if(i.zoomToCursor&&w||i.object.isOrthographicCamera)o.radius=ot(o.radius);else{const le=o.radius;o.radius=ot(o.radius*c),Zt=le!=o.radius}if(C.setFromSpherical(o),C.applyQuaternion(wt),te.copy(i.target).add(C),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),u.set(0,0,0)),i.zoomToCursor&&w){let le=null;if(i.object.isPerspectiveCamera){const Ae=C.length();le=ot(Ae*c);const mi=Ae-le;i.object.position.addScaledVector(b,mi),i.object.updateMatrixWorld(),Zt=!!mi}else if(i.object.isOrthographicCamera){const Ae=new L(I.x,I.y,0);Ae.unproject(i.object);const mi=i.object.zoom;i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Zt=mi!==i.object.zoom;const or=new L(I.x,I.y,0);or.unproject(i.object),i.object.position.sub(or).add(Ae),i.object.updateMatrixWorld(),le=C.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;le!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(le).add(i.object.position):(zr.origin.copy(i.object.position),zr.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(zr.direction))<BM?t.lookAt(i.target):(Vu.setFromNormalAndCoplanarPoint(i.object.up,i.target),zr.intersectPlane(Vu,i.target))))}else if(i.object.isOrthographicCamera){const le=i.object.zoom;i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),le!==i.object.zoom&&(i.object.updateProjectionMatrix(),Zt=!0)}return c=1,w=!1,Zt||P.distanceToSquared(i.object.position)>a||8*(1-mt.dot(i.object.quaternion))>a||W.distanceToSquared(i.target)>a?(i.dispatchEvent(Hu),P.copy(i.object.position),mt.copy(i.object.quaternion),W.copy(i.target),!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",Dt),i.domElement.removeEventListener("pointerdown",nt),i.domElement.removeEventListener("pointercancel",M),i.domElement.removeEventListener("wheel",H),i.domElement.removeEventListener("pointermove",lt),i.domElement.removeEventListener("pointerup",M),i.domElement.getRootNode().removeEventListener("keydown",Q,{capture:!0}),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",gt),i._domElementKeyEvents=null)};const i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=s.NONE;const a=1e-6,o=new zu,l=new zu;let c=1;const u=new L,h=new Ct,f=new Ct,m=new Ct,v=new Ct,y=new Ct,p=new Ct,d=new Ct,A=new Ct,S=new Ct,b=new L,I=new Ct;let w=!1;const T=[],G={};let J=!1;function x(C){return C!==null?2*Math.PI/60*i.autoRotateSpeed*C:2*Math.PI/60/60*i.autoRotateSpeed}function R(C){const at=Math.abs(C*.01);return Math.pow(.95,i.zoomSpeed*at)}function st(C){l.theta-=C}function rt(C){l.phi-=C}const U=function(){const C=new L;return function(wt,P){C.setFromMatrixColumn(P,0),C.multiplyScalar(-wt),u.add(C)}}(),et=function(){const C=new L;return function(wt,P){i.screenSpacePanning===!0?C.setFromMatrixColumn(P,1):(C.setFromMatrixColumn(P,0),C.crossVectors(i.object.up,C)),C.multiplyScalar(wt),u.add(C)}}(),z=function(){const C=new L;return function(wt,P){const mt=i.domElement;if(i.object.isPerspectiveCamera){const W=i.object.position;C.copy(W).sub(i.target);let dt=C.length();dt*=Math.tan(i.object.fov/2*Math.PI/180),U(2*wt*dt/mt.clientHeight,i.object.matrix),et(2*P*dt/mt.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(U(wt*(i.object.right-i.object.left)/i.object.zoom/mt.clientWidth,i.object.matrix),et(P*(i.object.top-i.object.bottom)/i.object.zoom/mt.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function O(C){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=C:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function F(C){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=C:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function tt(C,at){if(!i.zoomToCursor)return;w=!0;const wt=i.domElement.getBoundingClientRect(),P=C-wt.left,mt=at-wt.top,W=wt.width,dt=wt.height;I.x=P/W*2-1,I.y=-(mt/dt)*2+1,b.set(I.x,I.y,1).unproject(i.object).sub(i.object.position).normalize()}function ot(C){return Math.max(i.minDistance,Math.min(i.maxDistance,C))}function ft(C){h.set(C.clientX,C.clientY)}function vt(C){tt(C.clientX,C.clientX),d.set(C.clientX,C.clientY)}function Ut(C){v.set(C.clientX,C.clientY)}function $(C){f.set(C.clientX,C.clientY),m.subVectors(f,h).multiplyScalar(i.rotateSpeed);const at=i.domElement;st(2*Math.PI*m.x/at.clientHeight),rt(2*Math.PI*m.y/at.clientHeight),h.copy(f),i.update()}function ht(C){A.set(C.clientX,C.clientY),S.subVectors(A,d),S.y>0?O(R(S.y)):S.y<0&&F(R(S.y)),d.copy(A),i.update()}function yt(C){y.set(C.clientX,C.clientY),p.subVectors(y,v).multiplyScalar(i.panSpeed),z(p.x,p.y),v.copy(y),i.update()}function It(C){tt(C.clientX,C.clientY),C.deltaY<0?F(R(C.deltaY)):C.deltaY>0&&O(R(C.deltaY)),i.update()}function Pt(C){let at=!1;switch(C.code){case i.keys.UP:C.ctrlKey||C.metaKey||C.shiftKey?rt(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(0,i.keyPanSpeed),at=!0;break;case i.keys.BOTTOM:C.ctrlKey||C.metaKey||C.shiftKey?rt(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(0,-i.keyPanSpeed),at=!0;break;case i.keys.LEFT:C.ctrlKey||C.metaKey||C.shiftKey?st(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(i.keyPanSpeed,0),at=!0;break;case i.keys.RIGHT:C.ctrlKey||C.metaKey||C.shiftKey?st(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(-i.keyPanSpeed,0),at=!0;break}at&&(C.preventDefault(),i.update())}function At(C){if(T.length===1)h.set(C.pageX,C.pageY);else{const at=xt(C),wt=.5*(C.pageX+at.x),P=.5*(C.pageY+at.y);h.set(wt,P)}}function Yt(C){if(T.length===1)v.set(C.pageX,C.pageY);else{const at=xt(C),wt=.5*(C.pageX+at.x),P=.5*(C.pageY+at.y);v.set(wt,P)}}function Ot(C){const at=xt(C),wt=C.pageX-at.x,P=C.pageY-at.y,mt=Math.sqrt(wt*wt+P*P);d.set(0,mt)}function _(C){i.enableZoom&&Ot(C),i.enablePan&&Yt(C)}function D(C){i.enableZoom&&Ot(C),i.enableRotate&&At(C)}function B(C){if(T.length==1)f.set(C.pageX,C.pageY);else{const wt=xt(C),P=.5*(C.pageX+wt.x),mt=.5*(C.pageY+wt.y);f.set(P,mt)}m.subVectors(f,h).multiplyScalar(i.rotateSpeed);const at=i.domElement;st(2*Math.PI*m.x/at.clientHeight),rt(2*Math.PI*m.y/at.clientHeight),h.copy(f)}function Y(C){if(T.length===1)y.set(C.pageX,C.pageY);else{const at=xt(C),wt=.5*(C.pageX+at.x),P=.5*(C.pageY+at.y);y.set(wt,P)}p.subVectors(y,v).multiplyScalar(i.panSpeed),z(p.x,p.y),v.copy(y)}function k(C){const at=xt(C),wt=C.pageX-at.x,P=C.pageY-at.y,mt=Math.sqrt(wt*wt+P*P);A.set(0,mt),S.set(0,Math.pow(A.y/d.y,i.zoomSpeed)),O(S.y),d.copy(A);const W=(C.pageX+at.x)*.5,dt=(C.pageY+at.y)*.5;tt(W,dt)}function Z(C){i.enableZoom&&k(C),i.enablePan&&Y(C)}function it(C){i.enableZoom&&k(C),i.enableRotate&&B(C)}function nt(C){i.enabled!==!1&&(T.length===0&&(i.domElement.setPointerCapture(C.pointerId),i.domElement.addEventListener("pointermove",lt),i.domElement.addEventListener("pointerup",M)),!zt(C)&&(ut(C),C.pointerType==="touch"?ct(C):g(C)))}function lt(C){i.enabled!==!1&&(C.pointerType==="touch"?pt(C):N(C))}function M(C){switch(ee(C),T.length){case 0:i.domElement.releasePointerCapture(C.pointerId),i.domElement.removeEventListener("pointermove",lt),i.domElement.removeEventListener("pointerup",M),i.dispatchEvent(Gu),r=s.NONE;break;case 1:const at=T[0],wt=G[at];ct({pointerId:at,pageX:wt.x,pageY:wt.y});break}}function g(C){let at;switch(C.button){case 0:at=i.mouseButtons.LEFT;break;case 1:at=i.mouseButtons.MIDDLE;break;case 2:at=i.mouseButtons.RIGHT;break;default:at=-1}switch(at){case Vi.DOLLY:if(i.enableZoom===!1)return;vt(C),r=s.DOLLY;break;case Vi.ROTATE:if(C.ctrlKey||C.metaKey||C.shiftKey){if(i.enablePan===!1)return;Ut(C),r=s.PAN}else{if(i.enableRotate===!1)return;ft(C),r=s.ROTATE}break;case Vi.PAN:if(C.ctrlKey||C.metaKey||C.shiftKey){if(i.enableRotate===!1)return;ft(C),r=s.ROTATE}else{if(i.enablePan===!1)return;Ut(C),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Ea)}function N(C){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;$(C);break;case s.DOLLY:if(i.enableZoom===!1)return;ht(C);break;case s.PAN:if(i.enablePan===!1)return;yt(C);break}}function H(C){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(C.preventDefault(),i.dispatchEvent(Ea),It(j(C)),i.dispatchEvent(Gu))}function j(C){const at=C.deltaMode,wt={clientX:C.clientX,clientY:C.clientY,deltaY:C.deltaY};switch(at){case 1:wt.deltaY*=16;break;case 2:wt.deltaY*=100;break}return C.ctrlKey&&!J&&(wt.deltaY*=10),wt}function Q(C){C.key==="Control"&&(J=!0,i.domElement.getRootNode().addEventListener("keyup",Et,{passive:!0,capture:!0}))}function Et(C){C.key==="Control"&&(J=!1,i.domElement.getRootNode().removeEventListener("keyup",Et,{passive:!0,capture:!0}))}function gt(C){i.enabled===!1||i.enablePan===!1||Pt(C)}function ct(C){switch(bt(C),T.length){case 1:switch(i.touches.ONE){case ki.ROTATE:if(i.enableRotate===!1)return;At(C),r=s.TOUCH_ROTATE;break;case ki.PAN:if(i.enablePan===!1)return;Yt(C),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case ki.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;_(C),r=s.TOUCH_DOLLY_PAN;break;case ki.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;D(C),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Ea)}function pt(C){switch(bt(C),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;B(C),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;Y(C),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Z(C),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;it(C),i.update();break;default:r=s.NONE}}function Dt(C){i.enabled!==!1&&C.preventDefault()}function ut(C){T.push(C.pointerId)}function ee(C){delete G[C.pointerId];for(let at=0;at<T.length;at++)if(T[at]==C.pointerId){T.splice(at,1);return}}function zt(C){for(let at=0;at<T.length;at++)if(T[at]==C.pointerId)return!0;return!1}function bt(C){let at=G[C.pointerId];at===void 0&&(at=new Ct,G[C.pointerId]=at),at.set(C.pageX,C.pageY)}function xt(C){const at=C.pointerId===T[0]?T[1]:T[0];return G[at]}i.domElement.addEventListener("contextmenu",Dt),i.domElement.addEventListener("pointerdown",nt),i.domElement.addEventListener("pointercancel",M),i.domElement.addEventListener("wheel",H,{passive:!1}),i.domElement.getRootNode().addEventListener("keydown",Q,{passive:!0,capture:!0}),this.update()}}class HM{constructor(t){Kt(this,"scene");Kt(this,"camera");Kt(this,"renderer");Kt(this,"controls");Kt(this,"container");Kt(this,"animationId",0);Kt(this,"starField",null);this.container=t,this.scene=new AM,this.scene.background=new $t(657946);const e=t.clientWidth,i=t.clientHeight;this.camera=new qe(45,e/i,.1,1e3),this.camera.position.set(0,0,20),this.renderer=new wd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.renderer.setSize(e,i),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Kh,t.appendChild(this.renderer.domElement),this.controls=new zM(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.05,this.controls.minDistance=2,this.controls.maxDistance=100,this.setupLighting(),this.createStarField(),this.startRenderLoop()}setupLighting(){const t=new FM(4210752,.6);this.scene.add(t);const e=new Ou(16777215,1,100);e.position.set(10,10,10),e.castShadow=!0,this.scene.add(e);const i=new Ou(16777215,.8,100);i.position.set(-10,-10,-10),this.scene.add(i);const s=new IM(16777215,.8);s.position.set(0,20,0),s.angle=Math.PI/6,s.penumbra=.3,s.castShadow=!0,this.scene.add(s);const r=new OM(4478463,.5);r.position.set(-5,5,-10),this.scene.add(r)}createStarField(){const e=new Float32Array(6e3),i=new Float32Array(2e3*3);for(let a=0;a<2e3;a++){const o=a*3;e[o]=(Math.random()-.5)*200,e[o+1]=(Math.random()-.5)*200,e[o+2]=(Math.random()-.5)*200;const l=new $t;l.setHSL(Math.random()*.2+.5,.5,Math.random()*.5+.5),i[o]=l.r,i[o+1]=l.g,i[o+2]=l.b}const s=new an;s.setAttribute("position",new Qe(e,3)),s.setAttribute("color",new Qe(i,3));const r=new Pd({size:.5,vertexColors:!0,transparent:!0,opacity:.8,sizeAttenuation:!0});this.starField=new CM(s,r),this.scene.add(this.starField)}startRenderLoop(){const t=()=>{this.animationId=requestAnimationFrame(t),this.starField&&(this.starField.rotation.y+=2e-4,this.starField.rotation.x+=1e-4),this.controls.update(),this.renderer.render(this.scene,this.camera)};t()}handleResize(){const t=this.container.clientWidth,e=this.container.clientHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)}exportToPNG(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")}dispose(){cancelAnimationFrame(this.animationId),this.controls.dispose(),this.renderer.dispose(),this.starField&&(this.starField.geometry.dispose(),this.starField.material.dispose()),this.container.removeChild(this.renderer.domElement)}}const Li={H:{symbol:"H",name:"氢",color:16777215,radius:.3,vdwRadius:1.2,mass:1.008},C:{symbol:"C",name:"碳",color:3355443,radius:.5,vdwRadius:1.7,mass:12.011},N:{symbol:"N",name:"氮",color:3166456,radius:.48,vdwRadius:1.55,mass:14.007},O:{symbol:"O",name:"氧",color:16715021,radius:.46,vdwRadius:1.52,mass:15.999},S:{symbol:"S",name:"硫",color:16777008,radius:.6,vdwRadius:1.8,mass:32.065},Cl:{symbol:"Cl",name:"氯",color:2093087,radius:.65,vdwRadius:1.75,mass:35.453}},Ya={radius:.1,distanceThreshold:2,colors:{single:8947848}},GM=[{name:"水 (H₂O)",atoms:[{id:"o1",type:"O",position:{x:0,y:0,z:0}},{id:"h1",type:"H",position:{x:.96,y:0,z:0}},{id:"h2",type:"H",position:{x:-.24,y:.93,z:0}}],bonds:[{id:"b1",atomId1:"o1",atomId2:"h1",type:1},{id:"b2",atomId1:"o1",atomId2:"h2",type:1}]},{name:"甲烷 (CH₄)",atoms:[{id:"c1",type:"C",position:{x:0,y:0,z:0}},{id:"h1",type:"H",position:{x:.63,y:.63,z:.63}},{id:"h2",type:"H",position:{x:-.63,y:-.63,z:.63}},{id:"h3",type:"H",position:{x:-.63,y:.63,z:-.63}},{id:"h4",type:"H",position:{x:.63,y:-.63,z:-.63}}],bonds:[{id:"b1",atomId1:"c1",atomId2:"h1",type:1},{id:"b2",atomId1:"c1",atomId2:"h2",type:1},{id:"b3",atomId1:"c1",atomId2:"h3",type:1},{id:"b4",atomId1:"c1",atomId2:"h4",type:1}]},{name:"二氧化碳 (CO₂)",atoms:[{id:"c1",type:"C",position:{x:0,y:0,z:0}},{id:"o1",type:"O",position:{x:1.16,y:0,z:0}},{id:"o2",type:"O",position:{x:-1.16,y:0,z:0}}],bonds:[{id:"b1",atomId1:"c1",atomId2:"o1",type:2},{id:"b2",atomId1:"c1",atomId2:"o2",type:2}]},{name:"苯环 (C₆H₆)",atoms:[{id:"c1",type:"C",position:{x:1.39,y:0,z:0}},{id:"c2",type:"C",position:{x:.695,y:1.204,z:0}},{id:"c3",type:"C",position:{x:-.695,y:1.204,z:0}},{id:"c4",type:"C",position:{x:-1.39,y:0,z:0}},{id:"c5",type:"C",position:{x:-.695,y:-1.204,z:0}},{id:"c6",type:"C",position:{x:.695,y:-1.204,z:0}},{id:"h1",type:"H",position:{x:2.47,y:0,z:0}},{id:"h2",type:"H",position:{x:1.235,y:2.14,z:0}},{id:"h3",type:"H",position:{x:-1.235,y:2.14,z:0}},{id:"h4",type:"H",position:{x:-2.47,y:0,z:0}},{id:"h5",type:"H",position:{x:-1.235,y:-2.14,z:0}},{id:"h6",type:"H",position:{x:1.235,y:-2.14,z:0}}],bonds:[{id:"b1",atomId1:"c1",atomId2:"c2",type:1},{id:"b2",atomId1:"c2",atomId2:"c3",type:2},{id:"b3",atomId1:"c3",atomId2:"c4",type:1},{id:"b4",atomId1:"c4",atomId2:"c5",type:2},{id:"b5",atomId1:"c5",atomId2:"c6",type:1},{id:"b6",atomId1:"c6",atomId2:"c1",type:2},{id:"b7",atomId1:"c1",atomId2:"h1",type:1},{id:"b8",atomId1:"c2",atomId2:"h2",type:1},{id:"b9",atomId1:"c3",atomId2:"h3",type:1},{id:"b10",atomId1:"c4",atomId2:"h4",type:1},{id:"b11",atomId1:"c5",atomId2:"h5",type:1},{id:"b12",atomId1:"c6",atomId2:"h6",type:1}]},{name:"乙醇 (C₂H₅OH)",atoms:[{id:"c1",type:"C",position:{x:-.8,y:0,z:0}},{id:"c2",type:"C",position:{x:.7,y:0,z:0}},{id:"o1",type:"O",position:{x:1.4,y:1.2,z:0}},{id:"h1",type:"H",position:{x:-1.1,y:.5,z:.9}},{id:"h2",type:"H",position:{x:-1.1,y:.5,z:-.9}},{id:"h3",type:"H",position:{x:-1.1,y:-1,z:0}},{id:"h4",type:"H",position:{x:1,y:-.5,z:.9}},{id:"h5",type:"H",position:{x:1,y:-.5,z:-.9}},{id:"h6",type:"H",position:{x:2.35,y:1,z:0}}],bonds:[{id:"b1",atomId1:"c1",atomId2:"c2",type:1},{id:"b2",atomId1:"c2",atomId2:"o1",type:1},{id:"b3",atomId1:"c1",atomId2:"h1",type:1},{id:"b4",atomId1:"c1",atomId2:"h2",type:1},{id:"b5",atomId1:"c1",atomId2:"h3",type:1},{id:"b6",atomId1:"c2",atomId2:"h4",type:1},{id:"b7",atomId1:"c2",atomId2:"h5",type:1},{id:"b8",atomId1:"o1",atomId2:"h6",type:1}]}];function Gs(){return Math.random().toString(36).substring(2,9)}function qr(n,t){const e=n.position.x-t.position.x,i=n.position.y-t.position.y,s=n.position.z-t.position.z;return Math.sqrt(e*e+i*i+s*s)}function Dd(n){const t={H:0,C:0,N:0,O:0,S:0,Cl:0};n.forEach(i=>{t[i.type]++});let e="";return t.C>0&&(e+=`C${t.C>1?t.C:""}`),t.H>0&&(e+=`H${t.H>1?t.H:""}`),t.N>0&&(e+=`N${t.N>1?t.N:""}`),t.O>0&&(e+=`O${t.O>1?t.O:""}`),t.S>0&&(e+=`S${t.S>1?t.S:""}`),t.Cl>0&&(e+=`Cl${t.Cl>1?t.Cl:""}`),e||"空"}function VM(n){return n.reduce((t,e)=>t+Li[e.type].mass,0)}function kM(n,t=2){const e=[],i=new Set;for(let s=0;s<n.length;s++)for(let r=s+1;r<n.length;r++){const a=n[s],o=n[r];if(qr(a,o)<=t){const c=Gs();e.push({id:c,atomId1:a.id,atomId2:o.id,type:1}),i.add(`${a.id}-${o.id}`)}}return e}function WM(n,t,e){const i={x:t.position.x-n.position.x,y:t.position.y-n.position.y,z:t.position.z-n.position.z},s={x:e.position.x-n.position.x,y:e.position.y-n.position.y,z:e.position.z-n.position.z},r=i.x*s.x+i.y*s.y+i.z*s.z,a=Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z),o=Math.sqrt(s.x*s.x+s.y*s.y+s.z*s.z);if(a===0||o===0)return 0;const l=r/(a*o),c=Math.max(-1,Math.min(1,l));return Math.acos(c)*(180/Math.PI)}function XM(n){return JSON.stringify(n,null,2)}function qM(n){try{const t=JSON.parse(n);return t.atoms&&t.bonds&&Array.isArray(t.atoms)&&Array.isArray(t.bonds)?t:null}catch{return null}}class YM{constructor(t){Kt(this,"sceneManager");Kt(this,"atomGroup");Kt(this,"bondGroup");Kt(this,"atoms",new Map);Kt(this,"bonds",new Map);Kt(this,"displayMode","ballAndStick");Kt(this,"selectionOutline",null);Kt(this,"multiSelectionOutlines",new Map);this.sceneManager=t,this.atomGroup=new qn,this.bondGroup=new qn,this.sceneManager.scene.add(this.atomGroup),this.sceneManager.scene.add(this.bondGroup)}createAtom(t){const e=Li[t.type];let i=e.radius;this.displayMode==="spaceFilling"&&(i=e.vdwRadius*.3);const s=new ps(i,32,32),r=new Du({color:e.color,metalness:.2,roughness:.3,clearcoat:.8,clearcoatRoughness:.1,reflectivity:.5}),a=new ze(s,r);return a.position.set(t.position.x,t.position.y,t.position.z),a.castShadow=!0,a.receiveShadow=!0,a.userData={atomId:t.id,type:t.type},this.atomGroup.add(a),this.atoms.set(t.id,a),a}updateAtomPosition(t,e){const i=this.atoms.get(t);i&&i.position.set(e.x,e.y,e.z)}removeAtom(t){const e=this.atoms.get(t);e&&(this.atomGroup.remove(e),e.geometry.dispose(),e.material.dispose(),this.atoms.delete(t)),this.removeMultiSelectionHighlight(t)}createBond(t,e,i){const s=new qn;s.userData={bondId:t.id,atomId1:t.atomId1,atomId2:t.atomId2};const r=new L(e.position.x,e.position.y,e.position.z),a=new L(i.position.x,i.position.y,i.position.z),o=r.distanceTo(a),l=this.displayMode==="wireframe"?.02:Ya.radius,c=(m=0)=>{const v=new yl(l,l,o,16),y=new Du({color:Ya.colors.single,metalness:.1,roughness:.1,transmission:.6,thickness:.5,transparent:!0,opacity:.9}),p=new ze(v,y);return p.castShadow=!0,p.receiveShadow=!0,m!==0&&(p.position.x=m),p},u=new L().subVectors(a,r).normalize(),h=new L(0,1,0),f=new Cn().setFromUnitVectors(h,u);if(t.type===1){const m=c();m.setRotationFromQuaternion(f),m.position.copy(r).add(u.multiplyScalar(o/2)),s.add(m)}else if(t.type===2){const m=l*2.5,v=c(-m),y=c(m),p=new L(1,0,0).applyQuaternion(f),d=new L().addVectors(r,a).multiplyScalar(.5);v.setRotationFromQuaternion(f),y.setRotationFromQuaternion(f),v.position.copy(d).add(p.clone().multiplyScalar(-m)),y.position.copy(d).add(p.clone().multiplyScalar(m)),s.add(v),s.add(y)}else if(t.type===3){const m=l*2.5,v=c(0),y=c(-m),p=c(m),d=new L(1,0,0).applyQuaternion(f),A=new L().addVectors(r,a).multiplyScalar(.5);v.setRotationFromQuaternion(f),y.setRotationFromQuaternion(f),p.setRotationFromQuaternion(f),v.position.copy(A),y.position.copy(A).add(d.clone().multiplyScalar(-m)),p.position.copy(A).add(d.clone().multiplyScalar(m)),s.add(v),s.add(y),s.add(p)}return this.bondGroup.add(s),this.bonds.set(t.id,s),s}updateBond(t,e,i){this.removeBond(t.id),this.createBond(t,e,i)}removeBond(t){const e=this.bonds.get(t);e&&(e.children.forEach(i=>{i instanceof ze&&(i.geometry.dispose(),i.material.dispose())}),this.bondGroup.remove(e),this.bonds.delete(t))}clear(){this.atoms.forEach(t=>{t.geometry.dispose(),t.material.dispose()}),this.bonds.forEach(t=>{t.children.forEach(e=>{e instanceof ze&&(e.geometry.dispose(),e.material.dispose())})}),this.atomGroup.clear(),this.bondGroup.clear(),this.atoms.clear(),this.bonds.clear(),this.clearMultiSelectionHighlight()}setDisplayMode(t){this.displayMode=t}highlightAtom(t){if(this.selectionOutline&&(this.sceneManager.scene.remove(this.selectionOutline),this.selectionOutline=null),t){const e=this.atoms.get(t);if(e){const i=Li[e.userData.type],s=this.displayMode==="spaceFilling"?i.vdwRadius*.3:i.radius,r=new ps(s*1.15,32,32),a=new oo({color:16776960,transparent:!0,opacity:.3,wireframe:!0});this.selectionOutline=new qn;const o=new ze(r,a);this.selectionOutline.add(o),this.selectionOutline.position.copy(e.position),this.sceneManager.scene.add(this.selectionOutline)}}}highlightMultipleAtoms(t){this.clearMultiSelectionHighlight(),t.forEach(e=>{const i=this.atoms.get(e);if(i){const s=Li[i.userData.type],r=this.displayMode==="spaceFilling"?s.vdwRadius*.3:s.radius,a=new ps(r*1.15,32,32),o=new oo({color:65280,transparent:!0,opacity:.3,wireframe:!0}),l=new qn,c=new ze(a,o);l.add(c),l.position.copy(i.position),this.sceneManager.scene.add(l),this.multiSelectionOutlines.set(e,l)}})}clearMultiSelectionHighlight(){this.multiSelectionOutlines.forEach(t=>{this.sceneManager.scene.remove(t)}),this.multiSelectionOutlines.clear()}removeMultiSelectionHighlight(t){const e=this.multiSelectionOutlines.get(t);e&&(this.sceneManager.scene.remove(e),this.multiSelectionOutlines.delete(t))}getAtomMesh(t){return this.atoms.get(t)}getBondMesh(t){return this.bonds.get(t)}getAllAtoms(){return Array.from(this.atoms.values())}raycastAtom(t,e){const i=new Ld;i.setFromCamera(new Ct(t,e),this.sceneManager.camera);const s=i.intersectObjects(this.atomGroup.children);return s.length>0?s[0].object:null}getAtomWorldPosition(t){const e=this.atoms.get(t);return e?e.position.clone():null}updateAtomVisuals(){this.atoms.forEach(t=>{const e=Li[t.userData.type];let i=e.radius;this.displayMode==="spaceFilling"&&(i=e.vdwRadius*.3),t.geometry.dispose(),t.geometry=new ps(i,32,32),this.displayMode==="wireframe"?t.material.wireframe=!0:t.material.wireframe=!1})}}class jM{constructor(t){Kt(this,"sceneManager");Kt(this,"renderer");Kt(this,"atoms",new Map);Kt(this,"bonds",new Map);Kt(this,"selectedAtoms",new Set);Kt(this,"editMode","select");Kt(this,"isDragging",!1);Kt(this,"isRotating",!1);Kt(this,"dragPlane");Kt(this,"dragOffset",new L);Kt(this,"draggedAtomId",null);Kt(this,"mouse",new Ct);Kt(this,"raycaster",new Ld);Kt(this,"onUpdateCallback",null);Kt(this,"displayMode","ballAndStick");Kt(this,"measurements",new Map);Kt(this,"rotationCenter",new L);Kt(this,"lastMousePosition",new Ct);Kt(this,"dragAtomType",null);Kt(this,"selectedAtomsForMeasure",[]);Kt(this,"onMeasurementCallback",null);this.sceneManager=t,this.renderer=new YM(t),this.dragPlane=new Gn(new L(0,0,1),0),this.setupEventListeners()}setUpdateCallback(t){this.onUpdateCallback=t}notifyUpdate(){this.onUpdateCallback&&this.onUpdateCallback()}setupEventListeners(){const t=this.sceneManager.renderer.domElement;t.addEventListener("mousedown",this.onMouseDown.bind(this)),t.addEventListener("mousemove",this.onMouseMove.bind(this)),t.addEventListener("mouseup",this.onMouseUp.bind(this)),t.addEventListener("click",this.onClick.bind(this)),t.addEventListener("dragover",this.onDragOver.bind(this)),t.addEventListener("drop",this.onDrop.bind(this)),t.addEventListener("keydown",this.onKeyDown.bind(this)),t.setAttribute("tabindex","0")}updateMousePosition(t){const e=this.sceneManager.renderer.domElement.getBoundingClientRect();this.mouse.x=(t.clientX-e.left)/e.width*2-1,this.mouse.y=-((t.clientY-e.top)/e.height)*2+1}onMouseDown(t){if(this.updateMousePosition(t),this.lastMousePosition.copy(this.mouse),this.editMode==="rotate"&&this.selectedAtoms.size>0){this.isRotating=!0,this.calculateRotationCenter();return}if(this.editMode==="move"||this.editMode==="select"){const e=this.renderer.raycastAtom(this.mouse.x,this.mouse.y);if(e){this.isDragging=!0,this.draggedAtomId=e.userData.atomId;const i=this.atoms.get(this.draggedAtomId);if(i){const s=new L(i.position.x,i.position.y,i.position.z),r=new L;this.sceneManager.camera.getWorldDirection(r),this.dragPlane.normal.copy(r).negate(),this.dragPlane.constant=-s.dot(this.dragPlane.normal),this.raycaster.setFromCamera(this.mouse,this.sceneManager.camera);const a=new L;this.raycaster.ray.intersectPlane(this.dragPlane,a),this.dragOffset.subVectors(s,a)}t.ctrlKey?this.toggleSelection(this.draggedAtomId):this.selectedAtoms.has(this.draggedAtomId)||this.selectAtom(this.draggedAtomId)}}}onMouseMove(t){if(this.updateMousePosition(t),this.isRotating&&this.editMode==="rotate"){const e=this.mouse.x-this.lastMousePosition.x,i=this.mouse.y-this.lastMousePosition.y;this.rotateSelectedAtoms(e,i),this.lastMousePosition.copy(this.mouse);return}if(this.isDragging&&this.draggedAtomId&&(this.editMode==="move"||this.editMode==="select")){this.raycaster.setFromCamera(this.mouse,this.sceneManager.camera);const e=new L;if(this.raycaster.ray.intersectPlane(this.dragPlane,e)){const i=e.add(this.dragOffset);this.moveAtom(this.draggedAtomId,{x:i.x,y:i.y,z:i.z})}}}onMouseUp(){this.isDragging=!1,this.isRotating=!1,this.draggedAtomId=null}onClick(t){if(!(this.isDragging||this.isRotating)){if(this.updateMousePosition(t),this.editMode==="add"){this.raycaster.setFromCamera(this.mouse,this.sceneManager.camera);const e=new L,s=(0-this.sceneManager.camera.position.z)/this.raycaster.ray.direction.z;e.copy(this.raycaster.ray.origin).add(this.raycaster.ray.direction.multiplyScalar(s)),this.addAtomAtPosition("C",{x:e.x,y:e.y,z:e.z})}else if(this.editMode==="select"&&!t.ctrlKey){const e=this.renderer.raycastAtom(this.mouse.x,this.mouse.y);e?this.selectAtom(e.userData.atomId):this.clearSelection()}else if(this.editMode==="measureDistance"){const e=this.renderer.raycastAtom(this.mouse.x,this.mouse.y);e&&this.handleMeasureDistance(e.userData.atomId)}else if(this.editMode==="measureAngle"){const e=this.renderer.raycastAtom(this.mouse.x,this.mouse.y);e&&this.handleMeasureAngle(e.userData.atomId)}}}handleMeasureDistance(t){if(this.selectedAtomsForMeasure.push(t),this.selectedAtomsForMeasure.length===2){const[e,i]=this.selectedAtomsForMeasure,s=this.measureDistance(e,i);s&&this.onMeasurementCallback&&this.onMeasurementCallback(s),this.selectedAtomsForMeasure=[]}}handleMeasureAngle(t){if(this.selectedAtomsForMeasure.push(t),this.selectedAtomsForMeasure.length===3){const[e,i,s]=this.selectedAtomsForMeasure,r=this.measureAngle(e,i,s);r&&this.onMeasurementCallback&&this.onMeasurementCallback(r),this.selectedAtomsForMeasure=[]}}setMeasurementCallback(t){this.onMeasurementCallback=t}onKeyDown(t){(t.key==="Delete"||t.key==="Backspace")&&this.deleteSelectedAtoms()}onDragOver(t){t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="copy")}onDrop(t){var i;t.preventDefault();const e=(i=t.dataTransfer)==null?void 0:i.getData("atomType");if(e&&this.dragAtomType){const s=this.sceneManager.renderer.domElement.getBoundingClientRect(),r=(t.clientX-s.left)/s.width*2-1,a=-((t.clientY-s.top)/s.height)*2+1;this.raycaster.setFromCamera(new Ct(r,a),this.sceneManager.camera);const o=new L,c=(0-this.sceneManager.camera.position.z)/this.raycaster.ray.direction.z;o.copy(this.raycaster.ray.origin).add(this.raycaster.ray.direction.multiplyScalar(c)),this.addAtomAtPositionWithBonding(e,{x:o.x,y:o.y,z:o.z}),this.dragAtomType=null}}setDragAtomType(t){this.dragAtomType=t}calculateRotationCenter(){this.selectedAtoms.size!==0&&(this.rotationCenter.set(0,0,0),this.selectedAtoms.forEach(t=>{const e=this.atoms.get(t);e&&this.rotationCenter.add(new L(e.position.x,e.position.y,e.position.z))}),this.rotationCenter.divideScalar(this.selectedAtoms.size))}rotateSelectedAtoms(t,e){if(this.selectedAtoms.size===0)return;const i=3,s=new L(0,1,0),r=new L(1,0,0),a=new Cn().setFromAxisAngle(s,t*i),o=new Cn().setFromAxisAngle(r,-e*i);this.selectedAtoms.forEach(l=>{const c=this.atoms.get(l);if(c){const u=new L(c.position.x,c.position.y,c.position.z);u.sub(this.rotationCenter),u.applyQuaternion(a),u.applyQuaternion(o),u.add(this.rotationCenter),this.moveAtom(l,{x:u.x,y:u.y,z:u.z})}})}addAtom(t,e){const i=Gs(),s={id:i,type:t,position:e||{x:0,y:0,z:0}};return this.atoms.set(i,s),this.renderer.createAtom(s),this.notifyUpdate(),s}addAtomAtPosition(t,e){return this.addAtom(t,e)}addAtomAtPositionWithBonding(t,e){const i=this.addAtom(t,e);let s=null,r=1/0;return this.atoms.forEach(a=>{if(a.id!==i.id){const o=qr(a,i);o<r&&o<3&&(r=o,s=a.id)}}),s!==null&&this.createBond(s,i.id,1),i}moveAtom(t,e){const i=this.atoms.get(t);i&&(i.position=e,this.renderer.updateAtomPosition(t,e),this.bonds.forEach(s=>{if(s.atomId1===t||s.atomId2===t){const r=this.atoms.get(s.atomId1),a=this.atoms.get(s.atomId2);r&&a&&this.renderer.updateBond(s,r,a)}}),this.updateMeasurements(),this.notifyUpdate())}deleteAtom(t){const e=[];this.bonds.forEach((i,s)=>{(i.atomId1===t||i.atomId2===t)&&e.push(s)}),e.forEach(i=>this.deleteBond(i)),this.atoms.delete(t),this.renderer.removeAtom(t),this.selectedAtoms.delete(t),this.updateSelectionHighlight(),this.notifyUpdate()}deleteSelectedAtoms(){Array.from(this.selectedAtoms).forEach(e=>this.deleteAtom(e)),this.clearSelection()}createBond(t,e,i=1){if(t===e)return null;const s=Array.from(this.bonds.values()).find(c=>c.atomId1===t&&c.atomId2===e||c.atomId1===e&&c.atomId2===t);if(s){s.type=i;const c=this.atoms.get(t),u=this.atoms.get(e);return c&&u&&this.renderer.updateBond(s,c,u),this.notifyUpdate(),s}const r=this.atoms.get(t),a=this.atoms.get(e);if(!r||!a)return null;const o=Gs(),l={id:o,atomId1:t,atomId2:e,type:i};return this.bonds.set(o,l),this.renderer.createBond(l,r,a),this.notifyUpdate(),l}deleteBond(t){this.bonds.delete(t),this.renderer.removeBond(t),this.notifyUpdate()}updateBondType(t,e){const i=this.bonds.get(t);if(i){i.type=e;const s=this.atoms.get(i.atomId1),r=this.atoms.get(i.atomId2);s&&r&&this.renderer.updateBond(i,s,r),this.notifyUpdate()}}selectAtom(t){this.selectedAtoms.clear(),this.selectedAtoms.add(t),this.updateSelectionHighlight()}toggleSelection(t){this.selectedAtoms.has(t)?this.selectedAtoms.delete(t):this.selectedAtoms.add(t),this.updateSelectionHighlight()}clearSelection(){this.selectedAtoms.clear(),this.renderer.highlightAtom(null),this.renderer.clearMultiSelectionHighlight()}updateSelectionHighlight(){this.selectedAtoms.size===1?(this.renderer.highlightAtom(Array.from(this.selectedAtoms)[0]),this.renderer.clearMultiSelectionHighlight()):this.selectedAtoms.size>1?(this.renderer.highlightAtom(null),this.renderer.highlightMultipleAtoms(Array.from(this.selectedAtoms))):(this.renderer.highlightAtom(null),this.renderer.clearMultiSelectionHighlight())}setEditMode(t){this.editMode=t}getEditMode(){return this.editMode}setDisplayMode(t){this.displayMode=t,this.renderer.setDisplayMode(t),this.renderer.updateAtomVisuals(),this.bonds.forEach(e=>{const i=this.atoms.get(e.atomId1),s=this.atoms.get(e.atomId2);i&&s&&this.renderer.updateBond(e,i,s)})}getDisplayMode(){return this.displayMode}loadMolecule(t){this.clear(),t.atoms.forEach(e=>{this.atoms.set(e.id,e),this.renderer.createAtom(e)}),t.bonds.forEach(e=>{const i=this.atoms.get(e.atomId1),s=this.atoms.get(e.atomId2);i&&s&&(this.bonds.set(e.id,e),this.renderer.createBond(e,i,s))}),this.notifyUpdate()}clear(){this.atoms.clear(),this.bonds.clear(),this.selectedAtoms.clear(),this.clearMeasurements(),this.renderer.clear(),this.renderer.highlightAtom(null),this.renderer.clearMultiSelectionHighlight(),this.notifyUpdate()}getMoleculeData(){return{name:Dd(Array.from(this.atoms.values())),atoms:Array.from(this.atoms.values()),bonds:Array.from(this.bonds.values())}}getAtoms(){return Array.from(this.atoms.values())}getBonds(){return Array.from(this.bonds.values())}getSelectedAtoms(){return Array.from(this.selectedAtoms)}getAtomById(t){return this.atoms.get(t)}autoDetectBonds(t=Ya.distanceThreshold){const e=Array.from(this.atoms.values());kM(e,t).forEach(s=>{if(!Array.from(this.bonds.values()).some(r=>r.atomId1===s.atomId1&&r.atomId2===s.atomId2||r.atomId1===s.atomId2&&r.atomId2===s.atomId1)){const r=this.atoms.get(s.atomId1),a=this.atoms.get(s.atomId2);r&&a&&(this.bonds.set(s.id,s),this.renderer.createBond(s,r,a))}}),this.notifyUpdate()}measureDistance(t,e){const i=this.atoms.get(t),s=this.atoms.get(e);if(!i||!s)return null;const r=qr(i,s),a=Gs(),o=new L((i.position.x+s.position.x)/2,(i.position.y+s.position.y)/2,(i.position.z+s.position.z)/2),l=this.createMeasurementLabel(`${r.toFixed(2)} Å`,o),c={id:a,type:"distance",atomIds:[t,e],value:r,label:l};return this.measurements.set(a,c),c}measureAngle(t,e,i){const s=this.atoms.get(t),r=this.atoms.get(e),a=this.atoms.get(i);if(!s||!r||!a)return null;const o=WM(s,r,a),l=Gs(),c=this.createMeasurementLabel(`${o.toFixed(1)}°`,new L(s.position.x,s.position.y+.5,s.position.z)),u={id:l,type:"angle",atomIds:[t,e,i],value:o,label:c};return this.measurements.set(l,u),u}createMeasurementLabel(t,e){const i=document.createElement("canvas"),s=i.getContext("2d");i.width=128,i.height=64,s.fillStyle="rgba(0, 0, 0, 0.7)",s.fillRect(0,0,i.width,i.height),s.strokeStyle="#ffff00",s.lineWidth=2,s.strokeRect(2,2,i.width-4,i.height-4),s.font="bold 24px Arial",s.fillStyle="#ffff00",s.textAlign="center",s.textBaseline="middle",s.fillText(t,i.width/2,i.height/2);const r=new PM(i),a=new Rd({map:r}),o=new RM(a);return o.position.copy(e),o.scale.set(1.5,.75,1),this.sceneManager.scene.add(o),o}updateMeasurements(){this.measurements.forEach(t=>{if(t.type==="distance"&&t.atomIds.length===2){const e=this.atoms.get(t.atomIds[0]),i=this.atoms.get(t.atomIds[1]);if(e&&i){const s=qr(e,i);t.value=s;const r=new L((e.position.x+i.position.x)/2,(e.position.y+i.position.y)/2,(e.position.z+i.position.z)/2);t.label&&t.label.position.copy(r)}}})}clearMeasurements(){this.measurements.forEach(t=>{t.label&&this.sceneManager.scene.remove(t.label)}),this.measurements.clear()}deleteMeasurement(t){const e=this.measurements.get(t);e&&(e.label&&this.sceneManager.scene.remove(e.label),this.measurements.delete(t))}getMeasurements(){return Array.from(this.measurements.values())}exportToPNG(){return this.sceneManager.exportToPNG()}getPresetMolecules(){return GM}}const $M=ul({__name:"MoleculeViewer",emits:["update","measurementAdded"],setup(n,{expose:t,emit:e}){const i=Pe(null);let s=null,r=null;const a=e,o=()=>{if(r){const J=r.getAtoms(),x=r.getBonds();a("update",{formula:Dd(J),weight:VM(J),atomCount:J.length,bondCount:x.length})}};Th(()=>{i.value&&(s=new HM(i.value),r=new jM(s),r.setUpdateCallback(o),r.setMeasurementCallback(J=>{a("measurementAdded",J)}),window.addEventListener("resize",l))}),hl(()=>{window.removeEventListener("resize",l),s&&s.dispose()});const l=()=>{s&&s.handleResize()};return t({addAtom:J=>{r&&r.addAtom(J)},setEditMode:J=>{r&&r.setEditMode(J)},setDisplayMode:J=>{r&&r.setDisplayMode(J)},clear:()=>{r&&r.clear()},deleteSelected:()=>{r&&r.deleteSelectedAtoms()},loadMolecule:J=>{r&&r.loadMolecule(J)},autoDetectBonds:()=>{r&&r.autoDetectBonds()},exportToPNG:()=>(r==null?void 0:r.exportToPNG())||"",getMoleculeData:()=>r==null?void 0:r.getMoleculeData(),loadFromData:J=>{r&&r.loadMolecule(J)},getPresetMolecules:()=>(r==null?void 0:r.getPresetMolecules())||[],setDragAtomType:J=>{r&&r.setDragAtomType(J)},measureDistance:(J,x)=>r==null?void 0:r.measureDistance(J,x),measureAngle:(J,x,R)=>r==null?void 0:r.measureAngle(J,x,R),clearMeasurements:()=>{r==null||r.clearMeasurements()},getSelectedAtoms:()=>(r==null?void 0:r.getSelectedAtoms())||[]}),(J,x)=>(xe(),be("div",{ref_key:"containerRef",ref:i,class:"molecule-viewer"},null,512))}}),Id=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},KM=Id($M,[["__scopeId","data-v-84ac34fb"]]),ZM={class:"control-panel"},JM={class:"panel-section"},QM={class:"info-grid"},ty={class:"info-item"},ey={class:"value formula"},ny={class:"info-item"},iy={class:"value"},sy={class:"info-item"},ry={class:"value"},oy={class:"info-item"},ay={class:"value"},ly={class:"panel-section"},cy={class:"button-group"},uy={class:"panel-section"},hy={class:"atom-grid"},dy=["onDragstart"],fy={class:"atom-symbol"},py={class:"atom-name"},my={class:"panel-section"},gy={class:"button-group"},_y={class:"panel-section"},vy={class:"measurement-buttons"},xy={key:0,class:"hint"},My={key:1,class:"hint"},yy={key:2,class:"measurement-list"},Sy={class:"measurement-type"},Ey={class:"measurement-value"},by=["onClick"],Ty={key:3,class:"action-buttons"},Ay={class:"panel-section"},wy={class:"action-buttons"},Ry={class:"panel-section"},Cy={key:0,class:"preset-list"},Py=["onClick"],Ly={class:"panel-section"},Dy={key:0,class:"custom-preset-section"},Iy={class:"save-preset-row"},Uy={key:0,class:"preset-list"},Ny=["onClick"],Oy=["onClick"],Fy={key:1,class:"empty-hint"},By={class:"panel-section"},zy={class:"action-buttons"},Hy=ul({__name:"ControlPanel",props:{formula:{},weight:{},atomCount:{},bondCount:{},customPresets:{}},emits:["addAtom","setEditMode","setDisplayMode","clear","deleteSelected","loadPreset","autoDetectBonds","exportJSON","importJSON","exportPNG","saveCustomPreset","deleteCustomPreset","dragAtomStart","dragAtomEnd","clearMeasurements"],setup(n,{expose:t,emit:e}){const i=e,s=["H","C","N","O","S","Cl"],r=Pe("select"),a=Pe("ballAndStick"),o=Pe(!1),l=Pe(!1),c=Pe(!1),u=Pe(null),h=Pe(""),f=Pe(null),m=Pe([]),v=Pe([]),y=Pe([{name:"水 (H₂O)",atoms:[{id:"o1",type:"O",position:{x:0,y:0,z:0}},{id:"h1",type:"H",position:{x:.96,y:0,z:0}},{id:"h2",type:"H",position:{x:-.24,y:.93,z:0}}],bonds:[{id:"b1",atomId1:"o1",atomId2:"h1",type:1},{id:"b2",atomId1:"o1",atomId2:"h2",type:1}]},{name:"甲烷 (CH₄)",atoms:[{id:"c1",type:"C",position:{x:0,y:0,z:0}},{id:"h1",type:"H",position:{x:.63,y:.63,z:.63}},{id:"h2",type:"H",position:{x:-.63,y:-.63,z:.63}},{id:"h3",type:"H",position:{x:-.63,y:.63,z:-.63}},{id:"h4",type:"H",position:{x:.63,y:-.63,z:-.63}}],bonds:[{id:"b1",atomId1:"c1",atomId2:"h1",type:1},{id:"b2",atomId1:"c1",atomId2:"h2",type:1},{id:"b3",atomId1:"c1",atomId2:"h3",type:1},{id:"b4",atomId1:"c1",atomId2:"h4",type:1}]},{name:"二氧化碳 (CO₂)",atoms:[{id:"c1",type:"C",position:{x:0,y:0,z:0}},{id:"o1",type:"O",position:{x:1.16,y:0,z:0}},{id:"o2",type:"O",position:{x:-1.16,y:0,z:0}}],bonds:[{id:"b1",atomId1:"c1",atomId2:"o1",type:2},{id:"b2",atomId1:"c1",atomId2:"o2",type:2}]},{name:"苯环 (C₆H₆)",atoms:[{id:"c1",type:"C",position:{x:1.39,y:0,z:0}},{id:"c2",type:"C",position:{x:.695,y:1.204,z:0}},{id:"c3",type:"C",position:{x:-.695,y:1.204,z:0}},{id:"c4",type:"C",position:{x:-1.39,y:0,z:0}},{id:"c5",type:"C",position:{x:-.695,y:-1.204,z:0}},{id:"c6",type:"C",position:{x:.695,y:-1.204,z:0}},{id:"h1",type:"H",position:{x:2.47,y:0,z:0}},{id:"h2",type:"H",position:{x:1.235,y:2.14,z:0}},{id:"h3",type:"H",position:{x:-1.235,y:2.14,z:0}},{id:"h4",type:"H",position:{x:-2.47,y:0,z:0}},{id:"h5",type:"H",position:{x:-1.235,y:-2.14,z:0}},{id:"h6",type:"H",position:{x:1.235,y:-2.14,z:0}}],bonds:[{id:"b1",atomId1:"c1",atomId2:"c2",type:1},{id:"b2",atomId1:"c2",atomId2:"c3",type:2},{id:"b3",atomId1:"c3",atomId2:"c4",type:1},{id:"b4",atomId1:"c4",atomId2:"c5",type:2},{id:"b5",atomId1:"c5",atomId2:"c6",type:1},{id:"b6",atomId1:"c6",atomId2:"c1",type:2},{id:"b7",atomId1:"c1",atomId2:"h1",type:1},{id:"b8",atomId1:"c2",atomId2:"h2",type:1},{id:"b9",atomId1:"c3",atomId2:"h3",type:1},{id:"b10",atomId1:"c4",atomId2:"h4",type:1},{id:"b11",atomId1:"c5",atomId2:"h5",type:1},{id:"b12",atomId1:"c6",atomId2:"h6",type:1}]},{name:"乙醇 (C₂H₅OH)",atoms:[{id:"c1",type:"C",position:{x:-.8,y:0,z:0}},{id:"c2",type:"C",position:{x:.7,y:0,z:0}},{id:"o1",type:"O",position:{x:1.4,y:1.2,z:0}},{id:"h1",type:"H",position:{x:-1.1,y:.5,z:.9}},{id:"h2",type:"H",position:{x:-1.1,y:.5,z:-.9}},{id:"h3",type:"H",position:{x:-1.1,y:-1,z:0}},{id:"h4",type:"H",position:{x:1,y:-.5,z:.9}},{id:"h5",type:"H",position:{x:1,y:-.5,z:-.9}},{id:"h6",type:"H",position:{x:2.35,y:1,z:0}}],bonds:[{id:"b1",atomId1:"c1",atomId2:"c2",type:1},{id:"b2",atomId1:"c2",atomId2:"o1",type:1},{id:"b3",atomId1:"c1",atomId2:"h1",type:1},{id:"b4",atomId1:"c1",atomId2:"h2",type:1},{id:"b5",atomId1:"c1",atomId2:"h3",type:1},{id:"b6",atomId1:"c2",atomId2:"h4",type:1},{id:"b7",atomId1:"c2",atomId2:"h5",type:1},{id:"b8",atomId1:"o1",atomId2:"h6",type:1}]}]),p=z=>{a.value=z,i("setDisplayMode",z)},d=z=>{i("loadPreset",z),o.value=!1},A=()=>{i("exportJSON")},S=()=>{var z;(z=u.value)==null||z.click()},b=z=>{var tt;const O=z.target,F=(tt=O.files)==null?void 0:tt[0];if(F){const ot=new FileReader;ot.onload=ft=>{var $;const vt=($=ft.target)==null?void 0:$.result,Ut=qM(vt);Ut&&i("importJSON",Ut)},ot.readAsText(F)}O.value=""},I=z=>"#"+Li[z].color.toString(16).padStart(6,"0"),w=()=>{h.value.trim()&&(i("saveCustomPreset",h.value.trim()),h.value="")},T=z=>{i("deleteCustomPreset",z)},G=(z,O)=>{f.value=z,i("dragAtomStart",z),O.dataTransfer&&(O.dataTransfer.effectAllowed="copy",O.dataTransfer.setData("atomType",z))},J=()=>{f.value=null,i("dragAtomEnd",null)},x=z=>{r.value=z,v.value=[],i("setEditMode",z)},R=()=>{x("measureDistance"),v.value=[]},st=()=>{x("measureAngle"),v.value=[]},rt=()=>{m.value=[],v.value=[],i("clearMeasurements")},U=z=>{m.value.push(z),v.value=[],x("select")},et=z=>{m.value.splice(z,1)};return t({addMeasurement:U,selectedAtomsForMeasure:v}),(z,O)=>(xe(),be("div",ZM,[Mt("div",JM,[O[19]||(O[19]=Mt("h3",null,"分子信息",-1)),Mt("div",QM,[Mt("div",ty,[O[15]||(O[15]=Mt("span",{class:"label"},"分子式:",-1)),Mt("span",ey,Ve(n.formula),1)]),Mt("div",ny,[O[16]||(O[16]=Mt("span",{class:"label"},"分子量:",-1)),Mt("span",iy,Ve(n.weight.toFixed(3))+" g/mol",1)]),Mt("div",sy,[O[17]||(O[17]=Mt("span",{class:"label"},"原子数:",-1)),Mt("span",ry,Ve(n.atomCount),1)]),Mt("div",oy,[O[18]||(O[18]=Mt("span",{class:"label"},"化学键:",-1)),Mt("span",ay,Ve(n.bondCount),1)])])]),Mt("div",ly,[O[20]||(O[20]=Mt("h3",null,"编辑模式",-1)),Mt("div",cy,[Mt("button",{class:sn(["mode-btn",{active:r.value==="select"}]),onClick:O[0]||(O[0]=F=>x("select"))}," 选择 ",2),Mt("button",{class:sn(["mode-btn",{active:r.value==="move"}]),onClick:O[1]||(O[1]=F=>x("move"))}," 移动 ",2),Mt("button",{class:sn(["mode-btn",{active:r.value==="rotate"}]),onClick:O[2]||(O[2]=F=>x("rotate"))}," 旋转 ",2),Mt("button",{class:sn(["mode-btn",{active:r.value==="add"}]),onClick:O[3]||(O[3]=F=>x("add"))}," 添加 ",2)])]),Mt("div",uy,[O[21]||(O[21]=Mt("h3",null,"拖拽添加原子",-1)),O[22]||(O[22]=Mt("p",{class:"hint"},"拖拽原子到3D场景中放置",-1)),Mt("div",hy,[(xe(),be(Ze,null,dr(s,F=>Mt("div",{key:F,class:"atom-btn draggable",style:ho({backgroundColor:I(F)}),draggable:"true",onDragstart:tt=>G(F,tt),onDragend:J},[Mt("span",fy,Ve(F),1),Mt("span",py,Ve(fh(Li)[F].name),1)],44,dy)),64))])]),Mt("div",my,[O[23]||(O[23]=Mt("h3",null,"显示模式",-1)),Mt("div",gy,[Mt("button",{class:sn(["mode-btn",{active:a.value==="ballAndStick"}]),onClick:O[4]||(O[4]=F=>p("ballAndStick"))}," 球棍模型 ",2),Mt("button",{class:sn(["mode-btn",{active:a.value==="spaceFilling"}]),onClick:O[5]||(O[5]=F=>p("spaceFilling"))}," 空间填充 ",2),Mt("button",{class:sn(["mode-btn",{active:a.value==="wireframe"}]),onClick:O[6]||(O[6]=F=>p("wireframe"))}," 线框模式 ",2)])]),Mt("div",_y,[O[24]||(O[24]=Mt("h3",null,"测量工具",-1)),Mt("div",vy,[Mt("button",{class:sn(["mode-btn",{active:r.value==="measureDistance"}]),onClick:R}," 测距离 ",2),Mt("button",{class:sn(["mode-btn",{active:r.value==="measureAngle"}]),onClick:st}," 测角度 ",2)]),r.value==="measureDistance"?(xe(),be("p",xy," 点击选择两个原子测量距离 ")):Gi("",!0),r.value==="measureAngle"?(xe(),be("p",My," 点击选择三个原子测量角度（先选中心原子） ")):Gi("",!0),Mt("button",{class:"action-btn",onClick:O[7]||(O[7]=F=>c.value=!c.value)},Ve(c.value?"隐藏":"显示")+"测量结果 ",1),c.value&&m.value.length>0?(xe(),be("div",yy,[(xe(!0),be(Ze,null,dr(m.value,(F,tt)=>(xe(),be("div",{key:F.id,class:"measurement-item"},[Mt("span",Sy,Ve(F.type==="distance"?"距离":"角度")+":",1),Mt("span",Ey,Ve(F.type==="distance"?F.value.toFixed(2)+" Å":F.value.toFixed(1)+"°"),1),Mt("button",{class:"delete-btn small",onClick:ot=>et(tt)},"×",8,by)]))),128))])):Gi("",!0),m.value.length>0?(xe(),be("div",Ty,[Mt("button",{class:"action-btn danger",onClick:rt}," 清除所有测量 ")])):Gi("",!0)]),Mt("div",Ay,[O[25]||(O[25]=Mt("h3",null,"操作",-1)),Mt("div",wy,[Mt("button",{class:"action-btn",onClick:O[8]||(O[8]=F=>i("autoDetectBonds"))}," 自动检测化学键 "),Mt("button",{class:"action-btn delete",onClick:O[9]||(O[9]=F=>i("deleteSelected"))}," 删除选中 "),Mt("button",{class:"action-btn danger",onClick:O[10]||(O[10]=F=>i("clear"))}," 清空场景 ")])]),Mt("div",Ry,[O[26]||(O[26]=Mt("h3",null,"预设分子",-1)),Mt("button",{class:"action-btn",onClick:O[11]||(O[11]=F=>o.value=!o.value)},Ve(o.value?"隐藏预设":"显示预设"),1),o.value?(xe(),be("div",Cy,[(xe(!0),be(Ze,null,dr(y.value,F=>(xe(),be("button",{key:F.name,class:"preset-btn",onClick:tt=>d(F)},Ve(F.name),9,Py))),128))])):Gi("",!0)]),Mt("div",Ly,[O[27]||(O[27]=Mt("h3",null,"自定义预设",-1)),Mt("button",{class:"action-btn",onClick:O[12]||(O[12]=F=>l.value=!l.value)},Ve(l.value?"隐藏":"管理预设"),1),l.value?(xe(),be("div",Dy,[Mt("div",Iy,[Df(Mt("input",{"onUpdate:modelValue":O[13]||(O[13]=F=>h.value=F),type:"text",placeholder:"预设名称",class:"preset-input"},null,512),[[lm,h.value]]),Mt("button",{class:"action-btn small",onClick:w}," 保存 ")]),n.customPresets.length>0?(xe(),be("div",Uy,[(xe(!0),be(Ze,null,dr(n.customPresets,(F,tt)=>(xe(),be("div",{key:tt,class:"preset-item"},[Mt("button",{class:"preset-btn",onClick:ot=>d(F)},Ve(F.name),9,Ny),Mt("button",{class:"delete-btn",onClick:ot=>T(tt)},"×",8,Oy)]))),128))])):(xe(),be("p",Fy,"暂无自定义预设"))])):Gi("",!0)]),Mt("div",By,[O[28]||(O[28]=Mt("h3",null,"导入/导出",-1)),Mt("div",zy,[Mt("button",{class:"action-btn",onClick:A}," 导出 JSON "),Mt("button",{class:"action-btn",onClick:S}," 导入 JSON "),Mt("button",{class:"action-btn",onClick:O[14]||(O[14]=F=>i("exportPNG"))}," 导出截图 ")]),Mt("input",{ref_key:"fileInput",ref:u,type:"file",accept:".json",style:{display:"none"},onChange:b},null,544)])]))}}),Gy=Id(Hy,[["__scopeId","data-v-1884d78d"]]),Vy={class:"app"},ky={class:"main-content"},Wy={class:"viewer-container"},Xy=ul({__name:"App",setup(n){const t=Pe(null),e=Pe({formula:"空",weight:0,atomCount:0,bondCount:0}),i=Pe([]),s=w=>{e.value=w},r=w=>{var T;(T=t.value)==null||T.addAtom(w)},a=w=>{var T;(T=t.value)==null||T.setEditMode(w)},o=w=>{var T;(T=t.value)==null||T.setDisplayMode(w)},l=()=>{var w;(w=t.value)==null||w.clear()},c=()=>{var w;(w=t.value)==null||w.deleteSelected()},u=w=>{var T;(T=t.value)==null||T.loadMolecule(w)},h=()=>{var w;(w=t.value)==null||w.autoDetectBonds()},f=()=>{var T;const w=(T=t.value)==null?void 0:T.getMoleculeData();if(w){const G=XM(w),J=new Blob([G],{type:"application/json"}),x=URL.createObjectURL(J),R=document.createElement("a");R.href=x,R.download=`molecule_${w.name.replace(/\s/g,"_")}.json`,R.click(),URL.revokeObjectURL(x)}},m=w=>{var T;(T=t.value)==null||T.loadFromData(w)},v=()=>{var T;const w=(T=t.value)==null?void 0:T.exportToPNG();if(w){const G=document.createElement("a");G.href=w,G.download=`molecule_${Date.now()}.png`,G.click()}},y=w=>{var G;const T=(G=t.value)==null?void 0:G.getMoleculeData();if(T){const J={name:w,atoms:T.atoms,bonds:T.bonds};i.value.push(J)}},p=w=>{i.value.splice(w,1)},d=w=>{var T;(T=t.value)==null||T.setDragAtomType(w)},A=()=>{var w;(w=t.value)==null||w.setDragAtomType(null)},S=Pe(null),b=w=>{var T;(T=S.value)==null||T.addMeasurement(w)},I=()=>{var w;(w=t.value)==null||w.clearMeasurements()};return(w,T)=>(xe(),be("div",Vy,[Mt("div",ky,[Mt("div",Wy,[gn(KM,{ref_key:"viewerRef",ref:t,onUpdate:s,onMeasurementAdded:b},null,512)])]),gn(Gy,{ref_key:"controlPanelRef",ref:S,formula:e.value.formula,weight:e.value.weight,atomCount:e.value.atomCount,bondCount:e.value.bondCount,customPresets:i.value,onAddAtom:r,onSetEditMode:a,onSetDisplayMode:o,onClear:l,onDeleteSelected:c,onLoadPreset:u,onAutoDetectBonds:h,onExportJSON:f,onImportJSON:m,onExportPNG:v,onSaveCustomPreset:y,onDeleteCustomPreset:p,onDragAtomStart:d,onDragAtomEnd:A,onClearMeasurements:I},null,8,["formula","weight","atomCount","bondCount","customPresets"])]))}});hm(Xy).mount("#app");
