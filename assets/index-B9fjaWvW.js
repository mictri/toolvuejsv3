var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n)),l=(e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function.")});(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function u(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var d={},f=[],p=()=>{},m=()=>!1,h=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),g=e=>e.startsWith(`onUpdate:`),_=Object.assign,v=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},y=Object.prototype.hasOwnProperty,b=(e,t)=>y.call(e,t),x=Array.isArray,S=e=>M(e)===`[object Map]`,C=e=>M(e)===`[object Set]`,w=e=>M(e)===`[object Date]`,T=e=>M(e)===`[object RegExp]`,E=e=>typeof e==`function`,D=e=>typeof e==`string`,O=e=>typeof e==`symbol`,k=e=>typeof e==`object`&&!!e,A=e=>(k(e)||E(e))&&E(e.then)&&E(e.catch),j=Object.prototype.toString,M=e=>j.call(e),ee=e=>M(e).slice(8,-1),te=e=>M(e)===`[object Object]`,N=e=>D(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,P=u(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),F=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},I=/-\w/g,L=F(e=>e.replace(I,e=>e.slice(1).toUpperCase())),R=/\B([A-Z])/g,ne=F(e=>e.replace(R,`-$1`).toLowerCase()),re=F(e=>e.charAt(0).toUpperCase()+e.slice(1)),ie=F(e=>e?`on${re(e)}`:``),ae=(e,t)=>!Object.is(e,t),oe=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},se=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},ce=e=>{let t=parseFloat(e);return isNaN(t)?e:t},le,ue=()=>le||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function de(e){if(x(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=D(r)?he(r):de(r);if(i)for(let e in i)t[e]=i[e]}return t}else if(D(e)||k(e))return e}var fe=/;(?![^(]*\))/g,pe=/:([^]+)/,me=/\/\*[^]*?\*\//g;function he(e){let t={};return e.replace(me,``).split(fe).forEach(e=>{if(e){let n=e.split(pe);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function z(e){let t=``;if(D(e))t=e;else if(x(e))for(let n=0;n<e.length;n++){let r=z(e[n]);r&&(t+=r+` `)}else if(k(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var ge=`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`,_e=u(ge);ge+``;function ve(e){return!!e||e===``}function ye(e,t){if(e.length!==t.length)return!1;let n=!0;for(let r=0;n&&r<e.length;r++)n=be(e[r],t[r]);return n}function be(e,t){if(e===t)return!0;let n=w(e),r=w(t);if(n||r)return n&&r?e.getTime()===t.getTime():!1;if(n=O(e),r=O(t),n||r)return e===t;if(n=x(e),r=x(t),n||r)return n&&r?ye(e,t):!1;if(n=k(e),r=k(t),n||r){if(!n||!r||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e){let r=e.hasOwnProperty(n),i=t.hasOwnProperty(n);if(r&&!i||!r&&i||!be(e[n],t[n]))return!1}}return String(e)===String(t)}function xe(e,t){return e.findIndex(e=>be(e,t))}var Se=e=>!!(e&&e.__v_isRef===!0),B=e=>D(e)?e:e==null?``:x(e)||k(e)&&(e.toString===j||!E(e.toString))?Se(e)?B(e.value):JSON.stringify(e,Ce,2):String(e),Ce=(e,t)=>Se(t)?Ce(e,t.value):S(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[we(t,r)+` =>`]=n,e),{})}:C(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>we(e))}:O(t)?we(t):k(t)&&!x(t)&&!te(t)?String(t):t,we=(e,t=``)=>O(e)?`Symbol(${e.description??t})`:e,Te,Ee=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Te,!e&&Te&&(this.index=(Te.scopes||=[]).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){let t=Te;try{return Te=this,e()}finally{Te=t}}}on(){++this._on===1&&(this.prevScope=Te,Te=this)}off(){this._on>0&&--this._on===0&&(Te=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function De(){return Te}var Oe,ke=new WeakSet,Ae=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Te&&Te.active&&Te.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ke.has(this)&&(ke.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Pe(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,qe(this),Le(this);let e=Oe,t=Ue;Oe=this,Ue=!0;try{return this.fn()}finally{Re(this),Oe=e,Ue=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ve(e);this.deps=this.depsTail=void 0,qe(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ke.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ze(this)&&this.run()}get dirty(){return ze(this)}},je=0,Me,Ne;function Pe(e,t=!1){if(e.flags|=8,t){e.next=Ne,Ne=e;return}e.next=Me,Me=e}function Fe(){je++}function Ie(){if(--je>0)return;if(Ne){let e=Ne;for(Ne=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Me;){let t=Me;for(Me=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Le(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Re(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Ve(r),He(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function ze(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Be(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Be(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Je)||(e.globalVersion=Je,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!ze(e))))return;e.flags|=2;let t=e.dep,n=Oe,r=Ue;Oe=e,Ue=!0;try{Le(e);let n=e.fn(e._value);(t.version===0||ae(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{Oe=n,Ue=r,Re(e),e.flags&=-3}}function Ve(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Ve(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function He(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Ue=!0,We=[];function Ge(){We.push(Ue),Ue=!1}function Ke(){let e=We.pop();Ue=e===void 0?!0:e}function qe(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=Oe;Oe=void 0;try{t()}finally{Oe=e}}}var Je=0,Ye=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Xe=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Oe||!Ue||Oe===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Oe)t=this.activeLink=new Ye(Oe,this),Oe.deps?(t.prevDep=Oe.depsTail,Oe.depsTail.nextDep=t,Oe.depsTail=t):Oe.deps=Oe.depsTail=t,Ze(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=Oe.depsTail,t.nextDep=void 0,Oe.depsTail.nextDep=t,Oe.depsTail=t,Oe.deps===t&&(Oe.deps=e)}return t}trigger(e){this.version++,Je++,this.notify(e)}notify(e){Fe();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Ie()}}};function Ze(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)Ze(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Qe=new WeakMap,$e=Symbol(``),et=Symbol(``),tt=Symbol(``);function nt(e,t,n){if(Ue&&Oe){let t=Qe.get(e);t||Qe.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Xe),r.map=t,r.key=n),r.track()}}function rt(e,t,n,r,i,a){let o=Qe.get(e);if(!o){Je++;return}let s=e=>{e&&e.trigger()};if(Fe(),t===`clear`)o.forEach(s);else{let i=x(e),a=i&&N(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===tt||!O(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(tt)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get($e)),S(e)&&s(o.get(et)));break;case`delete`:i||(s(o.get($e)),S(e)&&s(o.get(et)));break;case`set`:S(e)&&s(o.get($e));break}}Ie()}function it(e){let t=V(e);return t===e?t:(nt(t,`iterate`,tt),Wt(e)?t:t.map(qt))}function at(e){return nt(e=V(e),`iterate`,tt),e}function ot(e,t){return Ut(e)?Ht(e)?Jt(qt(t)):Jt(t):qt(t)}var st={__proto__:null,[Symbol.iterator](){return ct(this,Symbol.iterator,e=>ot(this,e))},concat(...e){return it(this).concat(...e.map(e=>x(e)?it(e):e))},entries(){return ct(this,`entries`,e=>(e[1]=ot(this,e[1]),e))},every(e,t){return ut(this,`every`,e,t,void 0,arguments)},filter(e,t){return ut(this,`filter`,e,t,e=>e.map(e=>ot(this,e)),arguments)},find(e,t){return ut(this,`find`,e,t,e=>ot(this,e),arguments)},findIndex(e,t){return ut(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return ut(this,`findLast`,e,t,e=>ot(this,e),arguments)},findLastIndex(e,t){return ut(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return ut(this,`forEach`,e,t,void 0,arguments)},includes(...e){return ft(this,`includes`,e)},indexOf(...e){return ft(this,`indexOf`,e)},join(e){return it(this).join(e)},lastIndexOf(...e){return ft(this,`lastIndexOf`,e)},map(e,t){return ut(this,`map`,e,t,void 0,arguments)},pop(){return pt(this,`pop`)},push(...e){return pt(this,`push`,e)},reduce(e,...t){return dt(this,`reduce`,e,t)},reduceRight(e,...t){return dt(this,`reduceRight`,e,t)},shift(){return pt(this,`shift`)},some(e,t){return ut(this,`some`,e,t,void 0,arguments)},splice(...e){return pt(this,`splice`,e)},toReversed(){return it(this).toReversed()},toSorted(e){return it(this).toSorted(e)},toSpliced(...e){return it(this).toSpliced(...e)},unshift(...e){return pt(this,`unshift`,e)},values(){return ct(this,`values`,e=>ot(this,e))}};function ct(e,t,n){let r=at(e),i=r[t]();return r!==e&&!Wt(e)&&(i._next=i.next,i.next=()=>{let e=i._next();return e.done||(e.value=n(e.value)),e}),i}var lt=Array.prototype;function ut(e,t,n,r,i,a){let o=at(e),s=o!==e&&!Wt(e),c=o[t];if(c!==lt[t]){let t=c.apply(e,a);return s?qt(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,ot(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function dt(e,t,n,r){let i=at(e),a=n;return i!==e&&(Wt(e)?n.length>3&&(a=function(t,r,i){return n.call(this,t,r,i,e)}):a=function(t,r,i){return n.call(this,t,ot(e,r),i,e)}),i[t](a,...r)}function ft(e,t,n){let r=V(e);nt(r,`iterate`,tt);let i=r[t](...n);return(i===-1||i===!1)&&Gt(n[0])?(n[0]=V(n[0]),r[t](...n)):i}function pt(e,t,n=[]){Ge(),Fe();let r=V(e)[t].apply(e,n);return Ie(),Ke(),r}var mt=u(`__proto__,__v_isRef,__isVue`),ht=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(O));function gt(e){O(e)||(e=String(e));let t=V(this);return nt(t,`has`,e),t.hasOwnProperty(e)}var _t=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Ft:Pt:i?Nt:Mt).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=x(e);if(!r){let e;if(a&&(e=st[t]))return e;if(t===`hasOwnProperty`)return gt}let o=Reflect.get(e,t,Yt(e)?e:n);if((O(t)?ht.has(t):mt(t))||(r||nt(e,`get`,t),i))return o;if(Yt(o)){let e=a&&N(t)?o:o.value;return r&&k(e)?Bt(e):e}return k(o)?r?Bt(o):Rt(o):o}},vt=class extends _t{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=x(e)&&N(t);if(!this._isShallow){let e=Ut(i);if(!Wt(n)&&!Ut(n)&&(i=V(i),n=V(n)),!a&&Yt(i)&&!Yt(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:b(e,t),s=Reflect.set(e,t,n,Yt(e)?e:r);return e===V(r)&&(o?ae(n,i)&&rt(e,`set`,t,n,i):rt(e,`add`,t,n)),s}deleteProperty(e,t){let n=b(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&rt(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return(!O(t)||!ht.has(t))&&nt(e,`has`,t),n}ownKeys(e){return nt(e,`iterate`,x(e)?`length`:$e),Reflect.ownKeys(e)}},yt=class extends _t{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},bt=new vt,xt=new yt,St=new vt(!0),Ct=e=>e,wt=e=>Reflect.getPrototypeOf(e);function Tt(e,t,n){return function(...r){let i=this.__v_raw,a=V(i),o=S(a),s=e===`entries`||e===Symbol.iterator&&o,c=e===`keys`&&o,l=i[e](...r),u=n?Ct:t?Jt:qt;return!t&&nt(a,`iterate`,c?et:$e),{next(){let{value:e,done:t}=l.next();return t?{value:e,done:t}:{value:s?[u(e[0]),u(e[1])]:u(e),done:t}},[Symbol.iterator](){return this}}}}function Et(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Dt(e,t){let n={get(n){let r=this.__v_raw,i=V(r),a=V(n);e||(ae(n,a)&&nt(i,`get`,n),nt(i,`get`,a));let{has:o}=wt(i),s=t?Ct:e?Jt:qt;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&nt(V(t),`iterate`,$e),t.size},has(t){let n=this.__v_raw,r=V(n),i=V(t);return e||(ae(t,i)&&nt(r,`has`,t),nt(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=V(a),s=t?Ct:e?Jt:qt;return!e&&nt(o,`iterate`,$e),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return _(n,e?{add:Et(`add`),set:Et(`set`),delete:Et(`delete`),clear:Et(`clear`)}:{add(e){!t&&!Wt(e)&&!Ut(e)&&(e=V(e));let n=V(this);return wt(n).has.call(n,e)||(n.add(e),rt(n,`add`,e,e)),this},set(e,n){!t&&!Wt(n)&&!Ut(n)&&(n=V(n));let r=V(this),{has:i,get:a}=wt(r),o=i.call(r,e);o||=(e=V(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?ae(n,s)&&rt(r,`set`,e,n,s):rt(r,`add`,e,n),this},delete(e){let t=V(this),{has:n,get:r}=wt(t),i=n.call(t,e);i||=(e=V(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&rt(t,`delete`,e,void 0,a),o},clear(){let e=V(this),t=e.size!==0,n=e.clear();return t&&rt(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Tt(r,e,t)}),n}function Ot(e,t){let n=Dt(e,t);return(t,r,i)=>r===`__v_isReactive`?!e:r===`__v_isReadonly`?e:r===`__v_raw`?t:Reflect.get(b(n,r)&&r in t?n:t,r,i)}var kt={get:Ot(!1,!1)},At={get:Ot(!1,!0)},jt={get:Ot(!0,!1)},Mt=new WeakMap,Nt=new WeakMap,Pt=new WeakMap,Ft=new WeakMap;function It(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Lt(e){return e.__v_skip||!Object.isExtensible(e)?0:It(ee(e))}function Rt(e){return Ut(e)?e:Vt(e,!1,bt,kt,Mt)}function zt(e){return Vt(e,!1,St,At,Nt)}function Bt(e){return Vt(e,!0,xt,jt,Pt)}function Vt(e,t,n,r,i){if(!k(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let a=Lt(e);if(a===0)return e;let o=i.get(e);if(o)return o;let s=new Proxy(e,a===2?r:n);return i.set(e,s),s}function Ht(e){return Ut(e)?Ht(e.__v_raw):!!(e&&e.__v_isReactive)}function Ut(e){return!!(e&&e.__v_isReadonly)}function Wt(e){return!!(e&&e.__v_isShallow)}function Gt(e){return e?!!e.__v_raw:!1}function V(e){let t=e&&e.__v_raw;return t?V(t):e}function Kt(e){return!b(e,`__v_skip`)&&Object.isExtensible(e)&&se(e,`__v_skip`,!0),e}var qt=e=>k(e)?Rt(e):e,Jt=e=>k(e)?Bt(e):e;function Yt(e){return e?e.__v_isRef===!0:!1}function H(e){return Zt(e,!1)}function Xt(e){return Zt(e,!0)}function Zt(e,t){return Yt(e)?e:new Qt(e,t)}var Qt=class{constructor(e,t){this.dep=new Xe,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:V(e),this._value=t?e:qt(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||Wt(e)||Ut(e);e=n?e:V(e),ae(e,t)&&(this._rawValue=e,this._value=n?e:qt(e),this.dep.trigger())}};function $t(e){return Yt(e)?e.value:e}var en={get:(e,t,n)=>t===`__v_raw`?e:$t(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return Yt(i)&&!Yt(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function tn(e){return Ht(e)?e:new Proxy(e,en)}var nn=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Xe(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Je-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&Oe!==this)return Pe(this,!0),!0}get value(){let e=this.dep.track();return Be(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function rn(e,t,n=!1){let r,i;return E(e)?r=e:(r=e.get,i=e.set),new nn(r,i,n)}var an={},on=new WeakMap,sn=void 0;function cn(e,t=!1,n=sn){if(n){let t=on.get(n);t||on.set(n,t=[]),t.push(e)}}function ln(e,t,n=d){let{immediate:r,deep:i,once:a,scheduler:o,augmentJob:s,call:c}=n,l=e=>i?e:Wt(e)||i===!1||i===0?un(e,1):un(e),u,f,m,h,g=!1,_=!1;if(Yt(e)?(f=()=>e.value,g=Wt(e)):Ht(e)?(f=()=>l(e),g=!0):x(e)?(_=!0,g=e.some(e=>Ht(e)||Wt(e)),f=()=>e.map(e=>{if(Yt(e))return e.value;if(Ht(e))return l(e);if(E(e))return c?c(e,2):e()})):f=E(e)?t?c?()=>c(e,2):e:()=>{if(m){Ge();try{m()}finally{Ke()}}let t=sn;sn=u;try{return c?c(e,3,[h]):e(h)}finally{sn=t}}:p,t&&i){let e=f,t=i===!0?1/0:i;f=()=>un(e(),t)}let y=De(),b=()=>{u.stop(),y&&y.active&&v(y.effects,u)};if(a&&t){let e=t;t=(...t)=>{e(...t),b()}}let S=_?Array(e.length).fill(an):an,C=e=>{if(!(!(u.flags&1)||!u.dirty&&!e))if(t){let e=u.run();if(i||g||(_?e.some((e,t)=>ae(e,S[t])):ae(e,S))){m&&m();let n=sn;sn=u;try{let n=[e,S===an?void 0:_&&S[0]===an?[]:S,h];S=e,c?c(t,3,n):t(...n)}finally{sn=n}}}else u.run()};return s&&s(C),u=new Ae(f),u.scheduler=o?()=>o(C,!1):C,h=e=>cn(e,!1,u),m=u.onStop=()=>{let e=on.get(u);if(e){if(c)c(e,4);else for(let t of e)t();on.delete(u)}},t?r?C(!0):S=u.run():o?o(C.bind(null,!0),!0):u.run(),b.pause=u.pause.bind(u),b.resume=u.resume.bind(u),b.stop=b,b}function un(e,t=1/0,n){if(t<=0||!k(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Yt(e))un(e.value,t,n);else if(x(e))for(let r=0;r<e.length;r++)un(e[r],t,n);else if(C(e)||S(e))e.forEach(e=>{un(e,t,n)});else if(te(e)){for(let r in e)un(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&un(e[r],t,n)}return e}function dn(e,t,n,r){try{return r?e(...r):e()}catch(e){pn(e,t,n)}}function fn(e,t,n,r){if(E(e)){let i=dn(e,t,n,r);return i&&A(i)&&i.catch(e=>{pn(e,t,n)}),i}if(x(e)){let i=[];for(let a=0;a<e.length;a++)i.push(fn(e[a],t,n,r));return i}}function pn(e,t,n,r=!0){let i=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:o}=t&&t.appContext.config||d;if(t){let r=t.parent,i=t.proxy,o=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t){for(let n=0;n<t.length;n++)if(t[n](e,i,o)===!1)return}r=r.parent}if(a){Ge(),dn(a,null,10,[e,i,o]),Ke();return}}mn(e,n,i,r,o)}function mn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var hn=[],gn=-1,_n=[],vn=null,yn=0,bn=Promise.resolve(),xn=null;function Sn(e){let t=xn||bn;return e?t.then(this?e.bind(this):e):t}function Cn(e){let t=gn+1,n=hn.length;for(;t<n;){let r=t+n>>>1,i=hn[r],a=kn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function wn(e){if(!(e.flags&1)){let t=kn(e),n=hn[hn.length-1];!n||!(e.flags&2)&&t>=kn(n)?hn.push(e):hn.splice(Cn(t),0,e),e.flags|=1,Tn()}}function Tn(){xn||=bn.then(An)}function En(e){x(e)?_n.push(...e):vn&&e.id===-1?vn.splice(yn+1,0,e):e.flags&1||(_n.push(e),e.flags|=1),Tn()}function Dn(e,t,n=gn+1){for(;n<hn.length;n++){let t=hn[n];if(t&&t.flags&2){if(e&&t.id!==e.uid)continue;hn.splice(n,1),n--,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function On(e){if(_n.length){let e=[...new Set(_n)].sort((e,t)=>kn(e)-kn(t));if(_n.length=0,vn){vn.push(...e);return}for(vn=e,yn=0;yn<vn.length;yn++){let e=vn[yn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}vn=null,yn=0}}var kn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function An(e){try{for(gn=0;gn<hn.length;gn++){let e=hn[gn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),dn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;gn<hn.length;gn++){let e=hn[gn];e&&(e.flags&=-2)}gn=-1,hn.length=0,On(e),xn=null,(hn.length||_n.length)&&An(e)}}var jn=null,Mn=null;function Nn(e){let t=jn;return jn=e,Mn=e&&e.type.__scopeId||null,t}function Pn(e,t=jn,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Ki(-1);let i=Nn(t),a;try{a=e(...n)}finally{Nn(i),r._d&&Ki(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function U(e,t){if(jn===null)return e;let n=Da(jn),r=e.dirs||=[];for(let e=0;e<t.length;e++){let[i,a,o,s=d]=t[e];i&&(E(i)&&(i={mounted:i,updated:i}),i.deep&&un(a),r.push({dir:i,instance:n,value:a,oldValue:void 0,arg:o,modifiers:s}))}return e}function Fn(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(Ge(),fn(c,n,8,[e.el,s,e,t]),Ke())}}function In(e,t){if(da){let n=da.provides,r=da.parent&&da.parent.provides;r===n&&(n=da.provides=Object.create(r)),n[e]=t}}function Ln(e,t,n=!1){let r=fa();if(r||Xr){let i=Xr?Xr._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&E(t)?t.call(r&&r.proxy):t}}var Rn=Symbol.for(`v-scx`),zn=()=>Ln(Rn);function Bn(e,t,n){return Vn(e,t,n)}function Vn(e,t,n=d){let{immediate:r,deep:i,flush:a,once:o}=n,s=_({},n),c=t&&r||!t&&a!==`post`,l;if(va){if(a===`sync`){let e=zn();l=e.__watcherHandles||=[]}else if(!c){let e=()=>{};return e.stop=p,e.resume=p,e.pause=p,e}}let u=da;s.call=(e,t,n)=>fn(e,u,t,n);let f=!1;a===`post`?s.scheduler=e=>{Ei(e,u&&u.suspense)}:a!==`sync`&&(f=!0,s.scheduler=(e,t)=>{t?e():wn(e)}),s.augmentJob=e=>{t&&(e.flags|=4),f&&(e.flags|=2,u&&(e.id=u.uid,e.i=u))};let m=ln(e,t,s);return va&&(l?l.push(m):c&&m()),m}function Hn(e,t,n){let r=this.proxy,i=D(e)?e.includes(`.`)?Un(r,e):()=>r[e]:e.bind(r,r),a;E(t)?a=t:(a=t.handler,n=t);let o=ha(this),s=Vn(i,a.bind(r),n);return o(),s}function Un(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Wn=Symbol(`_vte`),Gn=e=>e.__isTeleport,Kn=Symbol(`_leaveCb`);function qn(e,t){e.shapeFlag&6&&e.component?(e.transition=t,qn(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Jn(e,t){return E(e)?(()=>_({name:e.name},t,{setup:e}))():e}function Yn(e){e.ids=[e.ids[0]+ e.ids[2]+++`-`,0,0]}var Xn=new WeakMap;function Zn(e,t,n,r,i=!1){if(x(e)){e.forEach((e,a)=>Zn(e,t&&(x(t)?t[a]:t),n,r,i));return}if($n(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Zn(e,t,n,r.component.subTree);return}let a=r.shapeFlag&4?Da(r.component):r.el,o=i?null:a,{i:s,r:c}=e,l=t&&t.r,u=s.refs===d?s.refs={}:s.refs,f=s.setupState,p=V(f),h=f===d?m:e=>b(p,e),g=e=>!0;if(l!=null&&l!==c){if(Qn(t),D(l))u[l]=null,h(l)&&(f[l]=null);else if(Yt(l)){g(l)&&(l.value=null);let e=t;e.k&&(u[e.k]=null)}}if(E(c))dn(c,s,12,[o,u]);else{let t=D(c),r=Yt(c);if(t||r){let s=()=>{if(e.f){let n=t?h(c)?f[c]:u[c]:g(c)||!e.k?c.value:u[e.k];if(i)x(n)&&v(n,a);else if(x(n))n.includes(a)||n.push(a);else if(t)u[c]=[a],h(c)&&(f[c]=u[c]);else{let t=[a];g(c)&&(c.value=t),e.k&&(u[e.k]=t)}}else t?(u[c]=o,h(c)&&(f[c]=o)):r&&(g(c)&&(c.value=o),e.k&&(u[e.k]=o))};if(o){let t=()=>{s(),Xn.delete(e)};t.id=-1,Xn.set(e,t),Ei(t,n)}else Qn(e),s()}}}function Qn(e){let t=Xn.get(e);t&&(t.flags|=8,Xn.delete(e))}ue().requestIdleCallback,ue().cancelIdleCallback;var $n=e=>!!e.type.__asyncLoader,er=e=>e.type.__isKeepAlive,tr={name:`KeepAlive`,__isKeepAlive:!0,props:{include:[String,RegExp,Array],exclude:[String,RegExp,Array],max:[String,Number]},setup(e,{slots:t}){let n=fa(),r=n.ctx;if(!r.renderer)return()=>{let e=t.default&&t.default();return e&&e.length===1?e[0]:e};let i=new Map,a=new Set,o=null,s=n.suspense,{renderer:{p:c,m:l,um:u,o:{createElement:d}}}=r,f=d(`div`);r.activate=(e,t,n,r,i)=>{let a=e.component;l(e,t,n,0,s),c(a.vnode,e,t,n,a,s,r,e.slotScopeIds,i),Ei(()=>{a.isDeactivated=!1,a.a&&oe(a.a);let t=e.props&&e.props.onVnodeMounted;t&&sa(t,a.parent,e)},s)},r.deactivate=e=>{let t=e.component;Fi(t.m),Fi(t.a),l(e,f,null,1,s),Ei(()=>{t.da&&oe(t.da);let n=e.props&&e.props.onVnodeUnmounted;n&&sa(n,t.parent,e),t.isDeactivated=!0},s)};function p(e){sr(e),u(e,n,s,!0)}function m(e){i.forEach((t,n)=>{let r=Oa($n(t)?t.type.__asyncResolved||{}:t.type);r&&!e(r)&&h(n)})}function h(e){let t=i.get(e);t&&(!o||!Xi(t,o))?p(t):o&&sr(o),i.delete(e),a.delete(e)}Bn(()=>[e.include,e.exclude],([e,t])=>{e&&m(t=>nr(e,t)),t&&m(e=>!nr(t,e))},{flush:`post`,deep:!0});let g=null,_=()=>{g!=null&&(Li(n.subTree.type)?Ei(()=>{i.set(g,cr(n.subTree))},n.subTree.suspense):i.set(g,cr(n.subTree)))};return fr(_),mr(_),hr(()=>{i.forEach(e=>{let{subTree:t,suspense:r}=n,i=cr(t);if(e.type===i.type&&e.key===i.key){sr(i);let e=i.component.da;e&&Ei(e,r);return}p(e)})}),()=>{if(g=null,!t.default)return o=null;let n=t.default(),r=n[0];if(n.length>1)return o=null,n;if(!Yi(r)||!(r.shapeFlag&4)&&!(r.shapeFlag&128))return o=null,r;let s=cr(r);if(s.type===Bi)return o=null,s;let c=s.type,l=Oa($n(s)?s.type.__asyncResolved||{}:c),{include:u,exclude:d,max:f}=e;if(u&&(!l||!nr(u,l))||d&&l&&nr(d,l))return s.shapeFlag&=-257,o=s,r;let p=s.key==null?c:s.key,m=i.get(p);return s.el&&(s=ta(s),r.shapeFlag&128&&(r.ssContent=s)),g=p,m?(s.el=m.el,s.component=m.component,s.transition&&qn(s,s.transition),s.shapeFlag|=512,a.delete(p),a.add(p)):(a.add(p),f&&a.size>parseInt(f,10)&&h(a.values().next().value)),s.shapeFlag|=256,o=s,Li(r.type)?r:s}}};function nr(e,t){return x(e)?e.some(e=>nr(e,t)):D(e)?e.split(`,`).includes(t):T(e)?(e.lastIndex=0,e.test(t)):!1}function rr(e,t){ar(e,`a`,t)}function ir(e,t){ar(e,`da`,t)}function ar(e,t,n=da){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(lr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)er(e.parent.vnode)&&or(r,t,n,e),e=e.parent}}function or(e,t,n,r){let i=lr(t,e,r,!0);gr(()=>{v(r[t],i)},n)}function sr(e){e.shapeFlag&=-257,e.shapeFlag&=-513}function cr(e){return e.shapeFlag&128?e.ssContent:e}function lr(e,t,n=da,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{Ge();let i=ha(n),a=fn(t,n,e,r);return i(),Ke(),a};return r?i.unshift(a):i.push(a),a}}var ur=e=>(t,n=da)=>{(!va||e===`sp`)&&lr(e,(...e)=>t(...e),n)},dr=ur(`bm`),fr=ur(`m`),pr=ur(`bu`),mr=ur(`u`),hr=ur(`bum`),gr=ur(`um`),_r=ur(`sp`),vr=ur(`rtg`),yr=ur(`rtc`);function br(e,t=da){lr(`ec`,e,t)}var xr=`components`;function Sr(e,t){return wr(xr,e,!0,t)||e}var Cr=Symbol.for(`v-ndc`);function wr(e,t,n=!0,r=!1){let i=jn||da;if(i){let n=i.type;if(e===xr){let e=Oa(n,!1);if(e&&(e===t||e===L(t)||e===re(L(t))))return n}let a=Tr(i[e]||n[e],t)||Tr(i.appContext[e],t);return!a&&r?n:a}}function Tr(e,t){return e&&(e[t]||e[L(t)]||e[re(L(t))])}function Er(e,t,n,r){let i,a=n&&n[r],o=x(e);if(o||D(e)){let n=o&&Ht(e),r=!1,s=!1;n&&(r=!Wt(e),s=Ut(e),e=at(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Jt(qt(e[n])):qt(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}else if(k(e))if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}else i=[];return n&&(n[r]=i),i}var Dr=e=>e?_a(e)?Da(e):Dr(e.parent):null,Or=_(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Dr(e.parent),$root:e=>Dr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Lr(e),$forceUpdate:e=>e.f||=()=>{wn(e.update)},$nextTick:e=>e.n||=Sn.bind(e.proxy),$watch:e=>Hn.bind(e)}),kr=(e,t)=>e!==d&&!e.__isScriptSetup&&b(e,t),Ar={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:r,data:i,props:a,accessCache:o,type:s,appContext:c}=e;if(t[0]!==`$`){let e=o[t];if(e!==void 0)switch(e){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return a[t]}else if(kr(r,t))return o[t]=1,r[t];else if(i!==d&&b(i,t))return o[t]=2,i[t];else if(b(a,t))return o[t]=3,a[t];else if(n!==d&&b(n,t))return o[t]=4,n[t];else Mr&&(o[t]=0)}let l=Or[t],u,f;if(l)return t===`$attrs`&&nt(e.attrs,`get`,``),l(e);if((u=s.__cssModules)&&(u=u[t]))return u;if(n!==d&&b(n,t))return o[t]=4,n[t];if(f=c.config.globalProperties,b(f,t))return f[t]},set({_:e},t,n){let{data:r,setupState:i,ctx:a}=e;return kr(i,t)?(i[t]=n,!0):r!==d&&b(r,t)?(r[t]=n,!0):b(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,props:a,type:o}},s){let c;return!!(n[s]||e!==d&&s[0]!==`$`&&b(e,s)||kr(t,s)||b(a,s)||b(r,s)||b(Or,s)||b(i.config.globalProperties,s)||(c=o.__cssModules)&&c[s])},defineProperty(e,t,n){return n.get==null?b(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function jr(e){return x(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var Mr=!0;function Nr(e){let t=Lr(e),n=e.proxy,r=e.ctx;Mr=!1,t.beforeCreate&&Fr(t.beforeCreate,e,`bc`);let{data:i,computed:a,methods:o,watch:s,provide:c,inject:l,created:u,beforeMount:d,mounted:f,beforeUpdate:m,updated:h,activated:g,deactivated:_,beforeDestroy:v,beforeUnmount:y,destroyed:b,unmounted:S,render:C,renderTracked:w,renderTriggered:T,errorCaptured:D,serverPrefetch:O,expose:A,inheritAttrs:j,components:M,directives:ee,filters:te}=t;if(l&&Pr(l,r,null),o)for(let e in o){let t=o[e];E(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);k(t)&&(e.data=Rt(t))}if(Mr=!0,a)for(let e in a){let t=a[e],i=Z({get:E(t)?t.bind(n,n):E(t.get)?t.get.bind(n,n):p,set:!E(t)&&E(t.set)?t.set.bind(n):p});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e})}if(s)for(let e in s)Ir(s[e],r,n,e);if(c){let e=E(c)?c.call(n):c;Reflect.ownKeys(e).forEach(t=>{In(t,e[t])})}u&&Fr(u,e,`c`);function N(e,t){x(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(N(dr,d),N(fr,f),N(pr,m),N(mr,h),N(rr,g),N(ir,_),N(br,D),N(yr,w),N(vr,T),N(hr,y),N(gr,S),N(_r,O),x(A))if(A.length){let t=e.exposed||={};A.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={};C&&e.render===p&&(e.render=C),j!=null&&(e.inheritAttrs=j),M&&(e.components=M),ee&&(e.directives=ee),O&&Yn(e)}function Pr(e,t,n=p){for(let n in x(e)&&(e=Hr(e)),e){let r=e[n],i;i=k(r)?`default`in r?Ln(r.from||n,r.default,!0):Ln(r.from||n):Ln(r),Yt(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function Fr(e,t,n){fn(x(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Ir(e,t,n,r){let i=r.includes(`.`)?Un(n,r):()=>n[r];if(D(e)){let n=t[e];E(n)&&Bn(i,n)}else if(E(e))Bn(i,e.bind(n));else if(k(e))if(x(e))e.forEach(e=>Ir(e,t,n,r));else{let r=E(e.handler)?e.handler.bind(n):t[e.handler];E(r)&&Bn(i,r,e)}}function Lr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Rr(c,e,o,!0)),Rr(c,t,o)),k(t)&&a.set(t,c),c}function Rr(e,t,n,r=!1){let{mixins:i,extends:a}=t;for(let o in a&&Rr(e,a,n,!0),i&&i.forEach(t=>Rr(e,t,n,!0)),t)if(!(r&&o===`expose`)){let r=zr[o]||n&&n[o];e[o]=r?r(e[o],t[o]):t[o]}return e}var zr={data:Br,props:Gr,emits:Gr,methods:Wr,computed:Wr,beforeCreate:Ur,created:Ur,beforeMount:Ur,mounted:Ur,beforeUpdate:Ur,updated:Ur,beforeDestroy:Ur,beforeUnmount:Ur,destroyed:Ur,unmounted:Ur,activated:Ur,deactivated:Ur,errorCaptured:Ur,serverPrefetch:Ur,components:Wr,directives:Wr,watch:Kr,provide:Br,inject:Vr};function Br(e,t){return t?e?function(){return _(E(e)?e.call(this,this):e,E(t)?t.call(this,this):t)}:t:e}function Vr(e,t){return Wr(Hr(e),Hr(t))}function Hr(e){if(x(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Ur(e,t){return e?[...new Set([].concat(e,t))]:t}function Wr(e,t){return e?_(Object.create(null),e,t):t}function Gr(e,t){return e?x(e)&&x(t)?[...new Set([...e,...t])]:_(Object.create(null),jr(e),jr(t??{})):t}function Kr(e,t){if(!e)return t;if(!t)return e;let n=_(Object.create(null),e);for(let r in t)n[r]=Ur(e[r],t[r]);return n}function qr(){return{app:null,config:{isNativeTag:m,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Jr=0;function Yr(e,t){return function(n,r=null){E(n)||(n=_({},n)),r!=null&&!k(r)&&(r=null);let i=qr(),a=new WeakSet,o=[],s=!1,c=i.app={_uid:Jr++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:ja,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&E(e.install)?(a.add(e),e.install(c,...t)):E(e)&&(a.add(e),e(c,...t))),c},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),c},component(e,t){return t?(i.components[e]=t,c):i.components[e]},directive(e,t){return t?(i.directives[e]=t,c):i.directives[e]},mount(a,o,l){if(!s){let u=c._ceVNode||J(n,r);return u.appContext=i,l===!0?l=`svg`:l===!1&&(l=void 0),o&&t?t(u,a):e(u,a,l),s=!0,c._container=a,a.__vue_app__=c,Da(u.component)}},onUnmount(e){o.push(e)},unmount(){s&&(fn(o,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return i.provides[e]=t,c},runWithContext(e){let t=Xr;Xr=c;try{return e()}finally{Xr=t}}};return c}}var Xr=null,Zr=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${L(t)}Modifiers`]||e[`${ne(t)}Modifiers`];function Qr(e,t,...n){if(e.isUnmounted)return;let r=e.vnode.props||d,i=n,a=t.startsWith(`update:`),o=a&&Zr(r,t.slice(7));o&&(o.trim&&(i=n.map(e=>D(e)?e.trim():e)),o.number&&(i=n.map(ce)));let s,c=r[s=ie(t)]||r[s=ie(L(t))];!c&&a&&(c=r[s=ie(ne(t))]),c&&fn(c,e,6,i);let l=r[s+`Once`];if(l){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,fn(l,e,6,i)}}var $r=new WeakMap;function ei(e,t,n=!1){let r=n?$r:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},s=!1;if(!E(e)){let r=e=>{let n=ei(e,t,!0);n&&(s=!0,_(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!s?(k(e)&&r.set(e,null),null):(x(a)?a.forEach(e=>o[e]=null):_(o,a),k(e)&&r.set(e,o),o)}function ti(e,t){return!e||!h(t)?!1:(t=t.slice(2).replace(/Once$/,``),b(e,t[0].toLowerCase()+t.slice(1))||b(e,ne(t))||b(e,t))}function ni(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:o,attrs:s,emit:c,render:l,renderCache:u,props:d,data:f,setupState:p,ctx:m,inheritAttrs:h}=e,_=Nn(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=ra(l.call(t,e,u,d,p,f,m)),y=s}else{let e=t;v=ra(e.length>1?e(d,{attrs:s,slots:o,emit:c}):e(d,null)),y=t.props?s:ri(s)}}catch(t){Hi.length=0,pn(t,e,1),v=J(Bi)}let b=v;if(y&&h!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(g)&&(y=ii(y,a)),b=ta(b,y,!1,!0))}return n.dirs&&(b=ta(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&qn(b,n.transition),v=b,Nn(_),v}var ri=e=>{let t;for(let n in e)(n===`class`||n===`style`||h(n))&&((t||={})[n]=e[n]);return t},ii=(e,t)=>{let n={};for(let r in e)(!g(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function ai(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?oi(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(o[n]!==r[n]&&!ti(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?o?oi(r,o,l):!0:!!o;return!1}function oi(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(t[a]!==e[a]&&!ti(n,a))return!0}return!1}function si({vnode:e,parent:t},n){for(;t;){let r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.el=e.el),r===e)(e=t.vnode).el=n,t=t.parent;else break}}var ci={},li=()=>Object.create(ci),ui=e=>Object.getPrototypeOf(e)===ci;function di(e,t,n,r=!1){let i={},a=li();for(let n in e.propsDefaults=Object.create(null),pi(e,t,i,a),e.propsOptions[0])n in i||(i[n]=void 0);n?e.props=r?i:zt(i):e.type.props?e.props=i:e.props=a,e.attrs=a}function fi(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=V(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(ti(e.emitsOptions,o))continue;let u=t[o];if(c)if(b(a,o))u!==a[o]&&(a[o]=u,l=!0);else{let t=L(o);i[t]=mi(c,s,t,u,e,!1)}else u!==a[o]&&(a[o]=u,l=!0)}}}else{pi(e,t,i,a)&&(l=!0);let r;for(let a in s)(!t||!b(t,a)&&((r=ne(a))===a||!b(t,r)))&&(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=mi(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)(!t||!b(t,e))&&(delete a[e],l=!0)}l&&rt(e.attrs,`set`,``)}function pi(e,t,n,r){let[i,a]=e.propsOptions,o=!1,s;if(t)for(let c in t){if(P(c))continue;let l=t[c],u;i&&b(i,u=L(c))?!a||!a.includes(u)?n[u]=l:(s||={})[u]=l:ti(e.emitsOptions,c)||(!(c in r)||l!==r[c])&&(r[c]=l,o=!0)}if(a){let t=V(n),r=s||d;for(let o=0;o<a.length;o++){let s=a[o];n[s]=mi(i,t,s,r[s],e,!b(r,s))}}return o}function mi(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=b(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&E(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=ha(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===ne(n))&&(r=!0))}return r}var hi=new WeakMap;function gi(e,t,n=!1){let r=n?hi:t.propsCache,i=r.get(e);if(i)return i;let a=e.props,o={},s=[],c=!1;if(!E(e)){let r=e=>{c=!0;let[n,r]=gi(e,t,!0);_(o,n),r&&s.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!a&&!c)return k(e)&&r.set(e,f),f;if(x(a))for(let e=0;e<a.length;e++){let t=L(a[e]);_i(t)&&(o[t]=d)}else if(a)for(let e in a){let t=L(e);if(_i(t)){let n=a[e],r=o[t]=x(n)||E(n)?{type:n}:_({},n),i=r.type,c=!1,l=!0;if(x(i))for(let e=0;e<i.length;++e){let t=i[e],n=E(t)&&t.name;if(n===`Boolean`){c=!0;break}else n===`String`&&(l=!1)}else c=E(i)&&i.name===`Boolean`;r[0]=c,r[1]=l,(c||b(r,`default`))&&s.push(t)}}let l=[o,s];return k(e)&&r.set(e,l),l}function _i(e){return e[0]!==`$`&&!P(e)}var vi=e=>e===`_`||e===`_ctx`||e===`$stable`,yi=e=>x(e)?e.map(ra):[ra(e)],bi=(e,t,n)=>{if(t._n)return t;let r=Pn((...e)=>yi(t(...e)),n);return r._c=!1,r},xi=(e,t,n)=>{let r=e._ctx;for(let n in e){if(vi(n))continue;let i=e[n];if(E(i))t[n]=bi(n,i,r);else if(i!=null){let e=yi(i);t[n]=()=>e}}},Si=(e,t)=>{let n=yi(t);e.slots.default=()=>n},Ci=(e,t,n)=>{for(let r in t)(n||!vi(r))&&(e[r]=t[r])},wi=(e,t,n)=>{let r=e.slots=li();if(e.vnode.shapeFlag&32){let e=t._;e?(Ci(r,t,n),n&&se(r,`_`,e,!0)):xi(t,r)}else t&&Si(e,t)},Ti=(e,t,n)=>{let{vnode:r,slots:i}=e,a=!0,o=d;if(r.shapeFlag&32){let e=t._;e?n&&e===1?a=!1:Ci(i,t,n):(a=!t.$stable,xi(t,i)),o=t}else t&&(Si(e,t),o={default:1});if(a)for(let e in i)!vi(e)&&o[e]==null&&delete i[e]},Ei=Ri;function Di(e){return Oi(e)}function Oi(e,t){let n=ue();n.__VUE__=!0;let{insert:r,remove:i,patchProp:a,createElement:o,createText:s,createComment:c,setText:l,setElementText:u,parentNode:m,nextSibling:h,setScopeId:g=p,insertStaticContent:_}=e,v=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!Xi(e,t)&&(r=le(e),re(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case zi:y(e,t,n,r);break;case Bi:b(e,t,n,r);break;case Vi:e??x(t,n,r,o);break;case W:j(e,t,n,r,i,a,o,s,c);break;default:d&1?w(e,t,n,r,i,a,o,s,c):d&6?M(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,pe)}u!=null&&i?Zn(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&Zn(e.ref,null,a,e,!0)},y=(e,t,n,i)=>{if(e==null)r(t.el=s(t.children),n,i);else{let n=t.el=e.el;t.children!==e.children&&l(n,t.children)}},b=(e,t,n,i)=>{e==null?r(t.el=c(t.children||``),n,i):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,i)=>{let a;for(;e&&e!==t;)a=h(e),r(e,n,i),e=a;r(t,n,i)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),i(e),e=n;i(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)T(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),O(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},T=(e,t,n,i,s,c,l,d)=>{let f,p,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(f=e.el=o(e.type,c,m&&m.is,m),h&8?u(f,e.children):h&16&&D(e.children,f,null,i,s,ki(e,c),l,d),_&&Fn(e,null,i,`created`),E(f,e,e.scopeId,l,i),m){for(let e in m)e!==`value`&&!P(e)&&a(f,e,null,m[e],c,i);`value`in m&&a(f,`value`,null,m.value,c),(p=m.onVnodeBeforeMount)&&sa(p,i,e)}_&&Fn(e,null,i,`beforeMount`);let v=ji(s,g);v&&g.beforeEnter(f),r(f,t,n),((p=m&&m.onVnodeMounted)||v||_)&&Ei(()=>{p&&sa(p,i,e),v&&g.enter(f),_&&Fn(e,null,i,`mounted`)},s)},E=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||Li(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;E(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},D=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++)v(null,e[l]=s?ia(e[l]):ra(e[l]),t,n,r,i,a,o,s)},O=(e,t,n,r,i,o,s)=>{let c=t.el=e.el,{patchFlag:l,dynamicChildren:f,dirs:p}=t;l|=e.patchFlag&16;let m=e.props||d,h=t.props||d,g;if(n&&Ai(n,!1),(g=h.onVnodeBeforeUpdate)&&sa(g,n,t,e),p&&Fn(t,e,n,`beforeUpdate`),n&&Ai(n,!0),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&u(c,``),f?k(e.dynamicChildren,f,c,n,r,ki(t,i),o):s||I(e,t,c,null,n,r,ki(t,i),o,!1),l>0){if(l&16)A(c,m,h,n,i);else if(l&2&&m.class!==h.class&&a(c,`class`,null,h.class,i),l&4&&a(c,`style`,m.style,h.style,i),l&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],o=m[r],s=h[r];(s!==o||r===`value`)&&a(c,r,o,s,i,n)}}l&1&&e.children!==t.children&&u(c,t.children)}else !s&&f==null&&A(c,m,h,n,i);((g=h.onVnodeUpdated)||p)&&Ei(()=>{g&&sa(g,n,t,e),p&&Fn(t,e,n,`updated`)},r)},k=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s];v(c,l,c.el&&(c.type===W||!Xi(c,l)||c.shapeFlag&198)?m(c.el):n,null,r,i,a,o,!0)}},A=(e,t,n,r,i)=>{if(t!==n){if(t!==d)for(let o in t)!P(o)&&!(o in n)&&a(e,o,t[o],null,i,r);for(let o in n){if(P(o))continue;let s=n[o],c=t[o];s!==c&&o!==`value`&&a(e,o,c,s,i,r)}`value`in n&&a(e,`value`,t.value,n.value,i)}},j=(e,t,n,i,a,o,c,l,u)=>{let d=t.el=e?e.el:s(``),f=t.anchor=e?e.anchor:s(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(l=l?l.concat(h):h),e==null?(r(d,n,i),r(f,n,i),D(t.children||[],n,f,a,o,c,l,u)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(k(e.dynamicChildren,m,n,a,o,c,l),(t.key!=null||a&&t===a.subTree)&&Mi(e,t,!0)):I(e,t,n,f,a,o,c,l,u)},M=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):ee(t,n,r,i,a,o,c):te(e,t,c)},ee=(e,t,n,r,i,a,o)=>{let s=e.component=ua(e,r,i);if(er(e)&&(s.ctx.renderer=pe),ya(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,N,o),!e.el){let r=s.subTree=J(Bi);b(null,r,t,n),e.placeholder=r.el}}else N(s,e,t,n,i,a,o)},te=(e,t,n)=>{let r=t.component=e.component;if(ai(e,t,n))if(r.asyncDep&&!r.asyncResolved){F(r,t,n);return}else r.next=t,r.update();else t.el=e.el,r.vnode=t},N=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:c,vnode:l}=e;{let n=Pi(e);if(n){t&&(t.el=l.el,F(e,t,o)),n.asyncDep.then(()=>{e.isUnmounted||s()});return}}let u=t,d;Ai(e,!1),t?(t.el=l.el,F(e,t,o)):t=l,n&&oe(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&sa(d,c,t,l),Ai(e,!0);let f=ni(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el),le(p),e,i,a),t.el=f.el,u===null&&si(e,f.el),r&&Ei(r,i),(d=t.props&&t.props.onVnodeUpdated)&&Ei(()=>sa(d,c,t,l),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=$n(t);if(Ai(e,!1),l&&oe(l),!m&&(o=c&&c.onVnodeBeforeMount)&&sa(o,d,t),Ai(e,!0),s&&he){let t=()=>{e.subTree=ni(e),he(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._def.shadowRoot!==!1&&f.ce._injectChildStyle(p);let o=e.subTree=ni(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&Ei(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;Ei(()=>sa(o,d,e),i)}(t.shapeFlag&256||d&&$n(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&Ei(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Ae(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>wn(u),Ai(e,!0),l()},F=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,fi(e,t.props,r,n),Ti(e,t.children,n),Ge(),Dn(e),Ke()},I=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,d=e?e.shapeFlag:0,f=t.children,{patchFlag:p,shapeFlag:m}=t;if(p>0){if(p&128){R(l,f,n,r,i,a,o,s,c);return}else if(p&256){L(l,f,n,r,i,a,o,s,c);return}}m&8?(d&16&&ce(l,i,a),f!==l&&u(n,f)):d&16?m&16?R(l,f,n,r,i,a,o,s,c):ce(l,i,a,!0):(d&8&&u(n,``),m&16&&D(f,n,r,i,a,o,s,c))},L=(e,t,n,r,i,a,o,s,c)=>{e||=f,t||=f;let l=e.length,u=t.length,d=Math.min(l,u),p;for(p=0;p<d;p++){let r=t[p]=c?ia(t[p]):ra(t[p]);v(e[p],r,n,null,i,a,o,s,c)}l>u?ce(e,i,a,!0,!1,d):D(t,n,r,i,a,o,s,c,d)},R=(e,t,n,r,i,a,o,s,c)=>{let l=0,u=t.length,d=e.length-1,p=u-1;for(;l<=d&&l<=p;){let r=e[l],u=t[l]=c?ia(t[l]):ra(t[l]);if(Xi(r,u))v(r,u,n,null,i,a,o,s,c);else break;l++}for(;l<=d&&l<=p;){let r=e[d],l=t[p]=c?ia(t[p]):ra(t[p]);if(Xi(r,l))v(r,l,n,null,i,a,o,s,c);else break;d--,p--}if(l>d){if(l<=p){let e=p+1,d=e<u?t[e].el:r;for(;l<=p;)v(null,t[l]=c?ia(t[l]):ra(t[l]),n,d,i,a,o,s,c),l++}}else if(l>p)for(;l<=d;)re(e[l],i,a,!0),l++;else{let m=l,h=l,g=new Map;for(l=h;l<=p;l++){let e=t[l]=c?ia(t[l]):ra(t[l]);e.key!=null&&g.set(e.key,l)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(l=0;l<b;l++)C[l]=0;for(l=m;l<=d;l++){let r=e[l];if(y>=b){re(r,i,a,!0);continue}let u;if(r.key!=null)u=g.get(r.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&Xi(r,t[_])){u=_;break}u===void 0?re(r,i,a,!0):(C[u-h]=l+1,u>=S?S=u:x=!0,v(r,t[u],n,null,i,a,o,s,c),y++)}let w=x?Ni(C):f;for(_=w.length-1,l=b-1;l>=0;l--){let e=h+l,d=t[e],f=t[e+1],p=e+1<u?f.el||Ii(f):r;C[l]===0?v(null,d,n,p,i,a,o,s,c):x&&(_<0||l!==w[_]?ne(d,n,p,2):_--)}}},ne=(e,t,n,a,o=null)=>{let{el:s,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6){ne(e.component.subTree,t,n,a);return}if(d&128){e.suspense.move(t,n,a);return}if(d&64){c.move(e,t,n,pe);return}if(c===W){r(s,t,n);for(let e=0;e<u.length;e++)ne(u[e],t,n,a);r(e.anchor,t,n);return}if(c===Vi){S(e,t,n);return}if(a!==2&&d&1&&l)if(a===0)l.beforeEnter(s),r(s,t,n),Ei(()=>l.enter(s),o);else{let{leave:a,delayLeave:o,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?i(s):r(s,t,n)},d=()=>{s._isLeaving&&s[Kn](!0),a(s,()=>{u(),c&&c()})};o?o(s,u,d):d()}else r(s,t,n)},re=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p}=e;if(d===-2&&(i=!1),s!=null&&(Ge(),Zn(s,null,n,e,!0),Ke()),p!=null&&(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let m=u&1&&f,h=!$n(e),g;if(h&&(g=o&&o.onVnodeBeforeUnmount)&&sa(g,t,e),u&6)se(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}m&&Fn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,pe,r):l&&!l.hasOnce&&(a!==W||d>0&&d&64)?ce(l,t,n,!1,!0):(a===W&&d&384||!i&&u&16)&&ce(c,t,n),r&&ie(e)}(h&&(g=o&&o.onVnodeUnmounted)||m)&&Ei(()=>{g&&sa(g,t,e),m&&Fn(e,null,t,`unmounted`)},n)},ie=e=>{let{type:t,el:n,anchor:r,transition:a}=e;if(t===W){ae(n,r);return}if(t===Vi){C(e);return}let o=()=>{i(n),a&&!a.persisted&&a.afterLeave&&a.afterLeave()};if(e.shapeFlag&1&&a&&!a.persisted){let{leave:t,delayLeave:r}=a,i=()=>t(n,o);r?r(e.el,o,i):i()}else o()},ae=(e,t)=>{let n;for(;e!==t;)n=h(e),i(e),e=n;i(t)},se=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;Fi(c),Fi(l),r&&oe(r),i.stop(),a&&(a.flags|=8,re(o,e,t,n)),s&&Ei(s,t),Ei(()=>{e.isUnmounted=!0},t)},ce=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)re(e[o],t,n,r,i)},le=e=>{if(e.shapeFlag&6)return le(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[Wn];return n?h(n):t},de=!1,fe=(e,t,n)=>{let r;e==null?t._vnode&&(re(t._vnode,null,null,!0),r=t._vnode.component):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e,de||=(de=!0,Dn(r),On(),!1)},pe={p:v,um:re,m:ne,r:ie,mt:ee,mc:D,pc:I,pbc:k,n:le,o:e},me,he;return t&&([me,he]=t(pe)),{render:fe,hydrate:me,createApp:Yr(fe,me)}}function ki({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function Ai({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function ji(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Mi(e,t,n=!1){let r=e.children,i=t.children;if(x(r)&&x(i))for(let t=0;t<r.length;t++){let a=r[t],o=i[t];o.shapeFlag&1&&!o.dynamicChildren&&((o.patchFlag<=0||o.patchFlag===32)&&(o=i[t]=ia(i[t]),o.el=a.el),!n&&o.patchFlag!==-2&&Mi(a,o)),o.type===zi&&(o.patchFlag===-1?o.__elIndex=t+(e.type===W?1:0):o.el=a.el),o.type===Bi&&!o.el&&(o.el=a.el)}}function Ni(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-- >0;)n[a]=o,o=t[o];return n}function Pi(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Pi(t)}function Fi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ii(e){if(e.placeholder)return e.placeholder;let t=e.component;return t?Ii(t.subTree):null}var Li=e=>e.__isSuspense;function Ri(e,t){t&&t.pendingBranch?x(e)?t.effects.push(...e):t.effects.push(e):En(e)}var W=Symbol.for(`v-fgt`),zi=Symbol.for(`v-txt`),Bi=Symbol.for(`v-cmt`),Vi=Symbol.for(`v-stc`),Hi=[],Ui=null;function G(e=!1){Hi.push(Ui=e?null:[])}function Wi(){Hi.pop(),Ui=Hi[Hi.length-1]||null}var Gi=1;function Ki(e,t=!1){Gi+=e,e<0&&Ui&&t&&(Ui.hasOnce=!0)}function qi(e){return e.dynamicChildren=Gi>0?Ui||f:null,Wi(),Gi>0&&Ui&&Ui.push(e),e}function K(e,t,n,r,i,a){return qi(q(e,t,n,r,i,a,!0))}function Ji(e,t,n,r,i){return qi(J(e,t,n,r,i,!0))}function Yi(e){return e?e.__v_isVNode===!0:!1}function Xi(e,t){return e.type===t.type&&e.key===t.key}var Zi=({key:e})=>e??null,Qi=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:D(e)||Yt(e)||E(e)?{i:jn,r:e,k:t,f:!!n}:e);function q(e,t=null,n=null,r=0,i=null,a=e===W?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Zi(t),ref:t&&Qi(t),scopeId:Mn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:jn};return s?(aa(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=D(n)?8:16),Gi>0&&!o&&Ui&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&Ui.push(c),c}var J=$i;function $i(e,t=null,n=null,r=0,i=null,a=!1){if((!e||e===Cr)&&(e=Bi),Yi(e)){let r=ta(e,t,!0);return n&&aa(r,n),Gi>0&&!a&&Ui&&(r.shapeFlag&6?Ui[Ui.indexOf(e)]=r:Ui.push(r)),r.patchFlag=-2,r}if(ka(e)&&(e=e.__vccOpts),t){t=ea(t);let{class:e,style:n}=t;e&&!D(e)&&(t.class=z(e)),k(n)&&(Gt(n)&&!x(n)&&(n=_({},n)),t.style=de(n))}let o=D(e)?1:Li(e)?128:Gn(e)?64:k(e)?4:E(e)?2:0;return q(e,t,n,r,i,o,a,!0)}function ea(e){return e?Gt(e)||ui(e)?_({},e):e:null}function ta(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?oa(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&Zi(l),ref:t&&t.ref?n&&a?x(a)?a.concat(Qi(t)):[a,Qi(t)]:Qi(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==W?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&ta(e.ssContent),ssFallback:e.ssFallback&&ta(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&qn(u,c.clone(u)),u}function Y(e=` `,t=0){return J(zi,null,e,t)}function na(e,t){let n=J(Vi,null,e);return n.staticCount=t,n}function X(e=``,t=!1){return t?(G(),Ji(Bi,null,e)):J(Bi,null,e)}function ra(e){return e==null||typeof e==`boolean`?J(Bi):x(e)?J(W,null,e.slice()):Yi(e)?ia(e):J(zi,null,String(e))}function ia(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:ta(e)}function aa(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(x(t))n=16;else if(typeof t==`object`)if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),aa(e,n()),n._c&&(n._d=!0));return}else{n=32;let r=t._;!r&&!ui(t)?t._ctx=jn:r===3&&jn&&(jn.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else E(t)?(t={default:t,_ctx:jn},n=32):(t=String(t),r&64?(n=16,t=[Y(t)]):n=8);e.children=t,e.shapeFlag|=n}function oa(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=z([t.class,r.class]));else if(e===`style`)t.style=de([t.style,r.style]);else if(h(e)){let n=t[e],i=r[e];i&&n!==i&&!(x(n)&&n.includes(i))&&(t[e]=n?[].concat(n,i):i)}else e!==``&&(t[e]=r[e])}return t}function sa(e,t,n,r=null){fn(e,t,7,[n,r])}var ca=qr(),la=0;function ua(e,t,n){let r=e.type,i=(t?t.appContext:e.appContext)||ca,a={uid:la++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ee(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:gi(r,i),emitsOptions:ei(r,i),emit:null,emitted:null,propsDefaults:d,inheritAttrs:r.inheritAttrs,ctx:d,data:d,props:d,attrs:d,slots:d,refs:d,setupState:d,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=Qr.bind(null,a),e.ce&&e.ce(a),a}var da=null,fa=()=>da||jn,pa,ma;{let e=ue(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};pa=t(`__VUE_INSTANCE_SETTERS__`,e=>da=e),ma=t(`__VUE_SSR_SETTERS__`,e=>va=e)}var ha=e=>{let t=da;return pa(e),e.scope.on(),()=>{e.scope.off(),pa(t)}},ga=()=>{da&&da.scope.off(),pa(null)};function _a(e){return e.vnode.shapeFlag&4}var va=!1;function ya(e,t=!1,n=!1){t&&ma(t);let{props:r,children:i}=e.vnode,a=_a(e);di(e,r,a,t),wi(e,i,n||t);let o=a?ba(e,t):void 0;return t&&ma(!1),o}function ba(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Ar);let{setup:r}=n;if(r){Ge();let n=e.setupContext=r.length>1?Ea(e):null,i=ha(e),a=dn(r,e,0,[e.props,n]),o=A(a);if(Ke(),i(),(o||e.sp)&&!$n(e)&&Yn(e),o){if(a.then(ga,ga),t)return a.then(n=>{xa(e,n,t)}).catch(t=>{pn(t,e,0)});e.asyncDep=a}else xa(e,a,t)}else wa(e,t)}function xa(e,t,n){E(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:k(t)&&(e.setupState=tn(t)),wa(e,n)}var Sa,Ca;function wa(e,t,n){let r=e.type;if(!e.render){if(!t&&Sa&&!r.render){let t=r.template||Lr(e).template;if(t){let{isCustomElement:n,compilerOptions:i}=e.appContext.config,{delimiters:a,compilerOptions:o}=r;r.render=Sa(t,_(_({isCustomElement:n,delimiters:a},i),o))}}e.render=r.render||p,Ca&&Ca(e)}{let t=ha(e);Ge();try{Nr(e)}finally{Ke(),t()}}}var Ta={get(e,t){return nt(e,`get`,``),e[t]}};function Ea(e){return{attrs:new Proxy(e.attrs,Ta),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Da(e){return e.exposed?e.exposeProxy||=new Proxy(tn(Kt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Or)return Or[n](e)},has(e,t){return t in e||t in Or}}):e.proxy}function Oa(e,t=!0){return E(e)?e.displayName||e.name:e.name||t&&e.__name}function ka(e){return E(e)&&`__vccOpts`in e}var Z=(e,t)=>rn(e,t,va);function Aa(e,t,n){try{Ki(-1);let r=arguments.length;return r===2?k(t)&&!x(t)?Yi(t)?J(e,null,[t]):J(e,t):J(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Yi(n)&&(n=[n]),J(e,t,n))}finally{Ki(1)}}var ja=`3.5.26`,Ma=void 0,Na=typeof window<`u`&&window.trustedTypes;if(Na)try{Ma=Na.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Pa=Ma?e=>Ma.createHTML(e):e=>e,Fa=`http://www.w3.org/2000/svg`,Ia=`http://www.w3.org/1998/Math/MathML`,La=typeof document<`u`?document:null,Ra=La&&La.createElement(`template`),za={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?La.createElementNS(Fa,e):t===`mathml`?La.createElementNS(Ia,e):n?La.createElement(e,{is:n}):La.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>La.createTextNode(e),createComment:e=>La.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>La.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===a||!(i=i.nextSibling)););else{Ra.innerHTML=Pa(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=Ra.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Ba=Symbol(`_vtc`);function Va(e,t,n){let r=e[Ba];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var Ha=Symbol(`_vod`),Ua=Symbol(`_vsh`),Wa=Symbol(``),Ga=/(?:^|;)\s*display\s*:/;function Ka(e,t,n){let r=e.style,i=D(n),a=!1;if(n&&!i){if(t)if(D(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??Ja(r,t,``)}else for(let e in t)n[e]??Ja(r,e,``);for(let e in n)e===`display`&&(a=!0),Ja(r,e,n[e])}else if(i){if(t!==n){let e=r[Wa];e&&(n+=`;`+e),r.cssText=n,a=Ga.test(n)}}else t&&e.removeAttribute(`style`);Ha in e&&(e[Ha]=a?r.display:``,e[Ua]&&(r.display=`none`))}var qa=/\s*!important$/;function Ja(e,t,n){if(x(n))n.forEach(n=>Ja(e,t,n));else if(n??=``,t.startsWith(`--`))e.setProperty(t,n);else{let r=Za(e,t);qa.test(n)?e.setProperty(ne(r),n.replace(qa,``),`important`):e[r]=n}}var Ya=[`Webkit`,`Moz`,`ms`],Xa={};function Za(e,t){let n=Xa[t];if(n)return n;let r=L(t);if(r!==`filter`&&r in e)return Xa[t]=r;r=re(r);for(let n=0;n<Ya.length;n++){let i=Ya[n]+r;if(i in e)return Xa[t]=i}return t}var Qa=`http://www.w3.org/1999/xlink`;function $a(e,t,n,r,i,a=_e(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(Qa,t.slice(6,t.length)):e.setAttributeNS(Qa,t,n):n==null||a&&!ve(n)?e.removeAttribute(t):e.setAttribute(t,a?``:O(n)?String(n):n)}function eo(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Pa(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);(r!==i||!(`_value`in e))&&(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=ve(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function to(e,t,n,r){e.addEventListener(t,n,r)}function no(e,t,n,r){e.removeEventListener(t,n,r)}var ro=Symbol(`_vei`);function io(e,t,n,r,i=null){let a=e[ro]||(e[ro]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=oo(t);r?to(e,n,a[t]=uo(r,i),s):o&&(no(e,n,o,s),a[t]=void 0)}}var ao=/(?:Once|Passive|Capture)$/;function oo(e){let t;if(ao.test(e)){t={};let n;for(;n=e.match(ao);)e=e.slice(0,e.length-n[0].length),t[n[0].toLowerCase()]=!0}return[e[2]===`:`?e.slice(3):ne(e.slice(2)),t]}var so=0,co=Promise.resolve(),lo=()=>so||=(co.then(()=>so=0),Date.now());function uo(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;fn(fo(e,n.value),t,5,[e])};return n.value=e,n.attached=lo(),n}function fo(e,t){if(x(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(e=>t=>!t._stopped&&e&&e(t))}else return t}var po=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,mo=(e,t,n,r,i,a)=>{let o=i===`svg`;t===`class`?Va(e,r,o):t===`style`?Ka(e,n,r):h(t)?g(t)||io(e,t,n,r,a):(t[0]===`.`?(t=t.slice(1),!0):t[0]===`^`?(t=t.slice(1),!1):ho(e,t,r,o))?(eo(e,t,r),!e.tagName.includes(`-`)&&(t===`value`||t===`checked`||t===`selected`)&&$a(e,t,r,o,a,t!==`value`)):e._isVueCE&&(/[A-Z]/.test(t)||!D(r))?eo(e,L(t),r,a,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),$a(e,t,r,o))};function ho(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&po(t)&&E(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return po(t)&&D(n)?!1:t in e}var go=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return x(t)?e=>oe(t,e):t};function _o(e){e.target.composing=!0}function vo(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var yo=Symbol(`_assign`);function bo(e,t,n){return t&&(e=e.trim()),n&&(e=ce(e)),e}var Q={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e[yo]=go(i);let a=r||i.props&&i.props.type===`number`;to(e,t?`change`:`input`,t=>{t.target.composing||e[yo](bo(e.value,n,a))}),(n||a)&&to(e,`change`,()=>{e.value=bo(e.value,n,a)}),t||(to(e,`compositionstart`,_o),to(e,`compositionend`,vo),to(e,`change`,vo))},mounted(e,{value:t}){e.value=t??``},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[yo]=go(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?ce(e.value):e.value,c=t??``;s!==c&&(document.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c))}},xo={deep:!0,created(e,t,n){e[yo]=go(n),to(e,`change`,()=>{let t=e._modelValue,n=Eo(e),r=e.checked,i=e[yo];if(x(t)){let e=xe(t,n),a=e!==-1;if(r&&!a)i(t.concat(n));else if(!r&&a){let n=[...t];n.splice(e,1),i(n)}}else if(C(t)){let e=new Set(t);r?e.add(n):e.delete(n),i(e)}else i(Do(e,r))})},mounted:So,beforeUpdate(e,t,n){e[yo]=go(n),So(e,t,n)}};function So(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(x(t))i=xe(t,r.props.value)>-1;else if(C(t))i=t.has(r.props.value);else{if(t===n)return;i=be(t,Do(e,!0))}e.checked!==i&&(e.checked=i)}var Co={created(e,{value:t},n){e.checked=be(t,n.props.value),e[yo]=go(n),to(e,`change`,()=>{e[yo](Eo(e))})},beforeUpdate(e,{value:t,oldValue:n},r){e[yo]=go(r),t!==n&&(e.checked=be(t,r.props.value))}},wo={deep:!0,created(e,{value:t,modifiers:{number:n}},r){let i=C(t);to(e,`change`,()=>{let t=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?ce(Eo(e)):Eo(e));e[yo](e.multiple?i?new Set(t):t:t[0]),e._assigning=!0,Sn(()=>{e._assigning=!1})}),e[yo]=go(r)},mounted(e,{value:t}){To(e,t)},beforeUpdate(e,t,n){e[yo]=go(n)},updated(e,{value:t}){e._assigning||To(e,t)}};function To(e,t){let n=e.multiple,r=x(t);if(!(n&&!r&&!C(t))){for(let i=0,a=e.options.length;i<a;i++){let a=e.options[i],o=Eo(a);if(n)if(r){let e=typeof o;e===`string`||e===`number`?a.selected=t.some(e=>String(e)===String(o)):a.selected=xe(t,o)>-1}else a.selected=t.has(o);else if(be(Eo(a),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function Eo(e){return`_value`in e?e._value:e.value}function Do(e,t){let n=t?`_trueValue`:`_falseValue`;return n in e?e[n]:t}var Oo=[`ctrl`,`shift`,`alt`,`meta`],ko={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Oo.some(n=>e[`${n}Key`]&&!t.includes(n))},Ao=(e,t)=>{let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=ko[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},jo=_({patchProp:mo},za),Mo;function No(){return Mo||=Di(jo)}var Po=((...e)=>{let t=No().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Io(e);if(!r)return;let i=t._component;!E(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,Fo(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function Fo(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Io(e){return D(e)?document.querySelector(e):e}var Lo=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},Ro={},zo={class:`header`},Bo={class:`nav`};function Vo(e,t){let n=Sr(`RouterLink`);return G(),K(`header`,zo,[q(`nav`,Bo,[q(`ul`,null,[q(`li`,null,[J(n,{to:`/common`},{default:Pn(()=>[...t[0]||=[Y(`Common`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/menu`},{default:Pn(()=>[...t[1]||=[Y(`Menu`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/fontSize`},{default:Pn(()=>[...t[2]||=[Y(`FontSize`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/fontsFace`},{default:Pn(()=>[...t[3]||=[Y(`FontFace`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/gtagName`},{default:Pn(()=>[...t[4]||=[Y(`Gtag`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/ftFixed`},{default:Pn(()=>[...t[5]||=[Y(`ftFixed`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/layout`},{default:Pn(()=>[...t[6]||=[Y(`Layout`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/commonGsap`},{default:Pn(()=>[...t[7]||=[Y(`Common Gsap`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/convert`},{default:Pn(()=>[...t[8]||=[Y(`Convert HTML`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/list-modal`},{default:Pn(()=>[...t[9]||=[Y(`List Modal (Menu List)`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/blog-template`},{default:Pn(()=>[...t[10]||=[Y(`Blog Template`,-1)]]),_:1})]),q(`li`,null,[J(n,{to:`/validator`},{default:Pn(()=>[...t[11]||=[Y(`Validator`,-1)]]),_:1})])])])])}var Ho=Lo(Ro,[[`render`,Vo]]),Uo={class:`main-content`},Wo={__name:`App`,setup(e){return(e,t)=>{let n=Sr(`RouterView`);return G(),K(W,null,[J(Ho),q(`main`,Uo,[J(n)])],64)}}},Go=typeof document<`u`;function Ko(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function qo(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&Ko(e.default)}var $=Object.assign;function Jo(e,t){let n={};for(let r in t){let i=t[r];n[r]=Xo(i)?i.map(e):e(i)}return n}var Yo=()=>{},Xo=Array.isArray;function Zo(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}var Qo=/#/g,$o=/&/g,es=/\//g,ts=/=/g,ns=/\?/g,rs=/\+/g,is=/%5B/g,as=/%5D/g,os=/%5E/g,ss=/%60/g,cs=/%7B/g,ls=/%7C/g,us=/%7D/g,ds=/%20/g;function fs(e){return e==null?``:encodeURI(``+e).replace(ls,`|`).replace(is,`[`).replace(as,`]`)}function ps(e){return fs(e).replace(cs,`{`).replace(us,`}`).replace(os,`^`)}function ms(e){return fs(e).replace(rs,`%2B`).replace(ds,`+`).replace(Qo,`%23`).replace($o,`%26`).replace(ss,"`").replace(cs,`{`).replace(us,`}`).replace(os,`^`)}function hs(e){return ms(e).replace(ts,`%3D`)}function gs(e){return fs(e).replace(Qo,`%23`).replace(ns,`%3F`)}function _s(e){return gs(e).replace(es,`%2F`)}function vs(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}var ys=/\/$/,bs=e=>e.replace(ys,``);function xs(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return c=s>=0&&c>s?-1:c,c>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r||=t.slice(0,s),o=t.slice(s,t.length)),r=ks(r??t,n),{fullPath:r+a+o,path:r,query:i,hash:vs(o)}}function Ss(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function Cs(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function ws(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&Ts(t.matched[r],n.matched[i])&&Es(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function Ts(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function Es(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!Ds(e[n],t[n]))return!1;return!0}function Ds(e,t){return Xo(e)?Os(e,t):Xo(t)?Os(t,e):e?.valueOf()===t?.valueOf()}function Os(e,t){return Xo(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function ks(e,t){if(e.startsWith(`/`))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`)if(s===`..`)a>1&&a--;else break;return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}var As={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0},js=function(e){return e.pop=`pop`,e.push=`push`,e}({}),Ms=function(e){return e.back=`back`,e.forward=`forward`,e.unknown=``,e}({});function Ns(e){if(!e)if(Go){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^\/]+/,``)}else e=`/`;return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),bs(e)}var Ps=/^[^#]+#/;function Fs(e,t){return e.replace(Ps,`#`)+t}function Is(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}var Ls=()=>({left:window.scrollX,top:window.scrollY});function Rs(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=Is(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}function zs(e,t){return(history.state?history.state.position-t:-1)+e}var Bs=new Map;function Vs(e,t){Bs.set(e,t)}function Hs(e){let t=Bs.get(e);return Bs.delete(e),t}function Us(e){return typeof e==`string`||e&&typeof e==`object`}function Ws(e){return typeof e==`string`||typeof e==`symbol`}var Gs=function(e){return e[e.MATCHER_NOT_FOUND=1]=`MATCHER_NOT_FOUND`,e[e.NAVIGATION_GUARD_REDIRECT=2]=`NAVIGATION_GUARD_REDIRECT`,e[e.NAVIGATION_ABORTED=4]=`NAVIGATION_ABORTED`,e[e.NAVIGATION_CANCELLED=8]=`NAVIGATION_CANCELLED`,e[e.NAVIGATION_DUPLICATED=16]=`NAVIGATION_DUPLICATED`,e}({}),Ks=Symbol(``);Gs.MATCHER_NOT_FOUND,Gs.NAVIGATION_GUARD_REDIRECT,Gs.NAVIGATION_ABORTED,Gs.NAVIGATION_CANCELLED,Gs.NAVIGATION_DUPLICATED;function qs(e,t){return $(Error(),{type:e,[Ks]:!0},t)}function Js(e,t){return e instanceof Error&&Ks in e&&(t==null||!!(e.type&t))}function Ys(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(rs,` `),i=r.indexOf(`=`),a=vs(i<0?r:r.slice(0,i)),o=i<0?null:vs(r.slice(i+1));if(a in t){let e=t[a];Xo(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function Xs(e){let t=``;for(let n in e){let r=e[n];if(n=hs(n),r==null){r!==void 0&&(t+=(t.length?`&`:``)+n);continue}(Xo(r)?r.map(e=>e&&ms(e)):[r&&ms(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function Zs(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=Xo(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}var Qs=Symbol(``),$s=Symbol(``),ec=Symbol(``),tc=Symbol(``),nc=Symbol(``);function rc(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function ic(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(qs(Gs.NAVIGATION_ABORTED,{from:n,to:t})):e instanceof Error?c(e):Us(e)?c(qs(Gs.NAVIGATION_GUARD_REDIRECT,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r&&r.instances[i],t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function ac(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(!(t!==`beforeRouteEnter`&&!o.instances[e]))if(Ko(s)){let c=(s.__vccOpts||s)[t];c&&a.push(ic(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=qo(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=(s.__vccOpts||s)[t];return c&&ic(c,n,r,o,e,i)()}))}}return a}function oc(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>Ts(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>Ts(e,s))||i.push(s))}return[n,r,i]}var sc=()=>location.protocol+`//`+location.host;function cc(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),Cs(n,``)}return Cs(n,e)+r+i}function lc(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=cc(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:js.pop,direction:u?u>0?Ms.forward:Ms.back:Ms.unknown})})};function c(){o=n.value}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t}function u(){if(document.visibilityState===`hidden`){let{history:e}=window;if(!e.state)return;e.replaceState($({},e.state,{scroll:Ls()}),``)}}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,u),document.removeEventListener(`visibilitychange`,u)}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,u),document.addEventListener(`visibilitychange`,u),{pauseListeners:c,listen:l,destroy:d}}function uc(e,t,n,r=!1,i=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:i?Ls():null}}function dc(e){let{history:t,location:n}=window,r={value:cc(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:sc()+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}function o(e,n){a(e,$({},t.state,uc(i.value.back,e,i.value.forward,!0),n,{position:i.value.position}),!0),r.value=e}function s(e,n){let o=$({},i.value,t.state,{forward:e,scroll:Ls()});a(o.current,o,!0),a(e,$({},uc(r.value,e,null),{position:o.position+1},n),!1),r.value=e}return{location:r,state:i,push:s,replace:o}}function fc(e){e=Ns(e);let t=dc(e),n=lc(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}let i=$({location:``,base:e,go:r,createHref:Fs.bind(null,e)},t,n);return Object.defineProperty(i,`location`,{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,`state`,{enumerable:!0,get:()=>t.state.value}),i}function pc(e){return e=location.host?e||location.pathname+location.search:``,e.includes(`#`)||(e+=`#`),fc(e)}var mc=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.Group=2]=`Group`,e}({}),hc=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.ParamRegExp=2]=`ParamRegExp`,e[e.ParamRegExpEnd=3]=`ParamRegExpEnd`,e[e.EscapeNext=4]=`EscapeNext`,e}(hc||{}),gc={type:mc.Static,value:``},_c=/[a-zA-Z0-9_]/;function vc(e){if(!e)return[[]];if(e===`/`)return[[gc]];if(!e.startsWith(`/`))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=hc.Static,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){l&&=(n===hc.Static?a.push({type:mc.Static,value:l}):n===hc.Param||n===hc.ParamRegExp||n===hc.ParamRegExpEnd?(a.length>1&&(c===`*`||c===`+`)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),a.push({type:mc.Param,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})):t(`Invalid state to consume buffer`),``)}function f(){l+=c}for(;s<e.length;){if(c=e[s++],c===`\\`&&n!==hc.ParamRegExp){r=n,n=hc.EscapeNext;continue}switch(n){case hc.Static:c===`/`?(l&&d(),o()):c===`:`?(d(),n=hc.Param):f();break;case hc.EscapeNext:f(),n=r;break;case hc.Param:c===`(`?n=hc.ParamRegExp:_c.test(c)?f():(d(),n=hc.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case hc.ParamRegExp:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=hc.ParamRegExpEnd:u+=c;break;case hc.ParamRegExpEnd:d(),n=hc.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`);break}}return n===hc.ParamRegExp&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}var yc=`[^/]+?`,bc={sensitive:!1,strict:!1,start:!0,end:!0},xc=function(e){return e[e._multiplier=10]=`_multiplier`,e[e.Root=90]=`Root`,e[e.Segment=40]=`Segment`,e[e.SubSegment=30]=`SubSegment`,e[e.Static=40]=`Static`,e[e.Dynamic=20]=`Dynamic`,e[e.BonusCustomRegExp=10]=`BonusCustomRegExp`,e[e.BonusWildcard=-50]=`BonusWildcard`,e[e.BonusRepeatable=-20]=`BonusRepeatable`,e[e.BonusOptional=-8]=`BonusOptional`,e[e.BonusStrict=.7000000000000001]=`BonusStrict`,e[e.BonusCaseSensitive=.25]=`BonusCaseSensitive`,e}(xc||{}),Sc=/[.+*?^${}()[\]/\\]/g;function Cc(e,t){let n=$({},bc,t),r=[],i=n.start?`^`:``,a=[];for(let t of e){let e=t.length?[]:[xc.Root];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let o=t[r],s=xc.Segment+(n.sensitive?xc.BonusCaseSensitive:0);if(o.type===mc.Static)r||(i+=`/`),i+=o.value.replace(Sc,`\\$&`),s+=xc.Static;else if(o.type===mc.Param){let{value:e,repeatable:n,optional:c,regexp:l}=o;a.push({name:e,repeatable:n,optional:c});let u=l||yc;if(u!==yc){s+=xc.BonusCustomRegExp;try{`${u}`}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${u}): `+t.message)}}let d=n?`((?:${u})(?:/(?:${u}))*)`:`(${u})`;r||(d=c&&t.length<2?`(?:/${d})`:`/`+d),c&&(d+=`?`),i+=d,s+=xc.Dynamic,c&&(s+=xc.BonusOptional),n&&(s+=xc.BonusRepeatable),u===`.*`&&(s+=xc.BonusWildcard)}e.push(s)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=xc.BonusStrict}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let o=new RegExp(i,n.sensitive?``:`i`);function s(e){let t=e.match(o),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function c(t){let n=``,r=!1;for(let i of e){(!r||!n.endsWith(`/`))&&(n+=`/`),r=!1;for(let e of i)if(e.type===mc.Static)n+=e.value;else if(e.type===mc.Param){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(Xo(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=Xo(c)?c.join(`/`):c;if(!l)if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`);n+=l}}return n||`/`}return{re:o,score:r,keys:a,parse:s,stringify:c}}function wc(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===xc.Static+xc.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===xc.Static+xc.Segment?1:-1:0}function Tc(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=wc(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(Ec(r))return 1;if(Ec(i))return-1}return i.length-r.length}function Ec(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}var Dc={strict:!1,end:!0,sensitive:!1};function Oc(e,t,n){let r=$(Cc(vc(e.path),n),{record:e,parent:t,children:[],alias:[]});return t&&!r.record.aliasOf==!t.record.aliasOf&&t.children.push(r),r}function kc(e,t){let n=[],r=new Map;t=Zo(Dc,t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=jc(e);s.aliasOf=r&&r.record;let l=Zo(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(jc($({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&u[0]!==`/`){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=Oc(t,n,l),r?r.alias.push(d):(f||=d,f!==d&&f.alias.push(d),i&&e.name&&!Nc(d)&&o(e.name)),Lc(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r||=d}return f?()=>{o(f)}:Yo}function o(e){if(Ws(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(o),e.alias.forEach(o))}}function s(){return n}function c(e){let t=Fc(e,n);n.splice(t,0,e),e.record.name&&!Nc(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw qs(Gs.MATCHER_NOT_FOUND,{location:e});s=i.record.name,a=$(Ac(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name)),e.params&&Ac(e.params,i.keys.map(e=>e.name))),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name);else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw qs(Gs.MATCHER_NOT_FOUND,{location:e,currentLocation:t});s=i.record.name,a=$({},t.params,e.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:Pc(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function Ac(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function jc(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Mc(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,`mods`,{value:{}}),t}function Mc(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function Nc(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function Pc(e){return e.reduce((e,t)=>$(e,t.meta),{})}function Fc(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;Tc(e,t[i])<0?r=i:n=i+1}let i=Ic(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function Ic(e){let t=e;for(;t=t.parent;)if(Lc(t)&&Tc(e,t)===0)return t}function Lc({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Rc(e){let t=Ln(ec),n=Ln(tc),r=Z(()=>{let n=$t(e.to);return t.resolve(n)}),i=Z(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(Ts.bind(null,i));if(o>-1)return o;let s=Uc(e[t-2]);return t>1&&Uc(i)===s&&a[a.length-1].path!==s?a.findIndex(Ts.bind(null,e[t-2])):o}),a=Z(()=>i.value>-1&&Hc(n.params,r.value.params)),o=Z(()=>i.value>-1&&i.value===n.matched.length-1&&Es(n.params,r.value.params));function s(n={}){if(Vc(n)){let n=t[$t(e.replace)?`replace`:`push`]($t(e.to)).catch(Yo);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>n),n}return Promise.resolve()}return{route:r,href:Z(()=>r.value.href),isActive:a,isExactActive:o,navigate:s}}function zc(e){return e.length===1?e[0]:e}var Bc=Jn({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:Rc,setup(e,{slots:t}){let n=Rt(Rc(e)),{options:r}=Ln(ec),i=Z(()=>({[Wc(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[Wc(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&zc(t.default(n));return e.custom?r:Aa(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}});function Vc(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){let t=e.currentTarget.getAttribute(`target`);if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function Hc(e,t){for(let n in t){let r=t[n],i=e[n];if(typeof r==`string`){if(r!==i)return!1}else if(!Xo(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}return!0}function Uc(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}var Wc=(e,t,n)=>e??t??n,Gc=Jn({name:`RouterView`,inheritAttrs:!1,props:{name:{type:String,default:`default`},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let r=Ln(nc),i=Z(()=>e.route||r.value),a=Ln($s,0),o=Z(()=>{let e=$t(a),{matched:t}=i.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),s=Z(()=>i.value.matched[o.value]);In($s,Z(()=>o.value+1)),In(Qs,s),In(nc,i);let c=H();return Bn(()=>[c.value,s.value,e.name],([e,t,n],[r,i,a])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),e&&t&&(!i||!Ts(t,i)||!r)&&(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),()=>{let r=i.value,a=e.name,o=s.value,l=o&&o.components[a];if(!l)return Kc(n.default,{Component:l,route:r});let u=o.props[a],d=Aa(l,$({},u?u===!0?r.params:typeof u==`function`?u(r):u:null,t,{onVnodeUnmounted:e=>{e.component.isUnmounted&&(o.instances[a]=null)},ref:c}));return Kc(n.default,{Component:d,route:r})||d}}});function Kc(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var qc=Gc;function Jc(e){let t=kc(e.routes,e),n=e.parseQuery||Ys,r=e.stringifyQuery||Xs,i=e.history,a=rc(),o=rc(),s=rc(),c=Xt(As),l=As;Go&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let u=Jo.bind(null,e=>``+e),d=Jo.bind(null,_s),f=Jo.bind(null,vs);function p(e,n){let r,i;return Ws(e)?(r=t.getRecordMatcher(e),i=n):i=e,t.addRoute(i,r)}function m(e){let n=t.getRecordMatcher(e);n&&t.removeRoute(n)}function h(){return t.getRoutes().map(e=>e.record)}function g(e){return!!t.getRecordMatcher(e)}function _(e,a){if(a=$({},a||c.value),typeof e==`string`){let r=xs(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return $(r,o,{params:f(o.params),hash:vs(r.hash),redirectedFrom:void 0,href:s})}let o;if(e.path!=null)o=$({},e,{path:xs(n,e.path,a.path).path});else{let t=$({},e.params);for(let e in t)t[e]??delete t[e];o=$({},e,{params:d(t)}),a.params=d(a.params)}let s=t.resolve(o,a),l=e.hash||``;s.params=u(f(s.params));let p=Ss(r,$({},e,{hash:ps(l),path:s.path})),m=i.createHref(p);return $({fullPath:p,hash:l,query:r===Xs?Zs(e.query):e.query||{}},s,{redirectedFrom:void 0,href:m})}function v(e){return typeof e==`string`?xs(n,e,c.value.path):$({},e)}function y(e,t){if(l!==e)return qs(Gs.NAVIGATION_CANCELLED,{from:t,to:e})}function b(e){return C(e)}function x(e){return b($(v(e),{replace:!0}))}function S(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=v(i):{path:i},i.params={}),$({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function C(e,t){let n=l=_(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,u=S(n,i);if(u)return C($(v(u),{state:typeof u==`object`?$({},a,u.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return!o&&ws(r,i,n)&&(f=qs(Gs.NAVIGATION_DUPLICATED,{to:d,from:i}),F(i,i,!0,!1)),(f?Promise.resolve(f):E(d,i)).catch(e=>Js(e)?Js(e,Gs.NAVIGATION_GUARD_REDIRECT)?e:P(e):te(e,d,i)).then(e=>{if(e){if(Js(e,Gs.NAVIGATION_GUARD_REDIRECT))return C($({replace:s},v(e.to),{state:typeof e.to==`object`?$({},a,e.to.state):a,force:o}),t||d)}else e=O(d,i,!0,s,a);return D(d,i,e),e})}function w(e,t){let n=y(e,t);return n?Promise.reject(n):Promise.resolve()}function T(e){let t=R.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function E(e,t){let n,[r,i,s]=oc(e,t);n=ac(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(ic(r,e,t))});let c=w.bind(null,e,t);return n.push(c),re(n).then(()=>{n=[];for(let r of a.list())n.push(ic(r,e,t));return n.push(c),re(n)}).then(()=>{n=ac(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(ic(r,e,t))});return n.push(c),re(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter)if(Xo(r.beforeEnter))for(let i of r.beforeEnter)n.push(ic(i,e,t));else n.push(ic(r.beforeEnter,e,t));return n.push(c),re(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=ac(s,`beforeRouteEnter`,e,t,T),n.push(c),re(n))).then(()=>{n=[];for(let r of o.list())n.push(ic(r,e,t));return n.push(c),re(n)}).catch(e=>Js(e,Gs.NAVIGATION_CANCELLED)?e:Promise.reject(e))}function D(e,t,n){s.list().forEach(r=>T(()=>r(e,t,n)))}function O(e,t,n,r,a){let o=y(e,t);if(o)return o;let s=t===As,l=Go?history.state:{};n&&(r||s?i.replace(e.fullPath,$({scroll:s&&l&&l.scroll},a)):i.push(e.fullPath,a)),c.value=e,F(e,t,n,s),P()}let k;function A(){k||=i.listen((e,t,n)=>{if(!ne.listening)return;let r=_(e),a=S(r,ne.currentRoute.value);if(a){C($(a,{replace:!0,force:!0}),r).catch(Yo);return}l=r;let o=c.value;Go&&Vs(zs(o.fullPath,n.delta),Ls()),E(r,o).catch(e=>Js(e,Gs.NAVIGATION_ABORTED|Gs.NAVIGATION_CANCELLED)?e:Js(e,Gs.NAVIGATION_GUARD_REDIRECT)?(C($(v(e.to),{force:!0}),r).then(e=>{Js(e,Gs.NAVIGATION_ABORTED|Gs.NAVIGATION_DUPLICATED)&&!n.delta&&n.type===js.pop&&i.go(-1,!1)}).catch(Yo),Promise.reject()):(n.delta&&i.go(-n.delta,!1),te(e,r,o))).then(e=>{e||=O(r,o,!1),e&&(n.delta&&!Js(e,Gs.NAVIGATION_CANCELLED)?i.go(-n.delta,!1):n.type===js.pop&&Js(e,Gs.NAVIGATION_ABORTED|Gs.NAVIGATION_DUPLICATED)&&i.go(-1,!1)),D(r,o,e)}).catch(Yo)})}let j=rc(),M=rc(),ee;function te(e,t,n){P(e);let r=M.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function N(){return ee&&c.value!==As?Promise.resolve():new Promise((e,t)=>{j.add([e,t])})}function P(e){return ee||(ee=!e,A(),j.list().forEach(([t,n])=>e?n(e):t()),j.reset()),e}function F(t,n,r,i){let{scrollBehavior:a}=e;if(!Go||!a)return Promise.resolve();let o=!r&&Hs(zs(t.fullPath,0))||(i||!r)&&history.state&&history.state.scroll||null;return Sn().then(()=>a(t,n,o)).then(e=>e&&Rs(e)).catch(e=>te(e,t,n))}let I=e=>i.go(e),L,R=new Set,ne={currentRoute:c,listening:!0,addRoute:p,removeRoute:m,clearRoutes:t.clearRoutes,hasRoute:g,getRoutes:h,resolve:_,options:e,push:b,replace:x,go:I,back:()=>I(-1),forward:()=>I(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:M.add,isReady:N,install(e){e.component(`RouterLink`,Bc),e.component(`RouterView`,qc),e.config.globalProperties.$router=ne,Object.defineProperty(e.config.globalProperties,`$route`,{enumerable:!0,get:()=>$t(c)}),Go&&!L&&c.value===As&&(L=!0,b(i.location).catch(e=>{}));let t={};for(let e in As)Object.defineProperty(t,e,{get:()=>c.value[e],enumerable:!0});e.provide(ec,ne),e.provide(tc,zt(t)),e.provide(nc,c);let n=e.unmount;R.add(e),e.unmount=function(){R.delete(e),R.size<1&&(l=As,k&&k(),k=null,c.value=As,L=!1,ee=!1),n()}}};function re(e){return e.reduce((e,t)=>e.then(()=>T(t)),Promise.resolve())}return ne}var Yc={class:`menu-top`},Xc={class:`input-column`},Zc={class:`output-column`},Qc={__name:`NavHeader`,setup(e){let t=H(``),n=H(!0),r=()=>{let e=t.value.split(`
`).map(e=>e.trim()).filter(e=>e),n=[];for(let t=0;t<e.length;t+=2)e[t+1]&&n.push({label:e[t],link:e[t+1]});return n},i=Z(()=>{let e=r();if(e.length===0)return`<!-- Chưa có dữ liệu -->`;let t=`<nav class="nav__header">
  <ul class="nav__headerList">
`;return e.forEach((e,r)=>{let i=[];r===0&&i.push(`active`),n.value&&i.push(`txt-vertical`);let a=i.length?` class="${i.join(` `)}"`:``;t+=`      <li><a href="${e.link}"${a}>${e.label}</a></li>\n`}),t+=`  </ul>
</nav>`,t}),a=Z(()=>{let e=n.value,t=` .nav__header {
  .nav__headerList {
    list-style: none;
    display: flex;
    gap: 1rem;
    li {
      position: relative;
      margin: 0 9px;
      a {
        color: #000;
        opacity: 1;
        &:hover,
        &.current {
          color: #c90018;
        }`;return e&&(t+=`
        &.txt-vertical {
          width: 30px;
          height: 200px;
          line-height: 1;
        }`),t+=`
      }
    }
    li + li {
      &::before {
        content: '';
        border-left: 1px solid #000;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 1px;
      }
    }
  }
}`,t}),o=H(`Copy HTML`),s=H(`Copy SCSS`),c=()=>{navigator.clipboard.writeText(i.value).then(()=>{o.value=`Đã copy ✅`,setTimeout(()=>o.value=`Copy HTML`,2e3)})},l=()=>{navigator.clipboard.writeText(a.value).then(()=>{s.value=`Đã copy ✅`,setTimeout(()=>s.value=`Copy SCSS`,2e3)})};return(e,r)=>(G(),K(`div`,Yc,[q(`div`,Xc,[r[3]||=q(`h2`,null,`Nav Header`,-1),U(q(`textarea`,{"onUpdate:modelValue":r[0]||=e=>t.value=e,placeholder:`HOME\r
index.html\r
\r
COURSE\r
course.html\r
\r
`,class:`content-box`},null,512),[[Q,t.value]]),q(`label`,null,[U(q(`input`,{type:`checkbox`,"onUpdate:modelValue":r[1]||=e=>n.value=e},null,512),[[xo,n.value]]),r[2]||=Y(`txt-vertical `,-1)])]),q(`div`,Zc,[r[4]||=q(`h2`,null,`Code HTML`,-1),q(`button`,{onClick:c},B(o.value),1),q(`pre`,null,[q(`code`,{ref:`htmlCode`,class:`language-html`},B(i.value),513)]),r[5]||=q(`h2`,null,`Code SCSS`,-1),q(`button`,{onClick:l},B(s.value),1),q(`pre`,null,[q(`code`,{ref:`scssCode`,class:`language-css`},B(a.value),513)])])]))}},$c={class:`nav-fixed`},el={class:`input-column`},tl={class:`output-column`},nl={__name:`NavFixed`,setup(e){let t=H(``),n=()=>{let e=t.value.split(`
`).map(e=>e.trim()).filter(e=>e),n=[];for(let t=0;t<e.length;t+=2)e[t+1]&&n.push({label:e[t],link:e[t+1]});return n},r=Z(()=>{let e=n();if(e.length===0)return`<!-- Chưa có dữ liệu -->`;let t=`<div id="nav-fixed" class="pc">
`;return t+=`<div class="nav-fixed__ham d__flex jus">
`,t+=`  <div class="col-1">
`,t+=`    <nav class="nav-fixed__header">
`,t+=`      <ul>
`,e.forEach((e,n)=>{let r=[];n===0&&r.push(`active`);let i=r.length?` class="${r.join(` `)}"`:``;t+=`        <li><a href="${e.link}"${i}>${e.label}</a></li>\n`}),t+=`      </ul>
`,t+=`    </nav>
`,t+=`  </div>
`,t+=`  <div class="col-2">
`,t+=`    --TEXT--
`,t+=`  </div>
`,t+=`</div>
`,t+=`</div>`,t}),i=Z(()=>`.nav-fixed__ham {
  .col-1 {
    zzzzz;
  }
  .col-2 {
    zzzz;
  }
}
.nav-fixed__header {
  ul {
    list-style: none;
    display: flex;
    gap: 1rem;
    li {
      position: relative;
      margin: 0 9px;
      a {
        color: #000;
        opacity: 1;
        &:hover,
        &.current {
          color: #c90018;
        }
      }
    }
    li + li {
      &::before {
        content: '';
        border-left: 1px solid #000;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 1px;
      }
    }
  }
}`),a=H(`Copy HTML`),o=H(`Copy SCSS`),s=()=>{navigator.clipboard.writeText(r.value).then(()=>{a.value=`Copy ✅`,setTimeout(()=>a.value=`Copy HTML`,2e3)})},c=()=>{navigator.clipboard.writeText(i.value).then(()=>{o.value=`Copied ✅`,setTimeout(()=>o.value=`Copy SCSS`,2e3)})};return(e,n)=>(G(),K(`div`,$c,[q(`div`,el,[n[1]||=q(`h2`,null,`Nav Fixed`,-1),U(q(`textarea`,{"onUpdate:modelValue":n[0]||=e=>t.value=e,placeholder:`HOME\r
index.html\r
\r
COURSE\r
course.html\r
\r
`,class:`content-box`},null,512),[[Q,t.value]])]),q(`div`,tl,[n[2]||=q(`h2`,null,`Code HTML`,-1),q(`button`,{onClick:s},B(a.value),1),q(`pre`,null,[q(`code`,{ref:`htmlCode`,class:`language-html`},B(r.value),513)]),n[3]||=q(`h2`,null,`Code SCSS`,-1),q(`button`,{onClick:c},B(o.value),1),q(`pre`,null,[q(`code`,{ref:`scssCode`,class:`language-css`},B(i.value),513)])])]))}},rl={class:`nav-footer`},il={class:`input-column`},al={class:`output-column`},ol={__name:`NavFooter`,setup(e){let t=H(``),n=H(!1),r=()=>{let e=t.value.split(`
`).map(e=>e.trim()).filter(e=>e),n=[];for(let t=0;t<e.length;t+=2)e[t+1]&&n.push({label:e[t],link:e[t+1]});return n},i=Z(()=>{let e=r();if(e.length===0)return`<!-- Chưa có dữ liệu -->`;let t=`<div class="nav__footer sp">
`;return t+=`  <nav class="nav__footerList">
`,t+=`    <ul>
`,e.forEach((e,r)=>{let i=[];r===0&&i.push(`active`),n.value&&i.push(`txt-vertical`);let a=i.length?` class="${i.join(` `)}"`:``;t+=`      <li><a href="${e.link}"${a}>${e.label}</a></li>\n`}),t+=`    </ul>
`,t+=`  </nav>
`,t+=`</div>`,t}),a=Z(()=>{let e=n.value,t=`.nav__footer {
  .nav__footerList {
    list-style: none;
    display: flex;
    gap: 1rem;
    li {
      position: relative;
      margin: 0 9px;
      a {
        color: #000;
        opacity: 1;
        &:hover,
        &.current {
          color: #c90018;
        }`;return e&&(t+=`
        &.txt-vertical {
          width: 30px;
          height: 200px;
          line-height: 1;
        }`),t+=`
      }
    }
    li + li {
      &::before {
        content: '';
        border-left: 1px solid #000;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 1px;
      }
    }
  }
}`,t}),o=H(`Copy HTML`),s=H(`Copy SCSS`),c=()=>{navigator.clipboard.writeText(i.value).then(()=>{o.value=`Copy ✅`,setTimeout(()=>o.value=`Copy HTML`,2e3)})},l=()=>{navigator.clipboard.writeText(a.value).then(()=>{s.value=`Copied ✅`,setTimeout(()=>s.value=`Copy SCSS`,2e3)})};return(e,r)=>(G(),K(`div`,rl,[q(`div`,il,[r[3]||=q(`h2`,null,`Nav Footer`,-1),U(q(`textarea`,{"onUpdate:modelValue":r[0]||=e=>t.value=e,placeholder:`HOME\r
index.html\r
\r
COURSE\r
course.html`,class:`content-box`},null,512),[[Q,t.value]]),q(`label`,null,[U(q(`input`,{type:`checkbox`,"onUpdate:modelValue":r[1]||=e=>n.value=e},null,512),[[xo,n.value]]),r[2]||=Y(` txt-vertical `,-1)])]),q(`div`,al,[r[4]||=q(`h2`,null,`Code HTML`,-1),q(`button`,{onClick:c},B(o.value),1),q(`pre`,null,[q(`code`,{ref:`htmlCode`,class:`language-html`},B(i.value),513)]),r[5]||=q(`h2`,null,`Code SCSS`,-1),q(`button`,{onClick:l},B(s.value),1),q(`pre`,null,[q(`code`,{ref:`scssCode`,class:`language-css`},B(a.value),513)])])]))}},sl={class:`menu-smartphone`},cl={class:`input-column`},ll={class:`output-column`},ul={__name:`NavToggle`,setup(e){let t=H(``),n=H(!1),r=()=>{let e=t.value.split(`
`).map(e=>e.trim()).filter(e=>e),n=[];for(let t=0;t<e.length;t+=2)e[t+1]&&n.push({label:e[t],link:e[t+1]});return n},i=Z(()=>{let e=r();if(e.length===0)return`<!-- Chưa có dữ liệu -->`;let t=`<div id="menu_toggle" class="menu_toggle">
`;return t+=`  <div class="inner">
`,t+=`    <ul class="nav__toggle">
`,e.forEach((e,r)=>{let i=[];r===0&&i.push(`active`),n.value&&i.push(`txt-vertical`);let a=i.length?` class="${i.join(` `)}"`:``;t+=`      <li><a href="${e.link}"${a}>${e.label}</a></li>\n`}),t+=`    </ul>
`,t+=`  </div>
`,t+=`</div>`,t}),a=Z(()=>{let e=n.value,t=`.nav__toggle {
  list-style: none;
  li {
    margin: 0 9px;
    a {
      color: #000;
      opacity: 1;
      &:hover,
      &.active {
        color: #c90018;
      }`;return e&&(t+=`
      &.txt-vertical {
        width: 30px;
        height: 200px;
        line-height: 1;
      }`),t+=`
    }
  }
}`,t}),o=H(`Copy HTML`),s=H(`Copy SCSS`),c=()=>{navigator.clipboard.writeText(i.value).then(()=>{o.value=`Copy ✅`,setTimeout(()=>o.value=`Copy HTML`,2e3)})},l=()=>{navigator.clipboard.writeText(a.value).then(()=>{s.value=`Copied ✅`,setTimeout(()=>s.value=`Copy SCSS`,2e3)})};return(e,r)=>(G(),K(`div`,sl,[q(`div`,cl,[r[3]||=q(`h2`,null,`Menu Smartphone`,-1),U(q(`textarea`,{"onUpdate:modelValue":r[0]||=e=>t.value=e,placeholder:`HOME\r
index.html\r
\r
COURSE\r
course.html`,class:`content-box`},null,512),[[Q,t.value]]),q(`label`,null,[U(q(`input`,{type:`checkbox`,"onUpdate:modelValue":r[1]||=e=>n.value=e},null,512),[[xo,n.value]]),r[2]||=Y(` txt-vertical `,-1)])]),q(`div`,ll,[r[4]||=q(`h2`,null,`Code HTML`,-1),q(`button`,{onClick:c},B(o.value),1),q(`pre`,null,[q(`code`,{ref:`htmlCode`,class:`language-html`},B(i.value),513)]),r[5]||=q(`h2`,null,`Code SCSS`,-1),q(`button`,{onClick:l},B(s.value),1),q(`pre`,null,[q(`code`,{ref:`scssCode`,class:`language-css`},B(a.value),513)])])]))}},dl={__name:`Menu`,setup(e){return(e,t)=>(G(),K(W,null,[J(Qc),J(nl),J(ol),J(ul)],64))}},fl={class:`layout-container`},pl={class:`layout-row layout-blue`},ml={class:`col col-input`},hl={class:`input-group`},gl={class:`col col-preview`},_l={class:`preview-wrapper`},vl={class:`tel__contact`},yl={class:`tel__num`},bl={href:`#`},xl={class:`tel__des`},Sl={class:`col col-actions`},Cl={class:`btn-stack`},wl={class:`mini-code`},Tl={class:`layout-row layout-green`},El={class:`col-code`},Dl={class:`code-box`},Ol={class:`code-header`},kl={class:`code-box`},Al={class:`code-header`},jl={class:`layout-row row-orange`},Ml={class:`col-code`},Nl={class:`code-box`},Pl={class:`code-header`},Fl={class:`code-box`},Il={class:`code-header`},Ll={class:`layout-row`},Rl={class:`column column-code`},zl={class:`column-header`},Bl={class:`column column-code`},Vl={class:`column-header`},Hl={class:`layout-row`},Ul={class:`column column-code`},Wl={class:`column-header`},Gl={class:`column column-code`},Kl={class:`column-header`},ql={class:`layout-row`},Jl={class:`column column-code`},Yl={class:`column-header`},Xl={class:`column column-code`},Zl={class:`column-header`},Ql={class:`layout-row`},$l={class:`column column-code`},eu={class:`column-header`},tu={class:`column column-code`},nu={class:`column-header`},ru={class:`layout-row`},iu={class:`column column-code`},au={class:`column-header`},ou={class:`column column-code`},su={class:`column-header`},cu=`.tel__contact {
	line-height: 1;
	dt {
		font-size: 12px;
		margin-bottom: 0;
	}
	.tel__num {
		span {
			font-size: 25px;
			letter-spacing: 0.12em;
			position: relative;
			display: inline-block;
			font-weight: 700;
			&::after {
				content: "";
				background: url("../img/shared/icon_tel.png") no-repeat center;
				background-size: 100% auto;
				width: 21px;
				height: 27px;
				position: absolute;
				top: 60%;
				transform: translateY(-50%);
				left: -29px;
			}
		}
	}
	.tel__des {
		font-size: 13px;
	}
}
.note {
	font-size: 13px;
	line-height: 1;
}
@media screen and (min-width: 768px) {
	.tel__contact {
		dt {
			font-size: 14px;
			margin-bottom: 0;
		}
		.tel__num {
			span {
				font-size: 30px;
				&::after {
					width: 21px;
					height: 27px;
					top: 60%;
					left: -29px;
				}
			}
		}
		.tel__des {
			font-size: 13px;
		}
	}
}`,lu=`<p class="btn-copy">
  <a class="copy" data-copy="" data-replace-text="コピーしました" data-replace-image="" onClick="gtag('event','copy_url');">
    <span>URLをコピーして共有</span>
  </a>
</p>`,uu=`.btn-copy {
    span {
        position: relative;
        &::after {
            content: "";
            background: url("../img/shared/icon_url.png") no-repeat center;
            background-size: 100% auto;
            width: 15px;
            height: 15px;
            position: absolute;
            top: 5px;
            right: -20px;
        }
    }
}`,du=`<p class="cookie"><a href="https://www.foodconnection.jp/cookie/cookie_share.html" target="_blank" rel="nofollow">Cookie情報等の取り扱いについて</a></p>`,fu=`.cookie {
    text-align: right;
    padding-top: 14px;
    a {
        display: inline-block;
        background: url("../img/shared/icon-cookie.png") no-repeat center right/12px auto;
        padding-right: 27px;
        &:hover {
            text-decoration-line: underline;
            text-underline-offset: 4px;
        }
    }
}`,pu=Lo({__name:`Common`,setup(e){let t=H(``),n=H(``),r=H(``),i=H(!1),a=H(!1),o=Z(()=>{let e=t.value.trim()?`  <dt>${t.value.trim()}</dt>\n`:``,i=``;n.value.trim()&&(i=`  <dd class="tel__num"><a class="telhref" onClick="gtag('event','header_phone',{event_category:'Phone Call',transport_type:'beacon'});" href="tel:${n.value.replace(/-/g,``)}">${n.value.trim()}</a></dd>\n`);let a=r.value.trim()?`  <dd class="tel__des">${r.value.trim()}</dd>\n`:``;return!e&&!i&&!a?`<!-- No content to generate -->`:`<dl class="tel__contact">\n${e}${i}${a}</dl>`}),s=(e,t)=>{navigator.clipboard.writeText(e).then(()=>{t===`html`&&(i.value=!0,setTimeout(()=>i.value=!1,1500)),t===`scss`&&(a.value=!0,setTimeout(()=>a.value=!1,1500)),t===`html2`&&(c.value=!0,setTimeout(()=>c.value=!1,1500)),t===`scss2`&&(l.value=!0,setTimeout(()=>l.value=!1,1500)),t===`html3`&&(u.value=!0,setTimeout(()=>u.value=!1,1500)),t===`scss3`&&(d.value=!0,setTimeout(()=>d.value=!1,1500)),t===`html4`&&(htmlCopied4.value=!0,setTimeout(()=>htmlCopied4.value=!1,1500)),t===`scss4`&&(scssCopied4.value=!0,setTimeout(()=>scssCopied4.value=!1,1500))})},c=H(!1),l=H(!1),u=H(!1),d=H(!1),f=e=>{let t=e.currentTarget,n=t.closest(`.column`).querySelector(`.code-content code`);if(n){let e=n.innerText;navigator.clipboard.writeText(e).then(()=>{let e=t.innerText;t.innerText=`Copied!`,setTimeout(()=>{t.innerText=e},2e3)}).catch(e=>{console.error(`Lỗi khi copy:`,e)})}};return(e,p)=>(G(),K(`div`,fl,[q(`div`,pl,[q(`div`,ml,[p[19]||=q(`span`,{class:`badge`},`LAYOUT #1`,-1),q(`div`,hl,[U(q(`input`,{"onUpdate:modelValue":p[0]||=e=>t.value=e,type:`text`,placeholder:`Title`},null,512),[[Q,t.value]]),U(q(`input`,{"onUpdate:modelValue":p[1]||=e=>n.value=e,type:`text`,placeholder:`Number`},null,512),[[Q,n.value]]),U(q(`textarea`,{"onUpdate:modelValue":p[2]||=e=>r.value=e,placeholder:`Description`},null,512),[[Q,r.value]])])]),q(`div`,gl,[q(`div`,_l,[q(`dl`,vl,[q(`dt`,null,B(t.value),1),q(`dd`,yl,[q(`a`,bl,B(n.value),1)]),q(`dd`,xl,B(r.value),1)])])]),q(`div`,Sl,[q(`div`,Cl,[q(`button`,{onClick:p[3]||=e=>s(o.value,`html`),class:z({"btn-done":i.value})},B(i.value?`✅ HTML`:`Copy HTML`),3),q(`button`,{onClick:p[4]||=e=>s(cu,`scss`),class:z({"btn-done":a.value})},B(a.value?`✅ SCSS`:`Copy SCSS`),3)]),q(`pre`,wl,[q(`code`,null,B(o.value),1)])])]),q(`div`,Tl,[p[22]||=q(`div`,{class:`col-input`},[q(`div`,{class:`layout-label`},`LAYOUT #2: URL COPY BUTTON`)],-1),q(`div`,El,[q(`div`,Dl,[q(`div`,Ol,[p[20]||=q(`span`,null,`HTML`,-1),q(`button`,{onClick:p[5]||=e=>s(lu,`html2`),class:z({active:c.value})},B(c.value?`Copied!`:`Copy`),3)]),q(`pre`,null,[q(`code`,null,B(lu))])]),q(`div`,kl,[q(`div`,Al,[p[21]||=q(`span`,null,`SCSS`,-1),q(`button`,{onClick:p[6]||=e=>s(uu,`scss2`),class:z({active:l.value})},B(l.value?`Copied!`:`Copy`),3)]),q(`pre`,null,[q(`code`,null,B(uu))])])])]),q(`div`,jl,[p[25]||=q(`div`,{class:`col-info`},[q(`div`,{class:`layout-label`},`LAYOUT #3: COOKIE POLICY`),q(`p`,{class:`info-text`},`Cookie情報の取り扱いページへの外部リンク。共通パーツとして使用。`)],-1),q(`div`,Ml,[q(`div`,Nl,[q(`div`,Pl,[p[23]||=q(`span`,null,`HTML`,-1),q(`button`,{onClick:p[7]||=e=>s(du,`html3`),class:z({active:u.value})},B(u.value?`Copied!`:`Copy`),3)]),q(`pre`,null,[q(`code`,null,B(du))])]),q(`div`,Fl,[q(`div`,Il,[p[24]||=q(`span`,null,`SCSS`,-1),q(`button`,{onClick:p[8]||=e=>s(fu,`scss3`),class:z({active:d.value})},B(d.value?`Copied!`:`Copy`),3)]),q(`pre`,null,[q(`code`,null,B(fu))])])])]),p[51]||=na(`<div class="layout-row row-orange" data-v-fdde712a><div class="col-info" data-v-fdde712a><div class="layout-label" data-v-fdde712a>BLOG FCJ</div><pre data-v-fdde712a><code data-v-fdde712a>  
https://e-connection.info/admin/
fcv_tienttt
kuchuot1210
</code></pre></div></div><div class="layout-row row-orange" data-v-fdde712a><div class="col-info" data-v-fdde712a><div class="layout-label" data-v-fdde712a>BLOG FCJ</div><pre data-v-fdde712a><code data-v-fdde712a>  
https://e-connection.info/admin/
fcv_tienttt
kuchuot1210

http://fcv.f-concierge.biz/GiangHH/menu_list/
fcv
fcv2014

user: outsourcing
pass: zxTpBdB7wV2r

ID: bz78wx
PW: xQu$4g0*Wd@8%th2YtHFmjAu
</code></pre></div></div><div class="layout-row row-orange" data-v-fdde712a><div class="col-info" data-v-fdde712a><div class="layout-label" data-v-fdde712a>Mini Code</div><pre data-v-fdde712a><code data-v-fdde712a>  
Text Underline
------------
text-decoration-line: underline;
text-underline-offset: 6px;

text-decoration: underline;
text-underline-offset: -5px;
text-decoration-thickness: 14px;
-webkit-text-decoration-color: #d92329;
text-decoration-color: #d92329;
------------
</code></pre></div></div>`,3),q(`div`,Ll,[p[30]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Button 01`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/01-Cg20sCrB.jpg`,alt:`Hình ảnh preview`})])],-1),q(`div`,Rl,[q(`div`,zl,[p[26]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:p[9]||=e=>f(e)},`Copy`)]),p[27]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<p class="bnr__web"><a class="hvr-radial" href="###"><span>WEB予約はこちら</span></a></p>`)],-1)]),q(`div`,Bl,[q(`div`,Vl,[p[28]||=q(`span`,null,`SCSS`,-1),q(`button`,{class:`copy-button`,onClick:p[10]||=e=>f(e)},`Copy`)]),p[29]||=q(`pre`,{class:`code-content`},[q(`code`,null,`.bnr__web {
  a {
    display: block;
    line-height: 1;
    font-size: 18px;
    overflow: hidden;
    border-radius: 42px;
    border: 1px solid #fff;
    padding: 30px 0;
    span {
      position: relative;
      padding-left: 28px;
      &::before {
        content: "";
        background: url("../img/lunch/icon_web.png") no-repeat center;
        background-size: 100% auto;
        width: 25px;
        height: 23px;
        position: absolute;
        top: 50%;
        left: -27px;
        transform: translateY(-50%);
        transition: all .4s ease;
      }
    }
    &:hover {
      span {
        color: #000;
        &::before {
          filter: invert(1);
        }
      }
    }
  }
}`)],-1)])]),q(`div`,Hl,[p[35]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Button 02`),q(`div`,{class:`image-container`},[q(`img`,{src:`data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCABBAOkDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5coooqCwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKK6XwP4LbxnfXEP2n7JFCgZpQgc5JwBt3Dtnn2969Vk/ZT1PUrfXx4fubjVLixntjY7o4dt/BKB5hzFLIsbxZDMpY/Lk/KVxVcr0JujwWiu9+Nnwz/4VT46uNGhluLmwMazWl1ciMPNGcjfhHbA3K2A21sYyorP8VfDi98K+EfCviSTUNPv9N8RRTPa/ZHk8yJonCSJIropBDHGV3KcHDGoUk1dFtNOzOSoorZ8G+F7vxp4q0rQ7GC5ubm/uEgWO0hEsuCfmZVLKDgZPLKOOSBzVxi5NJEtqKuzGorf8feFY/A/jPWNBi1Wz1yPT7hoF1DT33QzY7qf0PXBB5PWpv+EA1OTwFB4ugMNzpkmpHSnjiLGaKfy/MUMpUAhlyQVJ+6c44zCkpR5lsNrlfK9zmqK7b/hUur3Hw6tPGWnz2+r2M11NaS2djHO9zatFGJJGlUxBQgRlJZWYDcM965XSNLm1vU7awt3t457h9iNdXCQRgnpukchVHuxAqrPm5eounN0KdFela9+zj8RfDPhW88S6l4baDQ7TBlvVu7eRBkgDG2Qluo+6D1rh9D8N6r4nuJrfSNPuNTuIYWuHhtYzI4jXG5to5IGcnHQZPQGl1sPzM2ivXvFn7M/ivRdJs9a0u0utU0GXRU1q41C6tvsMdmp3ZhkaRthlG3IRXZiGXA5xXkNGza6oN0pLZ/8ADhRXp3g/4A+I/GvgHWPE9pDNZw6bbyX2L+0lhgu7dBlmguCvlu4Ib5CR04JPFeY03o+V7gtVzLYKKKKQE8Nq86llKgZxzT/7Pk/vL+Z/wqfT/wDUt/vf0FWuWwAMk9AOa+Ex2cYqhiZ0oNWT7H0uHwFCpSjOW7M7+z5P7y/mf8KRrGRFLErgDPU1tX+n3WlXT217bTWdyn3oZ4yjr9QRkVUn/wBTJ/un+Vc1PO8ZKpGMmtWuhrLLsOotq/3mPRRRX6IfKhRRRQAUUUUAFFFFAHp/wH0kXmqeJtRkuUtrfR9Gk1CYurHcizQoQMAnPz5/CvofQ9M06x/ai1JL/UvDt1q5srl2886s14qtpTHAJ3RFdpydzM2M452gfJfg34ga/wDD6bU5vD2oy6Xc6hZtYzXEB2yiIujkI3VTlF+YYPWrsfxY8Ur46n8ZS6mbnxHNFJDJezRIxZXgMByuNufLOOnvTk7qy/la+bv+G34hHR38/wANP+CWfitJo9xqml3Gj6h4fvEaxjjnh8O2F1aQwyJlcMLhQzsRjMg+91POSdb4oST/APCsfhHCQ32RdGvHQ4+UyNqNyHwcdcLHn8PWvMa9A8E/Hzx/8OtDOj+HvEtxp+neY0qQeXHJ5TsPmaMupMZPfYR60acri+9/z0/H8BqVtLdLfl/kYHinwLq3gu00qTWYlsbrUYmuI9PlytzFFkBJJEI+QPyVzyQucAFSfRfgfNaa74Z1/wAHaRqUfhnx3rbrFZ6pcMFjvrfbhtOEvW3aRsHd0kwEYgHnyTVtWvte1K41DUry41C/uHMk11dStJLIx6szMSSfc1WjkeGRXRmR1O5WU4II6EGhWaals/6/ro+1tCdmmt1/X9du99S1rGkXvh/VbvTNStZbK/tJWgnt5l2vG6nDKR6givfLfwlfXH7OXw9u9Gu7qC/udcmTTobOYRNNq8lwqIzOSNojgtxg5GGmU5xmvEfGXjLWPiB4iute1+9OoavdBPPumjRDJsRUUkKAM7VAzjJxk5NOt/G2u2fh+30ODVLiHS7a/GqQQRtt8q6ChRKjD5lbAHQ9geopRukrvXT81f8A4HnYJb3Xn+T/AK9Ln1T4qtPip44/Z4kGneNY/F13bazdrqMPhu/Mfm2v2WMvG8YWP7SVIZiED8PnkE4+Yfh74FufiJrV1pNjKRqC2Nxd21skZkkupIoy4hRQQSzBTjGTx0PSpfEPxZ8a+LLmxuNY8V6xqM9iGFrJcXsjNDuGGKnPBYcE9T3zXM2d5caddw3VpPJa3MLiSKaFyjowOQysOQR6ikl70m9n+Glr/rb77jbfLGK6f53/AOBc6rULHx14+1Aw3Gn63rVzp8flC1jtJXFnGozsWNVxEoBB2gADPSsHw3eXtjr1hLp+pvo155yrHqCTtCYCTjfvXlQAeSO2a6a7+OnxJ1C0ktbr4heKrm2kXY8M2tXLIy+hUvgiuHqovlldikrqyPpT41+KfA/jb4xvpqP4l+I5MkOmQXNhqixQgKqRAWqtFKZXO3cZCQrsx+UjDHxX4qeDYPh78R/Efhq1vRqNvpd7JbR3Ixl1U4Gccbh0OO4NWtD+MXi3wvpTWGh6nFoaNEIXudLsre1u3T0a4jjWVvfLnPeuNd2kZmZizMclmOST61Ntvn89vy19bldLen4f1+B778WNU+HFnpfgeRrqXxlqlr4b0+1FhplyLeztMRl5BcS7S8khlkf92uwqAMtn5Rw3xn+H9l4HufDFzYW15pkWvaPHqp0rUZRJPZlpJE2Fgq5VggdSVB2uM5xk4PhD4ka94DUnQ5bKzn3mRbttNtpbmNiAPkmeNpE6fwsO/qaxdb13UvE2qXGpavqF1qmo3B3TXd5M0sshxjLOxJPAHWqlq211bf330+97+RMLRVuyS+62v3LbzKNFFFIZo6f/AKlv97+gro9F1+z0q1aG48O6Zq7s5cT3r3IcDAG0eXMgxwTyM8nmuc0//Ut/vf0FWq/Ksyk442q13PtcIr4eF+x6fN8VPDt94PtrO+8D6dd61aSSR2krT3Qggt22sFObgs5DGXCkhV3ZGckV5bP/AKmT/dP8qfTJ/wDUyf7p/lXLTqSqVYc3ddDaUFCEreZj0UUV+vnwgUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQA5ZHQYVmUexp3nyf89G/76NR0Vk6NOTu4r7i1UmtEyTz5P8Ano3/AH0aQzSEYLsR9TTKKXsaX8q+4ftJ/wAzCiiitjMKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//Z`,alt:`Hình ảnh preview`})])],-1),q(`div`,Ul,[q(`div`,Wl,[p[31]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:p[11]||=e=>f(e)},`Copy`)]),p[32]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<p class="bnr__shared style-4"><a href="####">詳しくはこちら</a></p>`)],-1)]),q(`div`,Gl,[q(`div`,Kl,[p[33]||=q(`span`,null,`SCSS`,-1),q(`button`,{class:`copy-button`,onClick:p[12]||=e=>f(e)},`Copy`)]),p[34]||=q(`pre`,{class:`code-content`},[q(`code`,null,`.bnr__shared.style-4 {
  position: relative;
  a {
    display: block;
    position: relative;
    line-height: 38px;
    color: #fff;
    font-size: 15px;
    padding-right: 55px;
    text-align: right;
    transition: all .4s ease;
    &::after {
      content: "";
      background: url("../img/dinner/course_bnr_icon.jpg") no-repeat center;
      width: 35px;
      height: 35px;
      background-size: 100% auto;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 0;
    }
  }
  @media screen and (min-width: 768px) { 
    a {
      line-height: 42px;
      font-size: 16px;
      padding-right: 62px;
      &::after {
        width: 42px;
        height: 42px;
      }
      &:hover {
        opacity: .5;
      }
    }
  }
  }`)],-1)])]),q(`div`,ql,[p[40]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Button 03`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/03-D1K6cF26.jpg`,alt:`Hình ảnh preview`})])],-1),q(`div`,Jl,[q(`div`,Yl,[p[36]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:p[13]||=e=>f(e)},`Copy`)]),p[37]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<div class="bnr__shape style-3 mask376">
                <p class="bnr__name">店内のご案内</p>
                <p class="bnr__img"><img src="shared/img/lunch/bnr376.png" width="376" height="93" alt="店内のご案内"></p>
                <a href="####">店内のご案内</a> </div>`)],-1)]),q(`div`,Xl,[q(`div`,Zl,[p[38]||=q(`span`,null,`SCSS`,-1),q(`button`,{class:`copy-button`,onClick:p[14]||=e=>f(e)},`Copy`)]),p[39]||=q(`pre`,{class:`code-content`},[q(`code`,null,`.bnr__shape {
  position: relative;
  z-index: 2;
  height: 73px;
  display: -webkit-flex;
  display: -moz-flex;
  display: -ms-flex;
  display: -o-flex;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  cursor: pointer;
  &::before {
    content: "";
    position: absolute;
    top: 9px;
    left: 9px;
    right: 9px;
    bottom: 9px;
    border: 1px solid #986b1e;
    z-index: 2;
  }
  &::after {
    content: "";
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: #986b1e;
    border-radius: 100%;
    -webkit-transform: scale(0);
    transform: scale(0);
    -webkit-transition-property: transform;
    transition-property: transform;
    -webkit-transition-duration: 0.3s;
    transition-duration: 0.3s;
    -webkit-transition-timing-function: ease-out;
    transition-timing-function: ease-out;		
  }
  a {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 2;
    font-size: 0;
    &::after {
      content: "";
      background: url("../img/lunch/arrow01.png") no-repeat center;
      background-size: 100% auto;
      width: 25px;
      height: 5px;
      position: absolute;
      top: 50%;
      right: 38px;
      margin-top: -2px;
    }
  }
  .bnr__name {
    font-size: 18px;
    color: #000;
    position: relative;
    z-index: 2;
    line-height: 1;
    font-weight: 500;
  }
  .bnr__img {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    img {
      width: 100%;
      height: 100%;
    }
  }
  }

  .bnr__shape.__white {
  .bnr__name {
    color: #fff;
  }
  a {
  &::after {
    filter: invert(1);	
  }
  }
  }
  .mask376{
    mask-image: url("../img/lunch/mask235.png");
    mask-repeat: no-repeat;
    mask-size: 100% 100%;
  }
  @media screen and (min-width: 768px) {
  .mask376 {
    mask-image: url("../img/lunch/mask376.png");
    mask-repeat: no-repeat;
    mask-size: 100% 100%;
    height: 93px;
    width: 376px;
  }
  }
`)],-1)])]),q(`div`,Ql,[p[45]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Button 04`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/04-Dz_Iyy9f.jpg`,alt:`Hình ảnh preview`})])],-1),q(`div`,$l,[q(`div`,eu,[p[41]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:p[15]||=e=>f(e)},`Copy`)]),p[42]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<p class="bnr__shared style-2"><a href="####">お持ち帰りについて</a></p>`)],-1)]),q(`div`,tu,[q(`div`,nu,[p[43]||=q(`span`,null,`SCSS`,-1),q(`button`,{class:`copy-button`,onClick:p[16]||=e=>f(e)},`Copy`)]),p[44]||=q(`pre`,{class:`code-content`},[q(`code`,null,`.bnr__shared.style-2 {
position: relative;
width: 85%;
margin-left: auto;
margin-right: auto;
max-width: 370px;
a {
  font-size: 18px;
  letter-spacing: 0.1em;
  position: relative;
  padding: 10px 0 20px 0;
  display: block;
  text-align: center;
  line-height: 1;
  &::before {
    content: "";
    background: url("../img/shared/line.jpg") repeat-x center;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 1px;
  }
  &::after {
    content: "";
    background: url(../img/shared/arow03.png) no-repeat center;
    background-size: 100% auto;
    width: 44px;
    height: 44px;
    position: absolute;
    right: -21px;
    bottom: -19px;
    transition: all 0.4s ease;
  }
}
}
@media screen and (min-width: 768px) {
.bnr__shared.style-2 {
  a {
    font-size: 22px;
    padding: 10px 24px 32px 0;
    &::after {
      width: 52px;
      height: 52px;
      right: -21px;
      bottom: -22px;
    }
    &:hover {
      &::after {
        right: -35px;
      }
    }
  }
}
}`)],-1)])]),q(`div`,ru,[p[50]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Button 05`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/05-CQYdkyle.jpg`,alt:`Hình ảnh preview`})])],-1),q(`div`,iu,[q(`div`,au,[p[46]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:p[17]||=e=>f(e)},`Copy`)]),p[47]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<p class="bnr__shared style-1"><a href="####">逸品と日本酒</a></p>`)],-1)]),q(`div`,ou,[q(`div`,su,[p[48]||=q(`span`,null,`SCSS`,-1),q(`button`,{class:`copy-button`,onClick:p[18]||=e=>f(e)},`Copy`)]),p[49]||=q(`pre`,{class:`code-content`},[q(`code`,null,`.bnr__shared.style-1 {
max-width: 370px;
width: 85%;
margin-left: auto;
margin-right: auto;
a {
  display: block;
  line-height: 1;
  color: #162043;
  position: relative;
  font-size: 18px;
  border: 1px solid #162043;
  border-left-width: 6px;
  text-align: center;
  padding: 18px 0;
  &::after {
    content: "";
    background: url("../img/shared/icon_arrow.png") no-repeat center;
    background-size: 100% auto;
    width: 14px;
    height: 14px;
    position: absolute;
    top: 50%;
    margin-top: -7px;
    right: 30px;
    transition: all 0.4s ease;
  }
}
}
@media screen and (min-width: 768px) {
.bnr__shared.style-1 {
  width: 370px;
  width: 100%;
  margin-left: 0;
  margin-right: 0;
  a {
    font-size: 22px;
    border-left-width: 6px;
    padding: 28px 0;
    &::after {
      width: 14px;
      height: 14px;
      top: 50%;
      margin-top: -7px;
      right: 30px;
    }
    &:hover {
      text-decoration: none;
      &::after {
        right: 20px;
      }
    }
  }
}
}`)],-1)])])]))}},[[`__scopeId`,`data-v-fdde712a`]]),mu=[`data-tag`],hu={class:`header-left`},gu={class:`tag-badge`},_u={class:`element-content`},vu={key:0,class:`static-text-preview`},yu={key:2,class:`empty-text`},bu=Lo({__name:`DroppedNode`,props:{node:Object,index:Number,depth:{type:Number,default:0},parentNode:Object},emits:[`drop-item`,`delete`,`move-node`],setup(e,{emit:t}){let n=e,r=t,i=H(!1),a=e=>{let t=[`#341f97`,`#10ac84`,`#ff9f43`,`#ee5253`,`#0abde3`];return t[e%t.length]},o=e=>{let t=[`#ffffff`,`rgba(16, 172, 132, 0.05)`,`rgba(255, 159, 67, 0.05)`,`rgba(238, 82, 83, 0.05)`,`rgba(10, 190, 227, 0.05)`];return t[e%t.length]},s=e=>{let t=[`#341f97`,`#10ac84`,`#ff9f43`,`#ee5253`,`#0abde3`];return t[e%t.length]},c=e=>{e.dataTransfer.setData(`text/plain`,n.node.id),e.dataTransfer.effectAllowed=`move`},l=e=>{e.preventDefault()},u=e=>{e.preventDefault();let t=e.dataTransfer.getData(`text/plain`);t&&t!==n.node.id?r(`move-node`,{draggedId:t,targetId:n.node.id,parentNode:n.parentNode}):r(`drop-item`,n.node)},d=e=>{r(`move-node`,e)};return(t,n)=>{let r=Sr(`DroppedNode`,!0);return G(),K(`div`,{class:`dropped-element`,"data-tag":e.node.tag,draggable:`true`,onDragstart:Ao(c,[`stop`]),onDragover:Ao(l,[`prevent`]),onDrop:Ao(u,[`stop`]),style:de({backgroundColor:o(e.depth),borderColor:s(e.depth),transform:i.value?`scale(0.98)`:`none`})},[q(`div`,{class:`element-header`,style:de({backgroundColor:a(e.depth)})},[q(`div`,hu,[n[7]||=q(`span`,{class:`drag-handle`},`☰`,-1),q(`span`,gu,B(e.node.tag),1),e.depth===0?U((G(),K(`input`,{key:0,type:`text`,"onUpdate:modelValue":n[0]||=t=>e.node.idName=t,placeholder:`id (e.g. sec-hero)...`,class:`id-input`,onClick:n[1]||=Ao(()=>{},[`stop`])},null,512)),[[Q,e.node.idName]]):X(``,!0),U(q(`input`,{type:`text`,"onUpdate:modelValue":n[2]||=t=>e.node.className=t,placeholder:`class name...`,class:`class-input`,onClick:n[3]||=Ao(()=>{},[`stop`])},null,512),[[Q,e.node.className]])]),q(`button`,{class:`btn-delete`,onClick:n[4]||=Ao(n=>t.$emit(`delete`,e.node.id),[`stop`])},`✕`)],4),q(`div`,_u,[e.node.isTextNode?(G(),K(`span`,vu,B(e.node.textContent),1)):e.node.children&&e.node.children.length>0?(G(!0),K(W,{key:1},Er(e.node.children,(i,a)=>(G(),Ji(r,{key:i.id,node:i,index:a,depth:e.depth+1,"parent-node":e.node,onDropItem:n[5]||=e=>t.$emit(`drop-item`,e),onDelete:n[6]||=e=>t.$emit(`delete`,e),onMoveNode:d},null,8,[`node`,`index`,`depth`,`parent-node`]))),128)):(G(),K(`span`,yu,`<`+B(e.node.tag)+`> trống`,1))])],44,mu)}}},[[`__scopeId`,`data-v-29703d3c`]]),xu={class:`table-grid-picker`},Su={class:`grid-title`},Cu=[`onMouseover`,`onClick`],wu=Lo({__name:`TableGrid`,emits:[`create-table`],setup(e,{emit:t}){let n=t,r=H(0),i=H(0),a=(e,t)=>{r.value=e,i.value=t},o=()=>{r.value=0,i.value=0},s=(e,t)=>{n(`create-table`,{rows:e,cols:t}),o()};return(e,t)=>(G(),K(`div`,xu,[q(`p`,Su,`Chọn kích thước Table (`+B(r.value)+`x`+B(i.value)+`):`,1),q(`div`,{class:`grid-container`,onMouseleave:o},[(G(),K(W,null,Er(8,e=>q(`div`,{key:`r`+e,class:`grid-row`},[(G(),K(W,null,Er(8,t=>q(`div`,{key:`c`+t,class:z([`grid-cell`,{"is-active":e<=r.value&&t<=i.value}]),onMouseover:n=>a(e,t),onClick:n=>s(e,t)},null,42,Cu)),64))])),64))],32)]))}},[[`__scopeId`,`data-v-84a0bddd`]]);const Tu={Parallax:{tag:`div`,className:`bg-parallax`,idName:``,children:[{id:`pl_1`,tag:`div`,className:`img-parallax`,children:[],isTextNode:!0,textContent:`PARALLAX`}]},Photo:{tag:`div`,className:`ob-img`,idName:``,children:[{id:`pt_1`,tag:`img`,className:``,children:[],forceAttr:`alt="" width="" height=""`}]},SliderScroll:{tag:`div`,className:`scrolling`,idName:``,css:`.scrolling { overflow: hidden; }`,js:`<script src="shared/js/infiniteslidev2.js"><\/script>
<script>
$(function(){
	$('.sliderInfinity').infiniteslide({
		'speed': 80, 
		'direction': 'left', 
		'pauseonhover': false,
	  'clone': 4
	});
});
<\/script>`,children:[{id:`ss_1`,tag:`ul`,className:`sliderInfinity`,children:[{id:`ss_c1`,tag:`li`,children:[],isTextNode:!0,textContent:`ITEM__1`},{id:`ss_c2`,tag:`li`,children:[],isTextNode:!0,textContent:`ITEM__2`},{id:`ss_c3`,tag:`li`,children:[],isTextNode:!0,textContent:`ITEM__3`},{id:`ss_c4`,tag:`li`,children:[],isTextNode:!0,textContent:`ITEM__4`}]}]},Slick:{tag:`div`,className:`slider__s`,idName:``,js:`<script>
$(document).ready(function() {
	$('.sec__Slick01').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		arrows: false,
		dots: false,
		infinite: true,
		autoplay: true,
		autoplaySpeed: 3500,
		speed: 1500,
		fade: true,
		pauseOnHover: false,
		pauseOnFocus: false,
	});
	$(window).on('load resize orientationchange', function() {
		$('.sec__Slick01').slick('resize');
	});
});

$('.sec__Slick01').on('touchstart', function() {
	$(this).slick('slickPlay');
});
<\/script>`,children:[{id:`sk_1`,tag:`div`,className:`sec__Slick01`,children:[{id:`sk_c1`,tag:`div`,children:[],isTextNode:!0,textContent:`CONTENT__1`},{id:`sk_c2`,tag:`div`,children:[],isTextNode:!0,textContent:`CONTENT__2`}]}]},SlickThumb:{tag:`fragment-container`,isFragment:!0,js:`<script>
$(document).ready(function() {
  $('.sec__Slick01').slick({
	slidesToShow: 1,
	slidesToScroll: 1,
	arrows: false,
	fade: true,
	autoplay: true,
	infinite: true,
	pauseOnHover: false,
	pauseOnFocus: false,
	asNavFor: '.sec__Slick02'
});

$('.sec__Slick02').slick({
		autoplay: true,
		slidesToShow: 6,
		slidesToScroll: 1,
		dots: false,
		arrows: false,
		fade: true,
		infinite: true,
		focusOnSelect: true,
		pauseOnHover: false,
		pauseOnFocus: false,
		asNavFor: '.sec__Slick01',
		adaptiveHeight: true
	});
<\/script>`,css:`.slick-track {
	transform: translate3d(0, 0, 0) !important;
	display: -webkit-flex;
	display: -moz-flex;
	display: -ms-flex;
	display: -o-flex;
	display: flex;
	flex-wrap: wrap;
	width: 103% !important;
}
.slick-slide {
	position: relative;
	left: 0 !important;
	opacity: 1 !important;
	top: auto !important;
	width: 30.7% !important;
	margin-right: 2.5%;
	margin-top: 1%;
	cursor: pointer;
}`,children:[{id:`skt_h1`,tag:`div`,className:`slider__s`,children:[{id:`skt_h2`,tag:`div`,className:`sec__Slick01`,children:[{id:`skt_c1`,tag:`div`,children:[],isTextNode:!0,textContent:`CONTENT`},{id:`skt_c2`,tag:`div`,children:[],isTextNode:!0,textContent:`CONTENT`}]}]},{id:`skt_h3`,tag:`div`,className:`slider__thumb`,children:[{id:`skt_h4`,tag:`div`,className:`sec__Slick02`,children:[{id:`skt_c3`,tag:`div`,children:[],isTextNode:!0,textContent:`CONTENT`},{id:`skt_c4`,tag:`div`,children:[],isTextNode:!0,textContent:`CONTENT`}]}]}]},Button:{tag:`p`,className:`bnr__shared`,idName:``,children:[{id:`btn_1`,tag:`a`,className:`style-1`,forceAttr:`href="#"`,children:[],isTextNode:!0,textContent:`LINK`}]},Popup:{tag:`p`,className:`bnr__shared`,idName:``,children:[{id:`pop_1`,tag:`a`,className:`bnr__popup unsmooth`,forceAttr:`href="#namePOPUP" data-remodal-target="namePOPUP"`,children:[{id:`pop_2`,tag:`span`,children:[],isTextNode:!0,textContent:`namePOPUP`}]}]}};var Eu={class:`builder-container`},Du={id:`toolbox`},Ou={class:`toolbox-scroll`},ku={class:`category-title`},Au={key:1,class:`category-items`},ju=[`onDragstart`],Mu={class:`main-container`},Nu={id:`code-zone`},Pu={class:`code-block-wrapper`},Fu={class:`code-header`},Iu={class:`code-display`},Lu={class:`code-block-wrapper`},Ru={class:`code-header`},zu={class:`code-display`},Bu={class:`code-block-wrapper`},Vu={class:`code-header`},Hu={class:`code-display`},Uu=Lo({__name:`DragDropPage`,setup(e){let t={"Text Formatting":[`div`,`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`p`,`a`,`strong`,`i`,`span`],Multimedia:[`img`,`video`,`iframe`],Lists:[`ul`,`ol`,`dl`],LIBRARY:[`Parallax`,`Photo`,`SliderScroll`,`Slick`,`SlickThumb`,`Button`,`Popup`],Table:[`table`]},n=H([]),r=H(null),i=H(!1),a=(e,t)=>{r.value=e,i.value=t},o=e=>e.map(e=>({...e,id:`lib_node_`+Math.random().toString(36).substr(2,5),className:e.className||``,idName:e.idName||``,children:e.children?o(e.children):[]})),s=e=>{let t=[];if(e===`ul`||e===`ol`)for(let e=0;e<5;e++)t.push({id:`li_`+Math.random().toString(36).substr(2,5),tag:`li`,className:``,children:[]});else e===`dl`&&(t.push({id:`dt_`+Math.random().toString(36).substr(2,5),tag:`dt`,className:``,children:[]}),t.push({id:`dd_`+Math.random().toString(36).substr(2,5),tag:`dd`,className:``,children:[]}));return t},c=e=>{if(r.value){if(i.value){let t=Tu[r.value];if(t)if(t.isFragment){let r=o(t.children);e?e.children.push(...r):n.value.push(...r)}else{let i={id:`node_`+Date.now()+Math.random().toString(36).substr(2,5),tag:t.tag,className:t.className,idName:t.idName,libRef:r.value,children:o(t.children)};e?e.children.push(i):n.value.push(i)}}else{let t={id:`node_`+Date.now()+Math.random().toString(36).substr(2,5),tag:r.value,className:``,idName:``,children:s(r.value)};e?e.children.push(t):n.value.push(t)}r.value=null}},l=H({HTML:`Copy HTML`,CSS:`Copy CSS`,JS:`Copy Script`}),u=(e,t)=>{e&&navigator.clipboard.writeText(e).then(()=>{l.value[t]=`Copied ✔`,setTimeout(()=>{t===`HTML`&&(l.value.HTML=`Copy HTML`),t===`CSS`&&(l.value.CSS=`Copy CSS`),t===`JS`&&(l.value.JS=`Copy Script`)},2e3)})},d=({rows:e,cols:t})=>{let r={id:`node_`+Date.now(),tag:`table`,className:``,children:[]};for(let n=0;n<e;n++){let e={id:`tr_`+Math.random().toString(36).substr(2,5),tag:`tr`,className:``,children:[]};for(let r=0;r<t;r++)e.children.push({id:`cell_`+Math.random().toString(36).substr(2,5),tag:n===0?`th`:`td`,className:``,children:[]});r.children.push(e)}n.value.push(r)},f=({draggedId:e,targetId:t,parentNode:r})=>{let i=r?r.children:n.value,a=i.findIndex(t=>t.id===e),o=i.findIndex(e=>e.id===t);if(a!==-1&&o!==-1){let[e]=i.splice(a,1);i.splice(o,0,e)}},p=e=>{let t=n=>{for(let r=0;r<n.length;r++){if(n[r].id===e)return n.splice(r,1),!0;if(n[r].children?.length>0&&t(n[r].children))return!0}return!1};t(n.value)},m=Z(()=>{let e=(t,n=0)=>{let r=``,i=`  `.repeat(n);return t.forEach(t=>{if(t.isTextNode){r+=`${i}<${t.tag}${t.className?` class="${t.className}"`:``}>${t.textContent}</${t.tag}>\n`;return}let a=[`img`,`iframe`].includes(t.tag),o=`${t.idName?` id="${t.idName}"`:``}${t.className?` class="${t.className}"`:``}${t.forceAttr?` ${t.forceAttr}`:``}`;a?t.tag===`img`?r+=`${i}<img${o} alt="" width="" height="" />\n`:r+=`${i}<${t.tag}${o} />\n`:t.children?.length>0?(r+=`${i}<${t.tag}${o}>\n`,r+=e(t.children,n+1),r+=`${i}</${t.tag}>\n`):r+=`${i}<${t.tag}${o}></${t.tag}>\n`}),r};return e(n.value)}),h=Z(()=>{let e=new Set,t=n=>{n.forEach(n=>{n.libRef&&Tu[n.libRef]?.css&&e.add(Tu[n.libRef].css),(n.className===`slider__thumb`||n.className===`slider__s`)&&e.add(Tu.SlickThumb.css),n.children?.length>0&&t(n.children)})};return t(n.value),Array.from(e).join(`

`)}),g=Z(()=>{let e=new Set,t=n=>{n.forEach(n=>{n.libRef&&Tu[n.libRef]?.js&&e.add(Tu[n.libRef].js),(n.className===`slider__thumb`||n.className===`slider__s`)&&e.add(Tu.SlickThumb.js),n.children?.length>0&&t(n.children)})};return t(n.value),Array.from(e).join(`

`)});return(e,r)=>(G(),K(`div`,Eu,[q(`div`,Du,[r[5]||=q(`h3`,null,`Toolbox`,-1),q(`div`,Ou,[(G(),K(W,null,Er(t,(e,t)=>q(`div`,{key:t,class:`category-box`},[q(`div`,ku,B(t),1),t===`Table`?(G(),Ji(wu,{key:0,onCreateTable:d})):(G(),K(`div`,Au,[(G(!0),K(W,null,Er(e,e=>(G(),K(`div`,{key:e,class:z([`tool-item`,{"is-library":t===`LIBRARY`}]),draggable:`true`,onDragstart:n=>a(e,t===`LIBRARY`)},B(e),43,ju))),128))]))])),64))])]),q(`div`,Mu,[q(`div`,{id:`drop-zone`,onDragover:r[0]||=Ao(()=>{},[`prevent`]),onDrop:r[1]||=Ao(e=>c(null),[`stop`])},[r[6]||=q(`h4`,{class:`hint-text`},`Drag and Drop Here:`,-1),(G(!0),K(W,null,Er(n.value,(e,t)=>(G(),Ji(bu,{key:e.id,node:e,index:t,depth:0,onDropItem:c,onDelete:p,onMoveNode:f},null,8,[`node`,`index`]))),128))],32),q(`div`,Nu,[q(`div`,Pu,[q(`div`,Fu,[r[7]||=q(`span`,{class:`title-html`},`HTML Output`,-1),q(`button`,{class:z([`btn-copy`,{"is-copied":l.value.HTML===`Copied ✔`}]),onClick:r[2]||=e=>u(m.value,`HTML`)},B(l.value.HTML),3)]),q(`pre`,Iu,B(m.value||``),1)]),q(`div`,Lu,[q(`div`,Ru,[r[8]||=q(`span`,{class:`title-css`},`CSS Output`,-1),q(`button`,{class:z([`btn-copy`,{"is-copied":l.value.CSS===`Copied ✔`}]),onClick:r[3]||=e=>u(h.value,`CSS`)},B(l.value.CSS),3)]),q(`pre`,zu,B(h.value||`/* Không có tùy biến CSS riêng cho khối này */`),1)]),q(`div`,Bu,[q(`div`,Vu,[r[9]||=q(`span`,{class:`title-js`},`Javascript Output`,-1),q(`button`,{class:z([`btn-copy`,{"is-copied":l.value.JS===`Copied ✔`}]),onClick:r[4]||=e=>u(g.value,`JS`)},B(l.value.JS),3)]),q(`pre`,Hu,B(g.value||`/* Không có cấu trúc JS đính kèm */`),1)])])])]))}},[[`__scopeId`,`data-v-b3180280`]]),Wu={name:`TwoColumnTemplate`,data(){return{inputText:``,htmlOutput:``,scssOutput:``,withIcon:!1,ulClassInput:``,copied:{html:!1,scss:!1}}},methods:{generateHtml(){let e=this.inputText.split(`
`).filter(e=>e.trim()!==``),t=[];this.withIcon&&t.push(`withIcon`),this.ulClassInput.trim()&&t.push(this.ulClassInput.trim()),this.htmlOutput=`<ul${t.length>0?` class="${t.join(` `)}"`:``}>\n`+e.map(e=>`  <li>${e}</li>`).join(`
`)+`
</ul>`;let n=this.ulClassInput.trim()?`.${this.ulClassInput.trim()}`:``;this.scssOutput=`ul${n} {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    padding: 4px 8px;
    border-bottom: 1px solid #ccc;
  }
}

ul.withIcon${n} {
  li {
    position: relative;
    padding-left: 24px;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      background: url('https://dummyimage.com/16x16/000/fff.png') no-repeat center;
      background-size: contain;
    }
  }
}`},copyToClipboard(e){let t=e===`html`?this.htmlOutput:this.scssOutput;navigator.clipboard.writeText(t),this.copied[e]=!0,setTimeout(()=>this.copied[e]=!1,2e3)}}},Gu={class:`container`},Ku={class:`left`},qu={class:`options`},Ju={class:`right`},Yu={class:`code-block`},Xu={class:`code-block`};function Zu(e,t,n,r,i,a){return G(),K(`div`,Gu,[q(`div`,Ku,[t[9]||=q(`h3`,null,`list Ul (Text)`,-1),U(q(`textarea`,{"onUpdate:modelValue":t[0]||=e=>i.inputText=e,placeholder:`text1\r
text2`,onInput:t[1]||=(...e)=>a.generateHtml&&a.generateHtml(...e)},null,544),[[Q,i.inputText]]),q(`div`,qu,[q(`label`,null,[U(q(`input`,{type:`checkbox`,"onUpdate:modelValue":t[2]||=e=>i.withIcon=e,onChange:t[3]||=(...e)=>a.generateHtml&&a.generateHtml(...e)},null,544),[[xo,i.withIcon]]),t[8]||=Y(` Icon `,-1)]),U(q(`input`,{type:`text`,"onUpdate:modelValue":t[4]||=e=>i.ulClassInput=e,placeholder:`Enter class name...`,onInput:t[5]||=(...e)=>a.generateHtml&&a.generateHtml(...e),class:`class-input`},null,544),[[Q,i.ulClassInput]])])]),q(`div`,Ju,[q(`div`,Yu,[t[10]||=q(`h3`,null,`HTML`,-1),q(`button`,{class:`copied`,onClick:t[6]||=e=>a.copyToClipboard(`html`)},B(i.copied.html?`Copied!`:`Copy HTML`),1),q(`pre`,null,[q(`code`,null,B(i.htmlOutput),1)])]),q(`div`,Xu,[t[11]||=q(`h3`,null,`SCSS`,-1),q(`button`,{class:`copied`,onClick:t[7]||=e=>a.copyToClipboard(`scss`)},B(i.copied.scss?`Copied!`:`Copy SCSS`),1),q(`pre`,null,[q(`code`,null,B(i.scssOutput),1)])])])])}var Qu=Lo(Wu,[[`render`,Zu],[`__scopeId`,`data-v-ce723b20`]]),$u={class:`list-dl-item`},ed={class:`container`},td={class:`input-section`},nd={class:`item-group`},rd={class:`radio-settings`},id={class:`output-section`},ad={class:`output-header`},od={class:`copy-box`},sd={key:0,class:`copied-msg`},cd={class:`code-preview`},ld=Lo({__name:`listDlItem`,setup(e){let t=H(``),n=H(`first`),r=H(!1);function i(e,t=`first`){return!e||!e.trim()?``:e.trim().split(/\n\s*\n/).map(e=>{let n=e.split(/\r?\n/).map(e=>e.trim()).filter(e=>e);if(n.length===0)return``;let r=``,i=``;return t===`first`?(r=n[0],i=n.slice(1).join(`<br />`)):(i=n[n.length-1],r=n.slice(0,-1).join(`<br />`)),`
<dl>
  <dt>${r}</dt>
  <dd>${i}</dd>
</dl>`}).join(``)}let a=Z(()=>i(t.value,n.value).trim());function o(){a.value&&navigator.clipboard.writeText(a.value).then(()=>{r.value=!0,setTimeout(()=>r.value=!1,2e3)})}return(e,i)=>(G(),K(`div`,$u,[q(`div`,ed,[q(`div`,td,[i[6]||=q(`h3`,null,`list DL`,-1),q(`div`,nd,[i[5]||=q(`label`,null,`List content:`,-1),U(q(`textarea`,{"onUpdate:modelValue":i[0]||=e=>t.value=e,placeholder:`Text 1
Text 2

Text 3
Text 4`},null,512),[[Q,t.value]]),q(`div`,rd,[q(`label`,null,[U(q(`input`,{type:`radio`,value:`first`,"onUpdate:modelValue":i[1]||=e=>n.value=e},null,512),[[Co,n.value]]),i[3]||=Y(` First`,-1)]),q(`label`,null,[U(q(`input`,{type:`radio`,value:`last`,"onUpdate:modelValue":i[2]||=e=>n.value=e},null,512),[[Co,n.value]]),i[4]||=Y(` Last`,-1)])])])]),q(`div`,id,[q(`div`,ad,[i[7]||=q(`h3`,null,`CODE HTML`,-1),q(`div`,od,[q(`button`,{class:`btn-copy`,onClick:o},`Copy Code`),r.value?(G(),K(`span`,sd,`Copied !`)):X(``,!0)])]),q(`pre`,cd,B(a.value),1)])])]))}},[[`__scopeId`,`data-v-e59ef021`]]),ud={class:`app`},dd={class:`editor`},fd={class:`title-box`},pd={class:`note-box`},md={class:`radio-group`},hd={class:`columns-config`},gd={class:`item-header`},_d=[`onClick`],vd=[`onUpdate:modelValue`],yd=[`onUpdate:modelValue`],bd={class:`radio-group`},xd=[`onUpdate:modelValue`],Sd=[`onUpdate:modelValue`],Cd=[`onClick`],wd={class:`preview`},Td={class:`pp__title`},Ed={class:`pp__note`},Dd={key:0},Od=[`innerHTML`],kd={class:`copy-box`},Ad={key:0,class:`copied-msg`},jd={class:`scss-block`},Md={key:0,class:`copied-msg`},Nd={__name:`ListModal`,setup(e){let t=H(``),n=H(``),r=H(2),i=H([{items:[{header:``,content:``,mode:`first`}]},{items:[{header:``,content:``,mode:`first`}]}]);Bn(r,e=>{for(;i.value.length<e;)i.value.push({items:[{header:``,content:``,mode:`first`}]});i.value.length>e&&(i.value=i.value.slice(0,e))});let a=e=>{i.value[e].items.push({header:``,content:``,mode:`first`})},o=(e,t)=>{i.value[e].items.splice(t,1)};function s(e,t=`first`){return!e||!e.trim()?``:e.trim().split(/\n\s*\n/).map(e=>{let n=e.split(/\r?\n/).map(e=>e.trim()).filter(e=>e);if(n.length===0)return``;let r=``,i=``;return t===`first`?(r=n[0],i=n.slice(1).join(`<br />`)):(i=n[n.length-1],r=n.slice(0,-1).join(`<br />`)),`
      <dl>
        <dt>${r}</dt>
        <dd>${i}</dd>
      </dl>`}).join(``)}let c=H(!1);function l(){navigator.clipboard.writeText(u.value).then(()=>{c.value=!0,setTimeout(()=>c.value=!1,2e3)})}let u=Z(()=>`
<a class="bnr__popup" href="#namePOPUP" data-remodal-target="namePOPUP"><span>nameOfPOPUP</span></a>

<div class="remodal" data-remodal-id="namePOPUP" role="dialog">
  <div class="popup__body">
      <div class="remodal-close-top">
        <button data-remodal-action="close" class="remodal-close top" aria-label="Close"><img src="shared/img/menu/popup_01.png" width="53" height="52" alt="Close"/></button>
      </div>
    
    <div class="popupMain">
    <!--POPUP CONTENT-->
    
    ${`
<h2 class="pp__title">${t.value}</h2>
<p class="pp__note">${n.value}</p>
<div class="pp__row cols-${r.value}">
  ${i.value.map(e=>`
  <div class="pp__col">
    ${e.items.map(e=>`
    <div class="pp__item">
      ${e.header?`<h3>${e.header}</h3>`:``}
      ${s(e.content,e.mode)}
    </div>`).join(``)}
  </div>`).join(`
`)}
</div>`}
    
    <!--//POPUP CONTENT-->
    </div>
    
    <button data-remodal-action="close" class="remodal-close bottom" aria-label="Close"><img src="shared/img/menu/popup_02.png" width="117" height="48" alt="閉じる"/></button>
  </div><!--//popup__body-->
</div><!--//remodal-->`),d=H(`
.popup__body {
  max-width: 1000px;
  margin: 0 auto;
}
.popupMain {
    background: #ffffff;
    padding: 80px 0 70px;
    h3 {
      border-top: 1px solid #000;
      padding: 10px 0;
      text-align: center;
      border-bottom: 1px solid #000;
      font-size: 20px;
    }
}
.pp__title {
  text-align: center;
  font-size: 30px;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 40px;
}
.pp__note {
  font-size: 15px;
  text-align: center;
  line-height: 1;
  margin-bottom: 30px;
}
.pp__row {
  display: grid;
  gap: 10px;
  &.cols-1 { grid-template-columns: 1fr; }
  &.cols-2 { grid-template-columns: repeat(2, 1fr); }
  &.cols-3 { grid-template-columns: repeat(3, 1fr); }
}
.pp__item {
  text-align: left;
  margin-bottom: 50px;
  dl {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px dotted rgba(0,0,0,0.5);
    padding: 10px 0;
    margin: 0 auto;
    text-align: left;
    dd {
      text-align: right;
      margin-left: 0;
    }
  }
  &:last-child {
    margin-bottom: 0;
  }  
}

.pp__col {
  background: #e0e0e0;
  padding: 8px;
}

.remodal-close-top {
    margin-bottom: 20px;
    position: sticky;
    top: 0;
    right: 0;
    mix-blend-mode: difference;
}

.remodal-close {
    position: relative;
    display: block;
    overflow: visible;
    width: 53px;
    height: 52px;
    margin: 0;
    padding: 0;
    cursor: pointer;
    -webkit-transition: color 0.2s;
    transition: color 0.2s;
    text-decoration: none;
    color: #95979c;
    border: 0;
    outline: 0;
    background: rgba(0, 0, 0, 0);
    margin-left: auto;
}

.remodal-close.bottom {
    width: 117px;
    margin: 0 auto;
    position: relative;
}

@media screen and (max-width: 767px) {
.popupMain {
    padding: 15vw 0;
    h3 {
      font-size: 18px;
    }
}
.pp__title {
  font-size: 25px;
  margin-bottom: 30px;
}
.pp__note {
  margin-bottom: 20px;
}
.pp__row {
  display: block; 
  gap: 0; 
}
.pp__col {
  width: 100%; 
  margin-bottom: 20px;
}
.remodal-close {
    width: 38px;
    height: 38px;
}  

.pp__item {
  margin-bottom: 30px;
  &:last-child {
    margin-bottom: 0;
  }  
}

.remodal-close.bottom {
      width: 95px;
  }  
}`),f=H(!1);function p(){navigator.clipboard.writeText(d.value).then(()=>{f.value=!0,setTimeout(()=>f.value=!1,2e3)})}return(e,m)=>(G(),K(W,null,[q(`div`,ud,[q(`div`,dd,[m[13]||=q(`h3`,null,`POPUP CONTENT`,-1),q(`div`,fd,[m[5]||=q(`label`,null,`Title:`,-1),U(q(`input`,{"onUpdate:modelValue":m[0]||=e=>t.value=e,type:`text`,placeholder:`Title...`},null,512),[[Q,t.value]])]),q(`div`,pd,[m[6]||=q(`label`,null,`Note:`,-1),U(q(`input`,{"onUpdate:modelValue":m[1]||=e=>n.value=e,type:`text`,placeholder:`Note...`},null,512),[[Q,n.value]])]),m[14]||=q(`label`,{class:`lableTittle`},`Number Column Display:`,-1),q(`div`,md,[q(`label`,null,[U(q(`input`,{type:`radio`,value:1,"onUpdate:modelValue":m[2]||=e=>r.value=e},null,512),[[Co,r.value,void 0,{number:!0}]]),m[7]||=Y(` 1`,-1)]),q(`label`,null,[U(q(`input`,{type:`radio`,value:2,"onUpdate:modelValue":m[3]||=e=>r.value=e},null,512),[[Co,r.value,void 0,{number:!0}]]),m[8]||=Y(` 2`,-1)]),q(`label`,null,[U(q(`input`,{type:`radio`,value:3,"onUpdate:modelValue":m[4]||=e=>r.value=e},null,512),[[Co,r.value,void 0,{number:!0}]]),m[9]||=Y(` 3`,-1)])]),q(`div`,hd,[(G(!0),K(W,null,Er(i.value,(e,t)=>(G(),K(`div`,{key:t,class:`column-box`},[(G(!0),K(W,null,Er(e.items,(n,r)=>(G(),K(`div`,{key:r,class:`item-group`},[q(`div`,gd,[e.items.length>1?(G(),K(`button`,{key:0,onClick:e=>o(t,r),class:`btn-del`},`x`,8,_d)):X(``,!0)]),U(q(`input`,{"onUpdate:modelValue":e=>n.header=e,type:`text`,placeholder:`Title h3...`},null,8,vd),[[Q,n.header]]),m[12]||=q(`label`,null,`List content:`,-1),U(q(`textarea`,{"onUpdate:modelValue":e=>n.content=e,placeholder:`Text 1
Text 2

Text 3
Text 4`},null,8,yd),[[Q,n.content]]),q(`div`,bd,[q(`label`,null,[U(q(`input`,{type:`radio`,value:`first`,"onUpdate:modelValue":e=>n.mode=e},null,8,xd),[[Co,n.mode]]),m[10]||=Y(` First`,-1)]),q(`label`,null,[U(q(`input`,{type:`radio`,value:`last`,"onUpdate:modelValue":e=>n.mode=e},null,8,Sd),[[Co,n.mode]]),m[11]||=Y(` Last`,-1)])])]))),128)),q(`button`,{onClick:e=>a(t),class:`btn-more`},`+ Add More Item`,8,Cd)]))),128))])]),q(`div`,wd,[m[15]||=q(`h3`,null,`Preview Render`,-1),q(`h2`,Td,B(t.value),1),q(`p`,Ed,B(n.value),1),q(`div`,{class:z([`pp__row`,`cols-`+r.value])},[(G(!0),K(W,null,Er(i.value,(e,t)=>(G(),K(`div`,{key:t,class:`pp__col`},[(G(!0),K(W,null,Er(e.items,(e,t)=>(G(),K(`div`,{key:t,class:`pp__item`},[e.header?(G(),K(`h3`,Dd,B(e.header),1)):X(``,!0),q(`div`,{innerHTML:s(e.content,e.mode)},null,8,Od)]))),128))]))),128))],2),m[16]||=q(`h3`,null,`Preview Code`,-1),q(`div`,kd,[q(`button`,{class:`copied`,onClick:l},`Copy Code`),c.value?(G(),K(`span`,Ad,`Copied !`)):X(``,!0)]),q(`pre`,null,B(u.value),1)]),q(`div`,jd,[q(`button`,{class:`copied`,onClick:p},`Copy SCSS`),f.value?(G(),K(`span`,Md,`Copied !`)):X(``,!0),m[17]||=q(`h3`,null,`SCSS Code`,-1),q(`pre`,null,B(d.value),1)])]),J(ld),J(Qu)],64))}},Pd={class:`converter-container`},Fd={class:`column column-left`},Id={class:`column column-right`},Ld={class:`scss-header`},Rd={class:`options-wrapper`},zd={class:`options-area`},Bd={class:`multiselect-container`},Vd=[`onClick`],Hd=[`value`],Ud={class:`options-area`},Wd={class:`multiselect-container`},Gd=[`onClick`],Kd=[`value`],qd={class:`code-output-area scss-output`},Jd=Lo({__name:`convertHtml`,setup(e){let t=H(``),n=H(``),r=H(new Set),i=H(new Set),a=H(new Set),o=H(new Set),s=H(`Copy SCSS`),c=Z(()=>[...r.value].filter(e=>!a.value.has(e))),l=Z(()=>[...i.value].filter(e=>!o.value.has(e)));Bn([t,a,o],()=>{u()},{deep:!0});let u=()=>{if(!t.value.trim()){n.value=``,r.value=new Set,i.value=new Set;return}let e=new DOMParser().parseFromString(t.value,`text/html`);f(e.body),n.value=Array.from(e.body.children).map(e=>d(e,0)).filter(Boolean).join(`

`)},d=(e,t)=>{let n=`  `.repeat(t),r=``;if(e.id&&!o.value.has(e.id)&&(r+=`#${e.id}`),e.className&&typeof e.className==`string`){let t=e.className.split(` `).filter(e=>e&&!a.value.has(e.trim()));t.length>0&&(r+=`.${t.join(`.`)}`)}if(!r){let n=e.tagName.toLowerCase();if([`div`,`span`,`strong`,`i`,`em`,`b`,`article`,`canvas`,`svg`,`script`,`style`,`picture`,`img`,`source`,`br`].includes(n))return n===`svg`?``:Array.from(e.children).map(e=>d(e,t)).filter(Boolean).join(`
`);r=n}let i=Array.from(e.children).map(e=>d(e,t+1)).filter(Boolean).join(`
`),s=``;if(t===0){let e=`  `.repeat(t+1);s=`\n${i?`
`:``}${e}@media screen and (min-width: 768px) {\n${e}  /* Responsive here */\n${e}}`}return`${n}${r} {\n${i}${s}\n${n}}`},f=e=>{let t=new Set,n=new Set;e.querySelectorAll(`[class]`).forEach(e=>e.classList.forEach(e=>e&&t.add(e))),e.querySelectorAll(`[id]`).forEach(e=>e.id&&n.add(e.id)),r.value=t,i.value=n},p=e=>{let t=e.target.value;t&&(a.value.add(t),e.target.value=``)},m=e=>a.value.delete(e),h=e=>{let t=e.target.value;t&&(o.value.add(t),e.target.value=``)},g=e=>o.value.delete(e),_=async()=>{if(n.value)try{await navigator.clipboard.writeText(n.value),s.value=`Copied!`,setTimeout(()=>{s.value=`Copy SCSS`},2e3)}catch(e){console.error(`Failed to copy: `,e),s.value=`Failed!`,setTimeout(()=>{s.value=`Copy SCSS`},2e3)}};return(e,r)=>(G(),K(`div`,Pd,[q(`div`,Fd,[r[1]||=q(`h2`,null,`Paste HTML Code Here`,-1),U(q(`textarea`,{"onUpdate:modelValue":r[0]||=e=>t.value=e,placeholder:`<section id="read1" class="box__c">
  ...
</section>`,class:`code-input-area`,spellcheck:`false`},null,512),[[Q,t.value]])]),q(`div`,Id,[q(`div`,Ld,[r[2]||=q(`h2`,null,`SCSS Output`,-1),q(`button`,{onClick:_,class:`copy-btn`},B(s.value),1)]),q(`div`,Rd,[q(`div`,zd,[r[4]||=q(`label`,{for:`excluded-ids-select`},`Excluded IDs:`,-1),q(`div`,Bd,[(G(!0),K(W,null,Er(o.value,e=>(G(),K(`div`,{key:e,class:`selected-class-tag id-tag`},[Y(` #`+B(e)+` `,1),q(`span`,{onClick:t=>g(e),class:`remove-tag-btn`},`×`,8,Vd)]))),128)),q(`select`,{id:`excluded-ids-select`,onChange:h,class:`multiselect-select`},[r[3]||=q(`option`,{value:``,disabled:``,selected:``},`Select IDs to exclude...`,-1),(G(!0),K(W,null,Er(l.value,e=>(G(),K(`option`,{key:e,value:e},` #`+B(e),9,Hd))),128))],32)])]),q(`div`,Ud,[r[6]||=q(`label`,{for:`excluded-classes-select`},`Excluded Classes:`,-1),q(`div`,Wd,[(G(!0),K(W,null,Er(a.value,e=>(G(),K(`div`,{key:e,class:`selected-class-tag`},[Y(` .`+B(e)+` `,1),q(`span`,{onClick:t=>m(e),class:`remove-tag-btn`},`×`,8,Gd)]))),128)),q(`select`,{id:`excluded-classes-select`,onChange:p,class:`multiselect-select`},[r[5]||=q(`option`,{value:``,disabled:``,selected:``},`Select classes to exclude...`,-1),(G(!0),K(W,null,Er(c.value,e=>(G(),K(`option`,{key:e,value:e},` .`+B(e),9,Kd))),128))],32)])])]),q(`pre`,qd,[q(`code`,null,B(n.value),1)])])]))}},[[`__scopeId`,`data-v-cdf13890`]]),Yd={class:`container`},Xd={class:`controls-panel`},Zd={class:`control-group`},Qd={class:`converter-section`},$d={class:`single-converter`},ef={class:`result-vw`},tf={key:0,class:`selected-manager-section`},nf={class:`selected-list`},rf={class:`px-value`},af={class:`vw-value`},of=[`onClick`],sf={class:`list-panel`},cf={class:`font-size-list`},lf=[`value`],uf={class:`px-value`},df={class:`vw-value`},ff=Lo({__name:`fontSize`,setup(e){let t=H(550),n=H(200),r=H(null),i=H([]),a=Array.from({length:187},(e,t)=>200-t),o=(e,t)=>t<=0||!e?`0.00vw`:`${(e/t*100).toFixed(2)}vw`,s=Z(()=>o(n.value,t.value)),c=Z(()=>a.map(e=>({px:e,vw:o(e,t.value)}))),l=Z(()=>c.value.filter(e=>i.value.includes(e.px)).sort((e,t)=>t.px-e.px)),u=async(e,t)=>{if(r.value!==t)try{await navigator.clipboard.writeText(e),r.value=t,setTimeout(()=>{r.value===t&&(r.value=null)},2e3)}catch(e){console.error(`Failed to copy text: `,e),alert(`Failed to copy text.`)}};return(e,a)=>(G(),K(`div`,Yd,[q(`div`,Xd,[a[10]||=q(`h1`,{class:`title`},`PX to VW`,-1),q(`div`,Zd,[a[4]||=q(`label`,{for:`viewport`},`Viewport Width (px)`,-1),U(q(`input`,{id:`viewport`,type:`number`,"onUpdate:modelValue":a[0]||=e=>t.value=e},null,512),[[Q,t.value,void 0,{number:!0}]])]),q(`div`,Qd,[a[7]||=q(`h2`,{class:`subtitle`},`Single Converter`,-1),q(`div`,$d,[U(q(`input`,{type:`number`,"onUpdate:modelValue":a[1]||=e=>n.value=e,placeholder:`Enter px`},null,512),[[Q,n.value,void 0,{number:!0}]]),a[5]||=q(`span`,{class:`unit-label`},`px`,-1),a[6]||=q(`span`,{class:`equals`},`=`,-1),q(`span`,ef,B(s.value),1)]),q(`button`,{onClick:a[2]||=e=>u(s.value,`single`),class:z([`copy-btn`,{copied:r.value===`single`}])},B(r.value===`single`?`Copied!`:`Copy`),3)]),l.value.length>0?(G(),K(`div`,tf,[a[9]||=q(`h2`,{class:`subtitle`},`Selected Font Sizes`,-1),q(`div`,nf,[(G(!0),K(W,null,Er(l.value,e=>(G(),K(`div`,{key:e.px,class:`selected-item`},[q(`span`,rf,B(e.px)+`px`,1),a[8]||=q(`span`,{class:`arrow`},`→`,-1),q(`span`,af,B(e.vw),1),q(`button`,{onClick:t=>u(e.vw,e.px+`-selected`),class:z([`copy-btn-small`,{copied:r.value===e.px+`-selected`}])},B(r.value===e.px+`-selected`?`Copied!`:`Copy`),11,of)]))),128))])])):X(``,!0)]),q(`div`,sf,[a[12]||=q(`h2`,{class:`subtitle`},`Font Size List (14px to 200px)`,-1),q(`ul`,cf,[(G(!0),K(W,null,Er(c.value,e=>(G(),K(`li`,{key:e.px},[U(q(`input`,{type:`checkbox`,"onUpdate:modelValue":a[3]||=e=>i.value=e,value:e.px,class:`select-checkbox`},null,8,lf),[[xo,i.value]]),q(`span`,uf,B(e.px)+`px`,1),a[11]||=q(`span`,{class:`arrow`},`→`,-1),q(`span`,df,B(e.vw),1)]))),128))])])]))}},[[`__scopeId`,`data-v-1e5a6bed`]]),pf=o(((e,t)=>{(function(n){typeof e==`object`&&t!==void 0?t.exports=n():typeof define==`function`&&define.amd?define([],n):(typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:this).JSZip=n()})(function(){return function e(t,n,r){function i(o,s){if(!n[o]){if(!t[o]){var c=typeof l==`function`&&l;if(!s&&c)return c(o,!0);if(a)return a(o,!0);var u=Error(`Cannot find module '`+o+`'`);throw u.code=`MODULE_NOT_FOUND`,u}var d=n[o]={exports:{}};t[o][0].call(d.exports,function(e){var n=t[o][1][e];return i(n||e)},d,d.exports,e,t,n,r)}return n[o].exports}for(var a=typeof l==`function`&&l,o=0;o<r.length;o++)i(r[o]);return i}({1:[function(e,t,n){var r=e(`./utils`),i=e(`./support`),a=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`;n.encode=function(e){for(var t,n,i,o,s,c,l,u=[],d=0,f=e.length,p=f,m=r.getTypeOf(e)!==`string`;d<e.length;)p=f-d,i=m?(t=e[d++],n=d<f?e[d++]:0,d<f?e[d++]:0):(t=e.charCodeAt(d++),n=d<f?e.charCodeAt(d++):0,d<f?e.charCodeAt(d++):0),o=t>>2,s=(3&t)<<4|n>>4,c=1<p?(15&n)<<2|i>>6:64,l=2<p?63&i:64,u.push(a.charAt(o)+a.charAt(s)+a.charAt(c)+a.charAt(l));return u.join(``)},n.decode=function(e){var t,n,r,o,s,c,l=0,u=0,d=`data:`;if(e.substr(0,d.length)===d)throw Error(`Invalid base64 input, it looks like a data url.`);var f,p=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,``)).length/4;if(e.charAt(e.length-1)===a.charAt(64)&&p--,e.charAt(e.length-2)===a.charAt(64)&&p--,p%1!=0)throw Error(`Invalid base64 input, bad content length.`);for(f=i.uint8array?new Uint8Array(0|p):Array(0|p);l<e.length;)t=a.indexOf(e.charAt(l++))<<2|(o=a.indexOf(e.charAt(l++)))>>4,n=(15&o)<<4|(s=a.indexOf(e.charAt(l++)))>>2,r=(3&s)<<6|(c=a.indexOf(e.charAt(l++))),f[u++]=t,s!==64&&(f[u++]=n),c!==64&&(f[u++]=r);return f}},{"./support":30,"./utils":32}],2:[function(e,t,n){var r=e(`./external`),i=e(`./stream/DataWorker`),a=e(`./stream/Crc32Probe`),o=e(`./stream/DataLengthProbe`);function s(e,t,n,r,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=n,this.compression=r,this.compressedContent=i}s.prototype={getContentWorker:function(){var e=new i(r.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new o(`data_length`)),t=this;return e.on(`end`,function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw Error(`Bug : uncompressed data size mismatch`)}),e},getCompressedWorker:function(){return new i(r.Promise.resolve(this.compressedContent)).withStreamInfo(`compressedSize`,this.compressedSize).withStreamInfo(`uncompressedSize`,this.uncompressedSize).withStreamInfo(`crc32`,this.crc32).withStreamInfo(`compression`,this.compression)}},s.createWorkerFrom=function(e,t,n){return e.pipe(new a).pipe(new o(`uncompressedSize`)).pipe(t.compressWorker(n)).pipe(new o(`compressedSize`)).withStreamInfo(`compression`,t)},t.exports=s},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,n){var r=e(`./stream/GenericWorker`);n.STORE={magic:`\0\0`,compressWorker:function(){return new r(`STORE compression`)},uncompressWorker:function(){return new r(`STORE decompression`)}},n.DEFLATE=e(`./flate`)},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,n){var r=e(`./utils`),i=function(){for(var e,t=[],n=0;n<256;n++){e=n;for(var r=0;r<8;r++)e=1&e?3988292384^e>>>1:e>>>1;t[n]=e}return t}();t.exports=function(e,t){return e!==void 0&&e.length?r.getTypeOf(e)===`string`?function(e,t,n,r){var a=i,o=r+n;e^=-1;for(var s=r;s<o;s++)e=e>>>8^a[255&(e^t.charCodeAt(s))];return-1^e}(0|t,e,e.length,0):function(e,t,n,r){var a=i,o=r+n;e^=-1;for(var s=r;s<o;s++)e=e>>>8^a[255&(e^t[s])];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,n){n.base64=!1,n.binary=!1,n.dir=!1,n.createFolders=!0,n.date=null,n.compression=null,n.compressionOptions=null,n.comment=null,n.unixPermissions=null,n.dosPermissions=null},{}],6:[function(e,t,n){var r=null;r=typeof Promise<`u`?Promise:e(`lie`),t.exports={Promise:r}},{lie:37}],7:[function(e,t,n){var r=typeof Uint8Array<`u`&&typeof Uint16Array<`u`&&typeof Uint32Array<`u`,i=e(`pako`),a=e(`./utils`),o=e(`./stream/GenericWorker`),s=r?`uint8array`:`array`;function c(e,t){o.call(this,`FlateWorker/`+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}n.magic=`\b\0`,a.inherits(c,o),c.prototype.processChunk=function(e){this.meta=e.meta,this._pako===null&&this._createPako(),this._pako.push(a.transformTo(s,e.data),!1)},c.prototype.flush=function(){o.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},c.prototype.cleanUp=function(){o.prototype.cleanUp.call(this),this._pako=null},c.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var e=this;this._pako.onData=function(t){e.push({data:t,meta:e.meta})}},n.compressWorker=function(e){return new c(`Deflate`,e)},n.uncompressWorker=function(){return new c(`Inflate`,{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,n){function r(e,t){var n,r=``;for(n=0;n<t;n++)r+=String.fromCharCode(255&e),e>>>=8;return r}function i(e,t,n,i,o,u){var d,f,p=e.file,m=e.compression,h=u!==s.utf8encode,g=a.transformTo(`string`,u(p.name)),_=a.transformTo(`string`,s.utf8encode(p.name)),v=p.comment,y=a.transformTo(`string`,u(v)),b=a.transformTo(`string`,s.utf8encode(v)),x=_.length!==p.name.length,S=b.length!==v.length,C=``,w=``,T=``,E=p.dir,D=p.date,O={crc32:0,compressedSize:0,uncompressedSize:0};t&&!n||(O.crc32=e.crc32,O.compressedSize=e.compressedSize,O.uncompressedSize=e.uncompressedSize);var k=0;t&&(k|=8),h||!x&&!S||(k|=2048);var A=0,j=0;E&&(A|=16),o===`UNIX`?(j=798,A|=function(e,t){var n=e;return e||(n=t?16893:33204),(65535&n)<<16}(p.unixPermissions,E)):(j=20,A|=function(e){return 63&(e||0)}(p.dosPermissions)),d=D.getUTCHours(),d<<=6,d|=D.getUTCMinutes(),d<<=5,d|=D.getUTCSeconds()/2,f=D.getUTCFullYear()-1980,f<<=4,f|=D.getUTCMonth()+1,f<<=5,f|=D.getUTCDate(),x&&(w=r(1,1)+r(c(g),4)+_,C+=`up`+r(w.length,2)+w),S&&(T=r(1,1)+r(c(y),4)+b,C+=`uc`+r(T.length,2)+T);var M=``;return M+=`
\0`,M+=r(k,2),M+=m.magic,M+=r(d,2),M+=r(f,2),M+=r(O.crc32,4),M+=r(O.compressedSize,4),M+=r(O.uncompressedSize,4),M+=r(g.length,2),M+=r(C.length,2),{fileRecord:l.LOCAL_FILE_HEADER+M+g+C,dirRecord:l.CENTRAL_FILE_HEADER+r(j,2)+M+r(y.length,2)+`\0\0\0\0`+r(A,4)+r(i,4)+g+C+y}}var a=e(`../utils`),o=e(`../stream/GenericWorker`),s=e(`../utf8`),c=e(`../crc32`),l=e(`../signature`);function u(e,t,n,r){o.call(this,`ZipFileWorker`),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=n,this.encodeFileName=r,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}a.inherits(u,o),u.prototype.push=function(e){var t=e.meta.percent||0,n=this.entriesCount,r=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,o.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:n?(t+100*(n-r-1))/n:100}}))},u.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var n=i(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:n.fileRecord,meta:{percent:0}})}else this.accumulate=!0},u.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,n=i(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(n.dirRecord),t)this.push({data:function(e){return l.DATA_DESCRIPTOR+r(e.crc32,4)+r(e.compressedSize,4)+r(e.uncompressedSize,4)}(e),meta:{percent:100}});else for(this.push({data:n.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},u.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var n=this.bytesWritten-e,i=function(e,t,n,i,o){var s=a.transformTo(`string`,o(i));return l.CENTRAL_DIRECTORY_END+`\0\0\0\0`+r(e,2)+r(e,2)+r(t,4)+r(n,4)+r(s.length,2)+s}(this.dirRecords.length,n,e,this.zipComment,this.encodeFileName);this.push({data:i,meta:{percent:100}})},u.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},u.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on(`data`,function(e){t.processChunk(e)}),e.on(`end`,function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on(`error`,function(e){t.error(e)}),this},u.prototype.resume=function(){return!!o.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},u.prototype.error=function(e){var t=this._sources;if(!o.prototype.error.call(this,e))return!1;for(var n=0;n<t.length;n++)try{t[n].error(e)}catch{}return!0},u.prototype.lock=function(){o.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=u},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,n){var r=e(`../compressions`),i=e(`./ZipFileWorker`);n.generateWorker=function(e,t,n){var a=new i(t.streamFiles,n,t.platform,t.encodeFileName),o=0;try{e.forEach(function(e,n){o++;var i=function(e,t){var n=e||t,i=r[n];if(!i)throw Error(n+` is not a valid compression method !`);return i}(n.options.compression,t.compression),s=n.options.compressionOptions||t.compressionOptions||{},c=n.dir,l=n.date;n._compressWorker(i,s).withStreamInfo(`file`,{name:e,dir:c,date:l,comment:n.comment||``,unixPermissions:n.unixPermissions,dosPermissions:n.dosPermissions}).pipe(a)}),a.entriesCount=o}catch(e){a.error(e)}return a}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,n){function r(){if(!(this instanceof r))return new r;if(arguments.length)throw Error(`The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.`);this.files=Object.create(null),this.comment=null,this.root=``,this.clone=function(){var e=new r;for(var t in this)typeof this[t]!=`function`&&(e[t]=this[t]);return e}}(r.prototype=e(`./object`)).loadAsync=e(`./load`),r.support=e(`./support`),r.defaults=e(`./defaults`),r.version=`3.10.1`,r.loadAsync=function(e,t){return new r().loadAsync(e,t)},r.external=e(`./external`),t.exports=r},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,n){var r=e(`./utils`),i=e(`./external`),a=e(`./utf8`),o=e(`./zipEntries`),s=e(`./stream/Crc32Probe`),c=e(`./nodejsUtils`);function l(e){return new i.Promise(function(t,n){var r=e.decompressed.getContentWorker().pipe(new s);r.on(`error`,function(e){n(e)}).on(`end`,function(){r.streamInfo.crc32===e.decompressed.crc32?t():n(Error(`Corrupted zip : CRC32 mismatch`))}).resume()})}t.exports=function(e,t){var n=this;return t=r.extend(t||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:a.utf8decode}),c.isNode&&c.isStream(e)?i.Promise.reject(Error(`JSZip can't accept a stream when loading a zip file.`)):r.prepareContent(`the loaded zip file`,e,!0,t.optimizedBinaryString,t.base64).then(function(e){var n=new o(t);return n.load(e),n}).then(function(e){var n=[i.Promise.resolve(e)],r=e.files;if(t.checkCRC32)for(var a=0;a<r.length;a++)n.push(l(r[a]));return i.Promise.all(n)}).then(function(e){for(var i=e.shift(),a=i.files,o=0;o<a.length;o++){var s=a[o],c=s.fileNameStr,l=r.resolve(s.fileNameStr);n.file(l,s.decompressed,{binary:!0,optimizedBinaryString:!0,date:s.date,dir:s.dir,comment:s.fileCommentStr.length?s.fileCommentStr:null,unixPermissions:s.unixPermissions,dosPermissions:s.dosPermissions,createFolders:t.createFolders}),s.dir||(n.file(l).unsafeOriginalName=c)}return i.zipComment.length&&(n.comment=i.zipComment),n})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,n){var r=e(`../utils`),i=e(`../stream/GenericWorker`);function a(e,t){i.call(this,`Nodejs stream input adapter for `+e),this._upstreamEnded=!1,this._bindStream(t)}r.inherits(a,i),a.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on(`data`,function(e){t.push({data:e,meta:{percent:0}})}).on(`error`,function(e){t.isPaused?this.generatedError=e:t.error(e)}).on(`end`,function(){t.isPaused?t._upstreamEnded=!0:t.end()})},a.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=a},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,n){var r=e(`readable-stream`).Readable;function i(e,t,n){r.call(this,t),this._helper=e;var i=this;e.on(`data`,function(e,t){i.push(e)||i._helper.pause(),n&&n(t)}).on(`error`,function(e){i.emit(`error`,e)}).on(`end`,function(){i.push(null)})}e(`../utils`).inherits(i,r),i.prototype._read=function(){this._helper.resume()},t.exports=i},{"../utils":32,"readable-stream":16}],14:[function(e,t,n){t.exports={isNode:typeof Buffer<`u`,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if(typeof e==`number`)throw Error(`The "data" argument must not be a number`);return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&typeof e.on==`function`&&typeof e.pause==`function`&&typeof e.resume==`function`}}},{}],15:[function(e,t,n){function r(e,t,n){var r,i=a.getTypeOf(t),s=a.extend(n||{},c);s.date=s.date||new Date,s.compression!==null&&(s.compression=s.compression.toUpperCase()),typeof s.unixPermissions==`string`&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=h(e)),s.createFolders&&(r=m(e))&&g.call(this,r,!0);var d=i===`string`&&!1===s.binary&&!1===s.base64;n&&n.binary!==void 0||(s.binary=!d),(t instanceof l&&t.uncompressedSize===0||s.dir||!t||t.length===0)&&(s.base64=!1,s.binary=!0,t=``,s.compression=`STORE`,i=`string`);var _=null;_=t instanceof l||t instanceof o?t:f.isNode&&f.isStream(t)?new p(e,t):a.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var v=new u(e,_,s);this.files[e]=v}var i=e(`./utf8`),a=e(`./utils`),o=e(`./stream/GenericWorker`),s=e(`./stream/StreamHelper`),c=e(`./defaults`),l=e(`./compressedObject`),u=e(`./zipObject`),d=e(`./generate`),f=e(`./nodejsUtils`),p=e(`./nodejs/NodejsStreamInputAdapter`),m=function(e){e.slice(-1)===`/`&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf(`/`);return 0<t?e.substring(0,t):``},h=function(e){return e.slice(-1)!==`/`&&(e+=`/`),e},g=function(e,t){return t=t===void 0?c.createFolders:t,e=h(e),this.files[e]||r.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function _(e){return Object.prototype.toString.call(e)===`[object RegExp]`}t.exports={load:function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},forEach:function(e){var t,n,r;for(t in this.files)r=this.files[t],(n=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(n,r)},filter:function(e){var t=[];return this.forEach(function(n,r){e(n,r)&&t.push(r)}),t},file:function(e,t,n){if(arguments.length!==1)return e=this.root+e,r.call(this,e,t,n),this;if(_(e)){var i=e;return this.filter(function(e,t){return!t.dir&&i.test(e)})}var a=this.files[this.root+e];return a&&!a.dir?a:null},folder:function(e){if(!e)return this;if(_(e))return this.filter(function(t,n){return n.dir&&e.test(t)});var t=this.root+e,n=g.call(this,t),r=this.clone();return r.root=n.name,r},remove:function(e){e=this.root+e;var t=this.files[e];if(t||=(e.slice(-1)!==`/`&&(e+=`/`),this.files[e]),t&&!t.dir)delete this.files[e];else for(var n=this.filter(function(t,n){return n.name.slice(0,e.length)===e}),r=0;r<n.length;r++)delete this.files[n[r].name];return this},generate:function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},generateInternalStream:function(e){var t,n={};try{if((n=a.extend(e||{},{streamFiles:!1,compression:`STORE`,compressionOptions:null,type:``,platform:`DOS`,comment:null,mimeType:`application/zip`,encodeFileName:i.utf8encode})).type=n.type.toLowerCase(),n.compression=n.compression.toUpperCase(),n.type===`binarystring`&&(n.type=`string`),!n.type)throw Error(`No output type specified.`);a.checkSupport(n.type),n.platform!==`darwin`&&n.platform!==`freebsd`&&n.platform!==`linux`&&n.platform!==`sunos`||(n.platform=`UNIX`),n.platform===`win32`&&(n.platform=`DOS`);var r=n.comment||this.comment||``;t=d.generateWorker(this,n,r)}catch(e){(t=new o(`error`)).error(e)}return new s(t,n.type||`string`,n.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e||={}).type||(e.type=`nodebuffer`),this.generateInternalStream(e).toNodejsStream(t)}}},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,n){t.exports=e(`stream`)},{stream:void 0}],17:[function(e,t,n){var r=e(`./DataReader`);function i(e){r.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e(`../utils`).inherits(i,r),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2),i=e.charCodeAt(3),a=this.length-4;0<=a;--a)if(this.data[a]===t&&this.data[a+1]===n&&this.data[a+2]===r&&this.data[a+3]===i)return a-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2),i=e.charCodeAt(3),a=this.readData(4);return t===a[0]&&n===a[1]&&r===a[2]&&i===a[3]},i.prototype.readData=function(e){if(this.checkOffset(e),e===0)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,n){var r=e(`../utils`);function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw Error(`End of data reached (data length = `+this.length+`, asked index = `+e+`). Corrupted zip ?`)},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,n=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)n=(n<<8)+this.byteAt(t);return this.index+=e,n},readString:function(e){return r.transformTo(`string`,this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,n){var r=e(`./Uint8ArrayReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,n){var r=e(`./DataReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,n){var r=e(`./ArrayReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.readData=function(e){if(this.checkOffset(e),e===0)return new Uint8Array;var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,n){var r=e(`../utils`),i=e(`../support`),a=e(`./ArrayReader`),o=e(`./StringReader`),s=e(`./NodeBufferReader`),c=e(`./Uint8ArrayReader`);t.exports=function(e){var t=r.getTypeOf(e);return r.checkSupport(t),t!==`string`||i.uint8array?t===`nodebuffer`?new s(e):i.uint8array?new c(r.transformTo(`uint8array`,e)):new a(r.transformTo(`array`,e)):new o(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,n){n.LOCAL_FILE_HEADER=`PK`,n.CENTRAL_FILE_HEADER=`PK`,n.CENTRAL_DIRECTORY_END=`PK`,n.ZIP64_CENTRAL_DIRECTORY_LOCATOR=`PK\x07`,n.ZIP64_CENTRAL_DIRECTORY_END=`PK`,n.DATA_DESCRIPTOR=`PK\x07\b`},{}],24:[function(e,t,n){var r=e(`./GenericWorker`),i=e(`../utils`);function a(e){r.call(this,`ConvertWorker to `+e),this.destType=e}i.inherits(a,r),a.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=a},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,n){var r=e(`./GenericWorker`),i=e(`../crc32`);function a(){r.call(this,`Crc32Probe`),this.withStreamInfo(`crc32`,0)}e(`../utils`).inherits(a,r),a.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=a},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,n){var r=e(`../utils`),i=e(`./GenericWorker`);function a(e){i.call(this,`DataLengthProbe for `+e),this.propName=e,this.withStreamInfo(e,0)}r.inherits(a,i),a.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=a},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,n){var r=e(`../utils`),i=e(`./GenericWorker`);function a(e){i.call(this,`DataWorker`);var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type=``,this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=r.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}r.inherits(a,i),a.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,r.delay(this._tickAndRepeat,[],this)),!0)},a.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(r.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},a.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case`string`:e=this.data.substring(this.index,t);break;case`uint8array`:e=this.data.subarray(this.index,t);break;case`array`:case`nodebuffer`:e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=a},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,n){function r(e){this.name=e||`default`,this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}r.prototype={push:function(e){this.emit(`data`,e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit(`end`),this.cleanUp(),this.isFinished=!0}catch(e){this.emit(`error`,e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit(`error`,e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var n=0;n<this._listeners[e].length;n++)this._listeners[e][n].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw Error(`The stream '`+this+`' has already been used.`);this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on(`data`,function(e){t.processChunk(e)}),e.on(`end`,function(){t.end()}),e.on(`error`,function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw Error(`The stream '`+this+`' has already been used.`);this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e=`Worker `+this.name;return this.previous?this.previous+` -> `+e:e}},t.exports=r},{}],29:[function(e,t,n){var r=e(`../utils`),i=e(`./ConvertWorker`),a=e(`./GenericWorker`),o=e(`../base64`),s=e(`../support`),c=e(`../external`),l=null;if(s.nodestream)try{l=e(`../nodejs/NodejsStreamOutputAdapter`)}catch{}function u(e,t){return new c.Promise(function(n,i){var a=[],s=e._internalType,c=e._outputType,l=e._mimeType;e.on(`data`,function(e,n){a.push(e),t&&t(n)}).on(`error`,function(e){a=[],i(e)}).on(`end`,function(){try{n(function(e,t,n){switch(e){case`blob`:return r.newBlob(r.transformTo(`arraybuffer`,t),n);case`base64`:return o.encode(t);default:return r.transformTo(e,t)}}(c,function(e,t){var n,r=0,i=null,a=0;for(n=0;n<t.length;n++)a+=t[n].length;switch(e){case`string`:return t.join(``);case`array`:return Array.prototype.concat.apply([],t);case`uint8array`:for(i=new Uint8Array(a),n=0;n<t.length;n++)i.set(t[n],r),r+=t[n].length;return i;case`nodebuffer`:return Buffer.concat(t);default:throw Error(`concat : unsupported type '`+e+`'`)}}(s,a),l))}catch(e){i(e)}a=[]}).resume()})}function d(e,t,n){var o=t;switch(t){case`blob`:case`arraybuffer`:o=`uint8array`;break;case`base64`:o=`string`}try{this._internalType=o,this._outputType=t,this._mimeType=n,r.checkSupport(o),this._worker=e.pipe(new i(o)),e.lock()}catch(e){this._worker=new a(`error`),this._worker.error(e)}}d.prototype={accumulate:function(e){return u(this,e)},on:function(e,t){var n=this;return e===`data`?this._worker.on(e,function(e){t.call(n,e.data,e.meta)}):this._worker.on(e,function(){r.delay(t,arguments,n)}),this},resume:function(){return r.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(r.checkSupport(`nodestream`),this._outputType!==`nodebuffer`)throw Error(this._outputType+` is not supported by this method`);return new l(this,{objectMode:this._outputType!==`nodebuffer`},e)}},t.exports=d},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,n){if(n.base64=!0,n.array=!0,n.string=!0,n.arraybuffer=typeof ArrayBuffer<`u`&&typeof Uint8Array<`u`,n.nodebuffer=typeof Buffer<`u`,n.uint8array=typeof Uint8Array<`u`,typeof ArrayBuffer>`u`)n.blob=!1;else{var r=new ArrayBuffer(0);try{n.blob=new Blob([r],{type:`application/zip`}).size===0}catch{try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(r),n.blob=i.getBlob(`application/zip`).size===0}catch{n.blob=!1}}}try{n.nodestream=!!e(`readable-stream`).Readable}catch{n.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,n){for(var r=e(`./utils`),i=e(`./support`),a=e(`./nodejsUtils`),o=e(`./stream/GenericWorker`),s=Array(256),c=0;c<256;c++)s[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;s[254]=s[254]=1;function l(){o.call(this,`utf-8 decode`),this.leftOver=null}function u(){o.call(this,`utf-8 encode`)}n.utf8encode=function(e){return i.nodebuffer?a.newBufferFrom(e,`utf-8`):function(e){var t,n,r,a,o,s=e.length,c=0;for(a=0;a<s;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(r=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(r-56320),a++),c+=n<128?1:n<2048?2:n<65536?3:4;for(t=i.uint8array?new Uint8Array(c):Array(c),a=o=0;o<c;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(r=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(r-56320),a++),n<128?t[o++]=n:(n<2048?t[o++]=192|n>>>6:(n<65536?t[o++]=224|n>>>12:(t[o++]=240|n>>>18,t[o++]=128|n>>>12&63),t[o++]=128|n>>>6&63),t[o++]=128|63&n);return t}(e)},n.utf8decode=function(e){return i.nodebuffer?r.transformTo(`nodebuffer`,e).toString(`utf-8`):function(e){var t,n,i,a,o=e.length,c=Array(2*o);for(t=n=0;t<o;)if((i=e[t++])<128)c[n++]=i;else if(4<(a=s[i]))c[n++]=65533,t+=a-1;else{for(i&=a===2?31:a===3?15:7;1<a&&t<o;)i=i<<6|63&e[t++],a--;1<a?c[n++]=65533:i<65536?c[n++]=i:(i-=65536,c[n++]=55296|i>>10&1023,c[n++]=56320|1023&i)}return c.length!==n&&(c.subarray?c=c.subarray(0,n):c.length=n),r.applyFromCharCode(c)}(e=r.transformTo(i.uint8array?`uint8array`:`array`,e))},r.inherits(l,o),l.prototype.processChunk=function(e){var t=r.transformTo(i.uint8array?`uint8array`:`array`,e.data);if(this.leftOver&&this.leftOver.length){if(i.uint8array){var a=t;(t=new Uint8Array(a.length+this.leftOver.length)).set(this.leftOver,0),t.set(a,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var o=function(e,t){var n;for((t||=e.length)>e.length&&(t=e.length),n=t-1;0<=n&&(192&e[n])==128;)n--;return n<0||n===0?t:n+s[e[n]]>t?n:t}(t),c=t;o!==t.length&&(i.uint8array?(c=t.subarray(0,o),this.leftOver=t.subarray(o,t.length)):(c=t.slice(0,o),this.leftOver=t.slice(o,t.length))),this.push({data:n.utf8decode(c),meta:e.meta})},l.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:n.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},n.Utf8DecodeWorker=l,r.inherits(u,o),u.prototype.processChunk=function(e){this.push({data:n.utf8encode(e.data),meta:e.meta})},n.Utf8EncodeWorker=u},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,n){var r=e(`./support`),i=e(`./base64`),a=e(`./nodejsUtils`),o=e(`./external`);function s(e){return e}function c(e,t){for(var n=0;n<e.length;++n)t[n]=255&e.charCodeAt(n);return t}e(`setimmediate`),n.newBlob=function(e,t){n.checkSupport(`blob`);try{return new Blob([e],{type:t})}catch{try{var r=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return r.append(e),r.getBlob(t)}catch{throw Error(`Bug : can't construct the Blob.`)}}};var l={stringifyByChunk:function(e,t,n){var r=[],i=0,a=e.length;if(a<=n)return String.fromCharCode.apply(null,e);for(;i<a;)t===`array`||t===`nodebuffer`?r.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+n,a)))):r.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+n,a)))),i+=n;return r.join(``)},stringifyByChar:function(e){for(var t=``,n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return t},applyCanBeUsed:{uint8array:function(){try{return r.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}}(),nodebuffer:function(){try{return r.nodebuffer&&String.fromCharCode.apply(null,a.allocBuffer(1)).length===1}catch{return!1}}()}};function u(e){var t=65536,r=n.getTypeOf(e),i=!0;if(r===`uint8array`?i=l.applyCanBeUsed.uint8array:r===`nodebuffer`&&(i=l.applyCanBeUsed.nodebuffer),i)for(;1<t;)try{return l.stringifyByChunk(e,r,t)}catch{t=Math.floor(t/2)}return l.stringifyByChar(e)}function d(e,t){for(var n=0;n<e.length;n++)t[n]=e[n];return t}n.applyFromCharCode=u;var f={};f.string={string:s,array:function(e){return c(e,Array(e.length))},arraybuffer:function(e){return f.string.uint8array(e).buffer},uint8array:function(e){return c(e,new Uint8Array(e.length))},nodebuffer:function(e){return c(e,a.allocBuffer(e.length))}},f.array={string:u,array:s,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return a.newBufferFrom(e)}},f.arraybuffer={string:function(e){return u(new Uint8Array(e))},array:function(e){return d(new Uint8Array(e),Array(e.byteLength))},arraybuffer:s,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return a.newBufferFrom(new Uint8Array(e))}},f.uint8array={string:u,array:function(e){return d(e,Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:s,nodebuffer:function(e){return a.newBufferFrom(e)}},f.nodebuffer={string:u,array:function(e){return d(e,Array(e.length))},arraybuffer:function(e){return f.nodebuffer.uint8array(e).buffer},uint8array:function(e){return d(e,new Uint8Array(e.length))},nodebuffer:s},n.transformTo=function(e,t){return t||=``,e?(n.checkSupport(e),f[n.getTypeOf(t)][e](t)):t},n.resolve=function(e){for(var t=e.split(`/`),n=[],r=0;r<t.length;r++){var i=t[r];i===`.`||i===``&&r!==0&&r!==t.length-1||(i===`..`?n.pop():n.push(i))}return n.join(`/`)},n.getTypeOf=function(e){return typeof e==`string`?`string`:Object.prototype.toString.call(e)===`[object Array]`?`array`:r.nodebuffer&&a.isBuffer(e)?`nodebuffer`:r.uint8array&&e instanceof Uint8Array?`uint8array`:r.arraybuffer&&e instanceof ArrayBuffer?`arraybuffer`:void 0},n.checkSupport=function(e){if(!r[e.toLowerCase()])throw Error(e+` is not supported by this platform`)},n.MAX_VALUE_16BITS=65535,n.MAX_VALUE_32BITS=-1,n.pretty=function(e){var t,n,r=``;for(n=0;n<(e||``).length;n++)r+=`\\x`+((t=e.charCodeAt(n))<16?`0`:``)+t.toString(16).toUpperCase();return r},n.delay=function(e,t,n){setImmediate(function(){e.apply(n||null,t||[])})},n.inherits=function(e,t){function n(){}n.prototype=t.prototype,e.prototype=new n},n.extend=function(){var e,t,n={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&n[t]===void 0&&(n[t]=arguments[e][t]);return n},n.prepareContent=function(e,t,a,s,l){return o.Promise.resolve(t).then(function(e){return r.blob&&(e instanceof Blob||[`[object File]`,`[object Blob]`].indexOf(Object.prototype.toString.call(e))!==-1)&&typeof FileReader<`u`?new o.Promise(function(t,n){var r=new FileReader;r.onload=function(e){t(e.target.result)},r.onerror=function(e){n(e.target.error)},r.readAsArrayBuffer(e)}):e}).then(function(t){var u=n.getTypeOf(t);return u?(u===`arraybuffer`?t=n.transformTo(`uint8array`,t):u===`string`&&(l?t=i.decode(t):a&&!0!==s&&(t=function(e){return c(e,r.uint8array?new Uint8Array(e.length):Array(e.length))}(t))),t):o.Promise.reject(Error(`Can't read the data of '`+e+`'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?`))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,n){var r=e(`./reader/readerFor`),i=e(`./utils`),a=e(`./signature`),o=e(`./zipEntry`),s=e(`./support`);function c(e){this.files=[],this.loadOptions=e}c.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw Error(`Corrupted zip or bug: unexpected signature (`+i.pretty(t)+`, expected `+i.pretty(e)+`)`)}},isSignature:function(e,t){var n=this.reader.index;this.reader.setIndex(e);var r=this.reader.readString(4)===t;return this.reader.setIndex(n),r},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=s.uint8array?`uint8array`:`array`,n=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(n)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,n,r=this.zip64EndOfCentralSize-44;0<r;)e=this.reader.readInt(2),t=this.reader.readInt(4),n=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:n}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw Error(`Multi-volumes zip are not supported`)},readLocalFiles:function(){var e,t;for(e=0;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(a.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);)(e=new o({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw Error(`Corrupted zip or bug: expected `+this.centralDirRecords+` records in central dir, got `+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);if(e<0)throw this.isSignature(0,a.LOCAL_FILE_HEADER)?Error(`Corrupted zip: can't find end of central directory`):Error(`Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html`);this.reader.setIndex(e);var t=e;if(this.checkSignature(a.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw Error(`Corrupted zip: can't find the ZIP64 end of central directory locator`);if(this.reader.setIndex(e),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,a.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw Error(`Corrupted zip: can't find the ZIP64 end of central directory`);this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var n=this.centralDirOffset+this.centralDirSize;this.zip64&&(n+=20,n+=12+this.zip64EndOfCentralSize);var r=t-n;if(0<r)this.isSignature(t,a.CENTRAL_FILE_HEADER)||(this.reader.zero=r);else if(r<0)throw Error(`Corrupted zip: missing `+Math.abs(r)+` bytes.`)},prepareReader:function(e){this.reader=r(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=c},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,n){var r=e(`./reader/readerFor`),i=e(`./utils`),a=e(`./compressedObject`),o=e(`./crc32`),s=e(`./utf8`),c=e(`./compressions`),l=e(`./support`);function u(e,t){this.options=e,this.loadOptions=t}u.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(e){var t,n;if(e.skip(22),this.fileNameLength=e.readInt(2),n=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(n),this.compressedSize===-1||this.uncompressedSize===-1)throw Error(`Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)`);if((t=function(e){for(var t in c)if(Object.prototype.hasOwnProperty.call(c,t)&&c[t].magic===e)return c[t];return null}(this.compressionMethod))===null)throw Error(`Corrupted zip : compression `+i.pretty(this.compressionMethod)+` unknown (inner file : `+i.transformTo(`string`,this.fileName)+`)`);this.decompressed=new a(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw Error(`Encrypted zip are not supported`);e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),e==0&&(this.dosPermissions=63&this.externalFileAttributes),e==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!==`/`||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=r(this.extraFields[1].value);this.uncompressedSize===i.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===i.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===i.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===i.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,n,r,i=e.index+this.extraFieldsLength;for(this.extraFields||={};e.index+4<i;)t=e.readInt(2),n=e.readInt(2),r=e.readData(n),this.extraFields[t]={id:t,length:n,value:r};e.setIndex(i)},handleUTF8:function(){var e=l.uint8array?`uint8array`:`array`;if(this.useUTF8())this.fileNameStr=s.utf8decode(this.fileName),this.fileCommentStr=s.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(t!==null)this.fileNameStr=t;else{var n=i.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(n)}var r=this.findExtraFieldUnicodeComment();if(r!==null)this.fileCommentStr=r;else{var a=i.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(a)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=r(e.value);return t.readInt(1)===1&&o(this.fileName)===t.readInt(4)?s.utf8decode(t.readData(e.length-5)):null}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=r(e.value);return t.readInt(1)===1&&o(this.fileComment)===t.readInt(4)?s.utf8decode(t.readData(e.length-5)):null}return null}},t.exports=u},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,n){function r(e,t,n){this.name=e,this.dir=n.dir,this.date=n.date,this.comment=n.comment,this.unixPermissions=n.unixPermissions,this.dosPermissions=n.dosPermissions,this._data=t,this._dataBinary=n.binary,this.options={compression:n.compression,compressionOptions:n.compressionOptions}}var i=e(`./stream/StreamHelper`),a=e(`./stream/DataWorker`),o=e(`./utf8`),s=e(`./compressedObject`),c=e(`./stream/GenericWorker`);r.prototype={internalStream:function(e){var t=null,n=`string`;try{if(!e)throw Error(`No output type specified.`);var r=(n=e.toLowerCase())===`string`||n===`text`;n!==`binarystring`&&n!==`text`||(n=`string`),t=this._decompressWorker();var a=!this._dataBinary;a&&!r&&(t=t.pipe(new o.Utf8EncodeWorker)),!a&&r&&(t=t.pipe(new o.Utf8DecodeWorker))}catch(e){(t=new c(`error`)).error(e)}return new i(t,n,``)},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||`nodebuffer`).toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof s&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var n=this._decompressWorker();return this._dataBinary||(n=n.pipe(new o.Utf8EncodeWorker)),s.createWorkerFrom(n,e,t)},_decompressWorker:function(){return this._data instanceof s?this._data.getContentWorker():this._data instanceof c?this._data:new a(this._data)}};for(var l=[`asText`,`asBinary`,`asNodeBuffer`,`asUint8Array`,`asArrayBuffer`],u=function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},d=0;d<l.length;d++)r.prototype[l[d]]=u;t.exports=r},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,t,n){(function(e){var n,r,i=e.MutationObserver||e.WebKitMutationObserver;if(i){var a=0,o=new i(u),s=e.document.createTextNode(``);o.observe(s,{characterData:!0}),n=function(){s.data=a=++a%2}}else if(e.setImmediate||e.MessageChannel===void 0)n=`document`in e&&`onreadystatechange`in e.document.createElement(`script`)?function(){var t=e.document.createElement(`script`);t.onreadystatechange=function(){u(),t.onreadystatechange=null,t.parentNode.removeChild(t),t=null},e.document.documentElement.appendChild(t)}:function(){setTimeout(u,0)};else{var c=new e.MessageChannel;c.port1.onmessage=u,n=function(){c.port2.postMessage(0)}}var l=[];function u(){var e,t;r=!0;for(var n=l.length;n;){for(t=l,l=[],e=-1;++e<n;)t[e]();n=l.length}r=!1}t.exports=function(e){l.push(e)!==1||r||n()}}).call(this,typeof global<`u`?global:typeof self<`u`?self:typeof window<`u`?window:{})},{}],37:[function(e,t,n){var r=e(`immediate`);function i(){}var a={},o=[`REJECTED`],s=[`FULFILLED`],c=[`PENDING`];function l(e){if(typeof e!=`function`)throw TypeError(`resolver must be a function`);this.state=c,this.queue=[],this.outcome=void 0,e!==i&&p(this,e)}function u(e,t,n){this.promise=e,typeof t==`function`&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),typeof n==`function`&&(this.onRejected=n,this.callRejected=this.otherCallRejected)}function d(e,t,n){r(function(){var r;try{r=t(n)}catch(t){return a.reject(e,t)}r===e?a.reject(e,TypeError(`Cannot resolve promise with itself`)):a.resolve(e,r)})}function f(e){var t=e&&e.then;if(e&&(typeof e==`object`||typeof e==`function`)&&typeof t==`function`)return function(){t.apply(e,arguments)}}function p(e,t){var n=!1;function r(t){n||(n=!0,a.reject(e,t))}function i(t){n||(n=!0,a.resolve(e,t))}var o=m(function(){t(i,r)});o.status===`error`&&r(o.value)}function m(e,t){var n={};try{n.value=e(t),n.status=`success`}catch(e){n.status=`error`,n.value=e}return n}(t.exports=l).prototype.finally=function(e){if(typeof e!=`function`)return this;var t=this.constructor;return this.then(function(n){return t.resolve(e()).then(function(){return n})},function(n){return t.resolve(e()).then(function(){throw n})})},l.prototype.catch=function(e){return this.then(null,e)},l.prototype.then=function(e,t){if(typeof e!=`function`&&this.state===s||typeof t!=`function`&&this.state===o)return this;var n=new this.constructor(i);return this.state===c?this.queue.push(new u(n,e,t)):d(n,this.state===s?e:t,this.outcome),n},u.prototype.callFulfilled=function(e){a.resolve(this.promise,e)},u.prototype.otherCallFulfilled=function(e){d(this.promise,this.onFulfilled,e)},u.prototype.callRejected=function(e){a.reject(this.promise,e)},u.prototype.otherCallRejected=function(e){d(this.promise,this.onRejected,e)},a.resolve=function(e,t){var n=m(f,t);if(n.status===`error`)return a.reject(e,n.value);var r=n.value;if(r)p(e,r);else{e.state=s,e.outcome=t;for(var i=-1,o=e.queue.length;++i<o;)e.queue[i].callFulfilled(t)}return e},a.reject=function(e,t){e.state=o,e.outcome=t;for(var n=-1,r=e.queue.length;++n<r;)e.queue[n].callRejected(t);return e},l.resolve=function(e){return e instanceof this?e:a.resolve(new this(i),e)},l.reject=function(e){var t=new this(i);return a.reject(t,e)},l.all=function(e){var t=this;if(Object.prototype.toString.call(e)!==`[object Array]`)return this.reject(TypeError(`must be an array`));var n=e.length,r=!1;if(!n)return this.resolve([]);for(var o=Array(n),s=0,c=-1,l=new this(i);++c<n;)u(e[c],c);return l;function u(e,i){t.resolve(e).then(function(e){o[i]=e,++s!==n||r||(r=!0,a.resolve(l,o))},function(e){r||(r=!0,a.reject(l,e))})}},l.race=function(e){var t=this;if(Object.prototype.toString.call(e)!==`[object Array]`)return this.reject(TypeError(`must be an array`));var n=e.length,r=!1;if(!n)return this.resolve([]);for(var o=-1,s=new this(i);++o<n;)c=e[o],t.resolve(c).then(function(e){r||(r=!0,a.resolve(s,e))},function(e){r||(r=!0,a.reject(s,e))});var c;return s}},{immediate:36}],38:[function(e,t,n){var r={};(0,e(`./lib/utils/common`).assign)(r,e(`./lib/deflate`),e(`./lib/inflate`),e(`./lib/zlib/constants`)),t.exports=r},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,n){var r=e(`./zlib/deflate`),i=e(`./utils/common`),a=e(`./utils/strings`),o=e(`./zlib/messages`),s=e(`./zlib/zstream`),c=Object.prototype.toString,l=0,u=-1,d=0,f=8;function p(e){if(!(this instanceof p))return new p(e);this.options=i.assign({level:u,method:f,chunkSize:16384,windowBits:15,memLevel:8,strategy:d,to:``},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg=``,this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var n=r.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(n!==l)throw Error(o[n]);if(t.header&&r.deflateSetHeader(this.strm,t.header),t.dictionary){var m;if(m=typeof t.dictionary==`string`?a.string2buf(t.dictionary):c.call(t.dictionary)===`[object ArrayBuffer]`?new Uint8Array(t.dictionary):t.dictionary,(n=r.deflateSetDictionary(this.strm,m))!==l)throw Error(o[n]);this._dict_set=!0}}function m(e,t){var n=new p(t);if(n.push(e,!0),n.err)throw n.msg||o[n.err];return n.result}p.prototype.push=function(e,t){var n,o,s=this.strm,u=this.options.chunkSize;if(this.ended)return!1;o=t===~~t?t:!0===t?4:0,typeof e==`string`?s.input=a.string2buf(e):c.call(e)===`[object ArrayBuffer]`?s.input=new Uint8Array(e):s.input=e,s.next_in=0,s.avail_in=s.input.length;do{if(s.avail_out===0&&(s.output=new i.Buf8(u),s.next_out=0,s.avail_out=u),(n=r.deflate(s,o))!==1&&n!==l)return this.onEnd(n),!(this.ended=!0);s.avail_out!==0&&(s.avail_in!==0||o!==4&&o!==2)||(this.options.to===`string`?this.onData(a.buf2binstring(i.shrinkBuf(s.output,s.next_out))):this.onData(i.shrinkBuf(s.output,s.next_out)))}while((0<s.avail_in||s.avail_out===0)&&n!==1);return o===4?(n=r.deflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===l):o!==2||(this.onEnd(l),!(s.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&(this.options.to===`string`?this.result=this.chunks.join(``):this.result=i.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},n.Deflate=p,n.deflate=m,n.deflateRaw=function(e,t){return(t||={}).raw=!0,m(e,t)},n.gzip=function(e,t){return(t||={}).gzip=!0,m(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,n){var r=e(`./zlib/inflate`),i=e(`./utils/common`),a=e(`./utils/strings`),o=e(`./zlib/constants`),s=e(`./zlib/messages`),c=e(`./zlib/zstream`),l=e(`./zlib/gzheader`),u=Object.prototype.toString;function d(e){if(!(this instanceof d))return new d(e);this.options=i.assign({chunkSize:16384,windowBits:0,to:``},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,t.windowBits===0&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&!(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg=``,this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var n=r.inflateInit2(this.strm,t.windowBits);if(n!==o.Z_OK)throw Error(s[n]);this.header=new l,r.inflateGetHeader(this.strm,this.header)}function f(e,t){var n=new d(t);if(n.push(e,!0),n.err)throw n.msg||s[n.err];return n.result}d.prototype.push=function(e,t){var n,s,c,l,d,f,p=this.strm,m=this.options.chunkSize,h=this.options.dictionary,g=!1;if(this.ended)return!1;s=t===~~t?t:!0===t?o.Z_FINISH:o.Z_NO_FLUSH,typeof e==`string`?p.input=a.binstring2buf(e):u.call(e)===`[object ArrayBuffer]`?p.input=new Uint8Array(e):p.input=e,p.next_in=0,p.avail_in=p.input.length;do{if(p.avail_out===0&&(p.output=new i.Buf8(m),p.next_out=0,p.avail_out=m),(n=r.inflate(p,o.Z_NO_FLUSH))===o.Z_NEED_DICT&&h&&(f=typeof h==`string`?a.string2buf(h):u.call(h)===`[object ArrayBuffer]`?new Uint8Array(h):h,n=r.inflateSetDictionary(this.strm,f)),n===o.Z_BUF_ERROR&&!0===g&&(n=o.Z_OK,g=!1),n!==o.Z_STREAM_END&&n!==o.Z_OK)return this.onEnd(n),!(this.ended=!0);p.next_out&&(p.avail_out!==0&&n!==o.Z_STREAM_END&&(p.avail_in!==0||s!==o.Z_FINISH&&s!==o.Z_SYNC_FLUSH)||(this.options.to===`string`?(c=a.utf8border(p.output,p.next_out),l=p.next_out-c,d=a.buf2string(p.output,c),p.next_out=l,p.avail_out=m-l,l&&i.arraySet(p.output,p.output,c,l,0),this.onData(d)):this.onData(i.shrinkBuf(p.output,p.next_out)))),p.avail_in===0&&p.avail_out===0&&(g=!0)}while((0<p.avail_in||p.avail_out===0)&&n!==o.Z_STREAM_END);return n===o.Z_STREAM_END&&(s=o.Z_FINISH),s===o.Z_FINISH?(n=r.inflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===o.Z_OK):s!==o.Z_SYNC_FLUSH||(this.onEnd(o.Z_OK),!(p.avail_out=0))},d.prototype.onData=function(e){this.chunks.push(e)},d.prototype.onEnd=function(e){e===o.Z_OK&&(this.options.to===`string`?this.result=this.chunks.join(``):this.result=i.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},n.Inflate=d,n.inflate=f,n.inflateRaw=function(e,t){return(t||={}).raw=!0,f(e,t)},n.ungzip=f},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,n){var r=typeof Uint8Array<`u`&&typeof Uint16Array<`u`&&typeof Int32Array<`u`;n.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var n=t.shift();if(n){if(typeof n!=`object`)throw TypeError(n+`must be non-object`);for(var r in n)n.hasOwnProperty(r)&&(e[r]=n[r])}}return e},n.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,n,r,i){if(t.subarray&&e.subarray)e.set(t.subarray(n,n+r),i);else for(var a=0;a<r;a++)e[i+a]=t[n+a]},flattenChunks:function(e){var t,n,r,i,a,o;for(t=r=0,n=e.length;t<n;t++)r+=e[t].length;for(o=new Uint8Array(r),t=i=0,n=e.length;t<n;t++)a=e[t],o.set(a,i),i+=a.length;return o}},a={arraySet:function(e,t,n,r,i){for(var a=0;a<r;a++)e[i+a]=t[n+a]},flattenChunks:function(e){return[].concat.apply([],e)}};n.setTyped=function(e){e?(n.Buf8=Uint8Array,n.Buf16=Uint16Array,n.Buf32=Int32Array,n.assign(n,i)):(n.Buf8=Array,n.Buf16=Array,n.Buf32=Array,n.assign(n,a))},n.setTyped(r)},{}],42:[function(e,t,n){var r=e(`./common`),i=!0,a=!0;try{String.fromCharCode.apply(null,[0])}catch{i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{a=!1}for(var o=new r.Buf8(256),s=0;s<256;s++)o[s]=252<=s?6:248<=s?5:240<=s?4:224<=s?3:192<=s?2:1;function c(e,t){if(t<65537&&(e.subarray&&a||!e.subarray&&i))return String.fromCharCode.apply(null,r.shrinkBuf(e,t));for(var n=``,o=0;o<t;o++)n+=String.fromCharCode(e[o]);return n}o[254]=o[254]=1,n.string2buf=function(e){var t,n,i,a,o,s=e.length,c=0;for(a=0;a<s;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(i=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(i-56320),a++),c+=n<128?1:n<2048?2:n<65536?3:4;for(t=new r.Buf8(c),a=o=0;o<c;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(i=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(i-56320),a++),n<128?t[o++]=n:(n<2048?t[o++]=192|n>>>6:(n<65536?t[o++]=224|n>>>12:(t[o++]=240|n>>>18,t[o++]=128|n>>>12&63),t[o++]=128|n>>>6&63),t[o++]=128|63&n);return t},n.buf2binstring=function(e){return c(e,e.length)},n.binstring2buf=function(e){for(var t=new r.Buf8(e.length),n=0,i=t.length;n<i;n++)t[n]=e.charCodeAt(n);return t},n.buf2string=function(e,t){var n,r,i,a,s=t||e.length,l=Array(2*s);for(n=r=0;n<s;)if((i=e[n++])<128)l[r++]=i;else if(4<(a=o[i]))l[r++]=65533,n+=a-1;else{for(i&=a===2?31:a===3?15:7;1<a&&n<s;)i=i<<6|63&e[n++],a--;1<a?l[r++]=65533:i<65536?l[r++]=i:(i-=65536,l[r++]=55296|i>>10&1023,l[r++]=56320|1023&i)}return c(l,r)},n.utf8border=function(e,t){var n;for((t||=e.length)>e.length&&(t=e.length),n=t-1;0<=n&&(192&e[n])==128;)n--;return n<0||n===0?t:n+o[e[n]]>t?n:t}},{"./common":41}],43:[function(e,t,n){t.exports=function(e,t,n,r){for(var i=65535&e|0,a=e>>>16&65535|0,o=0;n!==0;){for(n-=o=2e3<n?2e3:n;a=a+(i=i+t[r++]|0)|0,--o;);i%=65521,a%=65521}return i|a<<16|0}},{}],44:[function(e,t,n){t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,n){var r=function(){for(var e,t=[],n=0;n<256;n++){e=n;for(var r=0;r<8;r++)e=1&e?3988292384^e>>>1:e>>>1;t[n]=e}return t}();t.exports=function(e,t,n,i){var a=r,o=i+n;e^=-1;for(var s=i;s<o;s++)e=e>>>8^a[255&(e^t[s])];return-1^e}},{}],46:[function(e,t,n){var r,i=e(`../utils/common`),a=e(`./trees`),o=e(`./adler32`),s=e(`./crc32`),c=e(`./messages`),l=0,u=4,d=0,f=-2,p=-1,m=4,h=2,g=8,_=9,v=286,y=30,b=19,x=2*v+1,S=15,C=3,w=258,T=w+C+1,E=42,D=113,O=1,k=2,A=3,j=4;function M(e,t){return e.msg=c[t],t}function ee(e){return(e<<1)-(4<e?9:0)}function te(e){for(var t=e.length;0<=--t;)e[t]=0}function N(e){var t=e.state,n=t.pending;n>e.avail_out&&(n=e.avail_out),n!==0&&(i.arraySet(e.output,t.pending_buf,t.pending_out,n,e.next_out),e.next_out+=n,t.pending_out+=n,e.total_out+=n,e.avail_out-=n,t.pending-=n,t.pending===0&&(t.pending_out=0))}function P(e,t){a._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,N(e.strm)}function F(e,t){e.pending_buf[e.pending++]=t}function I(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function L(e,t){var n,r,i=e.max_chain_length,a=e.strstart,o=e.prev_length,s=e.nice_match,c=e.strstart>e.w_size-T?e.strstart-(e.w_size-T):0,l=e.window,u=e.w_mask,d=e.prev,f=e.strstart+w,p=l[a+o-1],m=l[a+o];e.prev_length>=e.good_match&&(i>>=2),s>e.lookahead&&(s=e.lookahead);do if(l[(n=t)+o]===m&&l[n+o-1]===p&&l[n]===l[a]&&l[++n]===l[a+1]){a+=2,n++;do;while(l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&a<f);if(r=w-(f-a),a=f-w,o<r){if(e.match_start=t,s<=(o=r))break;p=l[a+o-1],m=l[a+o]}}while((t=d[t&u])>c&&--i!=0);return o<=e.lookahead?o:e.lookahead}function R(e){var t,n,r,a,c,l,u,d,f,p,m=e.w_size;do{if(a=e.window_size-e.lookahead-e.strstart,e.strstart>=m+(m-T)){for(i.arraySet(e.window,e.window,m,m,0),e.match_start-=m,e.strstart-=m,e.block_start-=m,t=n=e.hash_size;r=e.head[--t],e.head[t]=m<=r?r-m:0,--n;);for(t=n=m;r=e.prev[--t],e.prev[t]=m<=r?r-m:0,--n;);a+=m}if(e.strm.avail_in===0)break;if(l=e.strm,u=e.window,d=e.strstart+e.lookahead,f=a,p=void 0,p=l.avail_in,f<p&&(p=f),n=p===0?0:(l.avail_in-=p,i.arraySet(u,l.input,l.next_in,p,d),l.state.wrap===1?l.adler=o(l.adler,u,p,d):l.state.wrap===2&&(l.adler=s(l.adler,u,p,d)),l.next_in+=p,l.total_in+=p,p),e.lookahead+=n,e.lookahead+e.insert>=C)for(c=e.strstart-e.insert,e.ins_h=e.window[c],e.ins_h=(e.ins_h<<e.hash_shift^e.window[c+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[c+C-1])&e.hash_mask,e.prev[c&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=c,c++,e.insert--,!(e.lookahead+e.insert<C)););}while(e.lookahead<T&&e.strm.avail_in!==0)}function ne(e,t){for(var n,r;;){if(e.lookahead<T){if(R(e),e.lookahead<T&&t===l)return O;if(e.lookahead===0)break}if(n=0,e.lookahead>=C&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),n!==0&&e.strstart-n<=e.w_size-T&&(e.match_length=L(e,n)),e.match_length>=C)if(r=a._tr_tally(e,e.strstart-e.match_start,e.match_length-C),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=C){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,--e.match_length!=0;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else r=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(r&&(P(e,!1),e.strm.avail_out===0))return O}return e.insert=e.strstart<C-1?e.strstart:C-1,t===u?(P(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(P(e,!1),e.strm.avail_out===0)?O:k}function re(e,t){for(var n,r,i;;){if(e.lookahead<T){if(R(e),e.lookahead<T&&t===l)return O;if(e.lookahead===0)break}if(n=0,e.lookahead>=C&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=C-1,n!==0&&e.prev_length<e.max_lazy_match&&e.strstart-n<=e.w_size-T&&(e.match_length=L(e,n),e.match_length<=5&&(e.strategy===1||e.match_length===C&&4096<e.strstart-e.match_start)&&(e.match_length=C-1)),e.prev_length>=C&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-C,r=a._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-C),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),--e.prev_length!=0;);if(e.match_available=0,e.match_length=C-1,e.strstart++,r&&(P(e,!1),e.strm.avail_out===0))return O}else if(e.match_available){if((r=a._tr_tally(e,0,e.window[e.strstart-1]))&&P(e,!1),e.strstart++,e.lookahead--,e.strm.avail_out===0)return O}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&=(r=a._tr_tally(e,0,e.window[e.strstart-1]),0),e.insert=e.strstart<C-1?e.strstart:C-1,t===u?(P(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(P(e,!1),e.strm.avail_out===0)?O:k}function ie(e,t,n,r,i){this.good_length=e,this.max_lazy=t,this.nice_length=n,this.max_chain=r,this.func=i}function ae(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=g,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new i.Buf16(2*x),this.dyn_dtree=new i.Buf16(2*(2*y+1)),this.bl_tree=new i.Buf16(2*(2*b+1)),te(this.dyn_ltree),te(this.dyn_dtree),te(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new i.Buf16(S+1),this.heap=new i.Buf16(2*v+1),te(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new i.Buf16(2*v+1),te(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function oe(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=h,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?E:D,e.adler=t.wrap===2?0:1,t.last_flush=l,a._tr_init(t),d):M(e,f)}function se(e){var t=oe(e);return t===d&&function(e){e.window_size=2*e.w_size,te(e.head),e.max_lazy_match=r[e.level].max_lazy,e.good_match=r[e.level].good_length,e.nice_match=r[e.level].nice_length,e.max_chain_length=r[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=C-1,e.match_available=0,e.ins_h=0}(e.state),t}function ce(e,t,n,r,a,o){if(!e)return f;var s=1;if(t===p&&(t=6),r<0?(s=0,r=-r):15<r&&(s=2,r-=16),a<1||_<a||n!==g||r<8||15<r||t<0||9<t||o<0||m<o)return M(e,f);r===8&&(r=9);var c=new ae;return(e.state=c).strm=e,c.wrap=s,c.gzhead=null,c.w_bits=r,c.w_size=1<<c.w_bits,c.w_mask=c.w_size-1,c.hash_bits=a+7,c.hash_size=1<<c.hash_bits,c.hash_mask=c.hash_size-1,c.hash_shift=~~((c.hash_bits+C-1)/C),c.window=new i.Buf8(2*c.w_size),c.head=new i.Buf16(c.hash_size),c.prev=new i.Buf16(c.w_size),c.lit_bufsize=1<<a+6,c.pending_buf_size=4*c.lit_bufsize,c.pending_buf=new i.Buf8(c.pending_buf_size),c.d_buf=1*c.lit_bufsize,c.l_buf=3*c.lit_bufsize,c.level=t,c.strategy=o,c.method=n,se(e)}r=[new ie(0,0,0,0,function(e,t){var n=65535;for(n>e.pending_buf_size-5&&(n=e.pending_buf_size-5);;){if(e.lookahead<=1){if(R(e),e.lookahead===0&&t===l)return O;if(e.lookahead===0)break}e.strstart+=e.lookahead,e.lookahead=0;var r=e.block_start+n;if((e.strstart===0||e.strstart>=r)&&(e.lookahead=e.strstart-r,e.strstart=r,P(e,!1),e.strm.avail_out===0)||e.strstart-e.block_start>=e.w_size-T&&(P(e,!1),e.strm.avail_out===0))return O}return e.insert=0,t===u?(P(e,!0),e.strm.avail_out===0?A:j):(e.strstart>e.block_start&&(P(e,!1),e.strm.avail_out),O)}),new ie(4,4,8,4,ne),new ie(4,5,16,8,ne),new ie(4,6,32,32,ne),new ie(4,4,16,16,re),new ie(8,16,32,32,re),new ie(8,16,128,128,re),new ie(8,32,128,256,re),new ie(32,128,258,1024,re),new ie(32,258,258,4096,re)],n.deflateInit=function(e,t){return ce(e,t,g,15,8,0)},n.deflateInit2=ce,n.deflateReset=se,n.deflateResetKeep=oe,n.deflateSetHeader=function(e,t){return e&&e.state&&e.state.wrap===2?(e.state.gzhead=t,d):f},n.deflate=function(e,t){var n,i,o,c;if(!e||!e.state||5<t||t<0)return e?M(e,f):f;if(i=e.state,!e.output||!e.input&&e.avail_in!==0||i.status===666&&t!==u)return M(e,e.avail_out===0?-5:f);if(i.strm=e,n=i.last_flush,i.last_flush=t,i.status===E)if(i.wrap===2)e.adler=0,F(i,31),F(i,139),F(i,8),i.gzhead?(F(i,(i.gzhead.text?1:0)+(i.gzhead.hcrc?2:0)+(i.gzhead.extra?4:0)+(i.gzhead.name?8:0)+(i.gzhead.comment?16:0)),F(i,255&i.gzhead.time),F(i,i.gzhead.time>>8&255),F(i,i.gzhead.time>>16&255),F(i,i.gzhead.time>>24&255),F(i,i.level===9?2:2<=i.strategy||i.level<2?4:0),F(i,255&i.gzhead.os),i.gzhead.extra&&i.gzhead.extra.length&&(F(i,255&i.gzhead.extra.length),F(i,i.gzhead.extra.length>>8&255)),i.gzhead.hcrc&&(e.adler=s(e.adler,i.pending_buf,i.pending,0)),i.gzindex=0,i.status=69):(F(i,0),F(i,0),F(i,0),F(i,0),F(i,0),F(i,i.level===9?2:2<=i.strategy||i.level<2?4:0),F(i,3),i.status=D);else{var p=g+(i.w_bits-8<<4)<<8;p|=(2<=i.strategy||i.level<2?0:i.level<6?1:i.level===6?2:3)<<6,i.strstart!==0&&(p|=32),p+=31-p%31,i.status=D,I(i,p),i.strstart!==0&&(I(i,e.adler>>>16),I(i,65535&e.adler)),e.adler=1}if(i.status===69)if(i.gzhead.extra){for(o=i.pending;i.gzindex<(65535&i.gzhead.extra.length)&&(i.pending!==i.pending_buf_size||(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),N(e),o=i.pending,i.pending!==i.pending_buf_size));)F(i,255&i.gzhead.extra[i.gzindex]),i.gzindex++;i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),i.gzindex===i.gzhead.extra.length&&(i.gzindex=0,i.status=73)}else i.status=73;if(i.status===73)if(i.gzhead.name){o=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),N(e),o=i.pending,i.pending===i.pending_buf_size)){c=1;break}c=i.gzindex<i.gzhead.name.length?255&i.gzhead.name.charCodeAt(i.gzindex++):0,F(i,c)}while(c!==0);i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),c===0&&(i.gzindex=0,i.status=91)}else i.status=91;if(i.status===91)if(i.gzhead.comment){o=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),N(e),o=i.pending,i.pending===i.pending_buf_size)){c=1;break}c=i.gzindex<i.gzhead.comment.length?255&i.gzhead.comment.charCodeAt(i.gzindex++):0,F(i,c)}while(c!==0);i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),c===0&&(i.status=103)}else i.status=103;if(i.status===103&&(i.gzhead.hcrc?(i.pending+2>i.pending_buf_size&&N(e),i.pending+2<=i.pending_buf_size&&(F(i,255&e.adler),F(i,e.adler>>8&255),e.adler=0,i.status=D)):i.status=D),i.pending!==0){if(N(e),e.avail_out===0)return i.last_flush=-1,d}else if(e.avail_in===0&&ee(t)<=ee(n)&&t!==u)return M(e,-5);if(i.status===666&&e.avail_in!==0)return M(e,-5);if(e.avail_in!==0||i.lookahead!==0||t!==l&&i.status!==666){var m=i.strategy===2?function(e,t){for(var n;;){if(e.lookahead===0&&(R(e),e.lookahead===0)){if(t===l)return O;break}if(e.match_length=0,n=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,n&&(P(e,!1),e.strm.avail_out===0))return O}return e.insert=0,t===u?(P(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(P(e,!1),e.strm.avail_out===0)?O:k}(i,t):i.strategy===3?function(e,t){for(var n,r,i,o,s=e.window;;){if(e.lookahead<=w){if(R(e),e.lookahead<=w&&t===l)return O;if(e.lookahead===0)break}if(e.match_length=0,e.lookahead>=C&&0<e.strstart&&(r=s[i=e.strstart-1])===s[++i]&&r===s[++i]&&r===s[++i]){o=e.strstart+w;do;while(r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&i<o);e.match_length=w-(o-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=C?(n=a._tr_tally(e,1,e.match_length-C),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(n=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),n&&(P(e,!1),e.strm.avail_out===0))return O}return e.insert=0,t===u?(P(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(P(e,!1),e.strm.avail_out===0)?O:k}(i,t):r[i.level].func(i,t);if(m!==A&&m!==j||(i.status=666),m===O||m===A)return e.avail_out===0&&(i.last_flush=-1),d;if(m===k&&(t===1?a._tr_align(i):t!==5&&(a._tr_stored_block(i,0,0,!1),t===3&&(te(i.head),i.lookahead===0&&(i.strstart=0,i.block_start=0,i.insert=0))),N(e),e.avail_out===0))return i.last_flush=-1,d}return t===u?i.wrap<=0?1:(i.wrap===2?(F(i,255&e.adler),F(i,e.adler>>8&255),F(i,e.adler>>16&255),F(i,e.adler>>24&255),F(i,255&e.total_in),F(i,e.total_in>>8&255),F(i,e.total_in>>16&255),F(i,e.total_in>>24&255)):(I(i,e.adler>>>16),I(i,65535&e.adler)),N(e),0<i.wrap&&(i.wrap=-i.wrap),i.pending===0?1:d):d},n.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==E&&t!==69&&t!==73&&t!==91&&t!==103&&t!==D&&t!==666?M(e,f):(e.state=null,t===D?M(e,-3):d):f},n.deflateSetDictionary=function(e,t){var n,r,a,s,c,l,u,p,m=t.length;if(!e||!e.state||(s=(n=e.state).wrap)===2||s===1&&n.status!==E||n.lookahead)return f;for(s===1&&(e.adler=o(e.adler,t,m,0)),n.wrap=0,m>=n.w_size&&(s===0&&(te(n.head),n.strstart=0,n.block_start=0,n.insert=0),p=new i.Buf8(n.w_size),i.arraySet(p,t,m-n.w_size,n.w_size,0),t=p,m=n.w_size),c=e.avail_in,l=e.next_in,u=e.input,e.avail_in=m,e.next_in=0,e.input=t,R(n);n.lookahead>=C;){for(r=n.strstart,a=n.lookahead-(C-1);n.ins_h=(n.ins_h<<n.hash_shift^n.window[r+C-1])&n.hash_mask,n.prev[r&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=r,r++,--a;);n.strstart=r,n.lookahead=C-1,R(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=C-1,n.match_available=0,e.next_in=l,e.input=u,e.avail_in=c,n.wrap=s,d},n.deflateInfo=`pako deflate (from Nodeca project)`},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,n){t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name=``,this.comment=``,this.hcrc=0,this.done=!1}},{}],48:[function(e,t,n){t.exports=function(e,t){var n=e.state,r=e.next_in,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T=e.input,E;i=r+(e.avail_in-5),a=e.next_out,E=e.output,o=a-(t-e.avail_out),s=a+(e.avail_out-257),c=n.dmax,l=n.wsize,u=n.whave,d=n.wnext,f=n.window,p=n.hold,m=n.bits,h=n.lencode,g=n.distcode,_=(1<<n.lenbits)-1,v=(1<<n.distbits)-1;e:do{m<15&&(p+=T[r++]<<m,m+=8,p+=T[r++]<<m,m+=8),y=h[p&_];t:for(;;){if(p>>>=b=y>>>24,m-=b,(b=y>>>16&255)==0)E[a++]=65535&y;else{if(!(16&b)){if(!(64&b)){y=h[(65535&y)+(p&(1<<b)-1)];continue t}if(32&b){n.mode=12;break e}e.msg=`invalid literal/length code`,n.mode=30;break e}x=65535&y,(b&=15)&&(m<b&&(p+=T[r++]<<m,m+=8),x+=p&(1<<b)-1,p>>>=b,m-=b),m<15&&(p+=T[r++]<<m,m+=8,p+=T[r++]<<m,m+=8),y=g[p&v];r:for(;;){if(p>>>=b=y>>>24,m-=b,!(16&(b=y>>>16&255))){if(!(64&b)){y=g[(65535&y)+(p&(1<<b)-1)];continue r}e.msg=`invalid distance code`,n.mode=30;break e}if(S=65535&y,m<(b&=15)&&(p+=T[r++]<<m,(m+=8)<b&&(p+=T[r++]<<m,m+=8)),c<(S+=p&(1<<b)-1)){e.msg=`invalid distance too far back`,n.mode=30;break e}if(p>>>=b,m-=b,(b=a-o)<S){if(u<(b=S-b)&&n.sane){e.msg=`invalid distance too far back`,n.mode=30;break e}if(w=f,(C=0)===d){if(C+=l-b,b<x){for(x-=b;E[a++]=f[C++],--b;);C=a-S,w=E}}else if(d<b){if(C+=l+d-b,(b-=d)<x){for(x-=b;E[a++]=f[C++],--b;);if(C=0,d<x){for(x-=b=d;E[a++]=f[C++],--b;);C=a-S,w=E}}}else if(C+=d-b,b<x){for(x-=b;E[a++]=f[C++],--b;);C=a-S,w=E}for(;2<x;)E[a++]=w[C++],E[a++]=w[C++],E[a++]=w[C++],x-=3;x&&(E[a++]=w[C++],1<x&&(E[a++]=w[C++]))}else{for(C=a-S;E[a++]=E[C++],E[a++]=E[C++],E[a++]=E[C++],2<(x-=3););x&&(E[a++]=E[C++],1<x&&(E[a++]=E[C++]))}break}}break}}while(r<i&&a<s);r-=x=m>>3,p&=(1<<(m-=x<<3))-1,e.next_in=r,e.next_out=a,e.avail_in=r<i?i-r+5:5-(r-i),e.avail_out=a<s?s-a+257:257-(a-s),n.hold=p,n.bits=m}},{}],49:[function(e,t,n){var r=e(`../utils/common`),i=e(`./adler32`),a=e(`./crc32`),o=e(`./inffast`),s=e(`./inftrees`),c=1,l=2,u=0,d=-2,f=1,p=852,m=592;function h(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function g(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new r.Buf16(320),this.work=new r.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function _(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg=``,t.wrap&&(e.adler=1&t.wrap),t.mode=f,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new r.Buf32(p),t.distcode=t.distdyn=new r.Buf32(m),t.sane=1,t.back=-1,u):d}function v(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,_(e)):d}function y(e,t){var n,r;return e&&e.state?(r=e.state,t<0?(n=0,t=-t):(n=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?d:(r.window!==null&&r.wbits!==t&&(r.window=null),r.wrap=n,r.wbits=t,v(e))):d}function b(e,t){var n,r;return e?(r=new g,(e.state=r).window=null,(n=y(e,t))!==u&&(e.state=null),n):d}var x,S,C=!0;function w(e){if(C){var t;for(x=new r.Buf32(512),S=new r.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(s(c,e.lens,0,288,x,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;s(l,e.lens,0,32,S,0,e.work,{bits:5}),C=!1}e.lencode=x,e.lenbits=9,e.distcode=S,e.distbits=5}function T(e,t,n,i){var a,o=e.state;return o.window===null&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new r.Buf8(o.wsize)),i>=o.wsize?(r.arraySet(o.window,t,n-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):(i<(a=o.wsize-o.wnext)&&(a=i),r.arraySet(o.window,t,n-i,a,o.wnext),(i-=a)?(r.arraySet(o.window,t,n-i,i,0),o.wnext=i,o.whave=o.wsize):(o.wnext+=a,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=a))),0}n.inflateReset=v,n.inflateReset2=y,n.inflateResetKeep=_,n.inflateInit=function(e){return b(e,15)},n.inflateInit2=b,n.inflate=function(e,t){var n,p,m,g,_,v,y,b,x,S,C,E,D,O,k,A,j,M,ee,te,N,P,F,I,L=0,R=new r.Buf8(4),ne=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&e.avail_in!==0)return d;(n=e.state).mode===12&&(n.mode=13),_=e.next_out,m=e.output,y=e.avail_out,g=e.next_in,p=e.input,v=e.avail_in,b=n.hold,x=n.bits,S=v,C=y,P=u;e:for(;;)switch(n.mode){case f:if(n.wrap===0){n.mode=13;break}for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(2&n.wrap&&b===35615){R[n.check=0]=255&b,R[1]=b>>>8&255,n.check=a(n.check,R,2,0),x=b=0,n.mode=2;break}if(n.flags=0,n.head&&(n.head.done=!1),!(1&n.wrap)||(((255&b)<<8)+(b>>8))%31){e.msg=`incorrect header check`,n.mode=30;break}if((15&b)!=8){e.msg=`unknown compression method`,n.mode=30;break}if(x-=4,N=8+(15&(b>>>=4)),n.wbits===0)n.wbits=N;else if(N>n.wbits){e.msg=`invalid window size`,n.mode=30;break}n.dmax=1<<N,e.adler=n.check=1,n.mode=512&b?10:12,x=b=0;break;case 2:for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(n.flags=b,(255&n.flags)!=8){e.msg=`unknown compression method`,n.mode=30;break}if(57344&n.flags){e.msg=`unknown header flags set`,n.mode=30;break}n.head&&(n.head.text=b>>8&1),512&n.flags&&(R[0]=255&b,R[1]=b>>>8&255,n.check=a(n.check,R,2,0)),x=b=0,n.mode=3;case 3:for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.head&&(n.head.time=b),512&n.flags&&(R[0]=255&b,R[1]=b>>>8&255,R[2]=b>>>16&255,R[3]=b>>>24&255,n.check=a(n.check,R,4,0)),x=b=0,n.mode=4;case 4:for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.head&&(n.head.xflags=255&b,n.head.os=b>>8),512&n.flags&&(R[0]=255&b,R[1]=b>>>8&255,n.check=a(n.check,R,2,0)),x=b=0,n.mode=5;case 5:if(1024&n.flags){for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.length=b,n.head&&(n.head.extra_len=b),512&n.flags&&(R[0]=255&b,R[1]=b>>>8&255,n.check=a(n.check,R,2,0)),x=b=0}else n.head&&(n.head.extra=null);n.mode=6;case 6:if(1024&n.flags&&(v<(E=n.length)&&(E=v),E&&(n.head&&(N=n.head.extra_len-n.length,n.head.extra||(n.head.extra=Array(n.head.extra_len)),r.arraySet(n.head.extra,p,g,E,N)),512&n.flags&&(n.check=a(n.check,p,E,g)),v-=E,g+=E,n.length-=E),n.length))break e;n.length=0,n.mode=7;case 7:if(2048&n.flags){if(v===0)break e;for(E=0;N=p[g+ E++],n.head&&N&&n.length<65536&&(n.head.name+=String.fromCharCode(N)),N&&E<v;);if(512&n.flags&&(n.check=a(n.check,p,E,g)),v-=E,g+=E,N)break e}else n.head&&(n.head.name=null);n.length=0,n.mode=8;case 8:if(4096&n.flags){if(v===0)break e;for(E=0;N=p[g+ E++],n.head&&N&&n.length<65536&&(n.head.comment+=String.fromCharCode(N)),N&&E<v;);if(512&n.flags&&(n.check=a(n.check,p,E,g)),v-=E,g+=E,N)break e}else n.head&&(n.head.comment=null);n.mode=9;case 9:if(512&n.flags){for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b!==(65535&n.check)){e.msg=`header crc mismatch`,n.mode=30;break}x=b=0}n.head&&(n.head.hcrc=n.flags>>9&1,n.head.done=!0),e.adler=n.check=0,n.mode=12;break;case 10:for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}e.adler=n.check=h(b),x=b=0,n.mode=11;case 11:if(n.havedict===0)return e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,2;e.adler=n.check=1,n.mode=12;case 12:if(t===5||t===6)break e;case 13:if(n.last){b>>>=7&x,x-=7&x,n.mode=27;break}for(;x<3;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}switch(n.last=1&b,--x,3&(b>>>=1)){case 0:n.mode=14;break;case 1:if(w(n),n.mode=20,t!==6)break;b>>>=2,x-=2;break e;case 2:n.mode=17;break;case 3:e.msg=`invalid block type`,n.mode=30}b>>>=2,x-=2;break;case 14:for(b>>>=7&x,x-=7&x;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if((65535&b)!=(b>>>16^65535)){e.msg=`invalid stored block lengths`,n.mode=30;break}if(n.length=65535&b,x=b=0,n.mode=15,t===6)break e;case 15:n.mode=16;case 16:if(E=n.length){if(v<E&&(E=v),y<E&&(E=y),E===0)break e;r.arraySet(m,p,g,E,_),v-=E,g+=E,y-=E,_+=E,n.length-=E;break}n.mode=12;break;case 17:for(;x<14;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(n.nlen=257+(31&b),b>>>=5,x-=5,n.ndist=1+(31&b),b>>>=5,x-=5,n.ncode=4+(15&b),b>>>=4,x-=4,286<n.nlen||30<n.ndist){e.msg=`too many length or distance symbols`,n.mode=30;break}n.have=0,n.mode=18;case 18:for(;n.have<n.ncode;){for(;x<3;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.lens[ne[n.have++]]=7&b,b>>>=3,x-=3}for(;n.have<19;)n.lens[ne[n.have++]]=0;if(n.lencode=n.lendyn,n.lenbits=7,F={bits:n.lenbits},P=s(0,n.lens,0,19,n.lencode,0,n.work,F),n.lenbits=F.bits,P){e.msg=`invalid code lengths set`,n.mode=30;break}n.have=0,n.mode=19;case 19:for(;n.have<n.nlen+n.ndist;){for(;A=(L=n.lencode[b&(1<<n.lenbits)-1])>>>16&255,j=65535&L,!((k=L>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(j<16)b>>>=k,x-=k,n.lens[n.have++]=j;else{if(j===16){for(I=k+2;x<I;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b>>>=k,x-=k,n.have===0){e.msg=`invalid bit length repeat`,n.mode=30;break}N=n.lens[n.have-1],E=3+(3&b),b>>>=2,x-=2}else if(j===17){for(I=k+3;x<I;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}x-=k,N=0,E=3+(7&(b>>>=k)),b>>>=3,x-=3}else{for(I=k+7;x<I;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}x-=k,N=0,E=11+(127&(b>>>=k)),b>>>=7,x-=7}if(n.have+E>n.nlen+n.ndist){e.msg=`invalid bit length repeat`,n.mode=30;break}for(;E--;)n.lens[n.have++]=N}}if(n.mode===30)break;if(n.lens[256]===0){e.msg=`invalid code -- missing end-of-block`,n.mode=30;break}if(n.lenbits=9,F={bits:n.lenbits},P=s(c,n.lens,0,n.nlen,n.lencode,0,n.work,F),n.lenbits=F.bits,P){e.msg=`invalid literal/lengths set`,n.mode=30;break}if(n.distbits=6,n.distcode=n.distdyn,F={bits:n.distbits},P=s(l,n.lens,n.nlen,n.ndist,n.distcode,0,n.work,F),n.distbits=F.bits,P){e.msg=`invalid distances set`,n.mode=30;break}if(n.mode=20,t===6)break e;case 20:n.mode=21;case 21:if(6<=v&&258<=y){e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,o(e,C),_=e.next_out,m=e.output,y=e.avail_out,g=e.next_in,p=e.input,v=e.avail_in,b=n.hold,x=n.bits,n.mode===12&&(n.back=-1);break}for(n.back=0;A=(L=n.lencode[b&(1<<n.lenbits)-1])>>>16&255,j=65535&L,!((k=L>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(A&&!(240&A)){for(M=k,ee=A,te=j;A=(L=n.lencode[te+((b&(1<<M+ee)-1)>>M)])>>>16&255,j=65535&L,!(M+(k=L>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}b>>>=M,x-=M,n.back+=M}if(b>>>=k,x-=k,n.back+=k,n.length=j,A===0){n.mode=26;break}if(32&A){n.back=-1,n.mode=12;break}if(64&A){e.msg=`invalid literal/length code`,n.mode=30;break}n.extra=15&A,n.mode=22;case 22:if(n.extra){for(I=n.extra;x<I;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.length+=b&(1<<n.extra)-1,b>>>=n.extra,x-=n.extra,n.back+=n.extra}n.was=n.length,n.mode=23;case 23:for(;A=(L=n.distcode[b&(1<<n.distbits)-1])>>>16&255,j=65535&L,!((k=L>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(!(240&A)){for(M=k,ee=A,te=j;A=(L=n.distcode[te+((b&(1<<M+ee)-1)>>M)])>>>16&255,j=65535&L,!(M+(k=L>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}b>>>=M,x-=M,n.back+=M}if(b>>>=k,x-=k,n.back+=k,64&A){e.msg=`invalid distance code`,n.mode=30;break}n.offset=j,n.extra=15&A,n.mode=24;case 24:if(n.extra){for(I=n.extra;x<I;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.offset+=b&(1<<n.extra)-1,b>>>=n.extra,x-=n.extra,n.back+=n.extra}if(n.offset>n.dmax){e.msg=`invalid distance too far back`,n.mode=30;break}n.mode=25;case 25:if(y===0)break e;if(E=C-y,n.offset>E){if((E=n.offset-E)>n.whave&&n.sane){e.msg=`invalid distance too far back`,n.mode=30;break}D=E>n.wnext?(E-=n.wnext,n.wsize-E):n.wnext-E,E>n.length&&(E=n.length),O=n.window}else O=m,D=_-n.offset,E=n.length;for(y<E&&(E=y),y-=E,n.length-=E;m[_++]=O[D++],--E;);n.length===0&&(n.mode=21);break;case 26:if(y===0)break e;m[_++]=n.length,y--,n.mode=21;break;case 27:if(n.wrap){for(;x<32;){if(v===0)break e;v--,b|=p[g++]<<x,x+=8}if(C-=y,e.total_out+=C,n.total+=C,C&&(e.adler=n.check=n.flags?a(n.check,m,C,_-C):i(n.check,m,C,_-C)),C=y,(n.flags?b:h(b))!==n.check){e.msg=`incorrect data check`,n.mode=30;break}x=b=0}n.mode=28;case 28:if(n.wrap&&n.flags){for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b!==(4294967295&n.total)){e.msg=`incorrect length check`,n.mode=30;break}x=b=0}n.mode=29;case 29:P=1;break e;case 30:P=-3;break e;case 31:return-4;case 32:default:return d}return e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,(n.wsize||C!==e.avail_out&&n.mode<30&&(n.mode<27||t!==4))&&T(e,e.output,e.next_out,C-e.avail_out)?(n.mode=31,-4):(S-=e.avail_in,C-=e.avail_out,e.total_in+=S,e.total_out+=C,n.total+=C,n.wrap&&C&&(e.adler=n.check=n.flags?a(n.check,m,C,e.next_out-C):i(n.check,m,C,e.next_out-C)),e.data_type=n.bits+(n.last?64:0)+(n.mode===12?128:0)+(n.mode===20||n.mode===15?256:0),(S==0&&C===0||t===4)&&P===u&&(P=-5),P)},n.inflateEnd=function(e){if(!e||!e.state)return d;var t=e.state;return t.window&&=null,e.state=null,u},n.inflateGetHeader=function(e,t){var n;return e&&e.state&&2&(n=e.state).wrap?((n.head=t).done=!1,u):d},n.inflateSetDictionary=function(e,t){var n,r=t.length;return e&&e.state?(n=e.state).wrap!==0&&n.mode!==11?d:n.mode===11&&i(1,t,r,0)!==n.check?-3:T(e,t,r,r)?(n.mode=31,-4):(n.havedict=1,u):d},n.inflateInfo=`pako inflate (from Nodeca project)`},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,n){var r=e(`../utils/common`),i=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],a=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],o=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],s=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,n,c,l,u,d,f){var p,m,h,g,_,v,y,b,x,S=f.bits,C=0,w=0,T=0,E=0,D=0,O=0,k=0,A=0,j=0,M=0,ee=null,te=0,N=new r.Buf16(16),P=new r.Buf16(16),F=null,I=0;for(C=0;C<=15;C++)N[C]=0;for(w=0;w<c;w++)N[t[n+w]]++;for(D=S,E=15;1<=E&&N[E]===0;E--);if(E<D&&(D=E),E===0)return l[u++]=20971520,l[u++]=20971520,f.bits=1,0;for(T=1;T<E&&N[T]===0;T++);for(D<T&&(D=T),C=A=1;C<=15;C++)if(A<<=1,(A-=N[C])<0)return-1;if(0<A&&(e===0||E!==1))return-1;for(P[1]=0,C=1;C<15;C++)P[C+1]=P[C]+N[C];for(w=0;w<c;w++)t[n+w]!==0&&(d[P[t[n+w]]++]=w);if(v=e===0?(ee=F=d,19):e===1?(ee=i,te-=257,F=a,I-=257,256):(ee=o,F=s,-1),C=T,_=u,k=w=M=0,h=-1,g=(j=1<<(O=D))-1,e===1&&852<j||e===2&&592<j)return 1;for(;;){for(y=C-k,x=d[w]<v?(b=0,d[w]):d[w]>v?(b=F[I+d[w]],ee[te+d[w]]):(b=96,0),p=1<<C-k,T=m=1<<O;l[_+(M>>k)+(m-=p)]=y<<24|b<<16|x|0,m!==0;);for(p=1<<C-1;M&p;)p>>=1;if(p===0?M=0:(M&=p-1,M+=p),w++,--N[C]==0){if(C===E)break;C=t[n+d[w]]}if(D<C&&(M&g)!==h){for(k===0&&(k=D),_+=T,A=1<<(O=C-k);O+k<E&&!((A-=N[O+k])<=0);)O++,A<<=1;if(j+=1<<O,e===1&&852<j||e===2&&592<j)return 1;l[h=M&g]=D<<24|O<<16|_-u|0}}return M!==0&&(l[_+M]=C-k<<24|4194304),f.bits=D,0}},{"../utils/common":41}],51:[function(e,t,n){t.exports={2:`need dictionary`,1:`stream end`,0:``,"-1":`file error`,"-2":`stream error`,"-3":`data error`,"-4":`insufficient memory`,"-5":`buffer error`,"-6":`incompatible version`}},{}],52:[function(e,t,n){var r=e(`../utils/common`),i=0,a=1;function o(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,c=29,l=256,u=l+1+c,d=30,f=19,p=2*u+1,m=15,h=16,g=7,_=256,v=16,y=17,b=18,x=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],S=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],C=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],w=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],T=Array(2*(u+2));o(T);var E=Array(2*d);o(E);var D=Array(512);o(D);var O=Array(256);o(O);var k=Array(c);o(k);var A,j,M,ee=Array(d);function te(e,t,n,r,i){this.static_tree=e,this.extra_bits=t,this.extra_base=n,this.elems=r,this.max_length=i,this.has_stree=e&&e.length}function N(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function P(e){return e<256?D[e]:D[256+(e>>>7)]}function F(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function I(e,t,n){e.bi_valid>h-n?(e.bi_buf|=t<<e.bi_valid&65535,F(e,e.bi_buf),e.bi_buf=t>>h-e.bi_valid,e.bi_valid+=n-h):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=n)}function L(e,t,n){I(e,n[2*t],n[2*t+1])}function R(e,t){for(var n=0;n|=1&e,e>>>=1,n<<=1,0<--t;);return n>>>1}function ne(e,t,n){var r,i,a=Array(m+1),o=0;for(r=1;r<=m;r++)a[r]=o=o+n[r-1]<<1;for(i=0;i<=t;i++){var s=e[2*i+1];s!==0&&(e[2*i]=R(a[s]++,s))}}function re(e){var t;for(t=0;t<u;t++)e.dyn_ltree[2*t]=0;for(t=0;t<d;t++)e.dyn_dtree[2*t]=0;for(t=0;t<f;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*_]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function ie(e){8<e.bi_valid?F(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function ae(e,t,n,r){var i=2*t,a=2*n;return e[i]<e[a]||e[i]===e[a]&&r[t]<=r[n]}function oe(e,t,n){for(var r=e.heap[n],i=n<<1;i<=e.heap_len&&(i<e.heap_len&&ae(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!ae(t,r,e.heap[i],e.depth));)e.heap[n]=e.heap[i],n=i,i<<=1;e.heap[n]=r}function se(e,t,n){var r,i,a,o,s=0;if(e.last_lit!==0)for(;r=e.pending_buf[e.d_buf+2*s]<<8|e.pending_buf[e.d_buf+2*s+1],i=e.pending_buf[e.l_buf+s],s++,r===0?L(e,i,t):(L(e,(a=O[i])+l+1,t),(o=x[a])!==0&&I(e,i-=k[a],o),L(e,a=P(--r),n),(o=S[a])!==0&&I(e,r-=ee[a],o)),s<e.last_lit;);L(e,_,t)}function ce(e,t){var n,r,i,a=t.dyn_tree,o=t.stat_desc.static_tree,s=t.stat_desc.has_stree,c=t.stat_desc.elems,l=-1;for(e.heap_len=0,e.heap_max=p,n=0;n<c;n++)a[2*n]===0?a[2*n+1]=0:(e.heap[++e.heap_len]=l=n,e.depth[n]=0);for(;e.heap_len<2;)a[2*(i=e.heap[++e.heap_len]=l<2?++l:0)]=1,e.depth[i]=0,e.opt_len--,s&&(e.static_len-=o[2*i+1]);for(t.max_code=l,n=e.heap_len>>1;1<=n;n--)oe(e,a,n);for(i=c;n=e.heap[1],e.heap[1]=e.heap[e.heap_len--],oe(e,a,1),r=e.heap[1],e.heap[--e.heap_max]=n,e.heap[--e.heap_max]=r,a[2*i]=a[2*n]+a[2*r],e.depth[i]=(e.depth[n]>=e.depth[r]?e.depth[n]:e.depth[r])+1,a[2*n+1]=a[2*r+1]=i,e.heap[1]=i++,oe(e,a,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var n,r,i,a,o,s,c=t.dyn_tree,l=t.max_code,u=t.stat_desc.static_tree,d=t.stat_desc.has_stree,f=t.stat_desc.extra_bits,h=t.stat_desc.extra_base,g=t.stat_desc.max_length,_=0;for(a=0;a<=m;a++)e.bl_count[a]=0;for(c[2*e.heap[e.heap_max]+1]=0,n=e.heap_max+1;n<p;n++)g<(a=c[2*c[2*(r=e.heap[n])+1]+1]+1)&&(a=g,_++),c[2*r+1]=a,l<r||(e.bl_count[a]++,o=0,h<=r&&(o=f[r-h]),s=c[2*r],e.opt_len+=s*(a+o),d&&(e.static_len+=s*(u[2*r+1]+o)));if(_!==0){do{for(a=g-1;e.bl_count[a]===0;)a--;e.bl_count[a]--,e.bl_count[a+1]+=2,e.bl_count[g]--,_-=2}while(0<_);for(a=g;a!==0;a--)for(r=e.bl_count[a];r!==0;)l<(i=e.heap[--n])||(c[2*i+1]!==a&&(e.opt_len+=(a-c[2*i+1])*c[2*i],c[2*i+1]=a),r--)}}(e,t),ne(a,l,e.bl_count)}function le(e,t,n){var r,i,a=-1,o=t[1],s=0,c=7,l=4;for(o===0&&(c=138,l=3),t[2*(n+1)+1]=65535,r=0;r<=n;r++)i=o,o=t[2*(r+1)+1],++s<c&&i===o||(s<l?e.bl_tree[2*i]+=s:i===0?s<=10?e.bl_tree[2*y]++:e.bl_tree[2*b]++:(i!==a&&e.bl_tree[2*i]++,e.bl_tree[2*v]++),a=i,l=(s=0)===o?(c=138,3):i===o?(c=6,3):(c=7,4))}function ue(e,t,n){var r,i,a=-1,o=t[1],s=0,c=7,l=4;for(o===0&&(c=138,l=3),r=0;r<=n;r++)if(i=o,o=t[2*(r+1)+1],!(++s<c&&i===o)){if(s<l)for(;L(e,i,e.bl_tree),--s!=0;);else i===0?s<=10?(L(e,y,e.bl_tree),I(e,s-3,3)):(L(e,b,e.bl_tree),I(e,s-11,7)):(i!==a&&(L(e,i,e.bl_tree),s--),L(e,v,e.bl_tree),I(e,s-3,2));a=i,l=(s=0)===o?(c=138,3):i===o?(c=6,3):(c=7,4)}}o(ee);var de=!1;function fe(e,t,n,i){I(e,(s<<1)+(i?1:0),3),function(e,t,n,i){ie(e),i&&(F(e,n),F(e,~n)),r.arraySet(e.pending_buf,e.window,t,n,e.pending),e.pending+=n}(e,t,n,!0)}n._tr_init=function(e){de||=(function(){var e,t,n,r,i,a=Array(m+1);for(r=n=0;r<c-1;r++)for(k[r]=n,e=0;e<1<<x[r];e++)O[n++]=r;for(O[n-1]=r,r=i=0;r<16;r++)for(ee[r]=i,e=0;e<1<<S[r];e++)D[i++]=r;for(i>>=7;r<d;r++)for(ee[r]=i<<7,e=0;e<1<<S[r]-7;e++)D[256+ i++]=r;for(t=0;t<=m;t++)a[t]=0;for(e=0;e<=143;)T[2*e+1]=8,e++,a[8]++;for(;e<=255;)T[2*e+1]=9,e++,a[9]++;for(;e<=279;)T[2*e+1]=7,e++,a[7]++;for(;e<=287;)T[2*e+1]=8,e++,a[8]++;for(ne(T,u+1,a),e=0;e<d;e++)E[2*e+1]=5,E[2*e]=R(e,5);A=new te(T,x,l+1,u,m),j=new te(E,S,0,d,m),M=new te([],C,0,f,g)}(),!0),e.l_desc=new N(e.dyn_ltree,A),e.d_desc=new N(e.dyn_dtree,j),e.bl_desc=new N(e.bl_tree,M),e.bi_buf=0,e.bi_valid=0,re(e)},n._tr_stored_block=fe,n._tr_flush_block=function(e,t,n,r){var o,s,c=0;0<e.level?(e.strm.data_type===2&&(e.strm.data_type=function(e){var t,n=4093624447;for(t=0;t<=31;t++,n>>>=1)if(1&n&&e.dyn_ltree[2*t]!==0)return i;if(e.dyn_ltree[18]!==0||e.dyn_ltree[20]!==0||e.dyn_ltree[26]!==0)return a;for(t=32;t<l;t++)if(e.dyn_ltree[2*t]!==0)return a;return i}(e)),ce(e,e.l_desc),ce(e,e.d_desc),c=function(e){var t;for(le(e,e.dyn_ltree,e.l_desc.max_code),le(e,e.dyn_dtree,e.d_desc.max_code),ce(e,e.bl_desc),t=f-1;3<=t&&e.bl_tree[2*w[t]+1]===0;t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),o=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=o&&(o=s)):o=s=n+5,n+4<=o&&t!==-1?fe(e,t,n,r):e.strategy===4||s===o?(I(e,2+(r?1:0),3),se(e,T,E)):(I(e,4+(r?1:0),3),function(e,t,n,r){var i;for(I(e,t-257,5),I(e,n-1,5),I(e,r-4,4),i=0;i<r;i++)I(e,e.bl_tree[2*w[i]+1],3);ue(e,e.dyn_ltree,t-1),ue(e,e.dyn_dtree,n-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,c+1),se(e,e.dyn_ltree,e.dyn_dtree)),re(e),r&&ie(e)},n._tr_tally=function(e,t,n){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&n,e.last_lit++,t===0?e.dyn_ltree[2*n]++:(e.matches++,t--,e.dyn_ltree[2*(O[n]+l+1)]++,e.dyn_dtree[2*P(t)]++),e.last_lit===e.lit_bufsize-1},n._tr_align=function(e){I(e,2,3),L(e,_,T),function(e){e.bi_valid===16?(F(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,n){t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg=``,this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,n){(function(e){(function(e,t){if(!e.setImmediate){var n,r,i,a,o=1,s={},c=!1,l=e.document,u=Object.getPrototypeOf&&Object.getPrototypeOf(e);u=u&&u.setTimeout?u:e,n={}.toString.call(e.process)===`[object process]`?function(e){process.nextTick(function(){f(e)})}:function(){if(e.postMessage&&!e.importScripts){var t=!0,n=e.onmessage;return e.onmessage=function(){t=!1},e.postMessage(``,`*`),e.onmessage=n,t}}()?(a=`setImmediate$`+Math.random()+`$`,e.addEventListener?e.addEventListener(`message`,p,!1):e.attachEvent(`onmessage`,p),function(t){e.postMessage(a+t,`*`)}):e.MessageChannel?((i=new MessageChannel).port1.onmessage=function(e){f(e.data)},function(e){i.port2.postMessage(e)}):l&&`onreadystatechange`in l.createElement(`script`)?(r=l.documentElement,function(e){var t=l.createElement(`script`);t.onreadystatechange=function(){f(e),t.onreadystatechange=null,r.removeChild(t),t=null},r.appendChild(t)}):function(e){setTimeout(f,0,e)},u.setImmediate=function(e){typeof e!=`function`&&(e=Function(``+e));for(var t=Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];return s[o]={callback:e,args:t},n(o),o++},u.clearImmediate=d}function d(e){delete s[e]}function f(e){if(c)setTimeout(f,0,e);else{var n=s[e];if(n){c=!0;try{(function(e){var n=e.callback,r=e.args;switch(r.length){case 0:n();break;case 1:n(r[0]);break;case 2:n(r[0],r[1]);break;case 3:n(r[0],r[1],r[2]);break;default:n.apply(t,r)}})(n)}finally{d(e),c=!1}}}}function p(t){t.source===e&&typeof t.data==`string`&&t.data.indexOf(a)===0&&f(+t.data.slice(a.length))}})(typeof self>`u`?e===void 0?this:e:self)}).call(this,typeof global<`u`?global:typeof self<`u`?self:typeof window<`u`?window:{})},{}]},{},[10])(10)})})),mf=c(pf()),hf={class:`font-face-generator`},gf={class:`font-list-panel`},_f={class:`font-list-container`},vf=[`id`,`value`],yf=[`for`],bf={class:`action-section`},xf={class:`filename-label`},Sf={class:`saveas-label`},Cf=[`disabled`],wf={key:0,class:`error-message`},Tf={key:1,class:`note`},Ef={class:`css-output-panel`},Df={class:`header`},Of=[`disabled`],kf={key:0,class:`copy-success-message`},Af={class:`code-display`},jf=Lo({__name:`fontsFace`,setup(e){let t=e=>{let t=e.toLowerCase(),n=t.match(/\b(100|200|300|400|500|600|700|800|900)\b/);return n?parseInt(n[0],10):t.includes(`black`)||t.includes(`heavy`)?900:t.includes(`extrabold`)?800:t.includes(`bold`)?700:t.includes(`semibold`)||t.includes(`demibold`)?600:t.includes(`medium`)?500:t.includes(`regular`)||t.includes(`normal`)?400:t.includes(`light`)?300:t.includes(`extralight`)?200:t.includes(`thin`)?100:400},n=e=>({100:`thin`,200:`extralight`,300:`light`,400:`regular`,500:`medium`,600:`semibold`,700:`bold`,800:`extrabold`,900:`black`})[e]||`w${e}`,r=H([]);fr(()=>{fetch(`/toolvuejsv3/fonts.json`).then(e=>e.ok?e.json():[]).then(e=>{r.value=e}).catch(e=>console.error(`Error loading fonts.json:`,e))});let i=H([]),a=H(!1),o=H(!1),s=H(``),c=H(`selected-fonts.zip`),l=H(!1),u=typeof window<`u`&&`showSaveFilePicker`in window,d=Z(()=>i.value.map(e=>{let{fileName:n,fontFamily:r}=e;return`@font-face {\n  font-family: '${r}';\n  src: url('../fonts/${n}') format('${n.split(`.`).pop()}');\n  font-weight: ${t(n)};\n  font-style: normal;\n  font-display: swap;\n}`}).join(`

`)),f=Z(()=>i.value.map(e=>{let{fontFamily:r,fileName:i}=e,a=t(i),o=n(a);return`.${`fnt-${r.toLowerCase().replace(/\s+/g,`-`)}-${o}`} {\n  font-family: '${r}';\n  font-style: normal;\n  font-weight: ${a};\n}`}).join(`

`)),p=Z(()=>i.value.length===0?`/* Select a font to see the generated CSS code. */`:`${d.value}\n\n/* --- FONTS Classes --- */\n\n${f.value}`),m=async()=>{if(i.value.length!==0)try{await navigator.clipboard.writeText(p.value),a.value=!0,setTimeout(()=>{a.value=!1},2e3)}catch(e){console.error(`Lỗi khi copy CSS: `,e)}},h=async()=>{if(i.value.length===0)return;o.value=!0,s.value=``;let e=new mf.default;try{let t=i.value.map(t=>fetch(`/toolvuejsv3/fonts/${t.fileName}`).then(e=>{if(!e.ok)throw Error(`Không thể tải file: ${t.fileName}`);return e.blob()}).then(n=>{e.file(t.fileName,n)}));await Promise.all(t);let n=await e.generateAsync({type:`blob`});if(l.value&&u)try{let e={suggestedName:c.value||`selected-fonts.zip`,types:[{description:`ZIP file`,accept:{"application/zip":[`.zip`]}}]},t=await(await window.showSaveFilePicker(e)).createWritable();await t.write(n),await t.close()}catch(e){console.warn(`File picker failed, falling back to anchor download.`,e);let t=document.createElement(`a`);t.href=URL.createObjectURL(n),t.download=c.value||`selected-fonts.zip`,document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(t.href)}else{let e=document.createElement(`a`);e.href=URL.createObjectURL(n),e.download=c.value||`selected-fonts.zip`,document.body.appendChild(e),e.click(),document.body.removeChild(e),URL.revokeObjectURL(e.href)}}catch(e){console.error(`Lỗi khi tạo file zip:`,e),s.value=e.message}finally{o.value=!1}};return(e,t)=>(G(),K(`div`,hf,[q(`div`,gf,[t[5]||=q(`h2`,null,`Danh mục Fonts`,-1),t[6]||=q(`p`,{class:`description`},` Select fonts from the list to generate CSS code and download it. `,-1),q(`div`,_f,[(G(!0),K(W,null,Er(r.value,e=>(G(),K(`div`,{key:e.fileName,class:`font-item`},[U(q(`input`,{type:`checkbox`,id:e.fileName,"onUpdate:modelValue":t[0]||=e=>i.value=e,value:e},null,8,vf),[[xo,i.value]]),q(`label`,{for:e.fileName},B(e.fileName),9,yf)]))),128))]),q(`div`,bf,[q(`label`,xf,[t[3]||=Y(` File Name: `,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":t[1]||=e=>c.value=e,class:`filename-input`},null,512),[[Q,c.value]])]),q(`label`,Sf,[U(q(`input`,{type:`checkbox`,"onUpdate:modelValue":t[2]||=e=>l.value=e},null,512),[[xo,l.value]]),t[4]||=Y(` Use Save As (choose folder/filename) `,-1)]),q(`button`,{onClick:h,disabled:i.value.length===0||o.value,class:`download-button`},B(o.value?`unzip...`:`Download Fonts (.zip)`),9,Cf),s.value?(G(),K(`p`,wf,B(s.value),1)):X(``,!0),l.value&&!$t(u)?(G(),K(`p`,Tf,`Lưu ý: trình duyệt không hỗ trợ File System Access API; sẽ fallback sang download bình thường.`)):X(``,!0)]),t[7]||=q(`hr`,{class:`divider`},null,-1),t[8]||=q(`h3`,null,`Dummy Template (Fallback)`,-1),t[9]||=q(`pre`,{class:`dummy-code`},[q(`code`,null,`@font-face {
  font-family: 'TEMPLATE_FONT_FAMILY';
  src: url('../fonts/TEMPLATE_FONT_FILE.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}`)],-1)]),q(`div`,Ef,[q(`div`,Df,[t[10]||=q(`h2`,null,`Code CSS`,-1),q(`button`,{onClick:m,class:`copy-button`,disabled:i.value.length===0},` Copy `,8,Of)]),a.value?(G(),K(`span`,kf,`Copied !`)):X(``,!0),q(`pre`,Af,[q(`code`,null,B(p.value),1)])])]))}},[[`__scopeId`,`data-v-2b487a1b`]]),Mf={name:`GtagName`,data(){return{gtagList:[],copiedIndex:null,copyTimeout:null,defaultGtagList:`onClick="gtag('event','btn_shopping',{transport_type:'beacon'});".onClick="gtag('event','btn_reserve',{transport_type:'beacon'});".onClick="gtag('event','btn_reserve_hotpepper',{transport_type:'beacon'});".onClick="gtag('event','btn_reserve_tabelog',{transport_type:'beacon'});".onClick="gtag('event','btn_reserve_gnavi',{transport_type:'beacon'});".onClick="gtag('event','btn_reserve_ikyu',{transport_type:'beacon'});".onClick="gtag('event','btn_reserve_toreta',{transport_type:'beacon'});".onClick="gtag('event','header_phone',{event_category:'Phone Call',transport_type:'beacon'});".onClick="gtag('event','fix_phone',{event_category:'Phone Call',transport_type:'beacon'});".onClick="gtag('event','footer_phone',{event_category:'Phone Call',transport_type:'beacon'});".onClick="gtag('event','info_phone',{event_category:'Phone Call',transport_type:'beacon'});".onClick="gtag('event','recruit_phone',{event_category:'Phone Call',transport_type:'beacon'});".onClick="gtag('event','btn_fb',{transport_type:'beacon'});".onClick="gtag('event','btn_insta',{transport_type:'beacon'});".onClick="gtag('event','btn_line',{transport_type:'beacon'});".onClick="gtag('event','gmap_print',{transport_type:'beacon'});".onClick="gtag('event','btn_blog',{transport_type:'beacon'});".onClick="gtag('event','btn_shopping',{transport_type:'beacon'});".onClick="gtag('event','shopping_商品名',{transport_type:'beacon'});".onClick="gtag('event','btn_shopping',{transport_type:'beacon'});".onClick="gtag('event','btn_hotpepper',{transport_type:'beacon'});".onClick="gtag('event','header_phone',{event_category:'Phone Call',transport_type:'beacon'});".onClick="gtag('event','btn_reserve',{transport_type:'beacon'});".onClick="gtag('event','btn_osechi',{transport_type:'beacon'});".onClick="gtag('event','btn_ouchiset',{transport_type:'beacon'});".onClick="gtag('event','btn_衛生対策強化中',{transport_type:'beacon'});".onClick="gtag('event','btn_lunch',{transport_type:'beacon'});".onClick="gtag('event','btn_kani',{transport_type:'beacon'});".onClick="gtag('event','btn_enkai',{transport_type:'beacon'});".onClick="gtag('event','btn_takeout',{transport_type:'beacon'});".onClick="gtag('event','gmap_print',{transport_type:'beacon'});".onClick="gtag('event','sp_gmap',{transport_type:'beacon'});".onClick="gtag('event','btn_insta',{transport_type:'beacon'});".onClick="gtag('event','btn_facebook',{transport_type:'beacon'});".onClick="gtag('event','copy_url');".onClick="gtag('event','fix_takeout',{transport_type:'beacon'});".onClick="gtag('event','fix_catering',{transport_type:'beacon'});".onClick="gtag('event','fix_shopping',{transport_type:'beacon'});".onClick="gtag('event','fix_reserve',{transport_type:'beacon'});".onblur="gtag('event','form_fullname');".onblur="gtag('event','form_email');".onblur="gtag('event','form_phone');".onblur="gtag('event','form_time');".onblur="gtag('event','form_people');".onblur="gtag('event','form_message');".onClick="gtag('event','送信ボタン',{transport_type:'beacon'});".onClick="gtag('event','入力確認ボタン',{transport_type:'beacon'});"`.split(`.`)}},created(){this.loadGtagList()},watch:{gtagList:{handler(e){this.saveGtagList(e)},deep:!0}},methods:{loadGtagList(){try{let e=localStorage.getItem(`gtagList`);e?this.gtagList=JSON.parse(e):(this.gtagList=[...this.defaultGtagList],this.saveGtagList(this.gtagList))}catch(e){console.error(`Error loading gtagList from localStorage`,e),this.gtagList=[...this.defaultGtagList]}},saveGtagList(e){try{localStorage.setItem(`gtagList`,JSON.stringify(e))}catch(e){console.error(`Error saving gtagList to localStorage`,e)}},copyToClipboard(e,t){this.copyTimeout&&clearTimeout(this.copyTimeout),navigator.clipboard.writeText(e).then(()=>{this.copiedIndex=t,this.copyTimeout=setTimeout(()=>{this.copiedIndex=null,this.copyTimeout=null},2e3)}).catch(e=>{console.error(`Không thể copy văn bản: `,e),alert(`Không thể copy văn bản. Vui lòng thử lại.`)})}}},Nf={class:`gtag-container`},Pf={class:`gtag-text`},Ff={class:`gtag-actions`},If=[`onClick`];function Lf(e,t,n,r,i,a){return G(),K(`div`,Nf,[t[0]||=q(`h1`,null,`Gtag Name 2026`,-1),t[1]||=q(`hr`,null,null,-1),(G(!0),K(W,null,Er(i.gtagList,(e,t)=>(G(),K(`div`,{key:t,class:`gtag-item`},[q(`span`,Pf,B(e),1),q(`div`,Ff,[q(`button`,{onClick:n=>a.copyToClipboard(e,t),class:z([`copy-button`,{"copied-success":i.copiedIndex===t}])},B(i.copiedIndex===t?`Copied`:`Copy`),11,If)])]))),128))])}var Rf=Lo(Mf,[[`render`,Lf],[`__scopeId`,`data-v-4ed5790e`]]),zf={class:`upload-box-container`},Bf={key:0,class:`image-list`},Vf={class:`list-header`},Hf=[`disabled`],Uf={class:`grid-items`},Wf=[`onUpdate:modelValue`],Gf={class:`preview-box`},Kf=[`src`,`alt`],qf={class:`rename-box`},Jf=[`onUpdate:modelValue`,`placeholder`],Yf={id:`image-placeholders`},Xf=[`value`],Zf=Lo({__name:`blogImage`,setup(e){let t=H([]),n=H(!1),r=Z(()=>t.value.filter(e=>e.selected).length),i=Z({get(){return t.value.length>0&&t.value.every(e=>e.selected)},set(e){t.value.forEach(t=>{t.selected=e})}}),a=()=>{},o=[`logo.png`,`ogp.png`,`bg.jpg`,`key.jpg`,`bg-nav.jpg`,`favicon.ico`,`apple-touch-icon.png`],s=e=>o[e]||`Tên file mới...`,c=e=>{Array.from(e).filter(e=>e.type.startsWith(`image/`)||e.name.endsWith(`.ico`)).forEach(e=>{t.value.push({file:e,previewUrl:URL.createObjectURL(e),selected:!0,customName:e.name})})},l=e=>{c(e.target.files),e.target.value=``},u=e=>{c(e.dataTransfer.files)},d=async()=>{let e=t.value.filter(e=>e.selected);if(e.length!==0)try{n.value=!0;let t=await window.showDirectoryPicker();for(let n of e){let e=n.customName.trim()||n.file.name,r=await(await t.getFileHandle(e,{create:!0})).createWritable();await r.write(n.file),await r.close()}alert(`🎉 Thành công! Đã lưu ${e.length} ảnh.`)}catch(e){e.name!==`AbortError`&&alert(`Đã xảy ra lỗi hoặc trình duyệt không hỗ trợ API.`)}finally{n.value=!1}};return gr(()=>{t.value.forEach(e=>URL.revokeObjectURL(e.previewUrl))}),(e,c)=>(G(),K(`div`,zf,[c[4]||=na(`<h2 data-v-df5c3f45>Trình Quản Lý Upload &amp; Lưu Ảnh</h2><p class="file-guide" data-v-df5c3f45><span class="file-tag" data-v-df5c3f45>logo.png</span><span class="file-tag" data-v-df5c3f45>ogp.png</span><span class="file-tag" data-v-df5c3f45>bg.jpg (png) - root</span><span class="file-tag" data-v-df5c3f45>key.jpg</span><span class="file-tag" data-v-df5c3f45>bg-nav.jpg (png) - root</span><span class="file-tag" data-v-df5c3f45>favicon.ico</span><span class="file-tag" data-v-df5c3f45>apple-touch-icon.png</span></p>`,2),q(`div`,{class:`drop-zone`,onDragover:c[0]||=Ao(()=>{},[`prevent`]),onDrop:Ao(u,[`prevent`]),onClick:c[1]||=t=>e.$refs.fileInput.click()},[c[3]||=q(`p`,null,`📤 Kéo thả nhiều ảnh vào đây hoặc click để chọn`,-1),q(`input`,{type:`file`,ref:`fileInput`,multiple:``,accept:`image/*`,style:{display:`none`},onChange:l},null,544)],32),t.value.length>0?(G(),K(`div`,Bf,[q(`div`,Vf,[q(`label`,null,[U(q(`input`,{type:`checkbox`,"onUpdate:modelValue":c[2]||=e=>i.value=e,onChange:a},null,544),[[xo,i.value]]),Y(` Chọn tất cả (`+B(r.value)+`/`+B(t.value.length)+`) `,1)]),q(`button`,{disabled:r.value===0||n.value,onClick:d,class:`btn-save`},B(n.value?`⏳ Đang lưu...`:`💾 Lưu File đã chọn (Save As)`),9,Hf)]),q(`div`,Uf,[(G(!0),K(W,null,Er(t.value,(e,t)=>(G(),K(`div`,{key:t,class:`image-item`},[U(q(`input`,{type:`checkbox`,"onUpdate:modelValue":t=>e.selected=t,class:`item-checkbox`},null,8,Wf),[[xo,e.selected]]),q(`div`,Gf,[q(`img`,{src:e.previewUrl,alt:e.file.name},null,8,Kf)]),q(`div`,qf,[U(q(`input`,{"onUpdate:modelValue":t=>e.customName=t,type:`text`,placeholder:s(t),list:`image-placeholders`,class:`rename-input`},null,8,Jf),[[Q,e.customName]])])]))),128))]),q(`datalist`,Yf,[(G(),K(W,null,Er(o,e=>q(`option`,{key:e,value:e},null,8,Xf)),64))])])):X(``,!0)]))}},[[`__scopeId`,`data-v-df5c3f45`]]),Qf=c(pf()),$f={class:`editor-container`},ep={class:`header`},tp={class:`actions`},np=[`disabled`],rp=[`disabled`],ip=[`disabled`],ap={class:`workspace`},op={class:`input-area`},sp={class:`box box__textarea`},cp={class:`box`},lp={class:`style-selector`},up={class:`menu-list`},dp={class:`menu-item-row`},fp={class:`has-sub-checkbox`},pp=[`onUpdate:modelValue`,`id`],mp=[`for`],hp=[`onUpdate:modelValue`],gp=[`onUpdate:modelValue`],_p=[`onUpdate:modelValue`],vp=[`onUpdate:modelValue`],yp=[`onUpdate:modelValue`],bp=[`onUpdate:modelValue`],xp=[`onClick`],Sp={key:0,class:`submenu-container`},Cp=[`onUpdate:modelValue`],wp=[`onUpdate:modelValue`],Tp=[`onClick`],Ep=[`onClick`],Dp={class:`box`},Op={class:`css-grid`},kp={class:`css-group`},Ap={class:`input-group`},jp={class:`input-group`},Mp={class:`input-group`},Np={class:`input-group`},Pp={class:`input-group`},Fp={class:`css-group`},Ip={class:`input-group`},Lp={class:`input-group`},Rp={class:`input-group`},zp={class:`input-group`},Bp={class:`input-group`},Vp={class:`input-group`},Hp={class:`input-group`},Up={class:`input-group`},Wp={class:`input-group`},Gp={class:`css-group`},Kp={class:`input-group`},qp={class:`input-group`},Jp={class:`input-group`},Yp={class:`input-group`},Xp={class:`input-group`},Zp={class:`input-group`},Qp={class:`css-group`},$p={class:`input-group`},em={class:`input-group`},tm={class:`input-group`},nm={class:`input-group`},rm={class:`box`},im={class:`upload-grid`},am={class:`upload-group`},om={class:`upload-group`},sm={class:`preview-area`},cm={class:`tab-header`},lm={class:`tab-content`},um=[`srcdoc`],dm=[`value`],fm=[`value`],pm={key:0,class:`loading-overlay`},mm=`#navbar span.parent,#navbar a{padding:15px 20px;font-family:var(--nav-font);font-weight:var(--nav-weight);font-optical-sizing:auto;font-style:normal;color:var(--nav-color);display:block;font-size:var(--nav-size);}#navbar a:hover{text-decoration:none;background:var(--nav-hover);color:var(--nav-text-hover)}#navbar .sub{background:var(--bg-nav);display:block;width:200px}#navbar li:hover>.parent{background:var(--nav-hover);color:var(--nav-text-hover)}@media screen and (max-width:768px){#navbar ul{display:block}#navbar li{display:block;text-align: left;border-top:1px solid #dfdfdf;border-bottom:1px solid #dfdfdf}#navbar span.parent,#navbar a{color:#27170c;background:none;box-shadow:none;-moz-box-shadow:none;-webkit-box-shadow:none}#navbar li:hover>.parent,#navbar a:hover{color:#27170c;background:#efefef}#navbar .sub{background:none;width:100%;position: relative;top:0;left:0; transform: translateX(0%);opacity: 1;visibility: visible;}#navbar .sub a:before{background:#606060}}`,hm=`#navbar span.parent,#navbar a{padding:15px 20px;font-family:var(--nav-font);font-weight:var(--nav-weight);font-optical-sizing:auto;font-style:normal;color:var(--nav-color);font-size:var(--nav-size);display:block;position:relative}#navbar li:hover>.parent,#navbar a:hover{text-decoration:none;background:var(--nav-hover);color:var(--nav-text-hover)}#navbar .sub{background:var(--bg-nav);display:block;width:200px}#navbar span.t-jp{font-size:var(--nav-font-sizeJp)}#navbar span.t-en{display:block;font-family:var(--nav-font-en);font-weight:var(--nav-font-weight);font-style:var(--nav-font-style);text-transform:var(--nav-font-transform);font-size:var(--nav-font-sizeEn)}#navbar .parent::after,#navbar a::after{content:"";background:var(--nav-line);height:5px;position:absolute;bottom:0;left:10px;right:10px;transition:all .4s ease;opacity:0;visibility:hidden}#navbar li:hover>.parent::after,#navbar a:hover::after{opacity:1;visibility:visible}#navbar .sub a{font-size:15px;font-weight:400}#navbar .sub a::after{display:none}@media screen and (max-width:768px){#navbar ul{display:block}#navbar li{text-align: left;display:block;border-top:1px solid #dfdfdf;border-bottom:1px solid #dfdfdf}#navbar span.parent,#navbar a{color:#27170c;background:none;box-shadow:none;-moz-box-shadow:none;-webkit-box-shadow:none}#navbar a:hover{color:#27170c;background:#efefef}#navbar .sub{background:none;width:100%; position: relative;top:0;left:0; transform: translateX(0); opacity:1; visibility: visible;}#navbar .sub a:before{background:#606060}#navbar .parent::after,#navbar a::after{display:none}#navbar li:hover>.parent{background:#efefef;color:#27170c}}`,gm=`#navbar ul{justify-content:center}#navbar .parent,#navbar a{padding:0;display:block;font-size:var(--nav-size);position:relative;color:var(--nav-color)}#navbar ul li .parent::before,#navbar ul li a::before,#navbar ul li .parent::after,#navbar ul li a::after{content:"";border-left:1px solid var(--nav-line);position:absolute;bottom:0;top:0;width:1px}#navbar ul li .parent::before,#navbar ul li a::before{right:-2px;left:auto}#navbar ul li .parent::after,#navbar ul li a::after{left:0}#navbar ul li:last-child a::after,#navbar ul li:last-child .parent::after,#navbar ul li:first-child a::before,#navbar ul li:first-child .parent::before{display:none}#navbar .parent:hover,#navbar a:hover{text-decoration:none}#navbar .parent span,#navbar a span{padding:15px 20px;display:block}#navbar span.changeOnText{position:absolute;top:4px;bottom:4px;left:4px;right:4px;opacity:0;color:#fff;font-size:15px;text-transform:uppercase;display:block;background:var(--nav-hover);line-height:1;z-index:2;padding:15px 0;transition:opacity .3s}#navbar a:hover span.changeOnText,#navbar li:hover .parent span.changeOnText{opacity:1}#navbar .sub{background:var(--bg-nav);display:block;width:200px}#navbar .sub a{padding:15px 10px;font-family:var(--nav-font);font-weight:400;font-style:normal;color:var(--nav-color)}#navbar .sub a:hover{background:var(--nav-hover);color:var(--nav-text-hover)}#navbar .sub a::before,#navbar .sub a::after{display:none}@media screen and (max-width: 768px){#navbar ul{display:block}#navbar li{display:block;border-top:1px solid #dfdfdf;border-bottom:1px solid #dfdfdf;text-align:left}#navbar ul li .parent::after,#navbar ul li a::after{display:none}#navbar ul li a::before{display:block}#navbar span.parent,#navbar a{color:#27170c;background:none;box-shadow:none}#navbar .sub{background:none;width:100%;position:relative;top:0;left:0;opacity:1;visibility:visible;transform:translateX(0)}#navbar .sub a,#navbar .sub a:hover,#navbar a:hover,#navbar li:hover > .parent{color:#27170c;background:#efefef}#navbar .sub a{padding:15px 40px}#navbar .sub a::before{display:block;border:none;right:auto}#navbar ul li:first-child a::before{display:block}#navbar span.changeOnText{padding:15px 20px}}`,_m=`* { margin: 0; padding: 0; box-sizing: border-box; } ul { list-style: none; } a { text-decoration: none; color: inherit; } .clearfix::after { content: ""; clear: both; display: table; } #navbar ul { position: relative;     justify-content: center; } #navbar li { position: relative; } #main { padding: 30px; max-width: 800px; margin: 0 auto; } #main h2 { padding: 10px 15px; border-radius: 4px; margin-bottom: 20px; } .pagination { margin-top: 30px; } .pagination ul { display: flex; gap: 5px; justify-content: center; } .pagination li { background: #f6f6f6; border: 1px solid #ddd; border-radius: 4px; cursor: pointer; } .pagination li a { display: block; padding: 8px 12px; font-size: 14px; } .pagination li:hover, .pagination li.active { color: #fff; background: var(--bg-heading); border-color: var(--bg-heading); } .pagination li.active a { color: #fff; } .pagination .more-point-right { border: none; background: none; padding: 8px; cursor: default; }`,vm=Lo({__name:`blogTemplate`,setup(e){let t=H(`preview`),n=H(``),r=H(`style1`),i=H(`https://dummyimage.com/1500x600/ffaa00/ffffff`),a=H(`https://dummyimage.com/300x400/000000/fff`),o=(e,t)=>{let n=e.target.files[0];if(!n)return;let r=new FileReader;r.onload=e=>{t===`key`?i.value=e.target.result:t===`logo`&&(a.value=e.target.result)},r.readAsDataURL(n)},s=H({"--bg-heading":`#ff0000`,"--heading-color":`#ffffff`,"--calendar-color":`#000000`,"--main-color":`#000000`,"--main-font":`"Noto Serif JP", serif`,"--font-weight":`500`,"--bg-body":`url(../img/bg.jpg)`,"--bg-key":`url(../img/key.jpg)`,"--bg-logo":`rgba(255, 255, 255, .5)`,"--logo-maxWidthPc":`135px`,"--logo-maxWidthSp":`100px`,"--bg-nav":`url(../img/bg-nav.jpg)`,"--nav-font":`"Playfair Display", serif`,"--nav-weight":`700`,"--nav-color":`#000000`,"--nav-size":`15px`,"--nav-hover":`#ff0000`,"--nav-text-hover":`#ffffff`,"--nav-line":`#000000`,"--nav-font-sizeJp":`13px`,"--nav-font-en":`"Cormorant Garamond", serif`,"--nav-font-weight":`500`,"--nav-font-transform":`uppercase`,"--nav-font-sizeEn":`18px`}),c=H([{hasSub:!1,text:`トップ`,en:`TOP`,jp:`トップ`,link:``,subItems:[]},{hasSub:!1,text:`お知らせ`,en:`NEWS`,jp:`お知らせ`,link:``,subItems:[]},{hasSub:!0,text:`バーメニュー`,en:`BAR`,jp:`バーメニュー`,link:``,subItems:[{text:``,link:``}]}]),l=()=>c.value.push({hasSub:!1,text:``,en:``,jp:``,link:``,subItems:[]}),u=e=>c.value.splice(e,1),d=e=>c.value[e].subItems.push({text:``,link:``}),f=(e,t)=>c.value[e].subItems.splice(t,1),p=Z(()=>{let e=`:root {
`;for(let[t,n]of Object.entries(s.value))e+=`\t${t}: ${n};\n`;e+=`}

`;let t=``;return r.value===`style1`?t=mm:r.value===`style2`||r.value===`style3`?t=hm:r.value===`style4`&&(t=gm),`/*
 * StyleName: shared.css
 * Version: 1.6
 *
 * Project: FC-Blog
 *
 * FoodConnection
 * http://foodconnection.jp
 * http://foodconnection.vn
 *
 */

`+e+`/*=============================================
 * body
 *=============================================*/

body {
  color: var(--main-color);
  font-family: var(--main-font);
  font-weight: var(--font-weight);
  font-optical-sizing: auto;
  font-style: normal;
  background: var(--bg-body) repeat center;
}



/*=============================================
 * #header
 *=============================================*/

#header {
	background: var(--bg-key) no-repeat center;
	background-size: cover;
	height: 550px;
	box-shadow: 0 1px 1px rgba(0, 0, 0, .3);
	-moz-box-shadow: 0 1px 1px rgba(0, 0, 0, .3);
	-webkit-box-shadow: 0 1px 1px rgba(0, 0, 0, .3);
	position: relative;
}
#header h1 {
	color: #AFAFAF;
	font-size: .85em;
	line-height: 1.6em;
	letter-spacing: .1em;
	text-align: center;
	text-shadow: 1px 1px 1px #010101;
	background: #27170C;
	box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
	-moz-box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
	-webkit-box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
}
body.col-x2 #header .col1 {
	background-color: rgba(0, 0, 0, .25);
}
body.col-x2 #header .col2 {
	background-color: rgba(0, 0, 0, .3);
}

#header .logo {
	margin-right: -50%;
	padding: 1em .5em;
	text-align: center;
	width: 95%;
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	-moz-transform: translate(-50%, -50%);
	-webkit-transform: translate(-50%, -50%);
}
#header .logo img {
	max-height: 450px;
}

#header .logo {
	padding: 1.2em;
	background: var(--bg-logo);
	max-width: var(--logo-maxWidthPc);
	border-radius: 10px;
	-moz-border-radius: 10px;
	-webkit-border-radius: 10px;
}
#header .logo img {
	max-width: 100%;
	height: auto;
}



/*=============================================
 * #navbar
 *=============================================*/

#navbar {
	background: var(--bg-nav);
	box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
	-moz-box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
	-webkit-box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
}
body.col-x2 #navbar menu:before {
	background: #27170C;
}
body.col-x2 #navbar menuitem {
	color: #FFF;
}
#navbar nav {
	color: #FEFEFE;
}
body.col-x2 #navbar ul {
	box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
	-moz-box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
	-webkit-box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
}
#navbar ul{
	display: flex;
	justify-content: center;
}
#navbar li {text-align: center;}
#navbar a {
	display: block;
	position: relative;
	transition: all .3s ease;
	-moz-transition: all .3s ease;
	-webkit-transition: all .3s ease;
	z-index: 1;
}
#navbar .sub {
    opacity: 0;
    position: absolute;
    top: 100%;
    left: 50%;
    transition: all .3s ease;
    -moz-transition: all .3s ease;
    -webkit-transition: all .3s ease;
    visibility: hidden;
    transform: translateX(-50%);
}
body.col-x2 #navbar menu .sub {
	display: none;
}
#navbar li:hover > .sub {
    opacity: 1;
    visibility: visible;
}
#navbar .sub ul {
}
#navbar .sub li {
	display: block;
}


/*=============================================
 * #container
 *=============================================*/

#container {
}
#container .title {
	color: #795548;
}



/*=============================================
 * #sidebar
 *=============================================*/

#sidebar section {
	background: #fef4de;
	box-shadow: 0 0 3px rgba(0, 0, 0, .3);
	-moz-box-shadow: 0 0 3px rgba(0, 0, 0, .3);
	-webkit-box-shadow: 0 0 3px rgba(0, 0, 0, .3);
}
#sidebar h2 {
	color: #fff;
	background: var(--bg-heading);
}
#sidebar h2:before {
	border-top-color: #FEFEFE;
}
#sidebar li a {
	color: #92580D;
}
#sidebar li a:hover {
	color: #CC9E5A;
}
#sidebar li a:before {
	background: #CC9E5A;
}
#sidebar li a:hover:before {
	background: #BA863A;
}
#sidebar .calendar th {
	color: #A77834;
}
#sidebar .calendar td {
	background: #FEFEFE;
	border-color: #AFAFAF;
}
#sidebar .calendar tr:nth-of-type(odd) td {
	background: #EFEFEF;
}
#sidebar .calendar .header {
	color: #92580D;
	background: #F2EBE3;
	border-color: #AFAFAF;
}
#sidebar .calendar a {
	color: var(--calendar-color);
}
#sidebar .calendar .having_posts {
	color: #A63435;
	background: #F6E1E1 !important;
}

/*=============================================
 * #main
 *=============================================*/

#main article {
	background: #FEFEFE;
}
#main h2 {
	color: var(--heading-color);
	background: var(--bg-heading);
}
#container.tpl-post #main figcaption {
	display: none;
}
#main time {
	color: #7E7E7E;
}
#main .more a {
	color: #010101;
	border-color: #010101;
}
#main .more a:hover {
	color: #A24814;
	border-color: #A24814;
}
#main .more a:before,
#main .more a:after {
	background: #010101;
}
#main .more a:hover:before,
#main .more a:hover:after {
	background: #A24814;
}
#main .pagination {
	color: #909090;
}
#main .pagination li {
	background: #F6F6F6;
	box-shadow:
		0 -1px #FEFEFE,
		0 1px 1px rgba(0, 0, 0, .3);
	-moz-box-shadow:
		0 -1px #FEFEFE,
		0 1px 1px rgba(0, 0, 0, .3);
	-webkit-box-shadow:
		0 -1px #FEFEFE,
		0 1px 1px rgba(0, 0, 0, .3);
}
#main .pagination li:hover {
	color: #FEFEFE;
	background: var(--bg-heading);
	box-shadow:
		0 -1px var(--bg03),
		0 1px 1px rgba(0, 0, 0, .3);
	-moz-box-shadow:
		0 -1px var(--bg03),
		0 1px 1px rgba(0, 0, 0, .3);
	-webkit-box-shadow:
		0 -1px var(--bg03),
		0 1px 1px rgba(0, 0, 0, .3);
}
#main .pagination .active,
#main .pagination .active:hover {
	color: #FEFEFE;
	background: var(--bg-heading);
	box-shadow:
		0 -1px var(--bg-heading),
		0 1px 1px rgba(0, 0, 0, .3);
	-moz-box-shadow:
		0 -1px var(--bg-heading),
		0 1px 1px rgba(0, 0, 0, .3);
	-webkit-box-shadow:
		0 -1px var(--bg-heading),
		0 1px 1px rgba(0, 0, 0, .3);
}
#main .pagination .first,
#main .pagination .last {
	color: var(--bg-heading);
	font-weight: 600;
}
#main .pagination .more-point-right:hover {
	color: inherit;
	background: #F6F6F6;
	box-shadow:
		0 -1px #FEFEFE,
		0 1px 1px rgba(0, 0, 0, .3);
	-moz-box-shadow:
		0 -1px #FEFEFE,
		0 1px 1px rgba(0, 0, 0, .3);
	-webkit-box-shadow:
		0 -1px #FEFEFE,
		0 1px 1px rgba(0, 0, 0, .3);
}



/*=============================================
 * #footer
 *=============================================*/

#footer {
	color: #fff;
	background: #27170C;
}



/*=============================================
 * copyright
 *=============================================*/

address {
}



/*=============================================
 * #calendar
 *=============================================*/

#calendar {
	display: none;
}


	@media screen and (max-width: 768px) {
	iframe { 
		width: 100% !important;
		height: 50vw !important;
		}
		
	}


/*=============================================
 * RESPONSIVE
 *=============================================*/

@media screen and (max-width: 1024px) {
	#header {
		min-height: 400px;
	}
}

@media screen and (max-width: 960px) {
	#navbar li {
		min-width: initial;
	}
	#navbar .sub {
		width: 100%;
	}
}

@media screen and (max-width: 768px) {
	#header {
		width: 100%;
		height: auto;
		min-height: 300px;
	}
	#header h1 {
		position: static;
	}
	body.col-x2 #header section {
		min-height: 150px;
	}
	#header .logo {
		padding: 1em;
		top: 60%;
		        max-width: var(--logo-maxWidthSp);
	}

	#navbar {
		background: none;
	}
	#navbar.active .toggle {
		right: 230px;
	}
	body.col-x2 #navbar menuitem {
		background: #757575;
	}
	#navbar nav {
		background: #FEFEFE;
		width: 230px;
		right: -230px;
	}
	body.col-x2 #navbar nav {
		width: 230px;
	}
}

@media screen and (max-width: 640px) {
	#header {
		display: block;
		min-height: 300px;
	}
	#header h1 {
		display: block;
	}
}
`+t}),m=(e,t=!1)=>r.value===`style1`?e.text:r.value===`style2`?`<span class="t-en">${e.en}</span><span class="t-jp">${e.jp}</span>`:r.value===`style3`?`<span class="t-jp">${e.jp}</span><span class="t-en">${e.en}</span>`:r.value===`style4`?`<span class="changeOffText">${e.jp}</span><span class="changeOnText">${e.en}</span>`:``,h=Z(()=>{let e=n.value.trim()===``?``:n.value.trim(),t=`
				<ul class="clearfix">`;return c.value.forEach(e=>{let n=m(e,!1);e.hasSub?(t+=`\n\t\t\t\t\t<li>\n\t\t\t\t\t\t<span class="parent">${n}</span>\n\t\t\t\t\t\t<ul class="sub">`,e.subItems.forEach(e=>{t+=`\n\t\t\t\t\t\t\t<li><a href="#">${e.text}</a></li>`}),t+=`
						</ul>
					</li>`):t+=`\n\t\t\t\t\t<li><a href="#">${n}</a></li>`}),t+=`
				</ul>`,`<!DOCTYPE html>
<html lang="ja">
<head>
	<meta charset="UTF-8">
	${e}
	<link rel="stylesheet" href="style.css">
</head>
<body>
	<header id="header" style="background: url(${i.value}) no-repeat center; background-size: cover;"><p class="logo"><img src="${a.value}" alt="Logo"></p></header>
	<aside id="navbar"><nav class="wrap">${t}</nav></aside>
	<section id="main">
		<article><h2>Heading</h2></article>
		<nav class="pagination"><ul><li class="first"><a href="#">最初</a></li><li class="previous"><a href="#">«</a></li><li><a href="#">1</a></li><li class="active"><a>2</a></li><li class="more-point-right">…</li><li class="next"><a href="#">»</a></li><li class="last"><a href="#">最後</a></li></ul></nav>
	</section>
</body>
</html>`}),g=Z(()=>{let e=n.value.trim()===``?``:n.value.trim(),t=`
				<ul class="clearfix">`;return c.value.forEach(e=>{let n=m(e,!0),r=`{{mySite}}${e.link||``}`;e.hasSub?(t+=`\n\t\t\t\t\t<li>\n\t\t\t\t\t\t<span class="parent">${n}</span>\n\t\t\t\t\t\t<ul class="sub">`,e.subItems.forEach(e=>{let n=`{{mySite}}${e.link||``}`;t+=`\n\t\t\t\t\t\t\t<li><a href="${n}">${e.text}</a></li>`}),t+=`
						</ul>
					</li>`):t+=`\n\t\t\t\t\t<li>\n\t\t\t\t\t\t<a href="${r}">${n}</a>\n\t\t\t\t\t</li>`}),t+=`
				</ul>`,`<!DOCTYPE html>
<!--[if lt IE 7]><html class="ie ie6 ie-lt10 ie-lt9 ie-lt8 ie-lt7 no-js" lang="ja"><![endif]-->
<!--[if IE 7]><html class="ie ie7 ie-lt10 ie-lt9 ie-lt8 no-js" lang="ja"><![endif]-->
<!--[if IE 8]><html class="ie ie8 ie-lt10 ie-lt9 no-js" lang="ja"><![endif]-->
<!--[if IE 9]><html class="ie ie9 ie-lt10 no-js" lang="ja"><![endif]-->
<!--[if gt IE 9]><!--><html class="no-js" lang="ja"><!--<![endif]-->
	<head>
		<meta charset="UTF-8">
		<meta http-equiv="X-UA-Compatible" content="IE=Edge, Chrome=1">
		<meta name="author" content="FOODCONNECTION">
		<title>{{blogTitle}} {{createTitle(post,prefix,suffix)}}</title>
		{% set prefix = " - " %}
		{% set suffix = "" %}
		<meta name="description" content="{{description}}" />
		<meta name="robots" content="index,follow" />
		<meta name="copyright" content="FoodConnection.jp" />
		<meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0,user-scalable=0" />
		<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
		<meta name="format-detection" content="telephone=no" />
		<meta name="format-detection" content="date=no" />
		<meta name="format-detection" content="address=no" />
		<meta name="format-detection" content="email=no" />
		<meta property="og:type" content="website" />
		<meta property="og:locale" content="ja_JP" />
		<meta property="og:url" content="{{myURL}}" />
		{{ogImage}}
		<meta property="og:title" content="{{blogTitle}} {{createTitle(post,prefix,suffix)}}" />
		<meta property="og:site_name" content="{{blogTitle}}" />
		<meta property="og:description" content="{{description}}" />
		<link rel="apple-touch-icon" href="{{mySite}}shared/img/shared/apple-touch-icon.png" />
		<link rel="icon" href="{{mySite}}shared/img/shared/favicon.ico" />
<!--FONT-->
${e}
<!--//FONT-->
		<link rel="canonical" href="{{myURL}}" />
		<link rel="stylesheet" type="text/css" id="fcblog-css-common" href="{{mySite}}shared_blog/css/common.css" />
		<link rel="stylesheet" type="text/css" id="fcblog-css-style" href="//e-connection.info/shared/css/style.css" />
		<link rel="stylesheet" type="text/css" id="fcblog-css-shared" href="{{mySite}}shared_blog/css/shared.css" />
		<!-- Google Analytics -->
	</head>
	<body data-version="">
		<header id="header">
			<h1>{{blogTitle}} {{post.title}}</h1>
			<p class="logo"><img src="{{mySite}}shared_blog/img/logo.png" alt="{{blogTitle}}" /></p>
		</header>
		<aside id="navbar">
			<div class="toggle"><span></span></div>
			<nav class="wrap">
			<!--MENU-->${t}
			<!--END MENU-->
			</nav>
		</aside>
`}),_=Z(()=>h.value.replace(`<link rel="stylesheet" href="style.css">`,`<style>${p.value}\n${_m}</style>`)),v=H(!1),y=H(!1),b=async()=>{try{v.value=!0;let e=await window.showDirectoryPicker(),t=await(await fetch(`/toolvuejsv3/downloads/templateBlog.zip`)).blob(),n=await new Qf.default().loadAsync(t);for(let[t,r]of Object.entries(n.files)){if(r.dir)continue;let n=t.split(`/`),i=e;for(let e=0;e<n.length-1;e++)i=await i.getDirectoryHandle(n[e],{create:!0});let a=n[n.length-1],o=await r.async(`arraybuffer`),s=await(await i.getFileHandle(a,{create:!0})).createWritable();await s.write(o),await s.close()}v.value=!1,y.value=!0,alert(`🎉 Đã tải và giải nén template thành công! Bấm OK để xem thư mục.`);try{await window.showDirectoryPicker({startIn:e})}catch{console.log(`Người dùng đã đóng cửa sổ xem thư mục.`)}}catch(e){v.value=!1,console.error(`Lỗi trong quá trình xử lý:`,e),alert(`Đã hủy thao tác hoặc trình duyệt của bạn không hỗ trợ.`)}},x=async(e,t,n,r)=>{try{let i=await(await window.showSaveFilePicker({suggestedName:t,types:[{description:`${r.toUpperCase()} File`,accept:{[n]:[`.${r}`]}}]})).createWritable();await i.write(e),await i.close()}catch(e){e.name!==`AbortError`&&(console.error(`Lỗi khi lưu file:`,e),alert(`Không thể lưu file hoặc trình duyệt không hỗ trợ!`))}},S=()=>x(g.value,`header.html`,`text/html`,`html`),C=()=>x(p.value,`shared.css`,`text/css`,`css`);return(e,i)=>(G(),K(W,null,[q(`div`,$f,[q(`header`,ep,[i[34]||=q(`h2`,null,`🛠️ HTML & CSS Customizer`,-1),q(`div`,tp,[q(`button`,{disabled:v.value,onClick:b,class:`download-btn orange`},B(v.value?`⏳ Đang xử lý...`:`Tải & Giải nén ZIP`),9,np),q(`button`,{disabled:!y.value,onClick:S,class:`download-btn green`},` Tải file HTML `,8,rp),q(`button`,{disabled:!y.value,onClick:C,class:`download-btn blue`},` Tải file CSS `,8,ip)])]),q(`div`,ap,[q(`div`,op,[q(`div`,sp,[i[35]||=q(`label`,null,`🔗 Google Font URL / Tags`,-1),U(q(`textarea`,{"onUpdate:modelValue":i[0]||=e=>n.value=e,class:`font-textarea`,placeholder:`Dán thẻ link Google Font...`},null,512),[[Q,n.value]])]),q(`div`,cp,[i[38]||=q(`label`,null,`🍔 Quản lý MENU & Thiết kế`,-1),q(`div`,lp,[U(q(`select`,{"onUpdate:modelValue":i[1]||=e=>r.value=e},[...i[36]||=[q(`option`,{value:`style1`},`Style 1 (Text đơn bản chuẩn)`,-1),q(`option`,{value:`style2`},`Style 2 (Nội dung EN trên, JP dưới)`,-1),q(`option`,{value:`style3`},`Style 3 (Nội dung JP trên, EN dưới)`,-1),q(`option`,{value:`style4`},`Style 4 (Hover đổi Text - Off/On)`,-1)]],512),[[wo,r.value]])]),q(`div`,up,[(G(!0),K(W,null,Er(c.value,(e,t)=>(G(),K(`div`,{key:t,class:`menu-item-block`},[q(`div`,dp,[q(`div`,fp,[U(q(`input`,{type:`checkbox`,"onUpdate:modelValue":t=>e.hasSub=t,id:`sub-`+t},null,8,pp),[[xo,e.hasSub]]),q(`label`,{for:`sub-`+t},`Sub Menu`,8,mp)]),r.value===`style1`?U((G(),K(`input`,{key:0,"onUpdate:modelValue":t=>e.text=t,type:`text`,placeholder:`Page Name`},null,8,hp)),[[Q,e.text]]):X(``,!0),r.value===`style2`||r.value===`style3`?(G(),K(W,{key:1},[U(q(`input`,{"onUpdate:modelValue":t=>e.en=t,type:`text`,placeholder:`English`},null,8,gp),[[Q,e.en]]),U(q(`input`,{"onUpdate:modelValue":t=>e.jp=t,type:`text`,placeholder:`Japanese`},null,8,_p),[[Q,e.jp]])],64)):X(``,!0),r.value===`style4`?(G(),K(W,{key:2},[U(q(`input`,{"onUpdate:modelValue":t=>e.jp=t,type:`text`,placeholder:`Text Tĩnh (Off)`},null,8,vp),[[Q,e.jp]]),U(q(`input`,{"onUpdate:modelValue":t=>e.en=t,type:`text`,placeholder:`Text Hover (On)`},null,8,yp),[[Q,e.en]])],64)):X(``,!0),e.hasSub?X(``,!0):U((G(),K(`input`,{key:3,"onUpdate:modelValue":t=>e.link=t,type:`text`,placeholder:`index.html`},null,8,bp)),[[Q,e.link]]),q(`button`,{onClick:e=>u(t),class:`delete-btn`},`Xóa`,8,xp)]),e.hasSub?(G(),K(`div`,Sp,[(G(!0),K(W,null,Er(e.subItems,(e,n)=>(G(),K(`div`,{key:n,class:`submenu-row`},[i[37]||=q(`span`,null,`└─`,-1),U(q(`input`,{"onUpdate:modelValue":t=>e.text=t,type:`text`,placeholder:`Page Name`},null,8,Cp),[[Q,e.text]]),U(q(`input`,{"onUpdate:modelValue":t=>e.link=t,type:`text`,placeholder:`index.html#map`},null,8,wp),[[Q,e.link]]),q(`button`,{onClick:e=>f(t,n),class:`delete-sub-btn`},`✖`,8,Tp)]))),128)),q(`button`,{onClick:e=>d(t),class:`add-sub-btn`},`+ Menu con`,8,Ep)])):X(``,!0)]))),128))]),q(`button`,{onClick:l,class:`add-btn`},`+ Thêm Menu`)]),q(`div`,Dp,[i[67]||=q(`label`,null,`🎨 Tùy chỉnh Biến CSS`,-1),q(`div`,Op,[q(`div`,kp,[i[44]||=q(`h4`,null,`Hình nền & Logo`,-1),q(`div`,Ap,[i[39]||=q(`span`,null,`Body Background:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[2]||=e=>s.value[`--bg-body`]=e},null,512),[[Q,s.value[`--bg-body`]]])]),q(`div`,jp,[i[40]||=q(`span`,null,`Key Background:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[3]||=e=>s.value[`--bg-key`]=e},null,512),[[Q,s.value[`--bg-key`]]])]),q(`div`,Mp,[i[41]||=q(`span`,null,`Logo Background:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[4]||=e=>s.value[`--bg-logo`]=e},null,512),[[Q,s.value[`--bg-logo`]]])]),q(`div`,Np,[i[42]||=q(`span`,null,`Logo Width PC:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[5]||=e=>s.value[`--logo-maxWidthPc`]=e},null,512),[[Q,s.value[`--logo-maxWidthPc`]]])]),q(`div`,Pp,[i[43]||=q(`span`,null,`Logo Width SP:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[6]||=e=>s.value[`--logo-maxWidthSp`]=e},null,512),[[Q,s.value[`--logo-maxWidthSp`]]])])]),q(`div`,Fp,[i[54]||=q(`h4`,null,`Typography Menu`,-1),q(`div`,Ip,[i[45]||=q(`span`,null,`Nav Background:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[7]||=e=>s.value[`--bg-nav`]=e},null,512),[[Q,s.value[`--bg-nav`]]])]),q(`div`,Lp,[i[46]||=q(`span`,null,`Nav Font:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[8]||=e=>s.value[`--nav-font`]=e},null,512),[[Q,s.value[`--nav-font`]]])]),q(`div`,Rp,[i[47]||=q(`span`,null,`Nav Font-Weight:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[9]||=e=>s.value[`--nav-weight`]=e},null,512),[[Q,s.value[`--nav-weight`]]])]),q(`div`,zp,[i[48]||=q(`span`,null,`Nav Color:`,-1),U(q(`input`,{type:`color`,"onUpdate:modelValue":i[10]||=e=>s.value[`--nav-color`]=e},null,512),[[Q,s.value[`--nav-color`]]])]),q(`div`,Bp,[i[49]||=q(`span`,null,`Nav Font Size:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[11]||=e=>s.value[`--nav-size`]=e},null,512),[[Q,s.value[`--nav-size`]]])]),q(`div`,Vp,[i[50]||=q(`span`,null,`Nav Hover:`,-1),U(q(`input`,{type:`color`,"onUpdate:modelValue":i[12]||=e=>s.value[`--nav-hover`]=e},null,512),[[Q,s.value[`--nav-hover`]]])]),q(`div`,Hp,[i[51]||=q(`span`,null,`Nav Text Hover:`,-1),U(q(`input`,{type:`color`,"onUpdate:modelValue":i[13]||=e=>s.value[`--nav-text-hover`]=e},null,512),[[Q,s.value[`--nav-text-hover`]]])]),q(`div`,Up,[i[52]||=q(`span`,null,`Nav Line:`,-1),U(q(`input`,{type:`color`,"onUpdate:modelValue":i[14]||=e=>s.value[`--nav-line`]=e},null,512),[[Q,s.value[`--nav-line`]]])]),q(`div`,Wp,[i[53]||=q(`span`,null,`Nav Font-Size-JP:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[15]||=e=>s.value[`--nav-font-sizeJp`]=e},null,512),[[Q,s.value[`--nav-font-sizeJp`]]])])]),q(`div`,Gp,[i[61]||=q(`h4`,null,`Màu sắc & Fonts`,-1),q(`div`,Kp,[i[55]||=q(`span`,null,`Body Color:`,-1),U(q(`input`,{type:`color`,"onUpdate:modelValue":i[16]||=e=>s.value[`--main-color`]=e},null,512),[[Q,s.value[`--main-color`]]])]),q(`div`,qp,[i[56]||=q(`span`,null,`Body Font:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[17]||=e=>s.value[`--main-font`]=e},null,512),[[Q,s.value[`--main-font`]]])]),q(`div`,Jp,[i[57]||=q(`span`,null,`Body Font-Weight:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[18]||=e=>s.value[`--font-weight`]=e},null,512),[[Q,s.value[`--font-weight`]]])]),q(`div`,Yp,[i[58]||=q(`span`,null,`Heading Background:`,-1),U(q(`input`,{type:`color`,"onUpdate:modelValue":i[19]||=e=>s.value[`--bg-heading`]=e},null,512),[[Q,s.value[`--bg-heading`]]])]),q(`div`,Xp,[i[59]||=q(`span`,null,`Heading Color:`,-1),U(q(`input`,{type:`color`,"onUpdate:modelValue":i[20]||=e=>s.value[`--heading-color`]=e},null,512),[[Q,s.value[`--heading-color`]]])]),q(`div`,Zp,[i[60]||=q(`span`,null,`Calendar Color:`,-1),U(q(`input`,{type:`color`,"onUpdate:modelValue":i[21]||=e=>s.value[`--calendar-color`]=e},null,512),[[Q,s.value[`--calendar-color`]]])])]),q(`div`,Qp,[i[66]||=q(`h4`,null,`Typography English`,-1),q(`div`,$p,[i[62]||=q(`span`,null,`Nav Font-EN:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[22]||=e=>s.value[`--nav-font-en`]=e},null,512),[[Q,s.value[`--nav-font-en`]]])]),q(`div`,em,[i[63]||=q(`span`,null,`Nav FWeight-En:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[23]||=e=>s.value[`--nav-font-weight`]=e},null,512),[[Q,s.value[`--nav-font-weight`]]])]),q(`div`,tm,[i[64]||=q(`span`,null,`Nav Trans-En:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[24]||=e=>s.value[`--nav-font-transform`]=e},null,512),[[Q,s.value[`--nav-font-transform`]]])]),q(`div`,nm,[i[65]||=q(`span`,null,`Nav FSize-EN:`,-1),U(q(`input`,{type:`text`,"onUpdate:modelValue":i[25]||=e=>s.value[`--nav-font-sizeEn`]=e},null,512),[[Q,s.value[`--nav-font-sizeEn`]]])])])])]),q(`div`,rm,[i[70]||=q(`label`,null,`🖼️ Upload Hình Ảnh Preview (Chỉ để xem)`,-1),q(`div`,im,[q(`div`,am,[i[68]||=q(`span`,null,`Background (Key):`,-1),q(`input`,{type:`file`,onChange:i[26]||=e=>o(e,`key`),accept:`image/*`,id:`upload-key`,style:{display:`none`}},null,32),q(`button`,{onClick:i[27]||=t=>e.$refs.keyInput.click(),class:`upload-btn-mini`},`Chọn hình Key`),q(`input`,{type:`file`,ref:`keyInput`,onChange:i[28]||=e=>o(e,`key`),accept:`image/*`,style:{display:`none`}},null,544)]),q(`div`,om,[i[69]||=q(`span`,null,`Logo:`,-1),q(`button`,{onClick:i[29]||=t=>e.$refs.logoInput.click(),class:`upload-btn-mini`},`Chọn hình Logo`),q(`input`,{type:`file`,ref:`logoInput`,onChange:i[30]||=e=>o(e,`logo`),accept:`image/*`,style:{display:`none`}},null,544)])])])]),q(`div`,sm,[q(`div`,cm,[q(`button`,{class:z({active:t.value===`preview`}),onClick:i[31]||=e=>t.value=`preview`},`Xem trước`,2),q(`button`,{class:z({active:t.value===`html`}),onClick:i[32]||=e=>t.value=`html`},`Code HTML (Dành cho CMS)`,2),q(`button`,{class:z({active:t.value===`css`}),onClick:i[33]||=e=>t.value=`css`},`Code CSS`,2)]),q(`div`,lm,[t.value===`preview`?(G(),K(`iframe`,{key:0,srcdoc:_.value,class:`preview-iframe`},null,8,um)):X(``,!0),t.value===`html`?(G(),K(`textarea`,{key:1,value:g.value,readonly:``},null,8,dm)):X(``,!0),t.value===`css`?(G(),K(`textarea`,{key:2,value:p.value,readonly:``},null,8,fm)):X(``,!0)])])])]),J(Zf),v.value?(G(),K(`div`,pm,[...i[71]||=[q(`div`,{class:`loading-content`},[q(`div`,{class:`spinner`}),q(`p`,null,`⏳ Đang giải nén và xử lý file...`),q(`p`,{style:{"font-size":`13px`,"font-weight":`normal`,"margin-top":`10px`,opacity:`0.8`}},`Vui lòng không đóng trình duyệt.`)],-1)]])):X(``,!0)],64))}},[[`__scopeId`,`data-v-6d623dad`]]),ym={class:`layout-container ftfixed`},bm={class:`layout-row`},xm={class:`column column-code`},Sm={class:`column-header`},Cm={class:`column column-code`},wm={class:`column-header`},Tm={class:`layout-row`},Em={class:`column column-code`},Dm={class:`column-header`},Om={class:`column column-code`},km={class:`column-header`},Am={class:`layout-row`},jm={class:`column column-code`},Mm={class:`column-header`},Nm={class:`column column-code`},Pm={class:`column-header`},Fm={class:`layout-row`},Im={class:`column column-code`},Lm={class:`column-header`},Rm={class:`column column-code`},zm={class:`column-header`},Bm={class:`layout-row`},Vm={class:`column column-code`},Hm={class:`column-header`},Um={class:`column column-code`},Wm={class:`column-header`},Gm={class:`layout-row`},Km={class:`column column-code`},qm={class:`column-header`},Jm={class:`column column-code`},Ym={class:`column-header`},Xm={class:`layout-row`},Zm={class:`column column-code`},Qm={class:`column-header`},$m={class:`column column-code`},eh={class:`column-header`},th={class:`layout-row`},nh={class:`column column-code`},rh={class:`column-header`},ih={class:`column column-code`},ah={class:`column-header`},oh={class:`layout-row`},sh={class:`column column-code`},ch={class:`column-header`},lh={class:`column column-code`},uh={class:`column-header`},dh=Lo({__name:`ftFixed`,setup(e){let t=e=>{let t=e.currentTarget,n=t.closest(`.column`).querySelector(`.code-content code`);if(n){let e=n.innerText;navigator.clipboard.writeText(e).then(()=>{let e=t.innerText;t.innerText=`Copied!`,t.classList.add(`copied`),setTimeout(()=>{t.innerText=e,t.classList.remove(`copied`)},2e3)}).catch(e=>{console.error(`Lỗi khi copy:`,e)})}};return(e,n)=>(G(),K(`div`,ym,[n[63]||=q(`h1`,null,`FT Fixed Templates`,-1),q(`div`,bm,[n[22]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Style 01`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/01-u5JuJGsE.jpg`,alt:`Style 01`})])],-1),q(`div`,xm,[q(`div`,Sm,[n[18]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:n[0]||=e=>t(e)},`Copy`)]),n[19]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<div id="ft-fixed" class="sp">
  <div class="inner">
    <p class="ww__web"><a href="#" target="_blank" rel="nofollow" onClick="gtag('event','btn_reserve',{transport_type:'beacon'});"><span>WEB予約はこちら</span></a></p>
    <div class="hamburger hamburger--slider">
      <div class="hamburger-box">
        <div class="hline-top"> </div>
        <div class="hline-center"> </div>
        <div class="hline-bottom"> </div>
      </div>
    </div>
  </div>
</div>`)],-1)]),q(`div`,Cm,[q(`div`,wm,[n[20]||=q(`span`,null,`CSS`,-1),q(`button`,{class:`copy-button`,onClick:n[1]||=e=>t(e)},`Copy`)]),n[21]||=q(`pre`,{class:`code-content`},[q(`code`,null,`#ft-fixed {
    position: fixed;
    bottom: 5px;
    left: 5px;
    right: 5px;
    z-index: 215;
}

#ft-fixed .inner {
    display: flex;
    justify-content: space-between;
}


#ft-fixed .inner .ww__web {
    width: 60%;
    background: rgb(51, 84, 121);
    border-radius: 50px;
}

#ft-fixed .inner a {
    display: flex;
    text-align: center;
    position: relative;
    line-height: 1;
    height: 60px;
    align-items: center;
    justify-content: center;
    color: rgb(236, 229, 209);
    letter-spacing: 0px;
}
#ft-fixed .inner .ww__web span {
    font-size: 16px;
    padding-left: 34px;
    position: relative;
    display: block;
    text-align: left;
}

#ft-fixed .inner .ww__web span::before {
    content: "";
    width: 21px;
    height: 21px;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 0px;
    background: url(../img/shared/icon_web.png) center center / 100% no-repeat;
}



.hamburger {
  position: relative;
  background: #ffffff;
  z-index: 213;
  border-radius: 50px;
}
@media screen and (min-width: 768px) {
  .hamburger {
    display: none;
  }
}



.hamburger:after {
    content: "Menu";
    text-align: center;
    line-height: 1;
    margin-left: 0;
    position: absolute;
    bottom: 10px;
    left: 0;
    right: 0;
    color: #fff;
    font-size: 15px;
    font-family: "Amiri";
    font-weight: 400;
    font-style: normal;
    letter-spacing: 1px;
    display: none;
}

.hamburger:before {
    content: "";
    background: #000;
    width: 1px;
    position: absolute;
    top: 10px;
    bottom: 10px;
    left: 0;
    display: none;
}

.nav--opened .hamburger:before {
}

.nav--opened .hamburger:after {
    color: #fff;
}

.hamburger {
    display: -webkit-flex;
    display: -moz-flex;
    display: -ms-flex;
    display: -o-flex;
    display: flex;
    align-items: center;
}


.hamburger .hamburger-box {
    display: block;
    position: relative;
    padding: 0px 0 0 0px;
    height: 18px;
    cursor: pointer;
    transition: all .4s ease;
    width: 32px;
       margin-left: 22%;
}

.hamburger .hamburger-box::after {
    content: "MENU";
    position: absolute;
    opacity: 1;
    visibility: visible;
    line-height: 1;
    font-size: 14px;
    letter-spacing: 0.1em;
    width: auto;
    text-align: center;
    font-family: 'Playfair Display';
    font-style: normal;
    font-weight: 700;
    top: 4px;
    left: 41px;
    display: block;
}

.hamburger .hamburger-box:hover {
    opacity: .7;
}

.nav--opened .hamburger .hamburger-box::after {
    content: "CLOSE";
 
}

.nav--opened .hamburger .hamburger-box:hover::after {
}

.nav--opened .hamburger .hamburger-box .hline-top,
.nav--opened .hamburger .hamburger-box .hline-center,
.nav--opened .hamburger .hamburger-box .hline-bottom {
    display: block;
}
.nav--opened .hamburger .hamburger-box .hline-top {}
.nav--opened .hamburger .hamburger-box .hline-bottom {
    transform: rotate(30deg);
    top: 9px;
    left: 0;
}
.nav--opened .hamburger .hamburger-box .hline-center {
    display: none;
}
.nav--opened .hamburger .hamburger-box .hline-top {
    transform: rotate(-30deg);
    top: 9px;
    left: 0;
}


.hamburger .hline-center,
.hamburger .hline-bottom,
.hamburger .hline-top {
    height: 1px;
    position: absolute;
    left: 0;
    top: 8px;
    width: 100%;
    background: #000;
    transition-delay: 0s;
    transition-duration: 0.2s;
    transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
}


.hamburger .hamburger-box .hline-bottom::before,
.hamburger .hamburger-box .hline-bottom::after,
.hamburger .hamburger-box .hline-center::before,
.hamburger .hamburger-box .hline-center::after,
.hamburger .hamburger-box .hline-top::before,
.hamburger .hamburger-box .hline-top::after {
    position: absolute;
    content: "";
    left: 0;
    top: 0;
    display: block;
    width: 100%;
    height: 3px;
    background: #000;
    z-index: 2;
    transition-duration: 0s;
    transition-delay: 0.1s;
    transition-timing-function: linear;
}

.hamburger .hline-top {
    top: 0px;
}

.hamburger .hline-bottom {
    top: 22px;
}


.hamburger .hamburger-inner {
    display: block;
}


.hamburger .hamburger-inner,
.hamburger .hamburger-inner::before,
.hamburger .hamburger-inner::after {
    width: 51px;
    height: 1px;
    background: #fff;
    position: absolute;
    transition-property: transform;
    transition-duration: 0.15s;
    transition-timing-function: ease;
}



.hamburger .hamburger-inner::before,
.hamburger .hamburger-inner::after {
    content: "";
    display: block;
}


.hamburger .hamburger-inner::before {
    top: -10px;
    transition-property: transform, opacity;
    transition-timing-function: ease;
    transition-duration: 0.15s;
}

.hamburger-ct .hamburger-inner::after,
.hamburger .hamburger-inner::after {
    bottom: -10px;
}

.hamburger.is-active .hamburger-inner {
    transform: translate3d(0, 0px, 0) rotate(30deg);
}


.hamburger.is-active .hamburger-inner::before {
    transform: rotate(-45deg) translate3d(-5.71429px, -6px, 0);
    opacity: 0;
}

.hamburger.is-active .hamburger-inner::after {
    transform: translate3d(0, -10px, 0) rotate(120deg);
}


.nav--opened .hamburger .hamburger-inner,
.nav--opened .hamburger .hamburger-inner::before,
.nav--opened .hamburger .hamburger-inner::after {
    background: #fff;
}

.menu-toggle {
    opacity: 0;
    visibility: hidden;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    box-sizing: border-box;
    -webkit-background-size: cover;
    background-size: cover;
    transition: all 0.5s ease 0s;
    -moz-transition: all 0.5s ease 0s;
    -webkit-transition: all 0.5s ease 0s;
    overflow: auto;
    z-index: 213;
    left: 0;
}




body.nav--opened,
body.nav--opened *,
body.nav--opened *:hover,
body.nav--opened *:focus,
body.nav--opened *:active {
    touch-action: none !important;
    pointer-events: none !important;
}


body.nav--opened #ft-fixed,
body.nav--opened #ft-fixed *,
body.nav--opened .hamburger,
body.nav--opened #menu-toggle,
body.nav--opened #menu-toggle * {
    touch-action: auto !important;
    pointer-events: visible !important;
}

.nav--opened {
    overflow: hidden !important;
    -webkit-overflow-scrolling: touch !important;
    touch-action: none !important;
    pointer-events: none !important;
}

.nav--opened .hamburger::after {
    content: "Close";
    display: none;
}

.nav--opened #menu-toggle {
    opacity: 1;
    visibility: visible;
    pointer-events: visible;
     transform: translateX(0);
}

        `)],-1)])]),q(`div`,Tm,[n[27]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Style 02`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/02-QQdbmL2Q.jpg`,alt:`Style 02`})])],-1),q(`div`,Em,[q(`div`,Dm,[n[23]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:n[2]||=e=>t(e)},`Copy`)]),n[24]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<div class="sp">
    <ul id="ft_fixed" class="ft_fixed_shared">
      <li><a href="###" target="_blank" rel="nofollow"><img src="shared/img/shared/ft_bnr01.jpg" alt="MAP" width="109" height="110"></a></li>
      <li><img src="shared/img/shared/ft_bnr02.jpg" alt="TEL" width="210" height="110"></li>
      <li><a href="###" target="_blank" rel="nofollow" onClick="gtag('event','btn_reserve_hotpepper',{transport_type:'beacon'});"><img src="shared/img/shared/ft_bnr03.jpg" alt="WEB予約はこちら" width="321" height="110"></a> </li>
      <li>
        <div class="hamburger">
          <p><img src="shared/img/shared/ft_bnr04.jpg" alt="Menu" width="110" height="110"></p>
          <p class="on"><img src="shared/img/shared/ft_bnr05.jpg" alt="close" width="110" height="110"></p>
        </div>
      </li>
    </ul>
</div>`)],-1)]),q(`div`,Om,[q(`div`,km,[n[25]||=q(`span`,null,`CSS`,-1),q(`button`,{class:`copy-button`,onClick:n[3]||=e=>t(e)},`Copy`)]),n[26]||=q(`pre`,{class:`code-content`},[q(`code`,null,`#ft_fixed {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	opacity: 0;
	visibility: hidden;
}
.navOpen #ft_fixed, .navOpen #pagetop {
	z-index: 999;
}
.has_nav #ft_fixed {
	opacity: 1;
	visibility: visible;
}
.ft_fixed_shared {
	display: -moz-flex;
	display: -ms-flex;
	display: -o-flex;
	display: -webkit-box;
	display: -ms-flex-box;
	display: -ms-flexbox;
	display: flex;
	width: 100%;
	z-index: 999;
}
.ft_fixed_shared li img {
	opacity: 1 !important;
}
.ft_fixed_shared .hamburger {
	padding: 0;
	position: relative;
}
.ft_fixed_shared .hamburger .on {
	opacity: 0;
	visibility: hidden;
	position: absolute;
	top:0;
	right: 0;
	bottom:0;
	left: 0;
	z-index: 1;
}
.ft_fixed_shared .hamburger:after {
	display: none;
}

.ft_fixed_shared .hamburger.is-active .on {
	opacity: 1;
	visibility: visible;
}

        `)],-1)])]),q(`div`,Am,[n[32]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Style 03`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/03-BwvVQUkS.jpg`,alt:`Style 03`})])],-1),q(`div`,jm,[q(`div`,Mm,[n[28]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:n[4]||=e=>t(e)},`Copy`)]),n[29]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<div id="fixed-sp" class="sp">
    <ul>
      <li><a href="tel:zzzzzzzzzz" onClick="gtag('event','sp_fix_phone',{event_category:'Phone Call',transport_type:'beacon'});"><img src="shared/img/shared/icon_tel_sp.png" alt="tel" width="52" height="52">TEL</a></li>
      <li><a href="zzzzzzzzzz" target="_blank" rel="nofollow" onClick="gtag('event','sp_btn_reserve',{transport_type:'beacon'});"><img src="shared/img/shared/icon_web_sp.png" alt="WEB予約" width="52" height="52">WEB予約</a></li>
      <li><a href="zzzzzzzzzzzzzz" target="_blank" rel="nofollow" onClick="gtag('event','sp_fix_googlemap',{transport_type:'beacon'});" class="icon-location"><img src="shared/img/shared/icon_map_sp.png" alt="MAP" width="52" height="52">MAP</a></li>
    </ul>
</div>`)],-1)]),q(`div`,Nm,[q(`div`,Pm,[n[30]||=q(`span`,null,`CSS`,-1),q(`button`,{class:`copy-button`,onClick:n[5]||=e=>t(e)},`Copy`)]),n[31]||=q(`pre`,{class:`code-content`},[q(`code`,null,`#fixed-sp {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 70px;
    background: #dfd5d1;
    z-index: 99;
    opacity: 1;
    transition: opacity 0.3s ease;
}
.has_nav #fixed-sp {
    opacity: 1;
}
#fixed-sp ul {
    display: flex;
}
#fixed-sp ul li {
    width: 33.33333%;
    height: 70px;
}
#fixed-sp ul li:nth-child(2) {
    border-left: 1px solid #FFF;
    border-right: 1px solid #FFF;
}
#fixed-sp ul li a {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 13px;
    color: #000;
    font-family: 'Playfair Display';
    flex-direction: column;
    font-weight: bold;
	font-style: italic;
}
#fixed-sp ul li a img {
    width: 26px;
    margin-top: 10px;
}
#fixed-sp ul li:nth-child(3) a img {
    width: 26px;
}`)],-1)])]),q(`div`,Fm,[n[37]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Style 04`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/04-DgSxsBF9.jpg`,alt:`Style 04`})])],-1),q(`div`,Im,[q(`div`,Lm,[n[33]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:n[6]||=e=>t(e)},`Copy`)]),n[34]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<div id="fixed-sp" class="sp">
  <ul>
	<li>
	  <a href="tel:zzzzzzzzzz" onClick="gtag('event','fix_phone',{event_category:'Phone Call',transport_type:'beacon'});">
		<img src="shared/img/shared/fixed_icon1.png" alt="icon phone" width="44" height="48">
	  </a>
	</li>
	<li>
	  <a href="zzzzzzzzzzzz" target="_blank" rel="nofollow" onClick="gtag('event','gmap_print',{transport_type:'beacon'});" class="icon-location">
		<img src="shared/img/shared/fixed_icon2.png" alt="icon map" width="41" height="56">
	  </a>
	</li>
	<li>
	  <a href="zzzzzzzzzzzz" target="_blank" onClick="gtag('event','btn_reserve_ikyu',{transport_type:'beacon'});"><img src="shared/img/shared/fixed_icon3.png" alt="icon" width="37" height="37">WEB予約はこちら</a>
	</li>
	<li>
	  <div class="hamberger-btn"><span></span></div>
	</li>
  </ul>
</div>`)],-1)]),q(`div`,Rm,[q(`div`,zm,[n[35]||=q(`span`,null,`CSS`,-1),q(`button`,{class:`copy-button`,onClick:n[7]||=e=>t(e)},`Copy`)]),n[36]||=q(`pre`,{class:`code-content`},[q(`code`,null,`#fixed-sp {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background: #ebeaee;
  z-index: 99;
  opacity: 1;
}

.fixed-btn #fixed-sp {
  opacity: 1;
}

#fixed-sp ul {
  display: flex;
}

#fixed-sp ul li {
  width: calc((50% - 70px) / 2);
  height: 60px;
}
#fixed-sp ul li:nth-child(3) {
  width: 50%;
}
#fixed-sp ul li:last-child {
  width: 70px;
}

#fixed-sp ul li a {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 15px;
  color: #222222;
  font-family: "Noto Serif JP", serif;
  font-weight: 500;
}

#fixed-sp ul li a img {
  width: 18px;
}

#fixed-sp ul li:nth-child(3) a img {
  width: 18px;
  margin-right: 5px;
}

.hamberger-btn {
  position: relative;
  width: 70px;
  height: 60px;
  z-index: 201;
  transition: all 0.4s ease;
  overflow: hidden;
  background: #222222;
}

/* .hamberger-btn::after {
  width: 100%;
  position: absolute;
  left: 0;
  bottom: 0;
  content: "MENU";
  text-align: center;
  font-size: 10px;
  line-height: 20px;
  color: #fff;
  letter-spacing: 1px;
} */

.hamberger-btn span {
  width: 35px;
  height: 2px;
  position: absolute;
  top: 45%;
  transform: translate3D(-50%, -50%, 0);
  left: 50%;
  background: #fff;
}

.hamberger-btn span::before,
.hamberger-btn span::after {
  width: 35px;
  height: 2px;
  position: absolute;
  left: 0;
  background: #fff;
  content: "";
}

.hamberger-btn span::after {
  top: -8px;
}

.hamberger-btn span::before {
  top: 8px;
}

.menu-open .hamberger-btn span {
  transform: rotate(141deg) translateX(20px);
  top: 15px;
  left: 46%;
}

.menu-open .hamberger-btn span::after {
  transform: rotate(-105deg) translateX(0px);
  top: 0;
}

/* .menu-open .hamberger-btn::after {
  content: "CLOSE";
} */

.menu-open .hamberger-btn span::before {
  opacity: 0;
}`)],-1)])]),q(`div`,Bm,[n[42]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Style 05`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/05-DOxKgTV2.jpg`,alt:`Style 05`})])],-1),q(`div`,Vm,[q(`div`,Hm,[n[38]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:n[8]||=e=>t(e)},`Copy`)]),n[39]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<ul id="ft_fixed" class="ft_fixed_shared fnt-notosans">
  <li><a href="zzzzzzzzzzzzz" target="_blank" rel="nofollow" onClick="gtag('event','sp_gmap',{transport_type:'beacon'});" class="icon-location">MAP</a></li>
  <li><a href="tel:zzzzzzzzz" onClick="gtag('event','fix_phone',{event_category:'Phone Call',transport_type:'beacon'});" class="icon-phone">TEL</a></li>
  <li>
	<a href="zzzzzzzzzzzzz" target="_blank" rel="nofollow" onClick="gtag('event','btn_reserve',{transport_type:'beacon'});" class="icon-desktop"><span class="fnt-shi">WEB予約</span></a>
  </li>
  <li>
	<div class="hamburger hamburger--slider">
	  <div class="hamburger-box">
		<div class="hamburger-inner"></div>
	  </div>
	</div>
  </li>
</ul>`)],-1)]),q(`div`,Um,[q(`div`,Wm,[n[40]||=q(`span`,null,`CSS`,-1),q(`button`,{class:`copy-button`,onClick:n[9]||=e=>t(e)},`Copy`)]),n[41]||=q(`pre`,{class:`code-content`},[q(`code`,null,`#ft_fixed {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		z-index: 125;
		background: #3e4813;
		display: none;
		justify-content: space-between;
		align-items: center;
		opacity: 1;
		visibility: visible;
		text-align: center;
		overflow: hidden;
	}
	#ft_fixed li {
		width: 20%;
		position: relative;
	}
	#ft_fixed li::after {
		content: "";
		border-right: 1px solid #fff;
		position: absolute;
		top: -5px;
		bottom: -5px;
		width: 1px;
		right: 0;
	}
	#ft_fixed li a {
		display: block;
		padding-top: 10px;
		text-align: center;
		color: #fff;
		font-size: 14px;
		padding-bottom: 8px;
		position: relative;
	}
	#ft_fixed li a::before {
		content: "";
		position: relative;
		display: block;
		text-align: center;
		margin: 0 auto;
	}
	#ft_fixed li a:hover {
		text-decoration: none;
	}
	#ft_fixed li:nth-child(3) {
		width: 40%;
		background: #a93212;
	}
	#ft_fixed li:nth-child(3) a {
		font-size: 16px;
		padding: 20px 0;
	}
	#ft_fixed li:last-child::after {
		border-right: none;
	}
	#ft_fixed .icon-location::before {
		background: url(../img/shared/icon_map_sp.png) no-repeat;
		-webkit-background-size: 100% auto;
		background-size: 100% auto;
		width: 15px;
		height: 20px;
	}
	#ft_fixed .icon-phone::before {
		background: url(../img/shared/icon_tel.png) no-repeat;
		-webkit-background-size: 100% auto;
		background-size: 100% auto;
		width: 15px;
		height: 20px;
	}
	#ft_fixed .icon-desktop::before {
		display: none;
	}
	#ft_fixed .icon-desktop span {
		position: relative;
		padding-left: 25px;
	}
	#ft_fixed .icon-desktop span::before {
		content: "";
		background: url(../img/shared/icon_web_sp.png) no-repeat;
		-webkit-background-size: 100% auto;
		background-size: 100% auto;
		position: absolute;
		width: 21px;
		height: 21px;
		left: -8px;
		transform: translateY(-50%);
		top: 50%;
	}

	@media screen and (max-width: 767px) {
	#ft_fixed {
		display: flex;
	}
	}



.hamburger:after {
    content: "MENU";
    display: inline-block;
    text-align: center;
    line-height: 1;
    margin-left: 0;
    position: absolute;
    bottom: 2px;
    left: 0;
    right: 0;
    color: #fff;
    font-size: 13px;
    letter-spacing: 1px;
}
.hamburger:before {
	content: "";
	background: #000;
	width: 1px;
	position: absolute;
	top: 10px;
	bottom: 10px;
	left: 0;
	display: none;
}
.nav--opened .hamburger:before {
	display: none;
}
.nav--opened .hamburger:after {
	color: #fff;
}
.hamburger .hamburger-box {
    width: 40px;
    display: block;
    position: relative;
    padding: 12px 0 35px;
    margin: 0 auto;
}
.hamburger .hamburger-inner {
	display: block;
}
.hamburger .hamburger-inner,  .hamburger .hamburger-inner::before,  .hamburger .hamburger-inner::after {
	width: 40px;
	height: 1px;
	background: #fff;
	position: absolute;
	transition-property: transform;
	transition-duration: 0.15s;
	transition-timing-function: ease;
}
.hamburger .hamburger-inner::before,  .hamburger .hamburger-inner::after {
	content: "";
	display: block;
}
.hamburger .hamburger-inner::before {
	top: -10px;
	transition-property: transform, opacity;
	transition-timing-function: ease;
	transition-duration: 0.15s;
}
.hamburger .hamburger-inner::after {
	bottom: -10px;
}
.hamburger.is-active .hamburger-inner {
	transform: translate3d(0, 0px, 0) rotate(25deg);
}
.hamburger.is-active .hamburger-inner::before {
	transform: rotate(-45deg) translate3d(-5.71429px, -6px, 0);
	opacity: 0;
}
.hamburger.is-active .hamburger-inner::after {
	transform: translate3d(0, -10px, 0) rotate(130deg);
}
.nav--opened .hamburger .hamburger-inner, .nav--opened .hamburger .hamburger-inner::before, .nav--opened .hamburger .hamburger-inner::after {
	background: #fff;
}
.menu-toggle {
	opacity: 1;
	visibility: visible;
	position: absolute;
	top: 0;
	right: 0;
	box-sizing: border-box;
	background-repeat: repeat;
	transition: all 0.5s ease 0s;
	-moz-transition: all 0.5s ease 0s;
	-webkit-transition: all 0.5s ease 0s;
	overflow: auto;
	left: 0;
	bottom: 0;
}


.menu-toggle .inner-ham .menu-link, .menu-toggle .inner-ham .menu-link li {

}
.menu-toggle .inner-ham .menu-link {
	border-bottom: none;
}
.menu-toggle .inner-ham .menu-link::before {
/*
	content: "";
	background: #d8d3c1;
	width: 1px;
	position: absolute;
	top: 0;
	left: -20px;
	bottom: 0;
*/
}
.menu-toggle .menu-link a:hover::before,  .menu-toggle .menu-link .active::before {
/*   	display: block;*/
}

body.nav--opened,  body.nav--opened *,  body.nav--opened *:hover,  body.nav--opened *:focus,  body.nav--opened *:active {
	/*    cursor: none !important;*/
	touch-action: none !important;
	pointer-events: none !important;
}
body.nav--opened .ham-reserve,  body.nav--opened .ham-reserve *,  body.nav--opened #ft-fixed,  body.nav--opened #ft-fixed *,  body.nav--opened .hamburger,  body.nav--opened #menu-toggle,  body.nav--opened #menu-toggle * {
	touch-action: auto !important;
	pointer-events: visible !important;
}
.nav--opened {
	overflow: hidden !important;
	-webkit-overflow-scrolling: touch !important;
	touch-action: none !important;
	pointer-events: none !important;
}
.nav--opened .hamburger::after {
	content: "CLOSE";
}
.nav--opened #menu-toggle {
	opacity: 1;
	visibility: visible;
	pointer-events: visible;
}


@media screen and (min-width: 767px) {

.hamburger {
	top: 0;
	right: 0;
	width: 130px;
	height: 130px;
	transition: all .4s ease;
	opacity: 0;
	visibility: hidden;
	background: #201310;
}
.hamburger:after {
	font-size: 21px;
	bottom: 23px;
}
.hamburger .hamburger-inner, .hamburger .hamburger-inner::before, .hamburger .hamburger-inner::after {
	height: 2px;
}
.hamburger .hamburger-inner::before {
	top: -16px;
}
.hamburger .hamburger-inner::after {
	bottom: -16px;
}
.hamburger.is-active .hamburger-inner {
	transform: translate3d(0, 0px, 0) rotate(45deg);
}
.hamburger.is-active .hamburger-inner::after {
	bottom: -11px;
	transform: translate3d(0, -10px, 0) rotate(90deg);
}
.hamburger:before,  .hamburger:after {
/*        display: none;*/
}
.hamburger:hover {
	opacity: .7;
}
.has-nav .hamburger {
	opacity: 1;
	visibility: visible;
}
.has-nav .hamburger:hover {
	opacity: .7;
}
.nav--opened .hamburger {
/*
        top: 30px;
        right: 40px;
*/
}
.menu-toggle {

}
.hamburger .hamburger-inner, .hamburger .hamburger-inner::before, .hamburger .hamburger-inner::after {
	/*    background: #fff;*/
	width: 60px;
}
.nav--opened .hamburger .hamburger-inner,  .nav--opened .hamburger .hamburger-inner::before,  .nav--opened .hamburger .hamburger-inner::after {
/*		background: #000;*/
}
.hamburger .hamburger-box {
	padding: 55px 0 0 0;
	width: 60px;
}
}`)],-1)])]),q(`div`,Gm,[n[47]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Style 06`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/06-ZyKQH42H.jpg`,alt:`Style 06`})])],-1),q(`div`,Km,[q(`div`,qm,[n[43]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:n[10]||=e=>t(e)},`Copy`)]),n[44]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<div id="ft-fixed" class="sp">
  <div class="inner">
    <div class="ft__tel">
      <dl>
        <dt>ご予約・<br>
          お問い合わせ</dt>
        <dd><a href="tel:zzzzzzzzzz" onClick="gtag('event','fix_phone',{event_category:'Phone Call',transport_type:'beacon'});"><span>zzzzzzzzz</span></a></dd>
      </dl>
    </div>
    <div class="ft__map"> <a href="zzzzzzzzzz" target="_blank" onClick="gtag('event','sp_gmap',{transport_type:'beacon'});"> <i><img src="shared/img/shared/icon_map.png" width="27" height="38" alt="MAP"></i> <span>MAP</span> </a> </div>
    <div class="hamburger hamburger--slider">
      <div class="hamburger-box">
        <div class="hline-top"></div>
        <div class="hline-center"></div>
        <div class="hline-bottom"></div>
      </div>
    </div>
  </div>
</div>`)],-1)]),q(`div`,Jm,[q(`div`,Ym,[n[45]||=q(`span`,null,`CSS`,-1),q(`button`,{class:`copy-button`,onClick:n[11]||=e=>t(e)},`Copy`)]),n[46]||=q(`pre`,{class:`code-content`},[q(`code`,null,`#ft-fixed {
  background: url("../img/shared/bg02.jpg");
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 214;
}
#ft-fixed .inner {
  display: -moz-flex;
  display: -ms-flex;
  display: -o-flex;
  display: flex;
  justify-content: space-between;
}
#ft-fixed .ft__tel {
  background: #182244;
  color: white;
  width: 66%;
  display: flex;
  justify-content: center;
}
#ft-fixed .ft__tel dl {
  display: -moz-flex;
  display: -ms-flex;
  display: -o-flex;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 5px 0px;
  gap: 15px;
}
#ft-fixed .ft__tel dl dt {
  line-height: 1.6;
  font-size: 11px;
  letter-spacing: 0;
}
#ft-fixed .ft__tel dl dd span {
  font-size: 18px;
  position: relative;
  display: inline-block;
  letter-spacing: 0.12em;
  padding-left: 18px;
}
#ft-fixed .ft__tel dl dd span::before {
  content: "";
  background: url(../img/shared/icon_tel.png) no-repeat center;
  background-size: 100% auto;
  width: 13px;
  height: 20px;
  position: absolute;
  top: 52%;
  left: 0;
  transform: translateY(-50%);
}
#ft-fixed .ft__map {
  width: 17%;
  text-align: center;
  font-size: 12px;
  border-top: 1px solid #e2ddd9;
  border-right: 1px solid #e2ddd9;
  padding-top: 8px;
  padding-bottom: 10px;
  height: 45px;
}
#ft-fixed .ft__map i {
  display: block;
  width: 16px;
  margin: 0 auto 0px;
}




.hamburger:after {
    content: "Menu";
    /*    display: inline-block;*/
    text-align: center;
    line-height: 1;
    margin-left: 0;
    position: absolute;
    bottom: 10px;
    left: 0;
    right: 0;
    color: #fff;
    font-size: 15px;
    font-family: "Amiri";
    font-weight: 400;
    font-style: normal;
    letter-spacing: 1px;
    display: none;
}

.hamburger:before {
    content: "";
    background: #000;
    width: 1px;
    position: absolute;
    top: 10px;
    bottom: 10px;
    left: 0;
    display: none;
}

.cl-black .hamburger:before {
    background: #fff;
}

.nav--opened .hamburger:before {
    /*	display: none;*/
}

.nav--opened .hamburger:after {
    color: #fff;
}

.hamburger {
	border-top: 1px solid #e2ddd9;
}


.hamburger .hamburger-box {
    display: block;
    position: relative;
    height: 18px;
    cursor: pointer;
    transition: all .4s ease;
    width: 38px;
    margin: 14px auto 0;
}

.hamburger .hamburger-box::after {
    content: "MENU";
    position: absolute;
    opacity: 1;
    visibility: visible;
    line-height: 1;
    font-size: 12px;
    letter-spacing: 0.05em;
    width: auto;
    text-align: center;
    top: 25px;
    left: -2px;
    display: block;
    right: 0;
}

.hamburger .hamburger-box:hover {
    opacity: .7;
}

.nav--opened .hamburger .hamburger-box::after {
    content: "CLOSE";
 
}

.nav--opened .hamburger .hamburger-box:hover::after {
}

.nav--opened .hamburger .hamburger-box .hline-top,
.nav--opened .hamburger .hamburger-box .hline-center,
.nav--opened .hamburger .hamburger-box .hline-bottom {
    display: block;
}
.nav--opened .hamburger .hamburger-box .hline-top {}
.nav--opened .hamburger .hamburger-box .hline-bottom {
    transform: rotate(30deg);
    top: 9px;
    left: 0;
}
.nav--opened .hamburger .hamburger-box .hline-center {
    display: none;
}
.nav--opened .hamburger .hamburger-box .hline-top {
    transform: rotate(-30deg);
    top: 9px;
    left: 0;
}


.hamburger .hline-center,
.hamburger .hline-bottom,
.hamburger .hline-top {
    height: 1px;
    position: absolute;
    left: 0;
    top: 8px;
    width: 100%;
    background: #000;
    transition-delay: 0s;
    transition-duration: 0.2s;
    transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
}


.hamburger {
  position: relative;
  z-index: 213;
}
@media screen and (min-width: 768px) {
  .hamburger {
    display: none;
  }
}`)],-1)])]),q(`div`,Xm,[n[52]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Style 07`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/07-eRmdhz5C.jpg`,alt:`Style 07`})])],-1),q(`div`,Zm,[q(`div`,Qm,[n[48]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:n[12]||=e=>t(e)},`Copy`)]),n[49]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<div id="fixed-sp" class="sp">
  <div class="fixed__shared">
	<p class="fixed__home"><a href="index.html"><i><img src="shared/img/shared/logo.svg" width="150" height="150" alt="logo"></i>zzzzz</a></p>
	<p class="fixed__mail"><a href="contact.html" rel="nofollow" target="_blank" onClick="gtag('event','sp_btn_reserve',{transport_type:'beacon'});"><i><img src="shared/img/shared/mail.svg" width="219" height="150" alt="mail"></i></a></p>
	<p class="fixed__map"><a href="zzzzzzzzzzzzzzz" target="_blank" onClick="gtag('event','sp_gmap',{transport_type:'beacon'});"><i><img src="shared/img/shared/icon_map2.png" alt="map" width="50" height="70"></i></a></p>
	<div class="hamberger-btn"> <span></span></div> 
  </div>
</div>`)],-1)]),q(`div`,$m,[q(`div`,eh,[n[50]||=q(`span`,null,`CSS`,-1),q(`button`,{class:`copy-button`,onClick:n[13]||=e=>t(e)},`Copy`)]),n[51]||=q(`pre`,{class:`code-content`},[q(`code`,null,`#fixed-sp {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 124;
  background: #a34c1d;
}
.fixed__shared {
  display: -webkit-flex;
  display: -moz-flex;
  display: -ms-flex;
  display: -o-flex;
  display: flex;
  justify-content: center;
  padding: 12px 0;
  line-height: 1;
}
.fixed__shared p {
  position: relative;
  border-right: 2px solid #af653c;
  display: -webkit-flex;
  display: -moz-flex;
  display: -ms-flex;
  display: -o-flex;
  display: flex;
  align-items: center;
  justify-content: center;
}
.fixed__shared p i, .fixed__shared p a {
  display: block;
}
.fixed__shared p img {
  filter: brightness(0) invert(1);
}
.fixed__shared .fixed__home {
  width: 40%;
}
.fixed__shared .fixed__home a {
  font-size: 18px;
  color: #fff;
  letter-spacing: 0.1em;
  display: -webkit-flex;
  display: -moz-flex;
  display: -ms-flex;
  display: -o-flex;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.fixed__shared .fixed__home i {
  width: 40px;
}
.fixed__shared .fixed__mail {
  width: 20%;
}
.fixed__shared .fixed__mail i {
  width: 35px;
}
.fixed__shared .fixed__map {
  width: 20%;
}
.fixed__shared .fixed__map i {
  width: 25px;
}




.hamberger-btn {
  top: 0;
  right: 0;
  z-index: 201;
  transition: all 0.4s ease;
  overflow: hidden;
  position: relative;
  width: 20%;
}
.hamberger-btn::after {
    content: "";
    position: absolute;
    bottom: 10px;
    left: 0;
    right: 0;
    line-height: 1;
    display: block;
    font-size: 11px;
    text-align: center;
    color: #fff;
	
}
.hamberger-btn span {
    width: 35px;
    height: 2px;
    position: absolute;
    top: 18px;
    left: 0;
    background: #fff;
    transition-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
    transition: transform 0.13s cubic-bezier(0.215, 0.61, 0.355, 1) 0.13s;
    padding: 0 !important;
    margin: 0 auto;
    right: 0;
}
.fixed-btn .hamberger-btn span,
.home .hamberger-btn span {
	background: #fff;
}
.hamberger-btn span::after,
.hamberger-btn span::before {
  width: 35px;
  height: 2px;
  position: absolute;
  left: 0;
  background: #fff;
  content: '';
  transition: top 0.2s 0.2s cubic-bezier(0.33333, 0.66667, 0.66667, 1), transform 0.13s cubic-bezier(0.55, 0.055, 0.675, 0.19);
}

.fixed-btn .hamberger-btn span::after,
.fixed-btn .hamberger-btn span::before{
	background: #fff;
}

.hamberger-btn span::before {
	top: -8px;
}
.hamberger-btn span::after {
  top: 8px;
}
.menu-open .hamberger-btn {
/*
  border-color: transparent;
  background: transparent;
*/

}

.menu-open .hamberger-btn::after{
	content: "";
}
.menu-open .hamberger-btn span {
  transform: rotate(360deg);
  /* background: #000; */
}
.menu-open .hamberger-btn span,
.menu-open .hamberger-btn span::before {
/*
    background: #fff;
     width: 50px;
*/

}
.menu-open .hamberger-btn span::after, 
.menu-open .hamberger-btn span::before {
	/* background: #000; */
}
.menu-open .hamberger-btn span {
  transform: translate3d(0, 0px, 0) rotate(-40deg);
  transition: transform 0.12s cubic-bezier(0.215, 0.61, 0.355, 1) 0.22s;
}
.menu-open .hamberger-btn span::before {
  top: 0;
  transform: rotate(-100deg);
  transition: top 0.2s cubic-bezier(0.33333, 0, 0.66667, 0.33333), transform 0.13s 0.25s cubic-bezier(0.215, 0.61, 0.355, 1);
}
.menu-open .hamberger-btn span::after {
  top: 0;
  transform: rotate(-100deg);
  transition: top 0.2s cubic-bezier(0.33333, 0, 0.66667, 0.33333), transform 0.13s 0.25s cubic-bezier(0.215, 0.61, 0.355, 1);
	display: none;
}`)],-1)])]),q(`div`,th,[n[57]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Style 08`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/08-BOCBzMrb.jpg`,alt:`Style 08`})])],-1),q(`div`,nh,[q(`div`,rh,[n[53]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:n[14]||=e=>t(e)},`Copy`)]),n[54]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<ul id="ft_fixed" class="ft_fixed_shared">
  <li class="ft_fixed-tel"><i><img src="shared/img/shared/icon_tel.png" width="36" height="37" alt="TEL"></i>TEL</li>
  <li class="ft_fixed-mail"><a href="zzzzzzzzzz" target="_blank" onClick="gtag('event','sp_btn_reserve',{transport_type:'beacon'});"><i><img src="shared/img/shared/icon_web.png" width="36" height="37" alt="WEB予約"></i><span>WEB予約</span></a></li>
  <li class="ft_fixed-map"><a href="zzzzzzz" target="_blank" rel="nofollow" onClick="gtag('event','sp_gmap',{transport_type:'beacon'});"><i><img class="imgInvert" src="shared/img/shared/icon_map.png" width="56" height="76" alt="MAP"></i>MAP</a></li>
  <li class="hamburger">
	<p><img src="shared/img/shared/ft_bnr04.jpg" alt="Menu" width="110" height="110"></p>
	<p class="on"><img src="shared/img/shared/ft_bnr04_on.jpg" alt="close" width="110" height="110"></p>
  </li>
</ul>`)],-1)]),q(`div`,ih,[q(`div`,ah,[n[55]||=q(`span`,null,`CSS`,-1),q(`button`,{class:`copy-button`,onClick:n[15]||=e=>t(e)},`Copy`)]),n[56]||=q(`pre`,{class:`code-content`},[q(`code`,null,`#ft_fixed {
	display: -webkit-flex;
	display: -moz-flex;
	display: -ms-flex;
	display: -o-flex;
	display: flex;
}

.ft_fixed_shared {
  justify-content: space-between;
  background: url("../img/shared/bg_fixed2.jpg") no-repeat center;
  background-size: cover; }
  .ft_fixed_shared li {
    width: 25%;
    position: relative;
    font-size: 13px;
    text-align: center;
    line-height: 1; }
    .ft_fixed_shared li a {
      display: block; }
    .ft_fixed_shared li i {
    height: 6vw;
    margin: 0 auto 2vw;
    display: block;}
      .ft_fixed_shared li i img {
        width: auto;
        height: 100%; }
  .ft_fixed_shared .ft_fixed-tel,
  .ft_fixed_shared .ft_fixed-mail,
  .ft_fixed_shared .ft_fixed-map {
    padding-top: 12px;
    padding-bottom: 12px; }
    .ft_fixed_shared .ft_fixed-tel span,
    .ft_fixed_shared .ft_fixed-mail span,
    .ft_fixed_shared .ft_fixed-map span {
      display: block;
      line-height: 1; }
  .ft_fixed_shared .ft_fixed-tel,
  .ft_fixed_shared .ft_fixed-mail {
    background: url("../img/shared/togglenav_hover.png") no-repeat center;
    background-size: cover; }
  .ft_fixed_shared .ft_fixed-tel::before {
    content: "";
    border-right: 1px solid rgba(0, 0, 0, 0.18);
    position: absolute;
    top: 10px;
    bottom: 10px;
    right: 0; }
  .ft_fixed_shared .ft_fixed-map::before {
    content: "";
    border-right: 1px solid rgba(0, 0, 0, 0.18);
    position: absolute;
    top: 0px;
    bottom: 0px;
    right: 0; }
  .ft_fixed_shared .hamburger {
    padding: 0;
    position: relative; }
    .ft_fixed_shared .hamburger p {
      background-size: cover;
      background-position: center center;
      height: 100%; }
      .ft_fixed_shared .hamburger p img {
        object-fit: cover;
        width: 100% !important;
        height: 100% !important; }
    .ft_fixed_shared .hamburger .on {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      opacity: 0;
      transition: all .4s ease; }
    .ft_fixed_shared .hamburger.is-active .on {
      opacity: 1; }
    
.hamberger-btn {
  position: relative;
  width: 70px;
  height: 60px;
  z-index: 201;
  transition: all 0.4s ease;
  overflow: hidden;
  background: #222222;
}

/* .hamberger-btn::after {
  width: 100%;
  position: absolute;
  left: 0;
  bottom: 0;
  content: "MENU";
  text-align: center;
  font-size: 10px;
  line-height: 20px;
  color: #fff;
  letter-spacing: 1px;
} */

.hamberger-btn span {
  width: 35px;
  height: 2px;
  position: absolute;
  top: 45%;
  transform: translate3D(-50%, -50%, 0);
  left: 50%;
  background: #fff;
}

.hamberger-btn span::before,
.hamberger-btn span::after {
  width: 35px;
  height: 2px;
  position: absolute;
  left: 0;
  background: #fff;
  content: "";
}

.hamberger-btn span::after {
  top: -8px;
}

.hamberger-btn span::before {
  top: 8px;
}

.menu-open .hamberger-btn span {
  transform: rotate(141deg) translateX(20px);
  top: 15px;
  left: 46%;
}

.menu-open .hamberger-btn span::after {
  transform: rotate(-105deg) translateX(0px);
  top: 0;
}

/* .menu-open .hamberger-btn::after {
  content: "CLOSE";
} */

.menu-open .hamberger-btn span::before {
  opacity: 0;
}
    
    `)],-1)])]),q(`div`,oh,[n[62]||=q(`div`,{class:`column column-image`},[q(`div`,{class:`column-header`},`Style 09`),q(`div`,{class:`image-container`},[q(`img`,{src:`/toolvuejsv3/assets/09-Bqs8sUp7.jpg`,alt:`Style 09`})])],-1),q(`div`,sh,[q(`div`,ch,[n[58]||=q(`span`,null,`HTML`,-1),q(`button`,{class:`copy-button`,onClick:n[16]||=e=>t(e)},`Copy`)]),n[59]||=q(`pre`,{class:`code-content`},[q(`code`,null,`<div id="fixed-sp" class="sp">
  <ul>
	  <li class="ft__tel"><a href="tel:zzzzzzzzzz" onClick="gtag('event','sp_fix_phone',{event_category:'Phone Call',transport_type:'beacon'});"><span>お電話</span></a></li>
	  <li class="ft__web"><a href="__WEB__" rel="nofollow" target="_blank" onClick="gtag('event','sp_btn_reserve',{transport_type:'beacon'});"><span>お問い合わせ</span></a></li>
	 <li class="hamberger-btn"> <span></span> </li>
  </ul>
</div>`)],-1)]),q(`div`,lh,[q(`div`,uh,[n[60]||=q(`span`,null,`CSS`,-1),q(`button`,{class:`copy-button`,onClick:n[17]||=e=>t(e)},`Copy`)]),n[61]||=q(`pre`,{class:`code-content`},[q(`code`,null,`#fixed-sp {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #0d2f5d;
  z-index: 124;
}
#fixed-sp ul {
  display: -webkit-flex;
  display: -moz-flex;
  display: -ms-flex;
  display: -o-flex;
  display: flex;
  justify-content: space-between;
}
#fixed-sp ul li {
  border-right: 1px solid rgba(255, 255, 255, 0.3);
  text-align: center;
  font-weight: 700;
  color: #fff;
  width: 33.333%;
}
#fixed-sp ul li a {
  display: block;
  text-align: center;
  position: relative;
  font-size: 14px;
}
#fixed-sp ul li a:hover {
  text-decoration: none;
}
#fixed-sp ul li:last-child {
  border-right: none;
}
#fixed-sp ul .ft__tel a, #fixed-sp ul .ft__web a {
  padding-top: 30px;
}
#fixed-sp ul .ft__tel a::before, #fixed-sp ul .ft__web a::before {
  content: "";
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
#fixed-sp ul .ft__tel a::before {
  background: url("../img/shared/fix_icon_tel.png") no-repeat center;
  background-size: 100% auto;
  width: 18px;
  height: 26px;
  top: 5px;
}
#fixed-sp ul .ft__web a::before {
  background: url("../img/shared/fix_icon_mail.png") no-repeat center;
  background-size: 100% auto;
  width: 21px;
  height: 17px;
  top: 12px;
}




.hamberger-btn {
  top: 0;
  right: 0;
  z-index: 201;
  transition: all 0.4s ease;
  overflow: hidden;
  position: relative;
  width: 65px;
  height: 65px;
  background: #1f222a;
}
.hamberger-btn::after {
	content: "メニュー";
	position: absolute;
	top: 38px;
	left: 0;
	right: 0;
	font-size: 14px;
	color: #fff;
	line-height: 1;
}
.menu-open .hamberger-btn::after {
	content: "閉じる";
	
}


.hamberger-btn span {
    width: 35px;
    height: 1px;
    position: absolute;
    top: 25px;
    left: 0;
    background: #fff;
    transition-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
    transition: transform 0.13s cubic-bezier(0.215, 0.61, 0.355, 1) 0.13s;
    padding: 0 !important;
    margin: 0 auto;
    right: 0;
}
.fixed-btn .hamberger-btn span,
.home .hamberger-btn span {
	background: #fff;
}
.hamberger-btn span::after,
.hamberger-btn span::before {
  width: 35px;
  height: 1px;
  position: absolute;
  left: 0;
  background: #fff;
  content: '';
  transition: top 0.2s 0.2s cubic-bezier(0.33333, 0.66667, 0.66667, 1), transform 0.13s cubic-bezier(0.55, 0.055, 0.675, 0.19);
}

.fixed-btn .hamberger-btn span::after,
.fixed-btn .hamberger-btn span::before{
	background: #fff;
}

.hamberger-btn span::before {
	top: -8px;
}
.hamberger-btn span::after {
  top: 8px;
}
.menu-open .hamberger-btn {
  border-color: transparent;
  background: #1f222a;

}
.menu-open .hamberger-btn span {
  transform: rotate(360deg);
  /* background: #000; */
}
.menu-open .hamberger-btn span,
.menu-open .hamberger-btn span::before {
/*
    background: #fff;
     width: 50px;
*/

}
.menu-open .hamberger-btn span::after, 
.menu-open .hamberger-btn span::before {
	/* background: #000; */
}
.menu-open .hamberger-btn span {
  transform: translate3d(0, -4px, 0) rotate(-40deg);
  transition: transform 0.12s cubic-bezier(0.215, 0.61, 0.355, 1) 0.22s;
}
.menu-open .hamberger-btn span::before {
  top: 0;
  transform: rotate(-100deg);
  transition: top 0.2s cubic-bezier(0.33333, 0, 0.66667, 0.33333), transform 0.13s 0.25s cubic-bezier(0.215, 0.61, 0.355, 1);
}
.menu-open .hamberger-btn span::after {
  top: 0;
  transform: rotate(-100deg);
  transition: top 0.2s cubic-bezier(0.33333, 0, 0.66667, 0.33333), transform 0.13s 0.25s cubic-bezier(0.215, 0.61, 0.355, 1);
	display: none;
}`)],-1)])])]))}},[[`__scopeId`,`data-v-e6db1715`]]),fh={name:`CommonGsap`,data(){return{copiedRow:null}},methods:{copyCode(e,t){let n=t.innerText;navigator.clipboard.writeText(n).then(()=>{this.copiedRow=e,setTimeout(()=>{this.copiedRow=null},2e3)})}}},ph={class:`common-gsap`},mh={class:`row`},hh={class:`col left`},gh={class:`code-box`},_h={ref:`code1`},vh={class:`col center`},yh={class:`code-box`},bh={ref:`css1`},xh={class:`col right`},Sh={class:`code-box`},Ch={ref:`gsap1`},wh={class:`row`},Th={class:`col left`},Eh={class:`code-box`},Dh={ref:`code2`},Oh={class:`col right`},kh={class:`code-box`},Ah={ref:`gsap2`},jh={class:`row`},Mh={class:`col left`},Nh={class:`code-box`},Ph={ref:`code3`},Fh={class:`col right`},Ih={class:`code-box`},Lh={ref:`gsap3`};function Rh(e,t,n,r,i,a){return G(),K(`div`,ph,[t[3]||=q(`h2`,null,`Pin Photo when Scroll`,-1),q(`div`,mh,[q(`div`,hh,[q(`div`,gh,[q(`pre`,null,[q(`code`,_h,`<div class="scrollStick">
    <div class="content">
        <div class="right sticky">
            <p class="photo">PHOTO</p>
        </div>
        <div class="left">
            CONTENT DUMMY
        </div>
    </div>
</div>`,512)])])]),q(`div`,vh,[q(`div`,yh,[q(`pre`,null,[q(`code`,bh,`.scrollStick .right {
    padding-top: 143px;
    position: absolute;
    top: 0;
    right: 0;
    width: calc(100% - 512px);
}`,512)])])]),q(`div`,xh,[q(`div`,Sh,[q(`pre`,null,[q(`code`,Ch,`$(window).on("load", function () {
    $(function () {
    let h = $(".scrollStick .content").innerHeight() - $(".scrollStick .right").innerHeight();
    gsap.registerPlugin(ScrollTrigger);
    if ($(window).width() > 767) {
        let tl = gsap.to(".scrollStick .right", {
        scrollTrigger: {
            scrub: true,
            trigger: ".scrollStick .right",
            pin: true,
            start: "top top",
            end: \`+=\${h}\`,
        },
        });
    }
    });
});`,512)]),q(`button`,{class:z([`copy-btn`,{copied:i.copiedRow===1}]),onClick:t[0]||=t=>a.copyCode(1,e.$refs.gsap1)},B(i.copiedRow===1?`Copied`:`Copy`),3)])])]),q(`div`,wh,[q(`div`,Th,[q(`div`,Eh,[q(`pre`,null,[q(`code`,Dh,`<div>HTML content 2</div>`,512)])])]),q(`div`,Oh,[q(`div`,kh,[q(`pre`,null,[q(`code`,Ah,`gsap.to(".box2", { y: 200 });`,512)]),q(`button`,{class:z([`copy-btn`,{copied:i.copiedRow===2}]),onClick:t[1]||=t=>a.copyCode(2,e.$refs.gsap2)},B(i.copiedRow===2?`Copied`:`Copy`),3)])])]),q(`div`,jh,[q(`div`,Mh,[q(`div`,Nh,[q(`pre`,null,[q(`code`,Ph,`<div>HTML content 3</div>`,512)])])]),q(`div`,Fh,[q(`div`,Ih,[q(`pre`,null,[q(`code`,Lh,`gsap.to(".box3", { rotation: 360 });`,512)]),q(`button`,{class:z([`copy-btn`,{copied:i.copiedRow===3}]),onClick:t[2]||=t=>a.copyCode(3,e.$refs.gsap3)},B(i.copiedRow===3?`Copied`:`Copy`),3)])])])])}var zh=Lo(fh,[[`render`,Rh],[`__scopeId`,`data-v-1b59b1a5`]]),Bh={class:`validator-html`},Vh={class:`top-pane`},Hh={class:`top-bar`},Uh=[`disabled`],Wh={class:`bottom-pane`},Gh={class:`bottom-header`},Kh={key:0,class:`badge`},qh={class:`results custom-scrollbar`},Jh={key:0,class:`loading`},Yh={key:1,class:`empty`},Xh={key:2,class:`success`},Zh={key:3,class:`message-list`},Qh={class:`message-head`},$h={class:`msg-type`},eg={key:0,class:`msg-pos`},tg={class:`message-body`},ng={key:0,class:`message-extract`},rg={class:`extract`},ig=Lo({__name:`ValidatorHTML`,setup(e){let t=H(``),n=H(!1),r=H(!1),i=H([]),a=async()=>{if(t.value.trim()){n.value=!0,r.value=!0,i.value=[];try{let e=await fetch(`https://corsproxy.io/?https%3A%2F%2Fvalidator.w3.org%2Fnu%2F%3Fout%3Djson`,{method:`POST`,headers:{"Content-Type":`text/html; charset=utf-8`},body:t.value});if(!e.ok)throw Error(`Không thể phản hồi từ cổng kiểm tra W3C.`);i.value=(await e.json()).messages||[]}catch(e){i.value=[{type:`error`,message:`Lỗi đường truyền hệ thống: ${e.message}`}]}finally{n.value=!1}}};return(e,o)=>(G(),K(`div`,Bh,[q(`div`,Vh,[q(`div`,Hh,[o[1]||=q(`div`,{class:`title-row`},[q(`span`,{class:`status-dot teal`}),q(`h2`,null,[Y(`Source `),q(`span`,{class:`highlight-teal`},`HTML`),Y(` cần kiểm tra:`)])],-1),q(`button`,{class:`btn primary`,onClick:a,disabled:n.value||!t.value.trim()},B(n.value?`Đang phân tích...`:`Kiểm tra lỗi HTML`),9,Uh)]),U(q(`textarea`,{"onUpdate:modelValue":o[0]||=e=>t.value=e,placeholder:`<!DOCTYPE html>\r
<html>\r
    <head>\r
        <title>Test</title>\r
    </head>\r
    <body>\r
\r
    </body>\r
</html>`,class:`source-text custom-scrollbar`},`    \r
    `,512),[[Q,t.value]])]),q(`div`,Wh,[q(`div`,Gh,[o[2]||=q(`h2`,null,`Báo cáo kết quả kiểm tra từ W3C Validator`,-1),r.value?(G(),K(`span`,Kh,`Tổng số: `+B(i.value.length)+` mục`,1)):X(``,!0)]),q(`div`,qh,[n.value?(G(),K(`div`,Jh,[...o[3]||=[q(`span`,{class:`spinner`},null,-1),q(`span`,{class:`loading-text`},`Đang gửi yêu cầu và phân tích dữ liệu cấu trúc...`,-1)]])):i.value.length===0&&!r.value?(G(),K(`div`,Yh,[...o[4]||=[q(`svg`,{class:`icon`,viewBox:`0 0 24 24`},[q(`path`,{d:`M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z`})],-1),q(`span`,null,`Vui lòng dán code vào khung phía trên và nhấn nút kiểm tra.`,-1)]])):i.value.length===0&&r.value?(G(),K(`div`,Xh,[...o[5]||=[q(`span`,{class:`icon-emoji`},`🌿`,-1),q(`div`,null,[q(`h4`,null,`Tuyệt vời! Tài liệu hợp lệ.`),q(`p`,{class:`muted`},`Mã nguồn HTML hoàn toàn chuẩn hóa theo đặc tả của W3C.`)],-1)]])):(G(),K(`div`,Zh,[(G(!0),K(W,null,Er(i.value,(e,t)=>(G(),K(`div`,{key:t,class:z([`message`,e.type===`error`?`msg-error`:`msg-warn`])},[q(`div`,Qh,[q(`span`,$h,`● `+B(e.type===`error`?`ERROR (LỖI NGHIÊM TRỌNG)`:`WARNING (CẢNH BÁO)`),1),e.lastLine?(G(),K(`span`,eg,`Dòng `+B(e.lastLine)+` : Cột `+B(e.firstColumn||e.lastColumn),1)):X(``,!0)]),q(`p`,tg,B(e.message),1),e.extract?(G(),K(`div`,ng,[o[6]||=q(`span`,{class:`label`},`Đoạn code phát hiện:`,-1),q(`pre`,rg,B(e.extract),1)])):X(``,!0)],2))),128))]))])])]))}},[[`__scopeId`,`data-v-93982bc1`]]),ag={class:`validator-css`},og={class:`top-pane`},sg={class:`top-bar`},cg=[`disabled`],lg={class:`bottom-pane`},ug={class:`bottom-header`},dg={key:0,class:`badge`},fg={class:`results custom-scrollbar`},pg={key:0,class:`loading`},mg={key:1,class:`empty`},hg={key:2,class:`success`},gg={key:3,class:`message-list`},_g={class:`message-head`},vg={class:`msg-type`},yg={key:0,class:`msg-pos`},bg={class:`message-body`},xg={key:0,class:`message-extract`},Sg={class:`extract`},Cg=Lo({__name:`ValidatorCSS`,setup(e){let t=H(``),n=H(!1),r=H(!1),i=H([]),a=async()=>{if(t.value.trim()){n.value=!0,r.value=!0,i.value=[];try{let e=await fetch(`https://corsproxy.io/?https%3A%2F%2Fvalidator.w3.org%2Fnu%2F%3Fout%3Djson%26css%3Dyes`,{method:`POST`,headers:{"Content-Type":`text/css; charset=utf-8`},body:t.value});if(!e.ok)throw Error(`Không thể kết nối dịch vụ phân tách CSS.`);i.value=(await e.json()).messages||[]}catch(e){i.value=[{type:`error`,message:`Lỗi kết nối dữ liệu: ${e.message}`}]}finally{n.value=!1}}};return(e,o)=>(G(),K(`div`,ag,[q(`div`,og,[q(`div`,sg,[o[1]||=q(`div`,{class:`title-row`},[q(`span`,{class:`status-dot teal`}),q(`h2`,null,[Y(`Mã nguồn `),q(`span`,{class:`highlight-teal`},`CSS`),Y(` cần kiểm tra:`)])],-1),q(`button`,{class:`btn primary-teal`,onClick:a,disabled:n.value||!t.value.trim()},B(n.value?`Đang phân tích...`:`Kiểm tra lỗi CSS`),9,cg)]),U(q(`textarea`,{"onUpdate:modelValue":o[0]||=e=>t.value=e,placeholder:`body {\r
    background-color: #fff;\r
    color: text-color;\r
}`,class:`source-text custom-scrollbar`},null,512),[[Q,t.value]])]),q(`div`,lg,[q(`div`,ug,[o[2]||=q(`h2`,null,`Báo cáo kết quả kiểm tra từ W3C Validator`,-1),r.value?(G(),K(`span`,dg,`Tổng số: `+B(i.value.length)+` mục`,1)):X(``,!0)]),q(`div`,fg,[n.value?(G(),K(`div`,pg,[...o[3]||=[q(`span`,{class:`spinner teal`},null,-1),q(`span`,{class:`loading-text`},`Đang kiểm tra thuộc tính và giá trị CSS...`,-1)]])):i.value.length===0&&!r.value?(G(),K(`div`,mg,[...o[4]||=[q(`svg`,{class:`icon`,viewBox:`0 0 24 24`},[q(`path`,{d:`M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z`})],-1),q(`span`,null,`Vui lòng dán code vào khung phía trên và nhấn nút kiểm tra.`,-1)]])):i.value.length===0&&r.value?(G(),K(`div`,hg,[...o[5]||=[q(`span`,{class:`icon-emoji`},`🌿`,-1),q(`div`,null,[q(`h4`,null,`Tuyệt vời! Thuộc tính hợp lệ.`),q(`p`,{class:`muted`},`Cấu trúc và các Rules CSS hoàn toàn đáp ứng tiêu chuẩn W3C.`)],-1)]])):(G(),K(`div`,gg,[(G(!0),K(W,null,Er(i.value,(e,t)=>(G(),K(`div`,{key:t,class:z([`message`,e.type===`error`?`msg-error`:`msg-warn`])},[q(`div`,_g,[q(`span`,vg,`● `+B(e.type===`error`?`ERROR (LỖI PHONG CÁCH CSS)`:`WARNING (CẢNH BÁO)`),1),e.lastLine?(G(),K(`span`,yg,`Dòng `+B(e.lastLine)+` : Cột `+B(e.firstColumn||e.lastColumn),1)):X(``,!0)]),q(`p`,bg,B(e.message),1),e.extract?(G(),K(`div`,xg,[o[6]||=q(`span`,{class:`label`},`Đoạn code phát hiện:`,-1),q(`pre`,Sg,B(e.extract),1)])):X(``,!0)],2))),128))]))])])]))}},[[`__scopeId`,`data-v-2b387ad5`]]),wg={class:`w3c-validator`},Tg={class:`tab-controls`},Eg={class:`content-area`},Dg=[{path:`/`,redirect:`/common`},{path:`/common`,component:pu},{path:`/menu`,component:dl},{path:`/fontSize`,component:ff},{path:`/fontsFace`,component:jf},{path:`/ftFixed`,component:dh},{path:`/gtagName`,component:Rf},{path:`/menu-toggle`,component:ul},{path:`/layout`,component:Uu},{path:`/commonGsap`,component:zh},{path:`/convert`,component:Jd},{path:`/list-modal`,component:Nd},{path:`/blog-template`,component:vm},{path:`/validator`,component:{__name:`W3CValidator`,setup(e){let t=H(`html`);return(e,n)=>(G(),K(`div`,wg,[q(`div`,Tg,[q(`button`,{onClick:n[0]||=e=>t.value=`html`,class:z([`tab-btn`,t.value===`html`?`tab-active html`:`tab-inactive`])},`HTML`,2),q(`button`,{onClick:n[1]||=e=>t.value=`css`,class:z([`tab-btn`,t.value===`css`?`tab-active css`:`tab-inactive`])},`CSS`,2)]),q(`div`,Eg,[(G(),Ji(tr,null,[t.value===`html`?(G(),Ji(ig,{key:0})):t.value===`css`?(G(),Ji(Cg,{key:1})):X(``,!0)],1024))])]))}}}],Og=Jc({history:pc(`/toolvuejsv3/`),routes:Dg});Po(Wo).use(Og).mount(`#app`);