var Sv=Object.defineProperty;var bv=(t,e,n)=>e in t?Sv(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var te=(t,e,n)=>bv(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const id="187",Ev=0,Vf=1,Tv=2,no=1,Av=2,Va=3,$s=0,Ln=1,ii=2,qr=0,Yr=1,Ui=2,Wf=3,Xf=4,wv=5,Gr=100,Rv=101,Cv=102,Lv=103,Pv=104,Iv=200,Dv=201,Nv=202,Uv=203,cg=204,ug=205,Fv=206,Ov=207,zv=208,Bv=209,kv=210,Hv=211,Gv=212,Vv=213,Wv=214,Bu=0,ku=1,Hu=2,po=3,Gu=4,Vu=5,Wu=6,Xu=7,sd=0,Xv=1,$v=2,gs=0,hg=1,dg=2,fg=3,pg=4,mg=5,gg=6,_g=7,$f="attached",qv="detached",xg=300,oa=301,mo=302,Fc=303,Oc=304,gr=1e3,zi=1001,jl=1002,en=1003,vg=1004,Wa=1005,hn=1006,Fl=1007,pi=1008,Yn=1009,Mg=1010,yg=1011,go=1012,rd=1013,Wi=1014,si=1015,Xi=1016,ad=1017,od=1018,la=1020,Sg=35902,bg=35899,Eg=1021,Tg=1022,mi=1023,qs=1026,Hs=1027,ld=1028,cd=1029,_r=1030,ud=1031,hd=1033,Ol=33776,zl=33777,Bl=33778,kl=33779,$u=35840,qu=35841,Yu=35842,Ku=35843,Zu=36196,Ju=37492,ju=37496,Qu=37488,eh=37489,Ql=37490,th=37491,nh=37808,ih=37809,sh=37810,rh=37811,ah=37812,oh=37813,lh=37814,ch=37815,uh=37816,hh=37817,dh=37818,fh=37819,ph=37820,mh=37821,gh=36492,_h=36494,xh=36495,vh=36283,Mh=36284,ec=36285,yh=36286,_o=2300,xo=2301,zc=2302,qf=2303,Yf=2400,Kf=2401,Zf=2402,Yv=2500,Kv=0,Ag=1,Sh=2,Zv=3200,tc=0,Jv=1,Bs="",Zt="srgb",Zn="srgb-linear",nc="linear",yt="srgb",Bc=7680,jv=519,Qv=512,eM=513,tM=514,wg=515,nM=516,iM=517,Rg=518,Cg=519,Lg=35044,Hl=35048,Jf="300 es",gi=2e3,vo=2001;function sM(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function rM(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Mo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function aM(){const t=Mo("canvas");return t.style.display="block",t}const jf={};function ic(...t){const e="THREE."+t.shift();console.log(e,...t)}function Pg(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ne(...t){t=Pg(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Be(...t){t=Pg(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Kr(...t){const e=t.join(" ");e in jf||(jf[e]=!0,Ne(...t))}function oM(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const lM={[Bu]:Bu,[Hu]:Wu,[Gu]:Gu,[po]:Vu,[ku]:ku,[Wu]:Hu,[Xu]:Xu,[Vu]:po};class yr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qf=1234567;const io=Math.PI/180,ca=180/Math.PI;function Yi(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[t&255]+Tn[t>>8&255]+Tn[t>>16&255]+Tn[t>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[n&63|128]+Tn[n>>8&255]+"-"+Tn[n>>16&255]+Tn[n>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function st(t,e,n){return Math.max(e,Math.min(n,t))}function dd(t,e){return(t%e+e)%e}function cM(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function uM(t,e,n){return t!==e?(n-t)/(e-t):0}function so(t,e,n){return(1-n)*t+n*e}function hM(t,e,n,i){return so(t,e,1-Math.exp(-n*i))}function dM(t,e=1){return e-Math.abs(dd(t,e*2)-e)}function fM(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function pM(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function mM(t,e){return t+Math.floor(Math.random()*(e-t+1))}function gM(t,e){return t+Math.random()*(e-t)}function _M(t){return t*(.5-Math.random())}function xM(t){t!==void 0&&(Qf=t);let e=Qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vM(t){return t*io}function MM(t){return t*ca}function yM(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function SM(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Ig(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function bM(t,e,n,i,s){const r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":t.set(o*u,l*h,l*d,o*c);break;case"YZY":t.set(l*d,o*u,l*h,o*c);break;case"ZXZ":t.set(l*h,l*d,o*u,o*c);break;case"XZX":t.set(o*u,l*g,l*p,o*c);break;case"YXY":t.set(l*p,o*u,l*g,o*c);break;case"ZYZ":t.set(l*g,l*p,o*u,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(t,e){if(e.constructor===Float32Array)return t;const n=xc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function pd(t,e){if(e.constructor===Float32Array)return t;const n=xc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const dn={DEG2RAD:io,RAD2DEG:ca,generateUUID:Yi,clamp:st,euclideanModulo:dd,mapLinear:cM,inverseLerp:uM,lerp:so,damp:hM,pingpong:dM,smoothstep:fM,smootherstep:pM,randInt:mM,randFloat:gM,randFloatSpread:_M,seededRandom:xM,degToRad:vM,radToDeg:MM,isPowerOfTwo:yM,ceilPowerOfTwo:SM,floorPowerOfTwo:Ig,setQuaternionFromProperEuler:bM,normalize:pd,denormalize:fd},Rf=class Rf{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rf.prototype.isVector2=!0;let je=Rf;class Rn{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==p||u!==g){let f=l*d+c*p+u*g+h*_;f<0&&(d=-d,p=-p,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){const v=Math.acos(f),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+_*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+_*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[n]=o*g+u*h+l*p-c*d,e[n+1]=l*g+u*d+c*h-o*p,e[n+2]=c*g+u*p+o*d-l*h,e[n+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],h=n[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cf=class Cf{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ep.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ep.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*n-r*s),h=2*(r*i-a*n);return this.x=n+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cf.prototype.isVector3=!0;let P=Cf;const kc=new P,ep=new Rn,Lf=class Lf{constructor(e,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=s[0],f=s[3],m=s[6],v=s[1],T=s[4],M=s[7],w=s[2],R=s[5],x=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*f+o*T+l*R,r[6]=a*m+o*M+l*x,r[1]=c*_+u*v+h*w,r[4]=c*f+u*T+h*R,r[7]=c*m+u*M+h*x,r[2]=d*_+p*v+g*w,r[5]=d*f+p*T+g*R,r[8]=d*m+p*M+g*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=n*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(u*n-s*l)*_,e[5]=(s*r-o*n)*_,e[6]=p*_,e[7]=(i*l-c*n)*_,e[8]=(a*n-i*r)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(e,n)),this}rotate(e){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-e)),this}translate(e,n){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lf.prototype.isMatrix3=!0;let He=Lf;const Hc=new He,tp=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),np=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function EM(){const t={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?nc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Zn]:{primaries:e,whitePoint:i,transfer:nc,toXYZ:tp,fromXYZ:np,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:tp,fromXYZ:np,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),t}const it=EM();function _s(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Zr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Er;class TM{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Er===void 0&&(Er=Mo("canvas")),Er.width=e.width,Er.height=e.height;const s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Er}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Mo("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(_s(n[i]/255)*255):n[i]=_s(n[i]);return{data:n,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let AM=0;class md{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gc(s[a].image)):r.push(Gc(s[a]))}else r=Gc(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Gc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?TM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let wM=0;const Vc=new P;class nn extends yr{constructor(e=nn.DEFAULT_IMAGE,n=nn.DEFAULT_MAPPING,i=zi,s=zi,r=hn,a=pi,o=mi,l=Yn,c=nn.DEFAULT_ANISOTROPY,u=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=Yi(),this.name="",this.source=new md(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ne(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Ne(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=xg;nn.DEFAULT_ANISOTROPY=1;const Pf=class Pf{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const T=(c+1)/2,M=(p+1)/2,w=(m+1)/2,R=(u+d)/4,x=(h+_)/4,b=(g+f)/4;return T>M&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=R/i,r=x/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=R/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=b/r),this.set(i,s,r,n),this}let v=Math.sqrt((f-g)*(f-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this.w=st(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this.w=st(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pf.prototype.isVector4=!0;let Et=Pf;class RM extends yr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Et(0,0,e,n),this.scissorTest=!1,this.viewport=new Et(0,0,e,n),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new md(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends RM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Dg extends nn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class CM extends nn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const _c=class _c{constructor(e,n,i,s,r,a,o,l,c,u,h,d,p,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,u,h,d,p,g,_,f)}set(e,n,i,s,r,a,o,l,c,u,h,d,p,g,_,f){const m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _c().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,p=a*h,g=o*u,_=o*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=p+g*c,n[5]=d-_*c,n[9]=-o*l,n[2]=_-d*c,n[6]=g+p*c,n[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,_=c*h;n[0]=d+_*o,n[4]=g*o-p,n[8]=a*c,n[1]=a*h,n[5]=a*u,n[9]=-o,n[2]=p*o-g,n[6]=_+d*o,n[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,_=c*h;n[0]=d-_*o,n[4]=-a*h,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*u,n[9]=_-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,g=o*u,_=o*h;n[0]=l*u,n[4]=g*c-p,n[8]=d*c+_,n[1]=l*h,n[5]=_*c+d,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;n[0]=l*u,n[4]=_-d*h,n[8]=g*h+p,n[1]=h,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=p*h+g,n[10]=d-_*h}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=d*h+_,n[5]=a*u,n[9]=p*h-g,n[2]=g*h-p,n[6]=o*u,n[10]=_*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(LM,e,PM)}lookAt(e,n,i){const s=this.elements;return Vn.subVectors(e,n),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),As.crossVectors(i,Vn),As.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),As.crossVectors(i,Vn)),As.normalize(),Jo.crossVectors(Vn,As),s[0]=As.x,s[4]=Jo.x,s[8]=Vn.x,s[1]=As.y,s[5]=Jo.y,s[9]=Vn.y,s[2]=As.z,s[6]=Jo.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],f=i[10],m=i[14],v=i[3],T=i[7],M=i[11],w=i[15],R=s[0],x=s[4],b=s[8],L=s[12],y=s[1],A=s[5],D=s[9],F=s[13],I=s[2],X=s[6],k=s[10],$=s[14],ie=s[3],G=s[7],z=s[11],B=s[15];return r[0]=a*R+o*y+l*I+c*ie,r[4]=a*x+o*A+l*X+c*G,r[8]=a*b+o*D+l*k+c*z,r[12]=a*L+o*F+l*$+c*B,r[1]=u*R+h*y+d*I+p*ie,r[5]=u*x+h*A+d*X+p*G,r[9]=u*b+h*D+d*k+p*z,r[13]=u*L+h*F+d*$+p*B,r[2]=g*R+_*y+f*I+m*ie,r[6]=g*x+_*A+f*X+m*G,r[10]=g*b+_*D+f*k+m*z,r[14]=g*L+_*F+f*$+m*B,r[3]=v*R+T*y+M*I+w*ie,r[7]=v*x+T*A+M*X+w*G,r[11]=v*b+T*D+M*k+w*z,r[15]=v*L+T*F+M*$+w*B,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],f=e[11],m=e[15],v=l*p-c*d,T=o*p-c*h,M=o*d-l*h,w=a*p-c*u,R=a*d-l*u,x=a*h-o*u;return n*(_*v-f*T+m*M)-i*(g*v-f*w+m*R)+s*(g*T-_*w+m*x)-r*(g*M-_*R+f*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return n*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],f=e[14],m=e[15],v=n*o-i*a,T=n*l-s*a,M=n*c-r*a,w=i*l-s*o,R=i*c-r*o,x=s*c-r*l,b=u*_-h*g,L=u*f-d*g,y=u*m-p*g,A=h*f-d*_,D=h*m-p*_,F=d*m-p*f,I=v*F-T*D+M*A+w*y-R*L+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/I;return e[0]=(o*F-l*D+c*A)*X,e[1]=(s*D-i*F-r*A)*X,e[2]=(_*x-f*R+m*w)*X,e[3]=(d*R-h*x-p*w)*X,e[4]=(l*y-a*F-c*L)*X,e[5]=(n*F-s*y+r*L)*X,e[6]=(f*M-g*x-m*T)*X,e[7]=(u*x-d*M+p*T)*X,e[8]=(a*D-o*y+c*b)*X,e[9]=(i*y-n*D-r*b)*X,e[10]=(g*R-_*M+m*v)*X,e[11]=(h*M-u*R-p*v)*X,e[12]=(o*L-a*A-l*b)*X,e[13]=(n*A-i*L+s*b)*X,e[14]=(_*T-g*w-f*v)*X,e[15]=(u*w-h*T+d*v)*X,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,_=a*u,f=a*h,m=o*h,v=l*c,T=l*u,M=l*h,w=i.x,R=i.y,x=i.z;return s[0]=(1-(_+m))*w,s[1]=(p+M)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(d+m))*R,s[6]=(f+v)*R,s[7]=0,s[8]=(g+T)*x,s[9]=(f-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Tr.set(s[0],s[1],s[2]).length();const o=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);const c=1/a,u=1/o,h=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,n.setFromRotationMatrix(li),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,s,r,a,o=gi,l=!1){const c=this.elements,u=2*r/(n-e),h=2*r/(i-s),d=(n+e)/(n-e),p=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===gi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===vo)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=gi,l=!1){const c=this.elements,u=2/(n-e),h=2/(i-s),d=-(n+e)/(n-e),p=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===gi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===vo)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};_c.prototype.isMatrix4=!0;let Ge=_c;const Tr=new P,li=new Ge,LM=new P(0,0,0),PM=new P(1,1,1),As=new P,Jo=new P,Vn=new P,ip=new Ge,sp=new Rn;class $i{constructor(e=0,n=0,i=0,s=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ip,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return sp.setFromEuler(this),this.setFromQuaternion(sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Ng{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let IM=0;const rp=new P,Ar=new Rn,Zi=new Ge,jo=new P,Ta=new P,DM=new P,NM=new Rn,ap=new P(1,0,0),op=new P(0,1,0),lp=new P(0,0,1),cp={type:"added"},UM={type:"removed"},wr={type:"childadded",child:null},Wc={type:"childremoved",child:null};class xt extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:IM++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new P,n=new $i,i=new Rn,s=new P(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new He}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ng,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ar.setFromAxisAngle(e,n),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,n){return Ar.setFromAxisAngle(e,n),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(ap,e)}rotateY(e){return this.rotateOnAxis(op,e)}rotateZ(e){return this.rotateOnAxis(lp,e)}translateOnAxis(e,n){return rp.copy(e).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ap,e)}translateY(e){return this.translateOnAxis(op,e)}translateZ(e){return this.translateOnAxis(lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?jo.copy(e):jo.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Ta,jo,this.up):Zi.lookAt(jo,Ta,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cp),wr.child=e,this.dispatchEvent(wr),wr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(UM),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cp),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,DM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,NM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xt.DEFAULT_UP=new P(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Nt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const FM={type:"move"};class Xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const f=n.getJointPose(_,i),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(FM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function $c(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Se{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=it.workingColorSpace){if(e=dd(e,1),n=st(n,0,1),i=st(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=$c(a,r,e+1/3),this.g=$c(a,r,e),this.b=$c(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,n=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Zt){const i=Ug[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return it.workingToColorSpace(An.copy(this),e),Math.round(st(An.r*255,0,255))*65536+Math.round(st(An.g*255,0,255))*256+Math.round(st(An.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.workingToColorSpace(An.copy(this),n);const i=An.r,s=An.g,r=An.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=it.workingColorSpace){return it.workingToColorSpace(An.copy(this),n),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Zt){it.workingToColorSpace(An.copy(this),e);const n=An.r,i=An.g,s=An.b;return e!==Zt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+n,ws.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ws),e.getHSL(Qo);const i=so(ws.h,Qo.h,n),s=so(ws.s,Qo.s,n),r=so(ws.l,Qo.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Se;Se.NAMES=Ug;class gd{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Se(e),this.near=n,this.far=i}clone(){return new gd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fg extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ci=new P,Ji=new P,qc=new P,ji=new P,Rr=new P,Cr=new P,up=new P,Yc=new P,Kc=new P,Zc=new P,Jc=new Et,jc=new Et,Qc=new Et;class di{constructor(e=new P,n=new P,i=new P){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),ci.subVectors(e,n),s.cross(ci);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){ci.subVectors(s,n),Ji.subVectors(i,n),qc.subVectors(e,n);const a=ci.dot(ci),o=ci.dot(Ji),l=ci.dot(qc),c=Ji.dot(Ji),u=Ji.dot(qc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Jc.setScalar(0),jc.setScalar(0),Qc.setScalar(0),Jc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,i),Qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector(jc,r.y),a.addScaledVector(Qc,r.z),a}static isFrontFacing(e,n,i,s){return ci.subVectors(i,n),Ji.subVectors(e,n),ci.cross(Ji).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),ci.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return di.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return di.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let a,o;Rr.subVectors(s,i),Cr.subVectors(r,i),Yc.subVectors(e,i);const l=Rr.dot(Yc),c=Cr.dot(Yc);if(l<=0&&c<=0)return n.copy(i);Kc.subVectors(e,s);const u=Rr.dot(Kc),h=Cr.dot(Kc);if(u>=0&&h<=u)return n.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(Rr,a);Zc.subVectors(e,r);const p=Rr.dot(Zc),g=Cr.dot(Zc);if(g>=0&&p<=g)return n.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Cr,o);const f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return up.subVectors(r,s),o=(h-u)/(h-u+(p-g)),n.copy(s).addScaledVector(up,o);const m=1/(f+_+d);return a=_*m,o=d*m,n.copy(i).addScaledVector(Rr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yi{constructor(e=new P(1/0,1/0,1/0),n=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ui.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ui.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ui.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),el.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),el.copy(i.boundingBox)),el.applyMatrix4(e.matrixWorld),this.union(el)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),tl.subVectors(this.max,Aa),Lr.subVectors(e.a,Aa),Pr.subVectors(e.b,Aa),Ir.subVectors(e.c,Aa),Rs.subVectors(Pr,Lr),Cs.subVectors(Ir,Pr),Qs.subVectors(Lr,Ir);let n=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Qs.z,Qs.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Qs.z,0,-Qs.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Qs.y,Qs.x,0];return!eu(n,Lr,Pr,Ir,tl)||(n=[1,0,0,0,1,0,0,0,1],!eu(n,Lr,Pr,Ir,tl))?!1:(nl.crossVectors(Rs,Cs),n=[nl.x,nl.y,nl.z],eu(n,Lr,Pr,Ir,tl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qi=[new P,new P,new P,new P,new P,new P,new P,new P],ui=new P,el=new yi,Lr=new P,Pr=new P,Ir=new P,Rs=new P,Cs=new P,Qs=new P,Aa=new P,tl=new P,nl=new P,er=new P;function eu(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){er.fromArray(t,r);const o=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=e.dot(er),c=n.dot(er),u=i.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Kt=new P,il=new je;let OM=0;class Hn extends yr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Lg,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)il.fromBufferAttribute(this,n),il.applyMatrix3(e),this.setXY(n,il.x,il.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix3(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix4(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyNormalMatrix(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.transformDirection(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):fd(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):pd(e,this.array)}}class Og extends Hn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class zg extends Hn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ft extends Hn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const zM=new yi,wa=new P,tu=new P;class wi{constructor(e=new P,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):zM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const n=wa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(tu)),this.expandByPoint(wa.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let BM=0;const Qn=new Ge,nu=new xt,Dr=new P,Wn=new yi,Ra=new yi,cn=new P;class fn extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BM++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sM(e)?zg:Og)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,i){return Qn.makeTranslation(e,n,i),this.applyMatrix4(Qn),this}scale(e,n,i){return Qn.makeScale(e,n,i),this.applyMatrix4(Qn),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const o=n[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Wn.min,Ra.min),Wn.expandByPoint(cn),cn.addVectors(Wn.max,Ra.max),Wn.expandByPoint(cn)):(Wn.expandByPoint(Ra.min),Wn.expandByPoint(Ra.max))}Wn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(cn));if(n)for(let r=0,a=n.length;r<a;r++){const o=n[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)cn.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(e,c),cn.add(Dr)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new P,l[L]=new P;const u=new P,h=new P,d=new P,p=new je,g=new je,_=new je,f=new P,m=new P;function v(L,y,A){c[L]=c[y]=c[A]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,y),d.fromBufferAttribute(i,A),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,y),_.fromBufferAttribute(r,A),h.sub(u),d.sub(u),g.sub(p),_.sub(p);const D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(f.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(D),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(D),o[L].add(f),o[y].add(f),o[A].add(f),l[L].add(m),l[y].add(m),l[A].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,y=T.length;L<y;++L){const A=T[L],D=A.start,F=A.count;for(let I=D,X=D+F;I<X;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new P,w=new P,R=new P,x=new P;function b(L){R.fromBufferAttribute(s,L),x.copy(R);const y=o[L];M.copy(y),M.sub(R.multiplyScalar(R.dot(y))).normalize(),w.crossVectors(x,y);const D=w.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,y=i.count;L<y;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Hn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)cn.fromBufferAttribute(e,n),cn.normalize(),e.setXYZ(n,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[p++]}return new Hn(d,u,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new fn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);n.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(n))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kM{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Lg,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=hp(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=hp(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function hp(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Yi()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const In=new P;class _d{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?xc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)In.fromBufferAttribute(this,n),In.applyMatrix4(e),this.setXYZ(n,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)In.fromBufferAttribute(this,n),In.applyNormalMatrix(e),this.setXYZ(n,In.x,In.y,In.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)In.fromBufferAttribute(this,n),In.transformDirection(e),this.setXYZ(n,In.x,In.y,In.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ic("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Hn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _d(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ic("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):fd(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):pd(e,this.data.array)}}const iu=new P,HM=new P,GM=new He;class Os{constructor(e=new P(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=iu.subVectors(i,n).cross(HM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const s=e.delta(iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||GM.getNormalMatrix(e),s=this.coplanarPoint(iu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let VM=0;class xi extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:VM++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Yr,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cg,this.blendDst=ug,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ne(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Ne(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(n){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Os().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const es=new P,su=new P,sl=new P,rl=new P;class vc{constructor(e=new P,n=new P(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=es.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,n),es.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){su.copy(e).add(n).multiplyScalar(.5),sl.copy(n).sub(e).normalize(),rl.copy(this.origin).sub(su);const r=e.distanceTo(n)*.5,a=-this.direction.dot(sl),o=rl.dot(this.direction),l=-rl.dot(sl),c=rl.lengthSq(),u=Math.abs(1-a*a);let h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(su).addScaledVector(sl,d),p}intersectSphere(e,n){if(e.radius<0)return null;es.subVectors(e.center,this.origin);const i=es.dot(this.direction),s=es.dot(es)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,n,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,f=n.z-a.z,m=i.x-a.x,v=i.y-a.y,T=i.z-a.z,M=Math.abs(l),w=Math.abs(c),R=Math.abs(u);let x,b,L,y,A,D,F,I,X,k,$,ie;if(M>=w&&M>=R?(L=l,D=h,X=g,ie=m,l>=0?(x=c,b=u,y=d,A=p,F=_,I=f,k=v,$=T):(x=u,b=c,y=p,A=d,F=f,I=_,k=T,$=v)):w>=R?(L=c,D=d,X=_,ie=v,c>=0?(x=u,b=l,y=p,A=h,F=f,I=g,k=T,$=m):(x=l,b=u,y=h,A=p,F=g,I=f,k=m,$=T)):(L=u,D=p,X=f,ie=T,u>=0?(x=l,b=c,y=h,A=d,F=g,I=_,k=m,$=v):(x=c,b=l,y=d,A=h,F=_,I=g,k=v,$=m)),L===0)return null;const G=x/L,z=b/L,B=1/L,ce=y-G*D,ye=A-z*D,q=F-G*X,Z=I-z*X,se=k-G*ie,he=$-z*ie,oe=se*Z-he*q,Ie=ce*he-ye*se,Qe=q*ye-Z*ce;if(s){if(oe<0||Ie<0||Qe<0)return null}else if((oe<0||Ie<0||Qe<0)&&(oe>0||Ie>0||Qe>0))return null;const Pe=oe+Ie+Qe;if(Pe===0)return null;const nt=B*(oe*D+Ie*X+Qe*ie);return(Pe>0?nt<0:nt>0)?null:this.at(nt/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bi extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dp=new Ge,tr=new vc,al=new wi,fp=new P,ol=new P,ll=new P,cl=new P,ru=new P,ul=new P,pp=new P,hl=new P;class Ye extends xt{constructor(e=new fn,n=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(ru.fromBufferAttribute(h,e),a?ul.addScaledVector(ru,u):ul.addScaledVector(ru.sub(n),u))}n.add(ul)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(al.containsPoint(tr.origin)===!1&&(tr.intersectSphere(al,fp)===null||tr.origin.distanceToSquared(fp)>(e.far-e.near)**2))&&(dp.copy(r).invert(),tr.copy(e.ray).applyMatrix4(dp),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,tr)))}_computeIntersections(e,n,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=a[f.materialIndex],v=Math.max(f.start,p.start),T=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,w=T;M<w;M+=3){const R=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=dl(this,m,e,i,c,u,h,R,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const v=o.getX(f),T=o.getX(f+1),M=o.getX(f+2);s=dl(this,a,e,i,c,u,h,v,T,M),s&&(s.faceIndex=Math.floor(f/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=a[f.materialIndex],v=Math.max(f.start,p.start),T=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,w=T;M<w;M+=3){const R=M,x=M+1,b=M+2;s=dl(this,m,e,i,c,u,h,R,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const v=f,T=f+1,M=f+2;s=dl(this,a,e,i,c,u,h,v,T,M),s&&(s.faceIndex=Math.floor(f/3),n.push(s))}}}}function WM(t,e,n,i,s,r,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===$s,o),l===null)return null;hl.copy(o),hl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(hl);return c<n.near||c>n.far?null:{distance:c,point:hl.clone(),object:t}}function dl(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,ol),t.getVertexPosition(l,ll),t.getVertexPosition(c,cl);const u=WM(t,e,n,i,ol,ll,cl,pp);if(u){const h=new P;di.getBarycoord(pp,ol,ll,cl,h),s&&(u.uv=di.getInterpolatedAttribute(s,o,l,c,h,new je)),r&&(u.uv1=di.getInterpolatedAttribute(r,o,l,c,h,new je)),a&&(u.normal=di.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};di.getNormal(ol,ll,cl,d.normal),u.face=d,u.barycoord=h}return u}const Ca=new Et,mp=new Et,gp=new Et,XM=new Et,_p=new Ge,fl=new P,au=new wi,xp=new Ge,ou=new vc;class Bg extends Ye{constructor(e,n){super(e,n),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$f,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();const n=e.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,fl),this.boundingBox.expandByPoint(fl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wi),this.boundingSphere.makeEmpty();const n=e.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,fl),this.boundingSphere.expandByPoint(fl)}copy(e,n){return super.copy(e,n),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,n){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),au.copy(this.boundingSphere),au.applyMatrix4(s),e.ray.intersectsSphere(au)!==!1&&(xp.copy(s).invert(),ou.copy(e.ray).applyMatrix4(xp),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,n,ou)))}getVertexPosition(e,n){return super.getVertexPosition(e,n),this.applyBoneTransform(e,n),n}bind(e,n){this.skeleton=e,n===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld),this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Et,n=this.geometry.attributes.skinWeight;for(let i=0,s=n.count;i<s;i++){e.fromBufferAttribute(n,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),n.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$f?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qv?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,n){const i=this.skeleton,s=this.geometry;mp.fromBufferAttribute(s.attributes.skinIndex,e),gp.fromBufferAttribute(s.attributes.skinWeight,e),n.isVector4?(Ca.copy(n),n.set(0,0,0,0)):(Ca.set(n.x,n.y,n.z,1),n.set(0,0,0)),Ca.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=gp.getComponent(r);if(a!==0){const o=mp.getComponent(r);_p.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),n.addScaledVector(XM.copy(Ca).applyMatrix4(_p),a)}}return n.isVector4&&(n.w=Ca.w),n.applyMatrix4(this.bindMatrixInverse)}}class kg extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xd extends nn{constructor(e=null,n=1,i=1,s,r,a,o,l,c=en,u=en,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vp=new Ge,$M=new Ge;class vd{constructor(e=[],n=[]){this.uuid=Yi(),this.bones=e.slice(0),this.boneInverses=n,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),n.length===0)this.calculateInverses();else if(e.length!==n.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,n=this.bones.length;e<n;e++){const i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,n=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:$M;vp.multiplyMatrices(o,n[r]),vp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new vd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const n=new Float32Array(e*e*4);n.set(this.boneMatrices);const i=new xd(n,e,e,mi,si);return i.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=i,this}getBoneByName(e){for(let n=0,i=this.bones.length;n<i;n++){const s=this.bones[n];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,n){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let a=n[r];a===void 0&&(Ne("Skeleton: No bone found with UUID:",r),a=new kg),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const n=this.bones,i=this.boneInverses;for(let s=0,r=n.length;s<r;s++){const a=n[s];e.bones.push(a.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class yo extends Hn{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Nr=new Ge,Mp=new Ge,pl=[],yp=new yi,qM=new Ge,La=new Ye,Pa=new wi;class Jr extends Ye{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qM)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Nr),yp.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(yp)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Nr),Pa.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Pa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){const i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Mp.multiplyMatrices(i,Nr),La.matrixWorld=Mp,La.raycast(e,pl);for(let a=0,o=pl.length;a<o;a++){const l=pl[a];l.instanceId=r,l.object=this,n.push(l)}pl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xd(new Float32Array(s*this.count),s,this.count,ld,si));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const nr=new wi,YM=new je(.5,.5),ml=new P;class So{constructor(e=new Os,n=new Os,i=new Os,s=new Os,r=new Os,a=new Os){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=gi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],_=r[9],f=r[10],m=r[11],v=r[12],T=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,p-u,m-g,w-v).normalize(),s[1].setComponents(c+a,p+u,m+g,w+v).normalize(),s[2].setComponents(c+o,p+h,m+_,w+T).normalize(),s[3].setComponents(c-o,p-h,m-_,w-T).normalize(),i)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,p-d,m-f,w-M).normalize();else if(s[4].setComponents(c-l,p-d,m-f,w-M).normalize(),n===gi)s[5].setComponents(c+l,p+d,m+f,w+M).normalize();else if(n===vo)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);const n=YM.distanceTo(e.center);return nr.radius=.7071067811865476+n,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(ml.x=s.normal.x>0?e.max.x:e.min.x,ml.y=s.normal.y>0?e.max.y:e.min.y,ml.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Sp=new Ge;class Md{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){const r=n[s];Sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new So),i[s].setFromProjectionMatrix(Sp,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new So),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new Md().copy(this)}}class Hg extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const sc=new P,rc=new P,bp=new Ge,Ia=new vc,gl=new wi,lu=new P,Ep=new P;class yd extends xt{constructor(e=new fn,n=new Hg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)sc.fromBufferAttribute(n,s-1),rc.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=sc.distanceTo(rc);e.setAttribute("lineDistance",new Ft(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,e.ray.intersectsSphere(gl)===!1)return;bp.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(bp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=u.getX(_),v=u.getX(_+1),T=_l(this,e,Ia,l,m,v,_);T&&n.push(T)}if(this.isLineLoop){const _=u.getX(g-1),f=u.getX(p),m=_l(this,e,Ia,l,_,f,g-1);m&&n.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=_l(this,e,Ia,l,_,_+1,_);m&&n.push(m)}if(this.isLineLoop){const _=_l(this,e,Ia,l,g-1,p,g-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function _l(t,e,n,i,s,r,a){const o=t.geometry.attributes.position;if(sc.fromBufferAttribute(o,s),rc.fromBufferAttribute(o,r),n.distanceSqToSegment(sc,rc,lu,Ep)>i)return;lu.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(lu);if(!(c<e.near||c>e.far))return{distance:c,point:Ep.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const Tp=new P,Ap=new P;class KM extends yd{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)Tp.fromBufferAttribute(n,s),Ap.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tp.distanceTo(Ap);e.setAttribute("lineDistance",new Ft(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ZM extends yd{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}}class Gg extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wp=new Ge,bh=new vc,xl=new wi,vl=new P;class Sd extends xt{constructor(e=new fn,n=new Gg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,e.ray.intersectsSphere(xl)===!1)return;wp.copy(s).invert(),bh.copy(e.ray).applyMatrix4(wp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const f=c.getX(g);vl.fromBufferAttribute(h,f),Rp(vl,f,l,s,e,n,this)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,_=p;g<_;g++)vl.fromBufferAttribute(h,g),Rp(vl,g,l,s,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Rp(t,e,n,i,s,r,a){const o=bh.distanceSqToPoint(t);if(o<n){const l=new P;bh.closestPointToPoint(t,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Vg extends nn{constructor(e=[],n=oa,i,s,r,a,o,l,c,u){super(e,n,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bd extends nn{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ua extends nn{constructor(e,n,i=Wi,s,r,a,o=en,l=en,c,u=qs,h=1){if(u!==qs&&u!==Hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new md(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Wg extends ua{constructor(e,n=Wi,i=oa,s,r,a=en,o=en,l,c=qs){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,n,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xg extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Si extends fn{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,n,e,a,r,0),g("z","y","x",1,-1,i,n,-e,a,r,1),g("x","z","y",1,1,e,i,n,s,a,2),g("x","z","y",1,-1,e,i,-n,s,a,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2));function g(_,f,m,v,T,M,w,R,x,b,L){const y=M/x,A=w/b,D=M/2,F=w/2,I=R/2,X=x+1,k=b+1;let $=0,ie=0;const G=new P;for(let z=0;z<k;z++){const B=z*A-F;for(let ce=0;ce<X;ce++){const ye=ce*y-D;G[_]=ye*v,G[f]=B*T,G[m]=I,c.push(G.x,G.y,G.z),G[_]=0,G[f]=0,G[m]=R>0?1:-1,u.push(G.x,G.y,G.z),h.push(ce/x),h.push(1-z/b),$+=1}}for(let z=0;z<b;z++)for(let B=0;B<x;B++){const ce=d+B+X*z,ye=d+B+X*(z+1),q=d+(B+1)+X*(z+1),Z=d+(B+1)+X*z;l.push(ce,ye,Z),l.push(ye,q,Z),ie+=6}o.addGroup(p,ie,L),p+=ie,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ro extends fn{constructor(e=1,n=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:s,heightSegments:r},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=n/2,h=Math.PI/2*e,d=n,p=2*h+d,g=i*2+r,_=s+1,f=new P,m=new P;for(let v=0;v<=g;v++){let T=0,M=0,w=0,R=0;if(v<=i){const L=v/i,y=L*Math.PI/2;M=-u-e*Math.cos(y),w=e*Math.sin(y),R=-e*Math.cos(y),T=L*h}else if(v<=i+r){const L=(v-i)/r;M=-u+L*n,w=e,R=0,T=h+L*d}else{const L=(v-i-r)/i,y=L*Math.PI/2;M=u+e*Math.sin(y),w=e*Math.cos(y),R=e*Math.sin(y),T=h+d+L*h}const x=Math.max(0,Math.min(1,T/p));let b=0;v===0?b=.5/s:v===g&&(b=-.5/s);for(let L=0;L<=s;L++){const y=L/s,A=y*Math.PI*2,D=Math.sin(A),F=Math.cos(A);m.x=-w*F,m.y=M,m.z=w*D,o.push(m.x,m.y,m.z),f.set(-w*F,R,w*D),f.normalize(),l.push(f.x,f.y,f.z),c.push(y+b,x)}if(v>0){const L=(v-1)*_;for(let y=0;y<s;y++){const A=L+y,D=L+y+1,F=v*_+y,I=v*_+y+1;a.push(A,D,F),a.push(D,I,F)}}}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class mr extends fn{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let g=0;const _=[],f=i/2;let m=0;v(),a===!1&&(e>0&&T(!0),n>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(p,2));function v(){const M=new P,w=new P;let R=0;const x=(n-e)/i;for(let b=0;b<=r;b++){const L=[],y=b/r,A=y*(n-e)+e;for(let D=0;D<=s;D++){const F=D/s,I=F*l+o,X=Math.sin(I),k=Math.cos(I);w.x=A*X,w.y=-y*i+f,w.z=A*k,h.push(w.x,w.y,w.z),M.set(X,x,k).normalize(),d.push(M.x,M.y,M.z),p.push(F,1-y),L.push(g++)}_.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){const y=_[L][b],A=_[L+1][b],D=_[L+1][b+1],F=_[L][b+1];(e>0||L!==0)&&(u.push(y,A,F),R+=3),(n>0||L!==r-1)&&(u.push(A,D,F),R+=3)}c.addGroup(m,R,0),m+=R}function T(M){const w=g,R=new je,x=new P;let b=0;const L=M===!0?e:n,y=M===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,f*y,0),d.push(0,y,0),p.push(.5,.5),g++;const A=g;for(let D=0;D<=s;D++){const I=D/s*l+o,X=Math.cos(I),k=Math.sin(I);x.x=L*k,x.y=f*y,x.z=L*X,h.push(x.x,x.y,x.z),d.push(0,y,0),R.x=X*.5+.5,R.y=k*.5*y+.5,p.push(R.x,R.y),g++}for(let D=0;D<s;D++){const F=w+D,I=A+D;M===!0?u.push(I,I+1,F):u.push(I+1,I,F),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends mr{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ls(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xs extends fn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=n/l,p=[],g=[],_=[],f=[];for(let m=0;m<u;m++){const v=m*d-a;for(let T=0;T<c;T++){const M=T*h-r;g.push(M,-v,0),_.push(0,0,1),f.push(T/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const T=v+c*m,M=v+c*(m+1),w=v+1+c*(m+1),R=v+1+c*m;p.push(T,M,R),p.push(M,w,R)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.width,e.height,e.widthSegments,e.heightSegments)}}class hs extends fn{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new P,d=new P,p=[],g=[],_=[],f=[];for(let m=0;m<=i;m++){const v=[],T=m/i,M=a+T*o,w=e*Math.cos(M),R=Math.sqrt(e*e-w*w);let x=0;m===0&&a===0?x=.5/n:m===i&&l===Math.PI&&(x=-.5/n);for(let b=0;b<=n;b++){const L=b/n,y=s+L*r;h.x=-R*Math.cos(y),h.y=w,h.z=R*Math.sin(y),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),f.push(L+x,1-T),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<n;v++){const T=u[m][v+1],M=u[m][v],w=u[m+1][v],R=u[m+1][v+1];(m!==0||a>0)&&p.push(T,M,R),(m!==i-1||l<Math.PI)&&p.push(M,w,R)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fi extends fn{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new P,p=new P,g=new P;for(let _=0;_<=i;_++){const f=a+_/i*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(e+n*Math.cos(f))*Math.cos(v),p.y=(e+n*Math.cos(f))*Math.sin(v),p.z=n*Math.sin(f),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){const m=(s+1)*_+f-1,v=(s+1)*(_-1)+f-1,T=(s+1)*(_-1)+f,M=(s+1)*_+f;l.push(m,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ha(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];if(Cp(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(Cp(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Dn(t){const e={};for(let n=0;n<t.length;n++){const i=ha(t[n]);for(const s in i)e[s]=i[s]}return e}function Cp(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function JM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function $g(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const jM={clone:ha,merge:Dn};var QM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=QM,this.fragmentShader=ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=JM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Se().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ty extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ys extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ri extends Ys{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ac extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=sd,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ny extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class iy extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function zs(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Xa(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function sy(t){function e(s,r){return t[s]-t[r]}const n=t.length,i=new Array(n);for(let s=0;s!==n;++s)i[s]=s;return i.sort(e),i}function Lp(t,e,n){const i=t.length,s=new t.constructor(i);for(let r=0,a=0;a!==i;++r){const o=n[r]*e;for(let l=0;l!==e;++l)s[a++]=t[o+l]}return s}function ry(t,e,n,i){let s=1,r=t[0];for(;r!==void 0&&r[i]===void 0;)r=t[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),n.push(...a)),r=t[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(n,n.length)),r=t[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),n.push(a)),r=t[s++];while(r!==void 0)}class _a{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const n=this.parameterPositions;let i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){const o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){const o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ay extends _a{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yf,endingEnd:Yf}}intervalChanged_(e,n,i){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kf:r=e,o=2*n-i;break;case Zf:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kf:a=e,l=2*i-n;break;case Zf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}const c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,n,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),_=g*g,f=_*g,m=-d*f+2*d*_-d*g,v=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,T=(-1-p)*f+(1.5+p)*_+.5*g,M=p*f-p*_;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+v*a[c+w]+T*a[l+w]+M*a[h+w];return r}}class oy extends _a{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(s-n),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class ly extends _a{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class cy extends _a{interpolate_(e,n,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(i-n)/(s-n),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}const d=o*2,p=e-1;for(let g=0;g!==o;++g){const _=a[c+g],f=a[l+g],m=p*d+g*2,v=h[m],T=h[m+1],M=e*d+g*2,w=u[M],R=u[M+1],x=hy(i,n,v,w,s);r[g]=qg(x,_,T,R,f)}return r}}function qg(t,e,n,i,s){const r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function uy(t,e,n,i,s){const r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function hy(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){const o=qg(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;const l=uy(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Ci{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(n,this.TimeBufferType),this.values=zs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const n=e.constructor;let i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xa(e.settings)&&(i.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ly(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ay(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const n=new cy(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case _o:n=this.InterpolantFactoryMethodDiscrete;break;case xo:n=this.InterpolantFactoryMethodLinear;break;case zc:n=this.InterpolantFactoryMethodSmooth;break;case qf:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return zc;case this.InterpolantFactoryMethodBezier:return qf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e;Xa(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e;Xa(this.settings)&&(Ip(this.settings.inTangents,e),Ip(this.settings.outTangents,e))}return this}trim(e,n){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const n=this.getValueSize();n-Math.floor(n)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&rM(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){const _=n[h+g];if(_!==n[d+g]||_!==n[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*i,d=a*i;for(let p=0;p!==i;++p)n[d+p]=n[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){const e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Pp(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Ip(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=xo;class xa extends Ci{constructor(e,n,i){super(e,n,i)}}xa.prototype.ValueTypeName="bool";xa.prototype.ValueBufferType=Array;xa.prototype.DefaultInterpolation=_o;xa.prototype.InterpolantFactoryMethodLinear=void 0;xa.prototype.InterpolantFactoryMethodSmooth=void 0;class Yg extends Ci{constructor(e,n,i,s){super(e,n,i,s)}}Yg.prototype.ValueTypeName="color";class bo extends Ci{constructor(e,n,i,s){super(e,n,i,s)}}bo.prototype.ValueTypeName="number";class dy extends _a{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n);let c=e*o;for(let u=c+o;c!==u;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Eo extends Ci{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new dy(this.times,this.values,this.getValueSize(),e)}}Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;class va extends Ci{constructor(e,n,i){super(e,n,i)}}va.prototype.ValueTypeName="string";va.prototype.ValueBufferType=Array;va.prototype.DefaultInterpolation=_o;va.prototype.InterpolantFactoryMethodLinear=void 0;va.prototype.InterpolantFactoryMethodSmooth=void 0;class oc extends Ci{constructor(e,n,i,s){super(e,n,i,s)}}oc.prototype.ValueTypeName="vector";class fy{constructor(e="",n=-1,i=[],s=Yv){this.name=e,this.tracks=i,this.duration=n,this.blendMode=s,this.uuid=Yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const n=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)n.push(my(i[a]).scale(s));const r=new this(e.name,e.duration,n,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const n=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:n,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)n.push(Ci.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,n,i,s){const r=n.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=sy(l);l=Lp(l,1,u),c=Lp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new bo(".morphTargetInfluences["+n[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,n){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===n)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,n,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],n,i));return a}resetDuration(){const e=this.tracks;let n=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];n=Math.max(n,r.times[r.times.length-1])}return this.duration=n,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let n=0;n<this.tracks.length;n++)e=e&&this.tracks[n].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const n=new this.constructor(this.name,this.duration,e,this.blendMode);return n.userData=JSON.parse(JSON.stringify(this.userData)),n}toJSON(){return this.constructor.toJSON(this)}}function py(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bo;case"vector":case"vector2":case"vector3":case"vector4":return oc;case"color":return Yg;case"quaternion":return Eo;case"bool":case"boolean":return xa;case"string":return va}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function my(t){if(t.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=py(t.type);if(t.times===void 0){const i=[],s=[];ry(t.keys,i,s,"value"),t.times=i,t.values=s}let n;return e.parse!==void 0?n=e.parse(t):n=new e(t.name,t.times,t.values,t.interpolation),Xa(t.settings)&&(n.settings={inTangents:zs(t.settings.inTangents,Float32Array),outTangents:zs(t.settings.outTangents,Float32Array)}),n}const ds={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Dp(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Dp(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Dp(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class gy{constructor(e,n,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const _y=new gy;class Ma{constructor(e){this.manager=e!==void 0?e:_y,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";const ts={};class xy extends Error{constructor(e,n){super(e),this.response=n}}class Kg extends Ma{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ds.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(r),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:n,onProgress:i,onError:s});return}ts[e]=[],ts[e].push({onLoad:n,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=ts[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0;let _=0;const f=new ReadableStream({start(m){v();function v(){h.read().then(({done:T,value:M})=>{if(T)m.close();else{_+=M.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let R=0,x=u.length;R<x;R++){const b=u[R];b.onProgress&&b.onProgress(w)}m.enqueue(M),v()}},T=>{m.error(T)})}}});return new Response(f)}else throw new xy(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{ds.add(`file:${e}`,c);const u=ts[e];delete ts[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=ts[e];if(u===void 0)throw this.manager.itemError(e),c;delete ts[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ur=new WeakMap;class vy extends Ma{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ds.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0);else{let h=Ur.get(a);h===void 0&&(h=[],Ur.set(a,h)),h.push({onLoad:n,onError:s})}return a}const o=Mo("img");function l(){u(),n&&n(this);const h=Ur.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}Ur.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ds.remove(`image:${e}`);const d=Ur.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(h)}Ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ds.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Zg extends Ma{constructor(e){super(e)}load(e,n,i,s){const r=new nn,a=new vy(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}}class Mc extends xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class My extends Mc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const cu=new Ge,Np=new P,Up=new P;class Ed{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Np.setFromMatrixPosition(e.matrixWorld),n.position.copy(Np),Up.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Up),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(cu,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vo||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ml=new P,yl=new Rn,Li=new P;class Jg extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ml,yl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,yl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Ml,yl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,yl,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ls=new P,Fp=new je,Op=new je;class Bn extends Jg{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,n){return this.getViewBounds(e,Fp,Op),n.subVectors(Op,Fp)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(io*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class yy extends Ed{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=ca*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||n.far;(i!==n.fov||s!==n.aspect||r!==n.far)&&(n.fov=i,n.aspect=s,n.far=r,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Sy extends Mc{constructor(e,n,i=0,s=Math.PI/3,r=0,a=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yy}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class by extends Ed{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ey extends Mc{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new by}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Td extends Jg{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Ty extends Ed{constructor(){super(new Td(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eh extends Mc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Ty}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class ao{static extractUrlBase(e){const n=e.lastIndexOf("/");return n===-1?"./":e.slice(0,n+1)}static resolveURL(e,n){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(n)&&/^\//.test(e)&&(n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:n+e)}}class Ay extends fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const uu=new WeakMap;class wy extends Ma{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,n,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ds.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{uu.has(a)===!0?(s&&s(uu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(n&&n(c),r.manager.itemEnd(e))});return}setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ds.add(`image-bitmap:${e}`,c),n&&n(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),uu.set(l,c),ds.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ds.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Fr=-90,Or=1;class Th extends xt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bn(Fr,Or,e,n);s.layers=this.layers,this.add(s);const r=new Bn(Fr,Or,e,n);r.layers=this.layers,this.add(r);const a=new Bn(Fr,Or,e,n);a.layers=this.layers,this.add(a);const o=new Bn(Fr,Or,e,n);o.layers=this.layers,this.add(o);const l=new Bn(Fr,Or,e,n);l.layers=this.layers,this.add(l);const c=new Bn(Fr,Or,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(const c of n)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ry extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Ad="\\[\\]\\.:\\/",Cy=new RegExp("["+Ad+"]","g"),wd="[^"+Ad+"]",Ly="[^"+Ad.replace("\\.","")+"]",Py=/((?:WC+[\/:])*)/.source.replace("WC",wd),Iy=/(WCOD+)?/.source.replace("WCOD",Ly),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),Ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),Uy=new RegExp("^"+Py+Iy+Dy+Ny+"$"),Fy=["material","materials","bones","map"];class Oy{constructor(e,n,i){const s=i||St.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}}class St{constructor(e,n,i){this.path=n,this.parsedPath=i||St.parseTrackName(n),this.node=St.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new St.Composite(e,n,i):new St(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(e){const n=Uy.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);Fy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===n||o.uuid===n)return o;const l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node;const n=this.parsedPath,i=n.objectName,s=n.propertyName;let r=n.propertyIndex;if(e||(e=St.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=n.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}St.Composite=Oy;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function zp(t,e,n,i){const s=zy(i);switch(n){case Eg:return t*e;case ld:return t*e/s.components*s.byteLength;case cd:return t*e/s.components*s.byteLength;case _r:return t*e*2/s.components*s.byteLength;case ud:return t*e*2/s.components*s.byteLength;case Tg:return t*e*3/s.components*s.byteLength;case mi:return t*e*4/s.components*s.byteLength;case hd:return t*e*4/s.components*s.byteLength;case Ol:case zl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Bl:case kl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case qu:case Ku:return Math.max(t,16)*Math.max(e,8)/4;case $u:case Yu:return Math.max(t,8)*Math.max(e,8)/2;case Zu:case Ju:case Qu:case eh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ju:case Ql:case th:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case sh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case rh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case ah:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case lh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case dh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ph:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case mh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case gh:case _h:case xh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case vh:case Mh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ec:case yh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function zy(t){switch(t){case Yn:case Mg:return{byteLength:1,components:1};case go:case yg:case Xi:return{byteLength:2,components:1};case ad:case od:return{byteLength:2,components:4};case Wi:case rd:case si:return{byteLength:4,components:1};case Sg:case bg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:id}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=id);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jg(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function By(t){const e=new WeakMap;function n(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(t.bindBuffer(c,o),h.length===0)t.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];t.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ky=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hy=`#ifdef USE_ALPHAHASH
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
#endif`,Gy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$y=`#ifdef USE_AOMAP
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
#endif`,qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yy=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qy=`#ifdef USE_IRIDESCENCE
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
#endif`,eS=`#ifdef USE_BUMPMAP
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
#endif`,tS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,aS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,cS=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,uS=`vec3 transformedNormal = objectNormal;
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
#endif`,hS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mS="gl_FragColor = linearToOutputTexel( gl_FragColor );",gS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_S=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vS=`#ifdef USE_ENVMAP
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
#endif`,MS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,SS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ES=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AS=`#ifdef USE_GRADIENTMAP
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
}`,wS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,RS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LS=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,PS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,IS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,US=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,OS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zS=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,BS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,GS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$S=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,KS=`#if defined( USE_POINTS_UV )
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
#endif`,ZS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,QS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,E1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,$1=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,q1=`#define DISTANCE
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
}`,Y1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,eb=`uniform vec3 diffuse;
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
}`,tb=`#define LAMBERT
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
}`,nb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ib=`#define MATCAP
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
}`,sb=`#define MATCAP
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
}`,rb=`#define NORMAL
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
}`,ab=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ob=`#define PHONG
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
}`,lb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,cb=`#define STANDARD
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
}`,ub=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,hb=`#define TOON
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
}`,db=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,fb=`uniform float size;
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#include <common>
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
}`,gb=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,_b=`uniform float rotation;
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
}`,xb=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:ky,alphahash_pars_fragment:Hy,alphamap_fragment:Gy,alphamap_pars_fragment:Vy,alphatest_fragment:Wy,alphatest_pars_fragment:Xy,aomap_fragment:$y,aomap_pars_fragment:qy,batching_pars_vertex:Yy,batching_vertex:Ky,begin_vertex:Zy,beginnormal_vertex:Jy,bsdfs:jy,iridescence_fragment:Qy,bumpmap_pars_fragment:eS,clipping_planes_fragment:tS,clipping_planes_pars_fragment:nS,clipping_planes_pars_vertex:iS,clipping_planes_vertex:sS,color_fragment:rS,color_pars_fragment:aS,color_pars_vertex:oS,color_vertex:lS,common:cS,defaultnormal_vertex:uS,displacementmap_pars_vertex:hS,displacementmap_vertex:dS,emissivemap_fragment:fS,emissivemap_pars_fragment:pS,colorspace_fragment:mS,colorspace_pars_fragment:gS,envmap_fragment:_S,envmap_common_pars_fragment:xS,envmap_pars_fragment:vS,envmap_pars_vertex:MS,envmap_physical_pars_fragment:PS,envmap_vertex:yS,fog_vertex:SS,fog_pars_vertex:bS,fog_fragment:ES,fog_pars_fragment:TS,gradientmap_pars_fragment:AS,lightmap_pars_fragment:wS,lights_lambert_fragment:RS,lights_lambert_pars_fragment:CS,lights_pars_begin:LS,lights_toon_fragment:IS,lights_toon_pars_fragment:DS,lights_phong_fragment:NS,lights_phong_pars_fragment:US,lights_physical_fragment:FS,lights_physical_pars_fragment:OS,lights_fragment_begin:zS,lights_fragment_maps:BS,lights_fragment_end:kS,lightprobes_pars_fragment:HS,logdepthbuf_fragment:GS,logdepthbuf_pars_fragment:VS,logdepthbuf_pars_vertex:WS,logdepthbuf_vertex:XS,map_fragment:$S,map_pars_fragment:qS,map_particle_fragment:YS,map_particle_pars_fragment:KS,metalnessmap_fragment:ZS,metalnessmap_pars_fragment:JS,morphinstance_vertex:jS,morphcolor_vertex:QS,morphnormal_vertex:e1,morphtarget_pars_vertex:t1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:a1,normal_vertex:o1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:h1,iridescence_pars_fragment:d1,opaque_fragment:f1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:_1,dithering_pars_fragment:x1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:S1,shadowmap_vertex:b1,shadowmask_pars_fragment:E1,skinbase_vertex:T1,skinning_pars_vertex:A1,skinning_vertex:w1,skinnormal_vertex:R1,specularmap_fragment:C1,specularmap_pars_fragment:L1,tonemapping_fragment:P1,tonemapping_pars_fragment:I1,transmission_fragment:D1,transmission_pars_fragment:N1,uv_pars_fragment:U1,uv_pars_vertex:F1,uv_vertex:O1,worldpos_vertex:z1,background_vert:B1,background_frag:k1,backgroundCube_vert:H1,backgroundCube_frag:G1,cube_vert:V1,cube_frag:W1,depth_vert:X1,depth_frag:$1,distance_vert:q1,distance_frag:Y1,equirect_vert:K1,equirect_frag:Z1,linedashed_vert:J1,linedashed_frag:j1,meshbasic_vert:Q1,meshbasic_frag:eb,meshlambert_vert:tb,meshlambert_frag:nb,meshmatcap_vert:ib,meshmatcap_frag:sb,meshnormal_vert:rb,meshnormal_frag:ab,meshphong_vert:ob,meshphong_frag:lb,meshphysical_vert:cb,meshphysical_frag:ub,meshtoon_vert:hb,meshtoon_frag:db,points_vert:fb,points_frag:pb,shadow_vert:mb,shadow_frag:gb,sprite_vert:_b,sprite_frag:xb},Ee={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ni={basic:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Dn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Dn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Dn([Ee.points,Ee.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Dn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Dn([Ee.common,Ee.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Dn([Ee.sprite,Ee.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Dn([Ee.common,Ee.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Dn([Ee.lights,Ee.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ni.physical={uniforms:Dn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Sl={r:0,b:0,g:0},vb=new Ge,Qg=new He;Qg.set(-1,0,0,0,1,0,0,0,1);function Mb(t,e,n,i,s,r){const a=new Se(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const M=v.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(v){let T=!1;const M=p(v);M===null?f(a,o):M&&M.isColor&&(f(M,1),T=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(v,T){const M=p(T);M&&M.isCubeTexture?(c===void 0&&(c=new Ye(new Si(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:ha(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vb.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qg),c.material.toneMapped=it.getTransfer(M.colorSpace)!==yt,(u!==M||h!==M.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ye(new xs(2,2),new Jn({name:"BackgroundMaterial",uniforms:ha(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=t.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,T){v.getRGB(Sl,$g(t)),n.buffers.color.setClear(Sl.r,Sl.g,Sl.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:g,addToRenderList:_,dispose:m}}function yb(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(A,D,F,I,X){let k=!1;const $=h(A,I,F,D);r!==$&&(r=$,c(r.object)),k=p(A,I,F,X),k&&g(A,I,F,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(A,D,F,I),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return t.createVertexArray()}function c(A){return t.bindVertexArray(A)}function u(A){return t.deleteVertexArray(A)}function h(A,D,F,I){const X=I.wireframe===!0;let k=i[D.id];k===void 0&&(k={},i[D.id]=k);const $=A.isInstancedMesh===!0?A.id:0;let ie=k[$];ie===void 0&&(ie={},k[$]=ie);let G=ie[F.id];G===void 0&&(G={},ie[F.id]=G);let z=G[X];return z===void 0&&(z=d(l()),G[X]=z),z}function d(A){const D=[],F=[],I=[];for(let X=0;X<n;X++)D[X]=0,F[X]=0,I[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:I,object:A,attributes:{},index:null}}function p(A,D,F,I){const X=r.attributes,k=D.attributes;let $=0;const ie=F.getAttributes();for(const G in ie)if(ie[G].location>=0){const B=X[G];let ce=k[G];if(ce===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor)),B===void 0||B.attribute!==ce||ce&&B.data!==ce.data)return!0;$++}return r.attributesNum!==$||r.index!==I}function g(A,D,F,I){const X={},k=D.attributes;let $=0;const ie=F.getAttributes();for(const G in ie)if(ie[G].location>=0){let B=k[G];B===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(B=A.instanceColor));const ce={};ce.attribute=B,B&&B.data&&(ce.data=B.data),X[G]=ce,$++}r.attributes=X,r.attributesNum=$,r.index=I}function _(){const A=r.newAttributes;for(let D=0,F=A.length;D<F;D++)A[D]=0}function f(A){m(A,0)}function m(A,D){const F=r.newAttributes,I=r.enabledAttributes,X=r.attributeDivisors;F[A]=1,I[A]===0&&(t.enableVertexAttribArray(A),I[A]=1),X[A]!==D&&(t.vertexAttribDivisor(A,D),X[A]=D)}function v(){const A=r.newAttributes,D=r.enabledAttributes;for(let F=0,I=D.length;F<I;F++)D[F]!==A[F]&&(t.disableVertexAttribArray(F),D[F]=0)}function T(A,D,F,I,X,k,$){$===!0?t.vertexAttribIPointer(A,D,F,X,k):t.vertexAttribPointer(A,D,F,I,X,k)}function M(A,D,F,I){_();const X=I.attributes,k=F.getAttributes(),$=D.defaultAttributeValues;for(const ie in k){const G=k[ie];if(G.location>=0){let z=X[ie];if(z===void 0&&(ie==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),ie==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),z!==void 0){const B=z.normalized,ce=z.itemSize,ye=e.get(z);if(ye===void 0)continue;const q=ye.buffer,Z=ye.type,se=ye.bytesPerElement,he=Z===t.INT||Z===t.UNSIGNED_INT||z.gpuType===rd;if(z.isInterleavedBufferAttribute){const oe=z.data,Ie=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Qe=z.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Pe=0;Pe<G.locationSize;Pe++)m(G.location+Pe,oe.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Pe=0;Pe<G.locationSize;Pe++)f(G.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,q);for(let Pe=0;Pe<G.locationSize;Pe++)T(G.location+Pe,ce/G.locationSize,Z,B,Ie*se,(Qe+ce/G.locationSize*Pe)*se,he)}else{if(z.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)m(G.location+oe,z.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let oe=0;oe<G.locationSize;oe++)f(G.location+oe);t.bindBuffer(t.ARRAY_BUFFER,q);for(let oe=0;oe<G.locationSize;oe++)T(G.location+oe,ce/G.locationSize,Z,B,ce*se,ce/G.locationSize*oe*se,he)}}else if($!==void 0){const B=$[ie];if(B!==void 0)switch(B.length){case 2:t.vertexAttrib2fv(G.location,B);break;case 3:t.vertexAttrib3fv(G.location,B);break;case 4:t.vertexAttrib4fv(G.location,B);break;default:t.vertexAttrib1fv(G.location,B)}}}}v()}function w(){L();for(const A in i){const D=i[A];for(const F in D){const I=D[F];for(const X in I){const k=I[X];for(const $ in k)u(k[$].object),delete k[$];delete I[X]}}delete i[A]}}function R(A){if(i[A.id]===void 0)return;const D=i[A.id];for(const F in D){const I=D[F];for(const X in I){const k=I[X];for(const $ in k)u(k[$].object),delete k[$];delete I[X]}}delete i[A.id]}function x(A){for(const D in i){const F=i[D];for(const I in F){const X=F[I];if(X[A.id]===void 0)continue;const k=X[A.id];for(const $ in k)u(k[$].object),delete k[$];delete X[A.id]}}}function b(A){for(const D in i){const F=i[D],I=A.isInstancedMesh===!0?A.id:0,X=F[I];if(X!==void 0){for(const k in X){const $=X[k];for(const ie in $)u($[ie].object),delete $[ie];delete X[k]}delete F[I],Object.keys(F).length===0&&delete i[D]}}}function L(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function Sb(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bb(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==mi&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const b=x===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Yn&&x!==si&&!b&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),f=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),T=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),R=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:R}}function Eb(t){const e=this;let n=null,i=0,s=!1,r=!1;const a=new Os,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,m=t.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{const v=r?0:i,T=v*4;let M=m.clippingState||null;l.value=M,M=u(g,d,T,p);for(let w=0;w!==T;++w)M[w]=n[w];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const m=p+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let T=0,M=p;T!==_;++T,M+=4)a.copy(h[T]).applyMatrix4(v,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}class Rd extends Hi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Vg(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:qr});r.uniforms.tEquirect.value=n;const a=new Ye(s,r),o=n.minFilter;return n.minFilter===pi&&(n.minFilter=hn),new Th(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}}const Bp=256,Tb=3,Ab=20,e_=256,t_=16,wb=3,Rb=new P,Cb=new Se;class lc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Th(1,10,null),this._boxMesh=new Ye(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){const{size:a=256,position:o=Rb}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Cb));const f=new Th(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Bp,Ig(e))}_fromTexture(e,n){e.mapping===oa||e.mapping===mo?this._setSize(e.image.length===0?Bp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=kp(e,!1,!1),i=Math.log2(e)-Tb;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kp(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===oa||e.mapping===mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hp()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lb(),this._integrationMaterial=Pb());const n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/t_);for(let a=0;a<=i;a++){const o=lc.lodToRoughness(a,i);if(a>i-wb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(e_*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Ib());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function kp(t,e,n){return new Rd(t,{minFilter:pi,generateMipmaps:e,type:Xi,colorSpace:Zn,depthBuffer:n})}function Ho(t,e,n){return new Jn({name:t,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:n,side:Ln,blending:qr,depthTest:!1,depthWrite:!1})}function Lb(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pb(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ib(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ab}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hp(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gp(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Db(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Fc||p===Oc)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new Rd(g.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===Fc||p===Oc,_=p===oa||p===mo;if(g||_){let f=n.get(d);const m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new lc(t)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,n.set(d,f),f.texture;if(f!==void 0)return f.texture;{const v=d.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new lc(t)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,n.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,p){return p===Fc?d.mapping=oa:p===Oc&&(d.mapping=mo),d}function l(d){let p=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=n.get(p);g!==void 0&&(n.delete(p),g.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Nb(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Kr("WebGLRenderer: "+i+" extension not supported."),s}}}function Ub(t,e,n,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++),_}function u(g){const _=g.attributes;for(const f in _)e.update(_[f],t.ARRAY_BUFFER)}function h(g){const _=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const v=_!==null?_.array.length:f.array.length/3-1,T=f.count>=65535?zg:Og,M=new T(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){const x=_.array;m=_.version;for(let b=0,L=0;b<v;b+=3){const y=x[b+0],A=x[b+1],D=x[b+2];w[L++]=y,w[L++]=A,w[L++]=A,w[L++]=D,w[L++]=D,w[L++]=y}}else{m=f.version;for(let x=0,b=0;x<v;x+=3){const L=x+0,y=x+1,A=x+2;w[b++]=L,w[b++]=y,w[b++]=y,w[b++]=A,w[b++]=A,w[b++]=L}}M.version=m;const R=r.get(g);R&&e.remove(R),r.set(g,M)}function d(g){const _=r.get(g);if(_){const f=g.index;f!==null&&_.version<f.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Fb(t,e,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){t.drawElements(i,d,r,h*a),n.update(d,i,1)}function c(h,d,p){p!==0&&(t.drawElementsInstanced(i,d,r,h*a,p),n.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let _=0;for(let f=0;f<p;f++)_+=d[f];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ob(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function zb(t,e,n){const i=new WeakMap,s=new Et;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const R=new Float32Array(M*w*4*h),x=new Dg(R,M,w,h);x.type=si,x.needsUpdate=!0;const b=T*4;for(let y=0;y<h;y++){const A=f[y],D=m[y],F=v[y],I=M*w*4*y;for(let X=0;X<A.count;X++){const k=X*b;p===!0&&(s.fromBufferAttribute(A,X),R[I+k+0]=s.x,R[I+k+1]=s.y,R[I+k+2]=s.z,R[I+k+3]=0),g===!0&&(s.fromBufferAttribute(D,X),R[I+k+4]=s.x,R[I+k+5]=s.y,R[I+k+6]=s.z,R[I+k+7]=0),_===!0&&(s.fromBufferAttribute(F,X),R[I+k+8]=s.x,R[I+k+9]=s.y,R[I+k+10]=s.z,R[I+k+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new je(M,w)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function Bb(t,e,n,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}const kb={[hg]:"LINEAR_TONE_MAPPING",[dg]:"REINHARD_TONE_MAPPING",[fg]:"CINEON_TONE_MAPPING",[pg]:"ACES_FILMIC_TONE_MAPPING",[gg]:"AGX_TONE_MAPPING",[_g]:"NEUTRAL_TONE_MAPPING",[mg]:"CUSTOM_TONE_MAPPING"};function Hb(t,e,n,i,s,r){const a=new Hi(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new fn;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));const h=new ty({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ye(u,h),p=new Td(-1,1,1,-1,0,1);let g=null,_=null,f=!1,m,v=null,T=[],M=!1;this.setSize=function(w,R){a.setSize(w,R),o!==null&&o.setSize(w,R),l!==null&&l.setSize(w,R);for(let x=0;x<T.length;x++){const b=T[x];b.setSize&&b.setSize(w,R)}},this.setEffects=function(w){T=w,M=T.length>0&&T[0].isRenderPass===!0;const R=a.width,x=a.height;T.length>0&&o===null&&(o=new Hi(R,x,{type:Xi,depthBuffer:!1,stencilBuffer:!1}),l=new Hi(R,x,{type:Xi,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&T.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new ua(R,x),r===!0&&(c.format=Hs,c.type=la)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<T.length;L++){const y=T[L];y.setSize&&y.setSize(R,x),b&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(c)}},this.begin=function(w,R){if(f||w.toneMapping===gs&&T.length===0)return!1;if(v=R,R!==null){const x=R.width,b=R.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=gs,!0},this.hasRenderPass=function(){return M},this.end=function(w,R){w.toneMapping=m,f=!0;let x=a,b=o;for(let L=0;L<T.length;L++){const y=T[L];y.enabled!==!1&&(y.render(w,b,x,R),y.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,h.defines={},it.getTransfer(g)===yt&&(h.defines.SRGB_TRANSFER="");const L=kb[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(v),w.render(d,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const n_=new nn,i_=new ua(1,1),s_=new Wg(1),r_=new Dg,a_=new CM,o_=new Vg,Vp=[],Wp=[],Xp=new Float32Array(16),$p=new Float32Array(9),qp=new Float32Array(4);function ya(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function sn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function rn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function yc(t,e){let n=Wp[e];n===void 0&&(n=new Int32Array(e),Wp[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Gb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Vb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2fv(this.addr,e),rn(n,e)}}function Wb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(sn(n,e))return;t.uniform3fv(this.addr,e),rn(n,e)}}function Xb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4fv(this.addr,e),rn(n,e)}}function $b(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(sn(n,i))return;qp.set(i),t.uniformMatrix2fv(this.addr,!1,qp),rn(n,i)}}function qb(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(sn(n,i))return;$p.set(i),t.uniformMatrix3fv(this.addr,!1,$p),rn(n,i)}}function Yb(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(sn(n,i))return;Xp.set(i),t.uniformMatrix4fv(this.addr,!1,Xp),rn(n,i)}}function Kb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Zb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2iv(this.addr,e),rn(n,e)}}function Jb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3iv(this.addr,e),rn(n,e)}}function jb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4iv(this.addr,e),rn(n,e)}}function Qb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function eE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2uiv(this.addr,e),rn(n,e)}}function tE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3uiv(this.addr,e),rn(n,e)}}function nE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4uiv(this.addr,e),rn(n,e)}}function Sc(t){return t.version===0&&(t.compareFunction=Cg,t.needsUpdate=!0),t}function iE(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=Sc(i_):r=n_,n.setTexture2D(e||r,s)}function sE(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||a_,s)}function rE(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Sc(s_):r=o_,n.setTextureCube(e||r,s)}function aE(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||r_,s)}function oE(t){switch(t){case 5126:return Gb;case 35664:return Vb;case 35665:return Wb;case 35666:return Xb;case 35674:return $b;case 35675:return qb;case 35676:return Yb;case 5124:case 35670:return Kb;case 35667:case 35671:return Zb;case 35668:case 35672:return Jb;case 35669:case 35673:return jb;case 5125:return Qb;case 36294:return eE;case 36295:return tE;case 36296:return nE;case 35678:case 36198:case 36298:case 36306:case 35682:return iE;case 35679:case 36299:case 36307:return sE;case 35680:case 36300:case 36308:case 36293:return rE;case 36289:case 36303:case 36311:case 36292:return aE}}function lE(t,e){t.uniform1fv(this.addr,e)}function cE(t,e){const n=ya(e,this.size,2);t.uniform2fv(this.addr,n)}function uE(t,e){const n=ya(e,this.size,3);t.uniform3fv(this.addr,n)}function hE(t,e){const n=ya(e,this.size,4);t.uniform4fv(this.addr,n)}function dE(t,e){const n=ya(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function fE(t,e){const n=ya(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function pE(t,e){const n=ya(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function mE(t,e){t.uniform1iv(this.addr,e)}function gE(t,e){t.uniform2iv(this.addr,e)}function _E(t,e){t.uniform3iv(this.addr,e)}function xE(t,e){t.uniform4iv(this.addr,e)}function vE(t,e){t.uniform1uiv(this.addr,e)}function ME(t,e){t.uniform2uiv(this.addr,e)}function yE(t,e){t.uniform3uiv(this.addr,e)}function SE(t,e){t.uniform4uiv(this.addr,e)}function bE(t,e,n){const i=this.cache,s=e.length,r=yc(n,s);sn(i,r)||(t.uniform1iv(this.addr,r),rn(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=Sc(i_):a=n_;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function EE(t,e,n){const i=this.cache,s=e.length,r=yc(n,s);sn(i,r)||(t.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||a_,r[a])}function TE(t,e,n){const i=this.cache,s=e.length,r=yc(n,s);sn(i,r)||(t.uniform1iv(this.addr,r),rn(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Sc(s_):a=o_;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function AE(t,e,n){const i=this.cache,s=e.length,r=yc(n,s);sn(i,r)||(t.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||r_,r[a])}function wE(t){switch(t){case 5126:return lE;case 35664:return cE;case 35665:return uE;case 35666:return hE;case 35674:return dE;case 35675:return fE;case 35676:return pE;case 5124:case 35670:return mE;case 35667:case 35671:return gE;case 35668:case 35672:return _E;case 35669:case 35673:return xE;case 5125:return vE;case 36294:return ME;case 36295:return yE;case 36296:return SE;case 35678:case 36198:case 36298:case 36306:case 35682:return bE;case 35679:case 36299:case 36307:return EE;case 35680:case 36300:case 36308:case 36293:return TE;case 36289:case 36303:case 36311:case 36292:return AE}}class RE{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=oE(n.type)}}class CE{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=wE(n.type)}}class LE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,n[o.id],i)}}}const hu=/(\w+)(\])?(\[|\.)?/g;function Yp(t,e){t.seq.push(e),t.map[e.id]=e}function PE(t,e,n){const i=t.name,s=i.length;for(hu.lastIndex=0;;){const r=hu.exec(i),a=hu.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yp(n,c===void 0?new RE(o,t,e):new CE(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new LE(o),Yp(n,h)),n=h}}}class Gl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);PE(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){const o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in n&&i.push(a)}return i}}function Kp(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const IE=37297;let DE=0;function NE(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Zp=new He;function UE(t){it._getMatrix(Zp,it.workingColorSpace,t);const e=`mat3( ${Zp.elements.map(n=>n.toFixed(4))} )`;switch(it.getTransfer(t)){case nc:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Jp(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+NE(t.getShaderSource(e),o)}else return r}function FE(t,e){const n=UE(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const OE={[hg]:"Linear",[dg]:"Reinhard",[fg]:"Cineon",[pg]:"ACESFilmic",[gg]:"AgX",[_g]:"Neutral",[mg]:"Custom"};function zE(t,e){const n=OE[e];return n===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const bl=new P;function BE(){it.getLuminanceCoefficients(bl);const t=bl.x.toFixed(4),e=bl.y.toFixed(4),n=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kE(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function HE(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function GE(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),a=r.name;let o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function $a(t){return t!==""}function jp(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qp(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const VE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(t){return t.replace(VE,WE)}function WE(t,e){const n=qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ah(n)}const XE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(t){return t.replace(XE,$E)}function $E(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const qE={[no]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function YE(t){return qE[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const KE={[mo]:"ENVMAP_MODE_REFRACTION"};function ZE(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":KE[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const JE={[sd]:"ENVMAP_BLENDING_MULTIPLY",[Xv]:"ENVMAP_BLENDING_MIX",[$v]:"ENVMAP_BLENDING_ADD"};function jE(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":JE[t.combine]||"ENVMAP_BLENDING_NONE"}function QE(t,e,n,i){const s=t.getContext(),r=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=YE(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ZE(n),h=jE(n),d=kE(n),p=HE(r),g=s.createProgram();let _,f,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter($a).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter($a).join(`
`),f.length>0&&(f+=`
`)):(_=[t0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),f=[t0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==gs?"#define TONE_MAPPING":"",n.toneMapping!==gs?qe.tonemapping_pars_fragment:"",n.toneMapping!==gs?zE("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,FE("linearToOutputTexel",n.outputColorSpace),BE(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter($a).join(`
`)),a=Ah(a),a=jp(a,n),a=Qp(a,n),o=Ah(o),o=jp(o,n),o=Qp(o,n),a=e0(a),o=e0(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",n.glslVersion===Jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=m+_+a,T=m+f+o,M=Kp(s,s.VERTEX_SHADER,v),w=Kp(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,w),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(y){if(t.debug.checkShaderErrors){const A=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(w)||"",I=A.trim(),X=D.trim(),k=F.trim();let $=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,g,M,w);else{const G=Jp(s,M,"vertex"),z=Jp(s,w,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+I+`
`+G+`
`+z)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(X===""||k==="")&&(ie=!1);ie&&(y.diagnostics={runnable:$,programLog:I,vertexShader:{log:X,prefix:_},fragmentShader:{log:k,prefix:f}})}s.deleteShader(M),s.deleteShader(w),x=new Gl(s,g),b=GE(s,g)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,IE)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=DE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}let eT=0;class tT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new nT(e),n.set(e,i)),i}}class nT{constructor(e){this.id=eT++,this.code=e,this.usedTimes=0}}function iT(t){return t===_r||t===Ql||t===ec}function sT(t,e,n,i,s,r){const a=new Ng,o=new tT,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,L,y,A,D){const F=y.fog,I=A.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?y.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||X,k),ie=d[x.type];let G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,B=z!==void 0?z.length:0;let ce=0;I.morphAttributes.position!==void 0&&(ce=1),I.morphAttributes.normal!==void 0&&(ce=2),I.morphAttributes.color!==void 0&&(ce=3);let ye,q,Z,se;if(ie){const be=Ni[ie];ye=be.vertexShader,q=be.fragmentShader}else{ye=x.vertexShader,q=x.fragmentShader;const be=o.getVertexShaderStage(x),Mt=o.getFragmentShaderStage(x);o.update(x,be,Mt),Z=be.id,se=Mt.id}const he=t.getRenderTarget(),oe=t.state.buffers.depth.getReversed(),Ie=A.isInstancedMesh===!0,Qe=A.isBatchedMesh===!0,Pe=!!x.map,nt=!!x.matcap,et=!!$,Xe=et&&$.isPMREMTexture===!0,zt=!!x.aoMap,Vt=!!x.lightMap,Sn=!!x.bumpMap&&x.wireframe===!1,Lt=!!x.normalMap,pn=!!x.displacementMap,Xt=!!x.emissiveMap,On=!!x.metalnessMap,Ke=!!x.roughnessMap,ut=x.anisotropy>0,O=x.clearcoat>0,qt=x.diffuseRoughness>0,vt=x.dispersion>0,wt=x.retroreflectivity>0,Me=x.iridescence>0,Qt=x.sheen>0,ze=x.transmission>0,ke=ut&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,S=O&&!!x.clearcoatNormalMap,V=O&&!!x.clearcoatRoughnessMap,le=qt&&!!x.diffuseRoughnessMap,ne=Me&&!!x.iridescenceMap,fe=Me&&!!x.iridescenceThicknessMap,xe=Qt&&!!x.sheenColorMap,j=Qt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,me=!!x.specularColorMap,N=!!x.specularIntensityMap,ee=ze&&!!x.transmissionMap,J=ze&&!!x.thicknessMap,ge=!!x.gradientMap,de=!!x.alphaMap,pe=x.alphaTest>0,De=!!x.alphaHash,Ze=!!x.extensions;let ue=gs;x.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ue=t.toneMapping);const Ue=Xe?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,$e={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:ye,fragmentShader:q,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Qe,batchingColor:Qe&&A._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&A.instanceColor!==null,instancingMorph:Ie&&A.morphTexture!==null,outputColorSpace:he===null?t.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pe,matcap:nt,envMap:et,envMapMode:et&&$.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ue.length-1:null,envMapSize:Xe?Ue[0].width:null,aoMap:zt,lightMap:Vt,bumpMap:Sn,normalMap:Lt,displacementMap:pn,emissiveMap:Xt,normalMapObjectSpace:Lt&&x.normalMapType===Jv,normalMapTangentSpace:Lt&&x.normalMapType===tc,packedNormalMap:Lt&&x.normalMapType===tc&&iT(x.normalMap.format),metalnessMap:On,roughnessMap:Ke,anisotropy:ut,anisotropyMap:ke,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:qt,diffuseRoughnessMap:le,dispersion:vt,retroreflection:wt,iridescence:Me,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:Qt,sheenColorMap:xe,sheenRoughnessMap:j,specularMap:Q,specularColorMap:me,specularIntensityMap:N,transmission:ze,transmissionMap:ee,thicknessMap:J,gradientMap:ge,opaque:x.transparent===!1&&x.blending===Yr&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:pe,alphaHash:De,combine:x.combine,mapUv:Pe&&p(x.map.channel),aoMapUv:zt&&p(x.aoMap.channel),lightMapUv:Vt&&p(x.lightMap.channel),bumpMapUv:Sn&&p(x.bumpMap.channel),normalMapUv:Lt&&p(x.normalMap.channel),displacementMapUv:pn&&p(x.displacementMap.channel),emissiveMapUv:Xt&&p(x.emissiveMap.channel),metalnessMapUv:On&&p(x.metalnessMap.channel),roughnessMapUv:Ke&&p(x.roughnessMap.channel),anisotropyMapUv:ke&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(x.sheenRoughnessMap.channel),specularMapUv:Q&&p(x.specularMap.channel),specularColorMapUv:me&&p(x.specularColorMap.channel),specularIntensityMapUv:N&&p(x.specularIntensityMap.channel),transmissionMapUv:ee&&p(x.transmissionMap.channel),thicknessMapUv:J&&p(x.thicknessMap.channel),alphaMapUv:de&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Lt||ut),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!I.attributes.uv&&(Pe||de),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:ue,decodeVideoTexture:Pe&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===yt,decodeVideoTextureEmissive:Xt&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===yt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ii,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function _(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(f(b,x),m(b,x),b.push(t.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const b=d[x.type];let L;if(b){const y=Ni[b];L=jM.clone(y.uniforms)}else L=x.uniforms;return L}function T(x,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new QE(t,b,x,s),c.push(L),u.set(b,L)),L}function M(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function R(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:R}}function rT(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function aT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function n0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function i0(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,_,f,m){let v=t[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},t[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=f,v.group=m),e++,v}function l(d,p,g,_,f,m,v){v.reversedDepth===!0&&(f=-f);const T=o(d,p,g,_,f,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):n.push(T)}function c(d,p,g,_,f,m){const v=o(d,p,g,_,f,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):n.unshift(v)}function u(d,p){n.length>1&&n.sort(d||aT),i.length>1&&i.sort(p||n0),s.length>1&&s.sort(p||n0)}function h(){for(let d=e,p=t.length;d<p;d++){const g=t[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function oT(){let t=new WeakMap;function e(i,s){const r=t.get(i);let a;return r===void 0?(a=new i0,t.set(i,[a])):s>=r.length?(a=new i0,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function lT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new Se};break;case"SpotLight":n={position:new P,direction:new P,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new Se,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":n={color:new Se,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function cT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let uT=0;function hT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function dT(t){const e=new lT,n=cT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const s=new P,r=new Ge,a=new Ge;function o(c){let u=0,h=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,v=0,T=0,M=0,w=0,R=0,x=0,b=0,L=0,y=0;c.sort(hT);for(let D=0,F=c.length;D<F;D++){const I=c[D],X=I.color,k=I.intensity,$=I.distance;let ie=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_r?ie=I.shadow.map.texture:ie=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=X.r*k,h+=X.g*k,d+=X.b*k;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],k);y++}else if(I.isSunLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,B=n.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[g]=B,i.sunShadowMap[g]=ie;const ce=z.getViewportCount();for(let ye=0;ye<ce;ye++)i.sunShadowMatrix[_+ye]=z.getMatrix(ye),i.sunShadowCascade[_+ye]=z._cascadeData[ye];_+=ce,g++}i.sun[p]=G,p++}else if(I.isDirectionalLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,B=n.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=ie,i.directionalShadowMatrix[f]=I.shadow.matrix,w++}i.directional[f]=G,f++}else if(I.isSpotLight){const G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(X).multiplyScalar(k),G.distance=$,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[v]=G;const z=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,z.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[v]=z.matrix,I.castShadow){const B=n.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=ie,x++}v++}else if(I.isRectAreaLight){const G=e.get(I);G.color.copy(X).multiplyScalar(k),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=G,T++}else if(I.isPointLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const z=I.shadow,B=n.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=ie,i.pointShadowMatrix[m]=I.shadow.matrix,R++}i.point[m]=G,m++}else if(I.isHemisphereLight){const G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(k),G.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[M]=G,M++}}T>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const A=i.hash;(A.sunLength!==p||A.directionalLength!==f||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==R||A.numSpotShadows!==x||A.numSpotMaps!==b||A.numLightProbes!==y)&&(i.sun.length=p,i.directional.length=f,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=y,A.sunLength=p,A.directionalLength=f,A.pointLength=m,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=R,A.numSpotShadows=x,A.numSpotMaps=b,A.numLightProbes=y,i.version=uT++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0,f=0;const m=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){const M=c[v];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(M.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const w=i.hemi[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function s0(t){const e=new dT(t),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):n.push(h)}function o(h){i.push(h)}function l(){e.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(n,h)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fT(t){let e=new WeakMap;function n(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new s0(t),e.set(s,[o])):r>=a.length?(o=new s0(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const pT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gT=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],_T=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],r0=new Ge,Da=new P,du=new P;function xT(t,e,n){let i=new So;const s=new je,r=new je,a=new Et,o=new ny,l=new iy,c={},u=n.maxTextureSize,h={[$s]:Ln,[Ln]:$s,[ii]:ii},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:pT,fragmentShader:mT}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ye(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let m=this.type;this.render=function(R,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;this.type===Av&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);const L=t.getRenderTarget(),y=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),D=t.state;D.setBlending(qr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=m!==this.type;F&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(X=>X.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,X=R.length;I<X;I++){const k=R[I],$=k.shadow;if($===void 0){Ne("WebGLShadowMap:",k,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const ie=$.getFrameExtents();s.multiply(ie),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,$.mapSize.y=r.y));const G=t.state.buffers.depth.getReversed();if($.camera._reversedDepth=G,$.map===null||F===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Va){if(k.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Hi(s.x,s.y,{format:_r,type:Xi,minFilter:hn,magFilter:hn,generateMipmaps:!1}),$.map.texture.name=k.name+".shadowMap",$.map.depthTexture=new ua(s.x,s.y,si),$.map.depthTexture.name=k.name+".shadowMapDepth",$.map.depthTexture.format=qs,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=en,$.map.depthTexture.magFilter=en}else k.isPointLight?($.map=new Rd(s.x),$.map.depthTexture=new Wg(s.x,Wi)):($.map=new Hi(s.x,s.y),$.map.depthTexture=new ua(s.x,s.y,Wi)),$.map.depthTexture.name=k.name+".shadowMap",$.map.depthTexture.format=qs,this.type===no?($.map.depthTexture.compareFunction=G?Rg:wg,$.map.depthTexture.minFilter=hn,$.map.depthTexture.magFilter=hn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=en,$.map.depthTexture.magFilter=en);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);const z=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();k.isPointLight!==!0&&$.updateMatrices(k,b);const B=($.camera.layers.mask&4294967294)!==0?$.camera.layers:b.layers;for(let ce=0;ce<z;ce++){const ye=$.getCamera(ce);if(k.isPointLight){const q=$.camera,Z=$.matrix,se=k.distance||q.far;se!==q.far&&(q.far=se,q.updateProjectionMatrix()),Da.setFromMatrixPosition(k.matrixWorld),q.position.copy(Da),du.copy(q.position),du.add(gT[ce]),q.up.copy(_T[ce]),q.lookAt(du),q.updateMatrixWorld(),Z.makeTranslation(-Da.x,-Da.y,-Da.z),r0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),$._frustum.setFromProjectionMatrix(r0,q.coordinateSystem,q.reversedDepth)}if($.map.isWebGLCubeRenderTarget)t.setRenderTarget($.map,ce),t.clear();else{ce===0&&(t.setRenderTarget($.map),t.clear());const q=$.getViewport(ce);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(a)}i=$.getFrustum(ce),M(x,b,ye,k,B,this.type)}$.isPointLightShadow!==!0&&this.type===Va&&v($,b),$.needsUpdate=!1}m=this.type,f.needsUpdate=!1,t.setRenderTarget(L,y,A)};function v(R,x){const b=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Hi(s.x,s.y,{format:_r,type:Xi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(x,null,b,d,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(x,null,b,p,_,null)}function T(R,x,b,L){let y=null;const A=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)y=A;else if(y=b.isPointLight===!0?l:o,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const D=y.uuid,F=x.uuid;let I=c[D];I===void 0&&(I={},c[D]=I);let X=I[F];X===void 0&&(X=y.clone(),I[F]=X,x.addEventListener("dispose",w)),y=X}if(y.visible=x.visible,y.wireframe=x.wireframe,L===Va?y.side=x.shadowSide!==null?x.shadowSide:x.side:y.side=x.shadowSide!==null?x.shadowSide:h[x.side],y.alphaMap=x.alphaMap,y.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,y.map=x.map,y.clipShadows=x.clipShadows,y.clippingPlanes=x.clippingPlanes,y.clipIntersection=x.clipIntersection,y.displacementMap=x.displacementMap,y.displacementScale=x.displacementScale,y.displacementBias=x.displacementBias,y.wireframeLinewidth=x.wireframeLinewidth,y.linewidth=x.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=t.properties.get(y);D.light=b}return y}function M(R,x,b,L,y,A){if(R.visible===!1)return;if(R.layers.test(y)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&A===Va)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);const I=e.update(R),X=R.material;if(Array.isArray(X)){const k=I.groups;for(let $=0,ie=k.length;$<ie;$++){const G=k[$],z=X[G.materialIndex];if(z&&z.visible){const B=T(R,z,L,A);R.onBeforeShadow(t,R,x,b,I,B,G),t.renderBufferDirect(b,null,I,B,R,G),R.onAfterShadow(t,R,x,b,I,B,G)}}}else if(X.visible){const k=T(R,X,L,A);R.onBeforeShadow(t,R,x,b,I,k,null),t.renderBufferDirect(b,null,I,k,R,null),R.onAfterShadow(t,R,x,b,I,k,null)}}const F=R.children;for(let I=0,X=F.length;I<X;I++)M(F[I],x,b,L,y,A)}function w(R){R.target.removeEventListener("dispose",w);for(const b in c){const L=c[b],y=R.target.uuid;y in L&&(L[y].dispose(),delete L[y])}}}function vT(t,e){function n(){let N=!1;const ee=new Et;let J=null;const ge=new Et(0,0,0,0);return{setMask:function(de){J!==de&&!N&&(t.colorMask(de,de,de,de),J=de)},setLocked:function(de){N=de},setClear:function(de,pe,De,Ze,ue){ue===!0&&(de*=Ze,pe*=Ze,De*=Ze),ee.set(de,pe,De,Ze),ge.equals(ee)===!1&&(t.clearColor(de,pe,De,Ze),ge.copy(ee))},reset:function(){N=!1,J=null,ge.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,J=null,ge=null,de=null;return{setReversed:function(pe){if(ee!==pe){const De=e.get("EXT_clip_control");pe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ee=pe;const Ze=de;de=null,this.setClear(Ze)}},getReversed:function(){return ee},setTest:function(pe){pe?oe(t.DEPTH_TEST):Ie(t.DEPTH_TEST)},setMask:function(pe){J!==pe&&!N&&(t.depthMask(pe),J=pe)},setFunc:function(pe){if(ee&&(pe=lM[pe]),ge!==pe){switch(pe){case Bu:t.depthFunc(t.NEVER);break;case ku:t.depthFunc(t.ALWAYS);break;case Hu:t.depthFunc(t.LESS);break;case po:t.depthFunc(t.LEQUAL);break;case Gu:t.depthFunc(t.EQUAL);break;case Vu:t.depthFunc(t.GEQUAL);break;case Wu:t.depthFunc(t.GREATER);break;case Xu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ge=pe}},setLocked:function(pe){N=pe},setClear:function(pe){de!==pe&&(de=pe,ee&&(pe=1-pe),t.clearDepth(pe))},reset:function(){N=!1,J=null,ge=null,de=null,ee=!1}}}function s(){let N=!1,ee=null,J=null,ge=null,de=null,pe=null,De=null,Ze=null,ue=null;return{setTest:function(Ue){N||(Ue?oe(t.STENCIL_TEST):Ie(t.STENCIL_TEST))},setMask:function(Ue){ee!==Ue&&!N&&(t.stencilMask(Ue),ee=Ue)},setFunc:function(Ue,$e,be){(J!==Ue||ge!==$e||de!==be)&&(t.stencilFunc(Ue,$e,be),J=Ue,ge=$e,de=be)},setOp:function(Ue,$e,be){(pe!==Ue||De!==$e||Ze!==be)&&(t.stencilOp(Ue,$e,be),pe=Ue,De=$e,Ze=be)},setLocked:function(Ue){N=Ue},setClear:function(Ue){ue!==Ue&&(t.clearStencil(Ue),ue=Ue)},reset:function(){N=!1,ee=null,J=null,ge=null,de=null,pe=null,De=null,Ze=null,ue=null}}}const r=new n,a=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},p=new WeakMap,g=[],_=null,f=!1,m=null,v=null,T=null,M=null,w=null,R=null,x=null,b=new Se(0,0,0),L=0,y=!1,A=null,D=null,F=null,I=null,X=null;const k=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ie=0;const G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=ie>=1):G.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=ie>=2);let z=null,B={};const ce=t.getParameter(t.SCISSOR_BOX),ye=t.getParameter(t.VIEWPORT),q=new Et().fromArray(ce),Z=new Et().fromArray(ye);function se(N,ee,J,ge){const de=new Uint8Array(4),pe=t.createTexture();t.bindTexture(N,pe),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let De=0;De<J;De++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(ee,0,t.RGBA,1,1,ge,0,t.RGBA,t.UNSIGNED_BYTE,de):t.texImage2D(ee+De,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,de);return pe}const he={};he[t.TEXTURE_2D]=se(t.TEXTURE_2D,t.TEXTURE_2D,1),he[t.TEXTURE_CUBE_MAP]=se(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[t.TEXTURE_2D_ARRAY]=se(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),he[t.TEXTURE_3D]=se(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(t.DEPTH_TEST),a.setFunc(po),Sn(!1),Lt(Vf),oe(t.CULL_FACE),zt(qr);function oe(N){u[N]!==!0&&(t.enable(N),u[N]=!0)}function Ie(N){u[N]!==!1&&(t.disable(N),u[N]=!1)}function Qe(N,ee){return d[N]!==ee?(t.bindFramebuffer(N,ee),d[N]=ee,N===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=ee),N===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=ee),!0):!1}function Pe(N,ee){let J=g,ge=!1;if(N){J=p.get(ee),J===void 0&&(J=[],p.set(ee,J));const de=N.textures;if(J.length!==de.length||J[0]!==t.COLOR_ATTACHMENT0){for(let pe=0,De=de.length;pe<De;pe++)J[pe]=t.COLOR_ATTACHMENT0+pe;J.length=de.length,ge=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,ge=!0);ge&&t.drawBuffers(J)}function nt(N){return _!==N?(t.useProgram(N),_=N,!0):!1}const et={[Gr]:t.FUNC_ADD,[Rv]:t.FUNC_SUBTRACT,[Cv]:t.FUNC_REVERSE_SUBTRACT};et[Lv]=t.MIN,et[Pv]=t.MAX;const Xe={[Iv]:t.ZERO,[Dv]:t.ONE,[Nv]:t.SRC_COLOR,[cg]:t.SRC_ALPHA,[kv]:t.SRC_ALPHA_SATURATE,[zv]:t.DST_COLOR,[Fv]:t.DST_ALPHA,[Uv]:t.ONE_MINUS_SRC_COLOR,[ug]:t.ONE_MINUS_SRC_ALPHA,[Bv]:t.ONE_MINUS_DST_COLOR,[Ov]:t.ONE_MINUS_DST_ALPHA,[Hv]:t.CONSTANT_COLOR,[Gv]:t.ONE_MINUS_CONSTANT_COLOR,[Vv]:t.CONSTANT_ALPHA,[Wv]:t.ONE_MINUS_CONSTANT_ALPHA};function zt(N,ee,J,ge,de,pe,De,Ze,ue,Ue){if(N===qr){f===!0&&(Ie(t.BLEND),f=!1);return}if(f===!1&&(oe(t.BLEND),f=!0),N!==wv){if(N!==m||Ue!==y){if((v!==Gr||w!==Gr)&&(t.blendEquation(t.FUNC_ADD),v=Gr,w=Gr),Ue)switch(N){case Yr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ui:t.blendFunc(t.ONE,t.ONE);break;case Wf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Xf:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case Yr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ui:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Wf:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}T=null,M=null,R=null,x=null,b.set(0,0,0),L=0,m=N,y=Ue}return}de=de||ee,pe=pe||J,De=De||ge,(ee!==v||de!==w)&&(t.blendEquationSeparate(et[ee],et[de]),v=ee,w=de),(J!==T||ge!==M||pe!==R||De!==x)&&(t.blendFuncSeparate(Xe[J],Xe[ge],Xe[pe],Xe[De]),T=J,M=ge,R=pe,x=De),(Ze.equals(b)===!1||ue!==L)&&(t.blendColor(Ze.r,Ze.g,Ze.b,ue),b.copy(Ze),L=ue),m=N,y=!1}function Vt(N,ee){N.side===ii?Ie(t.CULL_FACE):oe(t.CULL_FACE);let J=N.side===Ln;ee&&(J=!J),Sn(J),N.blending===Yr&&N.transparent===!1?zt(qr):zt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const ge=N.stencilWrite;o.setTest(ge),ge&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Xt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):Ie(t.SAMPLE_ALPHA_TO_COVERAGE)}function Sn(N){A!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),A=N)}function Lt(N){N!==Ev?(oe(t.CULL_FACE),N!==D&&(N===Vf?t.cullFace(t.BACK):N===Tv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ie(t.CULL_FACE),D=N}function pn(N){N!==F&&($&&t.lineWidth(N),F=N)}function Xt(N,ee,J){N?(oe(t.POLYGON_OFFSET_FILL),(I!==ee||X!==J)&&(I=ee,X=J,a.getReversed()&&(ee=-ee,J=-J),t.polygonOffset(ee,J))):Ie(t.POLYGON_OFFSET_FILL)}function On(N){N?oe(t.SCISSOR_TEST):Ie(t.SCISSOR_TEST)}function Ke(N){N===void 0&&(N=t.TEXTURE0+k-1),z!==N&&(t.activeTexture(N),z=N)}function ut(N,ee,J){J===void 0&&(z===null?J=t.TEXTURE0+k-1:J=z);let ge=B[J];ge===void 0&&(ge={type:void 0,texture:void 0},B[J]=ge),(ge.type!==N||ge.texture!==ee)&&(z!==J&&(t.activeTexture(J),z=J),t.bindTexture(N,ee||he[N]),ge.type=N,ge.texture=ee)}function O(){const N=B[z];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function qt(){try{t.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function vt(){try{t.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function wt(){try{t.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Me(){try{t.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Qt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function ze(){try{t.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function ke(){try{t.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function C(){try{t.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function S(){try{t.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function V(){try{t.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function le(N){return h[N]!==void 0?h[N]:t.getParameter(N)}function ne(N,ee){h[N]!==ee&&(t.pixelStorei(N,ee),h[N]=ee)}function fe(N){q.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function xe(N){Z.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function j(N,ee){let J=c.get(ee);J===void 0&&(J=new WeakMap,c.set(ee,J));let ge=J.get(N);ge===void 0&&(ge=t.getUniformBlockIndex(ee,N.name),t.uniformBlockBinding(ee,ge,ge),J.set(N,ge))}function Q(N,ee,J){const de=c.get(ee).get(N);l[de]!==J&&(t.bindBufferBase(t.UNIFORM_BUFFER,de,J),l[de]=J)}function me(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},h={},z=null,B={},d={},l={},p=new WeakMap,g=[],_=null,f=!1,m=null,v=null,T=null,M=null,w=null,R=null,x=null,b=new Se(0,0,0),L=0,y=!1,A=null,D=null,F=null,I=null,X=null,q.set(0,0,t.canvas.width,t.canvas.height),Z.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ie,bindFramebuffer:Qe,drawBuffers:Pe,useProgram:nt,setBlending:zt,setMaterial:Vt,setFlipSided:Sn,setCullFace:Lt,setLineWidth:pn,setPolygonOffset:Xt,setScissorTest:On,activeTexture:Ke,bindTexture:ut,unbindTexture:O,compressedTexImage2D:qt,compressedTexImage3D:vt,texImage2D:S,texImage3D:V,pixelStorei:ne,getParameter:le,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:ke,texStorage3D:C,texSubImage2D:wt,texSubImage3D:Me,compressedTexSubImage2D:Qt,compressedTexSubImage3D:ze,scissor:fe,viewport:xe,reset:me}}function MT(t,e,n,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return f?new OffscreenCanvas(C,S):Mo("canvas")}function v(C,S,V){let le=1;const ne=ke(C);if((ne.width>V||ne.height>V)&&(le=V/Math.max(ne.width,ne.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const fe=Math.floor(le*ne.width),xe=Math.floor(le*ne.height);d===void 0&&(d=m(fe,xe));const j=S?m(fe,xe):d;return j.width=fe,j.height=xe,j.getContext("2d").drawImage(C,0,0,fe,xe),Ne("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+xe+")."),j}else return"data"in C&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function T(C){return C.generateMipmaps}function M(C){t.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function R(C,S,V,le,ne,fe=!1){if(C!==null){if(t[C]!==void 0)return t[C];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;le&&(xe=e.get("EXT_texture_norm16"),xe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===t.RED&&(V===t.FLOAT&&(j=t.R32F),V===t.HALF_FLOAT&&(j=t.R16F),V===t.UNSIGNED_BYTE&&(j=t.R8),V===t.UNSIGNED_SHORT&&xe&&(j=xe.R16_EXT),V===t.SHORT&&xe&&(j=xe.R16_SNORM_EXT)),S===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(j=t.R8UI),V===t.UNSIGNED_SHORT&&(j=t.R16UI),V===t.UNSIGNED_INT&&(j=t.R32UI),V===t.BYTE&&(j=t.R8I),V===t.SHORT&&(j=t.R16I),V===t.INT&&(j=t.R32I)),S===t.RG&&(V===t.FLOAT&&(j=t.RG32F),V===t.HALF_FLOAT&&(j=t.RG16F),V===t.UNSIGNED_BYTE&&(j=t.RG8),V===t.UNSIGNED_SHORT&&xe&&(j=xe.RG16_EXT),V===t.SHORT&&xe&&(j=xe.RG16_SNORM_EXT)),S===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(j=t.RG8UI),V===t.UNSIGNED_SHORT&&(j=t.RG16UI),V===t.UNSIGNED_INT&&(j=t.RG32UI),V===t.BYTE&&(j=t.RG8I),V===t.SHORT&&(j=t.RG16I),V===t.INT&&(j=t.RG32I)),S===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(j=t.RGB8UI),V===t.UNSIGNED_SHORT&&(j=t.RGB16UI),V===t.UNSIGNED_INT&&(j=t.RGB32UI),V===t.BYTE&&(j=t.RGB8I),V===t.SHORT&&(j=t.RGB16I),V===t.INT&&(j=t.RGB32I)),S===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(j=t.RGBA8UI),V===t.UNSIGNED_SHORT&&(j=t.RGBA16UI),V===t.UNSIGNED_INT&&(j=t.RGBA32UI),V===t.BYTE&&(j=t.RGBA8I),V===t.SHORT&&(j=t.RGBA16I),V===t.INT&&(j=t.RGBA32I)),S===t.RGB&&(V===t.UNSIGNED_SHORT&&xe&&(j=xe.RGB16_EXT),V===t.SHORT&&xe&&(j=xe.RGB16_SNORM_EXT),V===t.UNSIGNED_INT_5_9_9_9_REV&&(j=t.RGB9_E5),V===t.UNSIGNED_INT_10F_11F_11F_REV&&(j=t.R11F_G11F_B10F)),S===t.RGBA){const Q=fe?nc:it.getTransfer(ne);V===t.FLOAT&&(j=t.RGBA32F),V===t.HALF_FLOAT&&(j=t.RGBA16F),V===t.UNSIGNED_BYTE&&(j=Q===yt?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT&&xe&&(j=xe.RGBA16_EXT),V===t.SHORT&&xe&&(j=xe.RGBA16_SNORM_EXT),V===t.UNSIGNED_SHORT_4_4_4_4&&(j=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(j=t.RGB5_A1)}return(j===t.R16F||j===t.R32F||j===t.RG16F||j===t.RG32F||j===t.RGBA16F||j===t.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,S){let V;return C?S===null||S===Wi||S===la?V=t.DEPTH24_STENCIL8:S===si?V=t.DEPTH32F_STENCIL8:S===go&&(V=t.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===la?V=t.DEPTH_COMPONENT24:S===si?V=t.DEPTH_COMPONENT32F:S===go&&(V=t.DEPTH_COMPONENT16),V}function b(C,S){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function L(C){const S=new WeakRef(C);i.get(C).__ref=S,g.add(S),_.register(C,S,S)}function y(C){const S=i.get(C).__ref;S!==void 0&&(g.delete(S),_.unregister(S))}function A(C){F(C.target)}function D(C){I(C.target)}function F(C){C.removeEventListener("dispose",A),y(C),k(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function I(C){C.removeEventListener("dispose",D),y(C),ie(C)}function X(){for(const C of g){const S=C.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):F(S))}g.clear(),h.clear()}function k(C){const S=i.get(C);if(S.__webglInit===void 0)return;const V=C.source,le=p.get(V);if(le){const ne=le[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&$(C),Object.keys(le).length===0&&p.delete(V)}i.remove(C)}function $(C){const S=i.get(C);t.deleteTexture(S.__webglTexture);const V=C.source,le=p.get(V);delete le[S.__cacheKey],a.memory.textures--}function ie(C){const S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();const V=C.depthTexture;if(V&&V.renderTarget===C&&F(V),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let fe=0;fe<S.__webglFramebuffer[ne].length;fe++)t.deleteFramebuffer(S.__webglFramebuffer[ne][fe]);else t.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)t.deleteFramebuffer(S.__webglFramebuffer[ne]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const le=C.textures;for(let ne=0,fe=le.length;ne<fe;ne++){const xe=i.get(le[ne]);xe.__webglTexture&&(t.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(le[ne])}i.remove(C)}let G=0;function z(){G=0}function B(){return G}function ce(C){G=C}function ye(){const C=G;return C>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function q(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Z(C,S){const V=i.get(C);if(C.isVideoTexture&&Qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const le=C.image;if(le===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(V,C,S);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+S)}function se(C,S){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Vt(V,C,S);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+S)}function he(C,S){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Vt(V,C,S);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+S)}function oe(C,S){const V=i.get(C);if(C.version>0&&V.__version!==C.version){Sn(V,C,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+S)}const Ie={[gr]:t.REPEAT,[zi]:t.CLAMP_TO_EDGE,[jl]:t.MIRRORED_REPEAT},Qe={[en]:t.NEAREST,[vg]:t.NEAREST_MIPMAP_NEAREST,[Wa]:t.NEAREST_MIPMAP_LINEAR,[hn]:t.LINEAR,[Fl]:t.LINEAR_MIPMAP_NEAREST,[pi]:t.LINEAR_MIPMAP_LINEAR},Pe={[Qv]:t.NEVER,[Cg]:t.ALWAYS,[eM]:t.LESS,[wg]:t.LEQUAL,[tM]:t.EQUAL,[Rg]:t.GEQUAL,[nM]:t.GREATER,[iM]:t.NOTEQUAL};function nt(C,S){if(S.type===si&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===hn||S.magFilter===Fl||S.magFilter===Wa||S.magFilter===pi||S.minFilter===hn||S.minFilter===Fl||S.minFilter===Wa||S.minFilter===pi)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,Ie[S.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,Ie[S.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,Ie[S.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Qe[S.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Qe[S.minFilter]),S.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==Wa&&S.minFilter!==pi||S.type===si&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function et(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A),L(S));const le=S.source;let ne=p.get(le);ne===void 0&&(ne={},p.set(le,ne));const fe=q(S);if(fe!==C.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[fe].usedTimes++;const xe=ne[C.__cacheKey];xe!==void 0&&(ne[C.__cacheKey].usedTimes--,xe.usedTimes===0&&$(S)),C.__cacheKey=fe,C.__webglTexture=ne[fe].texture}return V}function Xe(C,S,V){return Math.floor(Math.floor(C/V)/S)}function zt(C,S,V,le){const fe=C.updateRanges;if(fe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,V,le,S.data);else{fe.sort((N,ee)=>N.start-ee.start);let xe=0;for(let N=1;N<fe.length;N++){const ee=fe[xe],J=fe[N],ge=ee.start+ee.count,de=Xe(J.start,S.width,4),pe=Xe(ee.start,S.width,4);J.start<=ge+1&&de===pe&&Xe(J.start+J.count-1,S.width,4)===de?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++xe,fe[xe]=J)}fe.length=xe+1;const j=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),me=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let N=0,ee=fe.length;N<ee;N++){const J=fe[N],ge=Math.floor(J.start/4),de=Math.ceil(J.count/4),pe=ge%S.width,De=Math.floor(ge/S.width),Ze=de,ue=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,pe),n.pixelStorei(t.UNPACK_SKIP_ROWS,De),n.texSubImage2D(t.TEXTURE_2D,0,pe,De,Ze,ue,V,le,S.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,j),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,me)}}function Vt(C,S,V){let le=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(le=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(le=t.TEXTURE_3D);const ne=et(C,S),fe=S.source;n.bindTexture(le,C.__webglTexture,t.TEXTURE0+V);const xe=i.get(fe);if(fe.version!==xe.__version||ne===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ue=it.getPrimaries(it.workingColorSpace),Ue=S.colorSpace===Bs?null:it.getPrimaries(S.colorSpace),$e=S.colorSpace===Bs||ue===Ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=v(S.image,!1,s.maxTextureSize);Q=ze(S,Q);const me=r.convert(S.format,S.colorSpace),N=r.convert(S.type);let ee=R(S.internalFormat,me,N,S.normalized,S.colorSpace,S.isVideoTexture);nt(le,S);let J;const ge=S.mipmaps,de=S.isVideoTexture!==!0,pe=xe.__version===void 0||ne===!0,De=fe.dataReady,Ze=b(S,Q);if(S.isDepthTexture)ee=x(S.format===Hs,S.type),pe&&(de?n.texStorage2D(t.TEXTURE_2D,1,ee,Q.width,Q.height):n.texImage2D(t.TEXTURE_2D,0,ee,Q.width,Q.height,0,me,N,null));else if(S.isDataTexture)if(ge.length>0){de&&pe&&n.texStorage2D(t.TEXTURE_2D,Ze,ee,ge[0].width,ge[0].height);for(let ue=0,Ue=ge.length;ue<Ue;ue++)J=ge[ue],de?De&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,J.width,J.height,me,N,J.data):n.texImage2D(t.TEXTURE_2D,ue,ee,J.width,J.height,0,me,N,J.data);S.generateMipmaps=!1}else de?(pe&&n.texStorage2D(t.TEXTURE_2D,Ze,ee,Q.width,Q.height),De&&zt(S,Q,me,N)):n.texImage2D(t.TEXTURE_2D,0,ee,Q.width,Q.height,0,me,N,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){de&&pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ze,ee,ge[0].width,ge[0].height,Q.depth);for(let ue=0,Ue=ge.length;ue<Ue;ue++)if(J=ge[ue],S.format!==mi)if(me!==null)if(de){if(De)if(S.layerUpdates.size>0){const $e=zp(J.width,J.height,S.format,S.type);for(const be of S.layerUpdates){const Mt=J.data.subarray(be*$e/J.data.BYTES_PER_ELEMENT,(be+1)*$e/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,be,J.width,J.height,1,me,Mt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,Q.depth,me,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,ee,J.width,J.height,Q.depth,0,J.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?De&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,Q.depth,me,N,J.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,ee,J.width,J.height,Q.depth,0,me,N,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{de&&pe&&n.texStorage2D(t.TEXTURE_2D,Ze,ee,ge[0].width,ge[0].height);for(let ue=0,Ue=ge.length;ue<Ue;ue++)J=ge[ue],S.format!==mi?me!==null?de?De&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,J.width,J.height,me,J.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,ee,J.width,J.height,0,J.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?De&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,J.width,J.height,me,N,J.data):n.texImage2D(t.TEXTURE_2D,ue,ee,J.width,J.height,0,me,N,J.data)}else if(S.isDataArrayTexture)if(de){if(pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ze,ee,Q.width,Q.height,Q.depth),De)if(S.layerUpdates.size>0){const ue=zp(Q.width,Q.height,S.format,S.type);for(const Ue of S.layerUpdates){const $e=Q.data.subarray(Ue*ue/Q.data.BYTES_PER_ELEMENT,(Ue+1)*ue/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ue,Q.width,Q.height,1,me,N,$e)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,N,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,me,N,Q.data);else if(S.isData3DTexture)de?(pe&&n.texStorage3D(t.TEXTURE_3D,Ze,ee,Q.width,Q.height,Q.depth),De&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,N,Q.data)):n.texImage3D(t.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,me,N,Q.data);else if(S.isFramebufferTexture){if(pe)if(de)n.texStorage2D(t.TEXTURE_2D,Ze,ee,Q.width,Q.height);else{let ue=Q.width,Ue=Q.height;for(let $e=0;$e<Ze;$e++)n.texImage2D(t.TEXTURE_2D,$e,ee,ue,Ue,0,me,N,null),ue>>=1,Ue>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in t){const ue=t.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),Q.parentNode!==ue){ue.appendChild(Q),h.add(S),ue.onpaint=Ue=>{const $e=Ue.changedElements;for(const be of h)$e.includes(be.image)&&(be.needsUpdate=!0)},ue.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Q);else{const $e=t.RGBA,be=t.RGBA,Mt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,$e,be,Mt,Q)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ge.length>0){if(de&&pe){const ue=ke(ge[0]);n.texStorage2D(t.TEXTURE_2D,Ze,ee,ue.width,ue.height)}for(let ue=0,Ue=ge.length;ue<Ue;ue++)J=ge[ue],de?De&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,me,N,J):n.texImage2D(t.TEXTURE_2D,ue,ee,me,N,J);S.generateMipmaps=!1}else if(de){if(pe){const ue=ke(Q);n.texStorage2D(t.TEXTURE_2D,Ze,ee,ue.width,ue.height)}De&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me,N,Q)}else n.texImage2D(t.TEXTURE_2D,0,ee,me,N,Q);T(S)&&S.mipmapsAutoUpdate===!0&&M(le),xe.__version=fe.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Sn(C,S,V){if(S.image.length!==6)return;const le=et(C,S),ne=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+V);const fe=i.get(ne);if(ne.version!==fe.__version||le===!0){n.activeTexture(t.TEXTURE0+V);const xe=it.getPrimaries(it.workingColorSpace),j=S.colorSpace===Bs?null:it.getPrimaries(S.colorSpace),Q=S.colorSpace===Bs||xe===j?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const me=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,ee=[];for(let be=0;be<6;be++)!me&&!N?ee[be]=v(S.image[be],!0,s.maxCubemapSize):ee[be]=N?S.image[be].image:S.image[be],ee[be]=ze(S,ee[be]);const J=ee[0],ge=r.convert(S.format,S.colorSpace),de=r.convert(S.type);let pe=R(S.internalFormat,ge,de,S.normalized,S.colorSpace);const De=S.isVideoTexture!==!0,Ze=fe.__version===void 0||le===!0,ue=ne.dataReady;let Ue=b(S,J);nt(t.TEXTURE_CUBE_MAP,S);let $e;if(S.isDepthTexture){if(pe=x(S.format===Hs,S.type),Ze)if(De)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,pe,J.width,J.height);else for(let be=0;be<6;be++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,J.width,J.height,0,ge,de,null)}else if(me){De&&Ze&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,pe,J.width,J.height);for(let be=0;be<6;be++){$e=ee[be].mipmaps;for(let Mt=0;Mt<$e.length;Mt++){const on=$e[Mt];S.format!==mi?ge!==null?De?ue&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,on.width,on.height,ge,on.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,pe,on.width,on.height,0,on.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,on.width,on.height,ge,de,on.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,pe,on.width,on.height,0,ge,de,on.data)}}}else{if($e=S.mipmaps,De&&Ze){$e.length>0&&Ue++;const be=ke(ee[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,pe,be.width,be.height)}for(let be=0;be<6;be++)if(N){De?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ee[be].width,ee[be].height,ge,de,ee[be].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,ee[be].width,ee[be].height,0,ge,de,ee[be].data);for(let Mt=0;Mt<$e.length;Mt++){const Es=$e[Mt].image[be].image;De?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,Es.width,Es.height,ge,de,Es.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,pe,Es.width,Es.height,0,ge,de,Es.data)}}else{De?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ge,de,ee[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,ge,de,ee[be]);for(let Mt=0;Mt<$e.length;Mt++){const on=$e[Mt];De?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,ge,de,on.image[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,pe,ge,de,on.image[be])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),fe.__version=ne.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Lt(C,S,V,le,ne,fe){const xe=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=R(V.internalFormat,xe,j,V.normalized,V.colorSpace),me=i.get(S),N=i.get(V);if(N.__renderTarget=S,!me.__hasExternalTextures){const ee=Math.max(1,S.width>>fe),J=Math.max(1,S.height>>fe);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,fe,Q,ee,J,S.depth,0,xe,j,null):n.texImage2D(ne,fe,Q,ee,J,0,xe,j,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),Me(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,ne,N.__webglTexture,0,wt(S)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,le,ne,N.__webglTexture,fe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function pn(C,S,V){if(t.bindRenderbuffer(t.RENDERBUFFER,C),S.depthBuffer){const le=S.depthTexture,ne=le&&le.isDepthTexture?le.type:null,fe=x(S.stencilBuffer,ne),xe=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Me(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,wt(S),fe,S.width,S.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,wt(S),fe,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,fe,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,xe,t.RENDERBUFFER,C)}else{const le=S.textures;for(let ne=0;ne<le.length;ne++){const fe=le[ne],xe=r.convert(fe.format,fe.colorSpace),j=r.convert(fe.type),Q=R(fe.internalFormat,xe,j,fe.normalized,fe.colorSpace);Me(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,wt(S),Q,S.width,S.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,wt(S),Q,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,Q,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Xt(C,S,V){const le=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(S.depthTexture);ne.__renderTarget=S;const fe=le?S.depthTexture.image[0]:S.depthTexture.image;(!ne.__webglTexture||fe.width!==S.width||fe.height!==S.height)&&(fe.width=S.width,fe.height=S.height,S.depthTexture.needsUpdate=!0),le?oe(S.depthTexture,0):Z(S.depthTexture,0);const xe=ne.__webglTexture,j=wt(S),Q=le?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,me=S.depthTexture.format===Hs?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(S.depthTexture.format===qs)Me(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,Q,xe,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,me,Q,xe,0);else if(S.depthTexture.format===Hs)Me(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,Q,xe,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,me,Q,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(C){const S=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const le=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),le){const ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,le.removeEventListener("dispose",ne)};le.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=le}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let le=0;le<6;le++)Xt(S.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?Xt(S.__webglFramebuffer[0],C,0):Xt(S.__webglFramebuffer,C,0);else if(V){S.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[le]),S.__webglDepthbuffer[le]===void 0)S.__webglDepthbuffer[le]=t.createRenderbuffer(),pn(S.__webglDepthbuffer[le],C,!1);else{const ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer[le];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,fe)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),pn(S.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ke(C,S,V){const le=i.get(C);S!==void 0&&Lt(le.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&On(C)}function ut(C){const S=C.texture,V=i.get(C),le=i.get(S);C.addEventListener("dispose",D),L(C);const ne=C.textures,fe=C.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(xe||(le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture()),le.__version=S.version,a.memory.textures++),fe){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<S.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=t.createFramebuffer()}else V.__webglFramebuffer[j]=t.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)V.__webglFramebuffer[j]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(xe)for(let j=0,Q=ne.length;j<Q;j++){const me=i.get(ne[j]);me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture(),a.memory.textures++)}if(C.samples>0&&Me(C)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){const Q=ne[j];V.__webglColorRenderbuffer[j]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[j]);const me=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),ee=R(Q.internalFormat,me,N,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=wt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,ee,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.RENDERBUFFER,V.__webglColorRenderbuffer[j])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),pn(V.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){n.bindTexture(t.TEXTURE_CUBE_MAP,le.__webglTexture),nt(t.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Lt(V.__webglFramebuffer[j][Q],C,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Lt(V.__webglFramebuffer[j],C,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(S)?M(t.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}else if(xe){for(let j=0,Q=ne.length;j<Q;j++){const me=ne[j],N=i.get(me);let ee=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,N.__webglTexture),nt(ee,me),Lt(V.__webglFramebuffer,C,me,t.COLOR_ATTACHMENT0+j,ee,0),T(me)&&M(ee)}n.unbindTexture()}else{let j=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(j,le.__webglTexture),nt(j,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Lt(V.__webglFramebuffer[Q],C,S,t.COLOR_ATTACHMENT0,j,Q);else Lt(V.__webglFramebuffer,C,S,t.COLOR_ATTACHMENT0,j,0);T(S)?M(j):S.mipmaps.length>0&&t.texParameteri(j,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&On(C)}function O(C){const S=C.textures;for(let V=0,le=S.length;V<le;V++){const ne=S[V];if(T(ne)&&ne.mipmapsAutoUpdate===!0){const fe=w(C),xe=i.get(ne).__webglTexture;n.bindTexture(fe,xe),M(fe),n.unbindTexture()}}}const qt=[];function vt(C){if(C.samples>0){if(Me(C)===!1){const S=C.textures,V=C.width,le=C.height;let ne=t.COLOR_BUFFER_BIT;const fe=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=i.get(C),j=S.length>1;if(j)for(let me=0;me<S.length;me++)n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<S.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),j){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const N=i.get(S[me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,V,le,0,0,V,le,ne,t.NEAREST),l===!0&&(qt.length=0,qt.push(t.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&qt.push(fe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,qt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),j)for(let me=0;me<S.length;me++){n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const N=i.get(S[me]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const S=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function wt(C){return Math.min(s.maxSamples,C.samples)}function Me(C){const S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qt(C){const S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function ze(C,S){const V=C.colorSpace,le=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Zn&&V!==Bs&&(it.getTransfer(V)===yt?(le!==mi||ne!==Yn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",V)),S}function ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ye,this.resetTextureUnits=z,this.getTextureUnits=B,this.setTextureUnits=ce,this.setTexture2D=Z,this.setTexture2DArray=se,this.setTexture3D=he,this.setTextureCube=oe,this.rebindTextures=Ke,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Me,this.dispose=X}function yT(t,e){function n(i,s=Bs){let r;const a=it.getTransfer(s);if(i===Yn)return t.UNSIGNED_BYTE;if(i===ad)return t.UNSIGNED_SHORT_4_4_4_4;if(i===od)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Sg)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===bg)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mg)return t.BYTE;if(i===yg)return t.SHORT;if(i===go)return t.UNSIGNED_SHORT;if(i===rd)return t.INT;if(i===Wi)return t.UNSIGNED_INT;if(i===si)return t.FLOAT;if(i===Xi)return t.HALF_FLOAT;if(i===Eg)return t.ALPHA;if(i===Tg)return t.RGB;if(i===mi)return t.RGBA;if(i===qs)return t.DEPTH_COMPONENT;if(i===Hs)return t.DEPTH_STENCIL;if(i===ld)return t.RED;if(i===cd)return t.RED_INTEGER;if(i===_r)return t.RG;if(i===ud)return t.RG_INTEGER;if(i===hd)return t.RGBA_INTEGER;if(i===Ol||i===zl||i===Bl||i===kl)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$u||i===qu||i===Yu||i===Ku)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ku)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zu||i===Ju||i===ju||i===Qu||i===eh||i===Ql||i===th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zu||i===Ju)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ju)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qu)return r.COMPRESSED_R11_EAC;if(i===eh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ql)return r.COMPRESSED_RG11_EAC;if(i===th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===uh||i===hh||i===dh||i===fh||i===ph||i===mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gh||i===_h||i===xh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gh)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===Mh||i===ec||i===yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===la?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const ST=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bT=`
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

}`;class ET{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Xg(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Jn({vertexShader:ST,fragmentShader:bT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ye(new xs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TT extends yr{constructor(e,n){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",f=new ET,m={},v=n.getContextAttributes();let T=null,M=null;const w=[],R=[],x=new je;let b=null,L=null;const y=new Bn;y.viewport=new Et;const A=new Bn;A.viewport=new Et;const D=[y,A],F=new Ry;let I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=w[q];return Z===void 0&&(Z=new Xc,w[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=w[q];return Z===void 0&&(Z=new Xc,w[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=w[q];return Z===void 0&&(Z=new Xc,w[q]=Z),Z.getHandSpace()};function k(q){const Z=R.indexOf(q.inputSource);if(Z===-1)return;const se=w[Z];se!==void 0&&(se.update(q.inputSource,q.frame,c||a),se.dispatchEvent({type:q.type,data:q.inputSource}))}function $(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ie);for(let q=0;q<w.length;q++){const Z=R[q];Z!==null&&(R[q]=null,w[q].disconnect(Z))}I=null,X=null,f.reset();for(const q in m)delete m[q];if(e.setRenderTarget(T),p=null,d=null,h=null,s=null,M=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),L!==null){const q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,n)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,he=null,oe=null;v.depth&&(oe=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,se=v.stencil?Hs:qs,he=v.stencil?la:Wi);const Ie={colorFormat:n.RGBA8,depthFormat:oe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Hi(d.textureWidth,d.textureHeight,{format:mi,type:Yn,depthTexture:new ua(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Hi(p.framebufferWidth,p.framebufferHeight,{format:mi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ie(q){for(let Z=0;Z<q.removed.length;Z++){const se=q.removed[Z],he=R.indexOf(se);he>=0&&(R[he]=null,w[he].disconnect(se))}for(let Z=0;Z<q.added.length;Z++){const se=q.added[Z];let he=R.indexOf(se);if(he===-1){for(let Ie=0;Ie<w.length;Ie++)if(Ie>=R.length){R.push(se),he=Ie;break}else if(R[Ie]===null){R[Ie]=se,he=Ie;break}if(he===-1)break}const oe=w[he];oe&&oe.connect(se)}}function G(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,se=q.far;f.texture!==null&&(f.depthNear>0&&(Z=f.depthNear),f.depthFar>0&&(se=f.depthFar)),F.near=A.near=y.near=Z,F.far=A.far=y.far=se,(I!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,X=F.far),F.layers.mask=q.layers.mask|6,y.layers.mask=F.layers.mask&-5,A.layers.mask=F.layers.mask&-3;const he=q.parent,oe=F.cameras;G(F,he);for(let Ie=0;Ie<oe.length;Ie++)G(oe[Ie],he);F.projectionMatrix.copy(y.projectionMatrix),F.projectionMatrixInverse.copy(y.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),z(q,F,he)};function z(q,Z,se){se===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(se.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ca*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(q){return m[q]};let B=null;function ce(q,Z){if(u=Z.getViewerPose(c||a),g=Z,u!==null){const se=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let he=!1;se.length!==F.cameras.length&&(F.cameras.length=0,he=!0);for(let Pe=0;Pe<se.length;Pe++){const nt=se[Pe];let et=null;if(p!==null)et=p.getViewport(nt);else{const zt=h.getViewSubImage(d,nt);et=zt.viewport,Pe===0&&(e.setRenderTargetTextures(M,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(M))}let Xe=D[Pe];Xe===void 0&&(Xe=new Bn,Xe.layers.enable(Pe),Xe.viewport=new Et,D[Pe]=Xe),Xe.matrix.fromArray(nt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(nt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(et.x,et.y,et.width,et.height),Pe===0&&(F.matrix.copy(Xe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),he===!0&&F.cameras.push(Xe)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Pe=h.getDepthInformation(se[0]);Pe&&Pe.isValid&&Pe.texture&&f.init(Pe,s.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Pe=0;Pe<se.length;Pe++){const nt=se[Pe].camera;if(nt){let et=m[nt];et||(et=new Xg,m[nt]=et);const Xe=h.getCameraImage(nt);et.sourceTexture=Xe}}}}for(let se=0;se<w.length;se++){const he=R[se],oe=w[se];he!==null&&oe!==void 0&&oe.update(he,Z,c||a)}B&&B(q,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const ye=new jg;ye.setAnimationLoop(ce),this.setAnimationLoop=function(q){B=q},this.dispose=function(){}}}const AT=new Ge,l_=new He;l_.set(-1,0,0,0,1,0,0,0,1);function wT(t,e){function n(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,$g(t)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),h(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,T):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,n(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,n(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ln&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,n(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ln&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,n(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,n(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const v=e.get(m),T=v.envMap,M=v.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(AT.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(l_),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,n(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,T){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=T*.5,m.map&&(f.map.value=m.map,n(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,n(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RT(t,e,n,i){let s={},r={};function a(v,T){const M=T.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,T){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",f));const w=T.program;i.updateUBOMapping(v,w);const R=e.render.frame;r[v.id]!==R&&(c(v),r[v.id]=R)}function l(v){const T=t.createBuffer(),M=v.__size,w=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,M,w),t.bindBuffer(t.UNIFORM_BUFFER,null),T}function c(v){const T=s[v.id],M=v.uniforms,w=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let R=0,x=M.length;R<x;R++){const b=M[R];if(Array.isArray(b))for(let L=0,y=b.length;L<y;L++)u(b[L],R,L,w);else u(b,R,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(v,T,M,w){if(d(v,T,M,w)===!0){const R=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){const y=x[L],A=_(y,!0);h(y,v.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,R,v.__data)}}function h(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function d(v,T,M,w){const R=v.value,x=T+"_"+M;if(Array.isArray(R)){w[x]===void 0&&(w[x]=[]);const b=w[x];let L=!1;for(let y=0;y<R.length;y++)p(R[y],b,y)===!0&&(L=!0);return L}return p(R,w,x)}function p(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{const w=T[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){const T=v.uniforms;let M=0;const w=16;for(let x=0,b=T.length;x<b;x++){const L=Array.isArray(T[x])?T[x]:[T[x]];for(let y=0,A=L.length;y<A;y++){const D=L[y],F=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(T[x])||Array.isArray(D.value);let X=M;for(let $=0,ie=F.length;$<ie;$++){const G=F[$],z=_(G,I),B=M%w,ce=B%z.boundary,ye=B+ce;M+=ce,ye!==0&&w-ye<z.storage&&(M+=w-ye),$===0&&(X=M),M+=z.storage}const k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((M-X)/Float32Array.BYTES_PER_ELEMENT),D.__offset=X}}const R=M%w;return R>0&&(M+=w-R),v.__size=M,v.__cache={},this}function _(v,T){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(v){const T=v.target;T.removeEventListener("dispose",f),t.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const v in s)t.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const CT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function LT(){return Pi===null&&(Pi=new xd(CT,16,16,_r,Xi),Pi.name="DFG_LUT",Pi.minFilter=hn,Pi.magFilter=hn,Pi.wrapS=zi,Pi.wrapT=zi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class PT{constructor(e={}){const{canvas:n=aM(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Yn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=p,f=new Set([hd,ud,cd]),m=new Set([Yn,Wi,go,la,ad,od]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,R=null;const x=[],b=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1,D=null,F=null,I=null,X=null;this._outputColorSpace=Zt;let k=0,$=0,ie=null,G=-1,z=null;const B=new Et,ce=new Et;let ye=null;const q=new Se(0);let Z=0,se=n.width,he=n.height,oe=1,Ie=null,Qe=null;const Pe=new Et(0,0,se,he),nt=new Et(0,0,se,he);let et=!1;const Xe=new So,zt=new Md;let Vt=!1,Sn=!1;const Lt=new Ge,pn=new P,Xt=new Et,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function ut(){return ie===null?oe:1}let O=i;function qt(E,U){return n.getContext(E,U)}let vt,wt,Me,Qt,ze,ke,C,S,V,le,ne,fe,xe,j,Q,me,N,ee,J,ge,de,pe,De;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${id}`),n.addEventListener("webglcontextlost",Ue,!1),n.addEventListener("webglcontextrestored",$e,!1),n.addEventListener("webglcontextcreationerror",be,!1),O===null){const U="webgl2";if(O=qt(U,E),O===null)throw qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(E){throw n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",$e,!1),n.removeEventListener("webglcontextcreationerror",be,!1),Be("WebGLRenderer: "+E.message),E}function Ze(){vt=new Nb(O),vt.init(),de=new yT(O,vt),wt=new bb(O,vt,e,de),Me=new vT(O,vt),wt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),F=O.createFramebuffer(),I=O.createFramebuffer(),X=O.createFramebuffer(),Qt=new Ob(O),ze=new rT,ke=new MT(O,vt,Me,ze,wt,de,Qt),C=new Db(y),S=new By(O),pe=new yb(O,S),V=new Ub(O,S,Qt,pe),le=new Bb(O,V,S,pe,Qt),ee=new zb(O,wt,ke),Q=new Eb(ze),ne=new sT(y,C,vt,wt,pe,Q),fe=new wT(y,ze),xe=new oT,j=new fT(vt),N=new Mb(y,C,Me,le,g,l),me=new xT(y,le,wt),De=new RT(O,Qt,wt,Me),J=new Sb(O,vt,Qt),ge=new Fb(O,vt,Qt),Qt.programs=ne.programs,y.capabilities=wt,y.extensions=vt,y.properties=ze,y.renderLists=xe,y.shadowMap=me,y.state=Me,y.info=Qt}_!==Yn&&(L=new Hb(_,n.width,n.height,o,s,r));const ue=new TT(y,O);this.xr=ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(E){E!==void 0&&(oe=E,this.setSize(se,he,!1))},this.getSize=function(E){return E.set(se,he)},this.setSize=function(E,U,Y=!0){if(ue.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}se=E,he=U,n.width=Math.floor(E*oe),n.height=Math.floor(U*oe),Y===!0&&(n.style.width=E+"px",n.style.height=U+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(se*oe,he*oe).floor()},this.setDrawingBufferSize=function(E,U,Y){se=E,he=U,oe=Y,n.width=Math.floor(E*Y),n.height=Math.floor(U*Y),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(_===Yn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(B)},this.getViewport=function(E){return E.copy(Pe)},this.setViewport=function(E,U,Y,H){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,U,Y,H),Me.viewport(B.copy(Pe).multiplyScalar(ut()).round())},this.getScissor=function(E){return E.copy(nt)},this.setScissor=function(E,U,Y,H){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,U,Y,H),Me.scissor(ce.copy(nt).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(E){Me.setScissorTest(et=E)},this.setOpaqueSort=function(E){Ie=E},this.setTransparentSort=function(E){Qe=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Y=!0){let H=0;if(E){let W=!1;if(ie!==null){const ve=ie.texture.format;W=f.has(ve)}if(W){const ve=ie.texture.type,Ae=m.has(ve),_e=N.getClearColor(),Te=N.getClearAlpha(),Le=_e.r,Ve=_e.g,rt=_e.b;Ae?(v[0]=Le,v[1]=Ve,v[2]=rt,v[3]=Te,O.clearBufferuiv(O.COLOR,0,v)):(T[0]=Le,T[1]=Ve,T[2]=rt,T[3]=Te,O.clearBufferiv(O.COLOR,0,T))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",$e,!1),n.removeEventListener("webglcontextcreationerror",be,!1),N.dispose(),xe.dispose(),j.dispose(),ke.dispose(),ze.dispose(),C.dispose(),le.dispose(),V.dispose(),pe.dispose(),De.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Df),ue.removeEventListener("sessionend",Nf),Zs.stop()};function Ue(E){E.preventDefault(),ic("WebGLRenderer: Context Lost."),A=!0}function $e(){ic("WebGLRenderer: Context Restored."),A=!1;const E=Qt.autoReset,U=me.enabled,Y=me.autoUpdate,H=me.needsUpdate,W=me.type;Ze(),Qt.autoReset=E,me.enabled=U,me.autoUpdate=Y,me.needsUpdate=H,me.type=W}function be(E){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Mt(E){const U=E.target;U.removeEventListener("dispose",Mt),on(U)}function on(E){Es(E),ze.remove(E)}function Es(E){const U=ze.get(E).programs;U!==void 0&&(U.forEach(function(Y){ne.releaseProgram(Y)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Y,H,W,ve){U===null&&(U=On);const Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=vv(E,U,Y,H,W);Me.setMaterial(H,Ae);let Te=Y.index,Le=1;if(H.wireframe===!0){if(Te=V.getWireframeAttribute(Y),Te===void 0)return;Le=2}const Ve=Y.drawRange,rt=Y.attributes.position;let we=Ve.start*Le,at=(Ve.start+Ve.count)*Le;ve!==null&&(we=Math.max(we,ve.start*Le),at=Math.min(at,(ve.start+ve.count)*Le)),Te!==null?(we=Math.max(we,0),at=Math.min(at,Te.count)):rt!=null&&(we=Math.max(we,0),at=Math.min(at,rt.count));const Yt=at-we;if(Yt<0||Yt===1/0)return;pe.setup(W,H,_e,Y,Te);let Pt,Rt=J;if(Te!==null&&(Pt=S.get(Te),Rt=ge,Rt.setIndex(Pt)),W.isMesh)H.wireframe===!0?(Me.setLineWidth(H.wireframeLinewidth*ut()),Rt.setMode(O.LINES)):Rt.setMode(O.TRIANGLES);else if(W.isLine){let bn=H.linewidth;bn===void 0&&(bn=1),Me.setLineWidth(bn*ut()),W.isLineSegments?Rt.setMode(O.LINES):W.isLineLoop?Rt.setMode(O.LINE_LOOP):Rt.setMode(O.LINE_STRIP)}else W.isPoints?Rt.setMode(O.POINTS):W.isSprite&&Rt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const bn=W._multiDrawStarts,Re=W._multiDrawCounts,Pn=W._multiDrawCount,pt=Te?S.get(Te).bytesPerElement:1,Js=ze.get(H).currentProgram.getUniforms();for(let En=0;En<Pn;En++)Js.setValue(O,"_gl_DrawID",En),Rt.render(bn[En]/pt,Re[En])}else if(W.isInstancedMesh)Rt.renderInstances(we,Yt,W.count);else if(Y.isInstancedBufferGeometry){const bn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Re=Math.min(Y.instanceCount,bn);Rt.renderInstances(we,Yt,Re)}else Rt.render(we,Yt)};function If(E,U,Y,H){D!==null&&E.isNodeMaterial&&D.setObject(H,E),Vt===!0&&Q.setState(E,Y,!1),E.transparent===!0&&E.side===ii&&E.forceSinglePass===!1?(E.side=Ln,E.needsUpdate=!0,Ea(E,U,H),E.side=$s,E.needsUpdate=!0,Ea(E,U,H),E.side=ii):Ea(E,U,H)}this.compile=function(E,U,Y=null){Y===null&&(Y=E),D!==null&&D.renderStart(E,U,Y),R=j.get(Y),R.init(U),b.push(R),Y.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(R.pushLight(W),W.castShadow&&R.pushShadow(W))}),E!==Y&&E.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(R.pushLight(W),W.castShadow&&R.pushShadow(W))}),R.setupLights(),D!==null&&D.updateLights(R.state.lightsArray),Sn=this.localClippingEnabled,Vt=Q.init(this.clippingPlanes,Sn),Vt===!0&&Q.setGlobalState(this.clippingPlanes,U),D!==null&&me.render(R.state.shadowsArray,Y,U);const H=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ve=W.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){const _e=ve[Ae];If(_e,Y,U,W),H.add(_e)}else If(ve,Y,U,W),H.add(ve)}),R=b.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(E,U,Y=null){const H=this.compile(E,U,Y);return new Promise(W=>{function ve(){if(H.forEach(function(Ae){const Te=ze.get(Ae).currentProgram;(Te===void 0||Te.isReady())&&H.delete(Ae)}),H.size===0){W(E);return}setTimeout(ve,10)}vt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Nc=null;function _v(E){Nc&&Nc(E)}function Df(){Zs.stop()}function Nf(){Zs.start()}const Zs=new jg;Zs.setAnimationLoop(_v),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(E){Nc=E,ue.setAnimationLoop(E),E===null?Zs.stop():Zs.start()},ue.addEventListener("sessionstart",Df),ue.addEventListener("sessionend",Nf),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(E,U);const Y=ue.enabled===!0&&ue.isPresenting===!0,H=L!==null&&(ie===null||Y)&&L.begin(y,ie);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,U,ie),R=j.get(E,b.length),R.init(U),R.state.textureUnits=ke.getTextureUnits(),b.push(R),Lt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?zt.setFromArrayCamera(U):Xe.setFromProjectionMatrix(Lt,gi,U.reversedDepth),Sn=this.localClippingEnabled,Vt=Q.init(this.clippingPlanes,Sn),w=xe.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Ae=y.xr.getDepthSensingMesh();Ae!==null&&Uc(Ae,U,-1/0,y.sortObjects)}Uc(E,U,0,y.sortObjects),w.finish(),D!==null&&D.updateLights(R.state.lightsArray),y.sortObjects===!0&&w.sort(Ie,Qe),Ke=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ke&&N.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&Q.beginShadows();const W=R.state.shadowsArray;if(me.render(W,E,U),Vt===!0&&Q.endShadows(),(H&&L.hasRenderPass())===!1){const Ae=w.opaque,_e=w.transmissive;if(R.setupLights(),U.isArrayCamera){const Te=U.cameras;if(_e.length>0)for(let Le=0,Ve=Te.length;Le<Ve;Le++){const rt=Te[Le];Ff(Ae,_e,E,rt)}Ke&&N.render(E);for(let Le=0,Ve=Te.length;Le<Ve;Le++){const rt=Te[Le];Uf(w,E,rt,rt.viewport)}}else _e.length>0&&Ff(Ae,_e,E,U),Ke&&N.render(E),Uf(w,E,U)}ie!==null&&$===0&&(ke.updateMultisampleRenderTarget(ie),ke.updateRenderTargetMipmap(ie)),H&&L.end(y),E.isScene===!0&&E.onAfterRender(y,E,U),pe.resetDefaultState(),G=-1,z=null,b.pop(),b.length>0?(R=b[b.length-1],ke.setTextureUnits(R.state.textureUnits),Vt===!0&&Q.setGlobalState(y.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,D!==null&&D.renderEnd()};function Uc(E,U,Y,H){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)R.pushLight(E),E.castShadow&&R.pushShadow(E);else if(E.isSprite){const Ae=U.isArrayCamera?zt:Xe;if(!E.frustumCulled||E.intersectsFrustum(Ae)){H&&Xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Lt);const _e=le.update(E),Te=E.material;Te.visible&&w.push(E,_e,Te,Y,Xt.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){const Ae=U.isArrayCamera?zt:Xe;if(!E.frustumCulled||E.intersectsFrustum(Ae)){const _e=le.update(E),Te=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Xt.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Xt.copy(_e.boundingSphere.center)),Xt.applyMatrix4(E.matrixWorld).applyMatrix4(Lt)),Array.isArray(Te)){const Le=_e.groups;for(let Ve=0,rt=Le.length;Ve<rt;Ve++){const we=Le[Ve],at=Te[we.materialIndex];at&&at.visible&&w.push(E,_e,at,Y,Xt.z,we,U)}}else Te.visible&&w.push(E,_e,Te,Y,Xt.z,null,U)}}}const ve=E.children;for(let Ae=0,_e=ve.length;Ae<_e;Ae++)Uc(ve[Ae],U,Y,H)}function Uf(E,U,Y,H){const{opaque:W,transmissive:ve,transparent:Ae}=E;R.setupLightsView(Y),Vt===!0&&Q.setGlobalState(y.clippingPlanes,Y),H&&Me.viewport(B.copy(H)),W.length>0&&Ko(W,U,Y),ve.length>0&&Ko(ve,U,Y),Ae.length>0&&Ko(Ae,U,Y),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ff(E,U,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[H.id]===void 0){const we=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[H.id]=new Hi(1,1,{generateMipmaps:!0,type:we?Xi:Yn,minFilter:pi,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const ve=R.state.transmissionRenderTarget[H.id],Ae=H.viewport||B;ve.setSize(Ae.z*y.transmissionResolutionScale,Ae.w*y.transmissionResolutionScale);const _e=y.getRenderTarget(),Te=y.getActiveCubeFace(),Le=y.getActiveMipmapLevel();y.setRenderTarget(ve),y.getClearColor(q),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),Ke&&N.render(Y);const Ve=y.toneMapping;y.toneMapping=gs;const rt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),R.setupLightsView(H),Vt===!0&&Q.setGlobalState(y.clippingPlanes,H),Ko(E,Y,H),ke.updateMultisampleRenderTarget(ve),ke.updateRenderTargetMipmap(ve),vt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let at=0,Yt=U.length;at<Yt;at++){const Pt=U[at],{object:Rt,geometry:bn,material:Re,group:Pn}=Pt;if(Re.side===ii&&Rt.layers.test(H.layers)){const pt=Re.side;Re.side=Ln,Re.needsUpdate=!0,Of(Rt,Y,H,bn,Re,Pn),Re.side=pt,Re.needsUpdate=!0,we=!0}}we===!0&&(ke.updateMultisampleRenderTarget(ve),ke.updateRenderTargetMipmap(ve))}y.setRenderTarget(_e,Te,Le),y.setClearColor(q,Z),rt!==void 0&&(H.viewport=rt),y.toneMapping=Ve}function Ko(E,U,Y){const H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,ve=E.length;W<ve;W++){const Ae=E[W],{object:_e,geometry:Te,group:Le}=Ae;let Ve=Ae.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),_e.layers.test(Y.layers)&&Of(_e,U,Y,Te,Ve,Le)}}function Of(E,U,Y,H,W,ve){D!==null&&W.isNodeMaterial&&D.setObject(E,W),E.onBeforeRender(y,U,Y,H,W,ve),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(y,U,Y,H,E,ve),W.transparent===!0&&W.side===ii&&W.forceSinglePass===!1?(W.side=Ln,W.needsUpdate=!0,y.renderBufferDirect(Y,U,H,W,E,ve),W.side=$s,W.needsUpdate=!0,y.renderBufferDirect(Y,U,H,W,E,ve),W.side=ii):y.renderBufferDirect(Y,U,H,W,E,ve),E.onAfterRender(y,U,Y,H,W,ve)}function zf(E){let U=0;for(const Y of E)Y.texture!==null&&U++;return U}function Ea(E,U,Y){U.isScene!==!0&&(U=On);const H=ze.get(E),W=R.state.lights,ve=R.state.shadowsArray,Ae=W.state.version,_e=ne.getParameters(E,W.state,ve,U,Y,R.state.lightProbeGridArray),Te=ne.getProgramCacheKey(_e);let Le=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const Ve=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=C.get(E.envMap||H.environment,Ve),H.envMapRotation=H.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Le===void 0&&(E.addEventListener("dispose",Mt),Le=new Map,H.programs=Le,H.programVariants=new Map);let rt=Le.get(Te);if(rt!==void 0){if(H.currentProgram===rt&&H.lightsStateVersion===Ae)return kf(E,_e),rt}else _e.uniforms=ne.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,Y,_e),E.onBeforeCompile(_e,y),rt=ne.acquireProgram(_e,Te),Le.set(Te,rt),H.uniforms=_e.uniforms;const we=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=Q.uniform),kf(E,_e),H.needsLights=yv(E),H.lightsStateVersion=Ae,H.needsLights&&(we.ambientLightColor.value=W.state.ambient,we.lightProbe.value=W.state.probe,we.sunLights.value=W.state.sun,we.sunLightShadows.value=W.state.sunShadow,we.directionalLights.value=W.state.directional,we.directionalLightShadows.value=W.state.directionalShadow,we.spotLights.value=W.state.spot,we.spotLightShadows.value=W.state.spotShadow,we.rectAreaLights.value=W.state.rectArea,we.ltc_1.value=W.state.rectAreaLTC1,we.ltc_2.value=W.state.rectAreaLTC2,we.pointLights.value=W.state.point,we.pointLightShadows.value=W.state.pointShadow,we.hemisphereLights.value=W.state.hemi,we.sunShadowMatrix.value=W.state.sunShadowMatrix,we.sunShadowCascade.value=W.state.sunShadowCascade,we.directionalShadowMatrix.value=W.state.directionalShadowMatrix,we.spotLightMatrix.value=W.state.spotLightMatrix,we.spotLightMap.value=W.state.spotLightMap,we.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=zf(R.state.lightProbeGridArray),H.currentProgram=rt,H.uniformsList=null,rt}function xv(E,U,Y,H,W){const ve=ze.get(E),Ae=ve.currentProgram.id+","+H+","+W;let _e=ve.programVariants.get(Ae);return _e===void 0?(_e=Ea(E,U,Y),ve.programVariants.set(Ae,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=H,ve.toneMapping=W),_e}function Bf(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Gl.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function kf(E,U){const Y=ze.get(E);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function vv(E,U,Y,H,W){U.isScene!==!0&&(U=On),ke.resetTextureUnits();const ve=U.fog,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,_e=ie===null?y.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:it.workingColorSpace,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Le=C.get(H.envMap||Ae,Te),Ve=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,rt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,Yt=!!Y.morphAttributes.color;let Pt=gs;H.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Pt=y.toneMapping);const Rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bn=Rt!==void 0?Rt.length:0,Re=ze.get(H),Pn=R.state.lights;if(Vt===!0&&(Sn===!0||E!==z)){const kt=E===z&&H.id===G;Q.setState(H,E,kt)}let pt=!1,Js=!1;H.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Pn.state.version||W.isBatchedMesh&&Re.batching===!1||!W.isBatchedMesh&&Re.batching===!0||W.isBatchedMesh&&Re.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Re.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Re.instancing===!1||!W.isInstancedMesh&&Re.instancing===!0||W.isSkinnedMesh&&Re.skinning===!1||!W.isSkinnedMesh&&Re.skinning===!0||W.isInstancedMesh&&Re.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Re.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Re.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Re.instancingMorph===!1&&W.morphTexture!==null||Re.envMap!==Le||H.fog===!0&&Re.fog!==ve||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Q.numPlanes||Re.numIntersection!==Q.numIntersection)||Re.vertexAlphas!==Ve||Re.vertexTangents!==rt||Re.morphTargets!==we||Re.morphNormals!==at||Re.morphColors!==Yt||Re.morphTargetsCount!==bn||Re.numLightProbeGrids!==zf(R.state.lightProbeGridArray)?pt=!0:(Re.outputColorSpace!==_e||Re.toneMapping!==Pt)&&(Js=!0):(pt=!0,Re.__version=H.version);let En=Re.currentProgram;(pt===!0||Js===!0)&&(En=Js===!0?xv(H,U,W,_e,Pt):Ea(H,U,W),D&&H.isNodeMaterial&&D.onUpdateProgram(H,En,Re));let Zo=!1,Ts=!1,js=!1;const ht=En.getUniforms(),mn=Re.uniforms;if(Me.useProgram(En.program)&&(Zo=!0,Ts=!0,js=!0),H.id!==G&&(G=H.id,Ts=!0),Zo||z!==E){Me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(O,"projectionMatrix",E.projectionMatrix),ht.setValue(O,"viewMatrix",E.matrixWorldInverse);const ln=ht.map.cameraPosition;ln!==void 0&&ln.setValue(O,pn.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&ht.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,Ts=!0,js=!0)}if(Re.needsLights&&(Pn.state.sunShadowMap.length>0&&ht.setValue(O,"sunShadowMap",Pn.state.sunShadowMap,ke),Pn.state.directionalShadowMap.length>0&&ht.setValue(O,"directionalShadowMap",Pn.state.directionalShadowMap,ke),Pn.state.spotShadowMap.length>0&&ht.setValue(O,"spotShadowMap",Pn.state.spotShadowMap,ke),Pn.state.pointShadowMap.length>0&&ht.setValue(O,"pointShadowMap",Pn.state.pointShadowMap,ke)),W.isSkinnedMesh){ht.setOptional(O,W,"bindMatrix"),ht.setOptional(O,W,"bindMatrixInverse");const kt=W.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ht.setValue(O,"boneTexture",kt.boneTexture,ke))}W.isBatchedMesh&&(ht.setOptional(O,W,"batchingTexture"),ht.setValue(O,"batchingTexture",W._matricesTexture,ke),ht.setOptional(O,W,"batchingIdTexture"),ht.setValue(O,"batchingIdTexture",W._indirectTexture,ke),ht.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ht.setValue(O,"batchingColorTexture",W._colorsTexture,ke));const oi=Y.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ee.update(W,Y,En),(Ts||Re.receiveShadow!==W.receiveShadow)&&(Re.receiveShadow=W.receiveShadow,ht.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(mn.envMapIntensity.value=U.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=LT()),Ts){if(ht.setValue(O,"toneMappingExposure",y.toneMappingExposure),Re.needsLights&&Mv(mn,js),ve&&H.fog===!0&&fe.refreshFogUniforms(mn,ve),fe.refreshMaterialUniforms(mn,H,oe,he,R.state.transmissionRenderTarget[E.id]),Re.needsLights&&Re.numLightProbeGrids>0){const kt=M;let ln=0;for(const Ki of R.state.lightProbeGridArray)Ki.texture!==null&&(kt.textures[ln]=Ki.texture,kt.min[ln]=Ki.boundingBox.min,kt.max[ln]=Ki.boundingBox.max,kt.resolution[ln]=Ki.resolution,ln++);for(const Ki in kt)kt[Ki].length=ln;mn.probesSH.value=kt.textures,mn.probesMin.value=kt.min,mn.probesMax.value=kt.max,mn.probesResolution.value=kt.resolution}Gl.upload(O,Bf(Re),mn,ke)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Gl.upload(O,Bf(Re),mn,ke),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(O,"center",W.center),ht.setValue(O,"modelViewMatrix",W.modelViewMatrix),ht.setValue(O,"normalMatrix",W.normalMatrix),ht.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const kt=H.uniformsGroups;for(let ln=0,Ki=kt.length;ln<Ki;ln++){const Gf=kt[ln];De.update(Gf,En),De.bind(Gf,En)}}return En}function Mv(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function yv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(E,U,Y){const H=ze.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ze.get(E.texture).__webglTexture=U,ze.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const Y=ze.get(E);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Y=0){ie=E,k=U,$=Y;let H=null,W=!1,ve=!1;if(E){const _e=ze.get(E);if(_e.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(O.FRAMEBUFFER,_e.__webglFramebuffer),B.copy(E.viewport),ce.copy(E.scissor),ye=E.scissorTest,Me.viewport(B),Me.scissor(ce),Me.setScissorTest(ye),G=-1;return}else if(_e.__webglFramebuffer===void 0)ke.setupRenderTarget(E);else if(_e.__hasExternalTextures)ke.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ve=E.depthTexture;if(_e.__boundDepthTexture!==Ve){if(Ve!==null&&ze.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(E)}}const Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ve=!0);const Le=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?H=Le[U][Y]:H=Le[U],W=!0):E.samples>0&&ke.useMultisampledRTT(E)===!1?H=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(Le)?H=Le[Y]:H=Le,B.copy(E.viewport),ce.copy(E.scissor),ye=E.scissorTest}else B.copy(Pe).multiplyScalar(oe).floor(),ce.copy(nt).multiplyScalar(oe).floor(),ye=et;if(Y!==0&&(H=F),Me.bindFramebuffer(O.FRAMEBUFFER,H)&&Me.drawBuffers(E,H),Me.viewport(B),Me.scissor(ce),Me.setScissorTest(ye),W){const _e=ze.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,Y)}else if(ve){const _e=U;for(let Te=0;Te<E.textures.length;Te++){const Le=ze.get(E.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Le.__webglTexture,Y,_e)}}else if(E!==null&&Y!==0){const _e=ze.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,Y)}G=-1};function Hf(E){const U=ze.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=wt.textureFormatReadable(E.format),U.__typeReadable=wt.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Y,H,W,ve,Ae,_e=0){if(!(E&&E.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Te=Te[Ae],Array.isArray(Te)&&(Te=Te[0])),Te){Me.bindFramebuffer(O.FRAMEBUFFER,Te);try{const Le=E.textures[_e],Ve=Le.format,rt=Le.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);const we=Hf(Le);if(we.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-H&&Y>=0&&Y<=E.height-W&&O.readPixels(U,Y,H,W,de.convert(Ve),de.convert(rt),ve)}finally{const Le=ie!==null?ze.get(ie).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(E,U,Y,H,W,ve,Ae,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Te=Te[Ae],Array.isArray(Te)&&(Te=Te[0])),Te)if(U>=0&&U<=E.width-H&&Y>=0&&Y<=E.height-W){Me.bindFramebuffer(O.FRAMEBUFFER,Te);const Le=E.textures[_e],Ve=Le.format,rt=Le.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);const we=Hf(Le);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,at),O.bufferData(O.PIXEL_PACK_BUFFER,ve.byteLength,O.STREAM_READ),O.readPixels(U,Y,H,W,de.convert(Ve),de.convert(rt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Yt=ie!==null?ze.get(ie).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,Yt);const Pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await oM(O,Pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,at),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ve),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(at),O.deleteSync(Pt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Y=0){const H=Math.pow(2,-Y),W=Math.floor(E.image.width*H),ve=Math.floor(E.image.height*H),Ae=U!==null?U.x:0,_e=U!==null?U.y:0;ke.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Ae,_e,W,ve),Me.unbindTexture()},this.copyTextureToTexture=function(E,U,Y=null,H=null,W=0,ve=0){let Ae,_e,Te,Le,Ve,rt,we,at,Yt;const Pt=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(Y!==null)Ae=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Le=Y.min.x,Ve=Y.min.y,rt=Y.isBox3?Y.min.z:0;else{const ht=Math.pow(2,-W);Ae=Math.floor(Pt.width*ht),_e=Math.floor(Pt.height*ht),E.isDataArrayTexture?Te=Pt.depth:E.isData3DTexture?Te=Math.floor(Pt.depth*ht):Te=1,Le=0,Ve=0,rt=0}H!==null?(we=H.x,at=H.y,Yt=H.z):(we=0,at=0,Yt=0);const Rt=de.convert(U.format),bn=de.convert(U.type);let Re;U.isData3DTexture?(ke.setTexture3D(U,0),Re=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ke.setTexture2DArray(U,0),Re=O.TEXTURE_2D_ARRAY):(ke.setTexture2D(U,0),Re=O.TEXTURE_2D),Me.activeTexture(O.TEXTURE0),Me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),Me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Me.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Pn=Me.getParameter(O.UNPACK_ROW_LENGTH),pt=Me.getParameter(O.UNPACK_IMAGE_HEIGHT),Js=Me.getParameter(O.UNPACK_SKIP_PIXELS),En=Me.getParameter(O.UNPACK_SKIP_ROWS),Zo=Me.getParameter(O.UNPACK_SKIP_IMAGES);Me.pixelStorei(O.UNPACK_ROW_LENGTH,Pt.width),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt.height),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,Le),Me.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,rt);const Ts=E.isDataArrayTexture||E.isData3DTexture,js=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const ht=ze.get(E),mn=ze.get(U),oi=ze.get(ht.__renderTarget),kt=ze.get(mn.__renderTarget);Me.bindFramebuffer(O.READ_FRAMEBUFFER,oi.__webglFramebuffer),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let ln=0;ln<Te;ln++)Ts&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,W,rt+ln),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(U).__webglTexture,ve,Yt+ln)),O.blitFramebuffer(Le,Ve,Le+Ae,Ve+_e,we,at,we+Ae,at+_e,O.DEPTH_BUFFER_BIT,O.NEAREST);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||ze.has(E)){const ht=ze.get(E),mn=ze.get(U);Me.bindFramebuffer(O.READ_FRAMEBUFFER,I),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let oi=0;oi<Te;oi++)Ts?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ht.__webglTexture,W,rt+oi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,W),js?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mn.__webglTexture,ve,Yt+oi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mn.__webglTexture,ve),W!==0?O.blitFramebuffer(Le,Ve,Le+Ae,Ve+_e,we,at,we+Ae,at+_e,O.COLOR_BUFFER_BIT,O.NEAREST):js?O.copyTexSubImage3D(Re,ve,we,at,Yt+oi,Le,Ve,Ae,_e):O.copyTexSubImage2D(Re,ve,we,at,Le,Ve,Ae,_e);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else js?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Re,ve,we,at,Yt,Ae,_e,Te,Rt,bn,Pt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,ve,we,at,Yt,Ae,_e,Te,Rt,Pt.data):O.texSubImage3D(Re,ve,we,at,Yt,Ae,_e,Te,Rt,bn,Pt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ve,we,at,Ae,_e,Rt,bn,Pt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ve,we,at,Pt.width,Pt.height,Rt,Pt.data):O.texSubImage2D(O.TEXTURE_2D,ve,we,at,Ae,_e,Rt,bn,Pt);Me.pixelStorei(O.UNPACK_ROW_LENGTH,Pn),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pt),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,Js),Me.pixelStorei(O.UNPACK_SKIP_ROWS,En),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,Zo),ve===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Re),Me.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ke.setTextureCube(E,0):E.isData3DTexture?ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ke.setTexture2DArray(E,0):ke.setTexture2D(E,0),Me.unbindTexture()},this.resetState=function(){k=0,$=0,ie=null,Me.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}const ir={name:"ルミ",hairColor:"#e5639a",hairStyle:"bob",eyeColor:"#4455cc",outfitColor:"#7a6ff0",outfitPattern:"plain",ear:"cat",weapon:"blaster",back:"wing",personality:"cheerful"},IT=["bob","twin","long","ponytail","braid","short"],DT=["none","cat","antenna","rabbit","headgear"],NT=["blade","blaster","wand","hammer","dagger","missile","shotgun","cannon","rocket","mortar"],UT=["none","wing","pack","jet","ribbon"],FT=["plain","stripe","dot","check"];function Cd(t){const e={...ir,...t??{}};return IT.includes(e.hairStyle)||(e.hairStyle=ir.hairStyle),DT.includes(e.ear)||(e.ear=ir.ear),NT.includes(e.weapon)||(e.weapon=ir.weapon),UT.includes(e.back)||(e.back=ir.back),FT.includes(e.outfitPattern)||(e.outfitPattern="plain"),Lh.includes(e.personality)||(e.personality=ir.personality),e.name||(e.name=ir.name),e}const Oe={blade:{id:"blade",label:"ブレード",kind:"melee",range:70,aim:.03,speed:1,move:1,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"命中・連射・機動のバランス型"},blaster:{id:"blaster",label:"ブラスター",kind:"ranged",range:999,aim:-.03,speed:.95,move:1.02,volley:3,volleyIntervalMs:80,projectileSpeed:150,profile:"3連射のバースト。狙いは甘め"},wand:{id:"wand",label:"ステッキ",kind:"ranged",range:999,aim:.08,speed:1.25,move:.96,volley:4,volleyIntervalMs:70,projectileSpeed:170,profile:"精密な4連射。判断の間隔と機動は鈍い"},hammer:{id:"hammer",label:"ハンマー",kind:"melee",range:64,aim:.12,speed:1.35,move:.9,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最も避けにくい一撃。溜め・連射・機動すべて重い"},dagger:{id:"dagger",label:"デュアルダガー",kind:"melee",range:62,aim:-.08,speed:.6,move:1.08,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最速の連打と機動。一撃は見切られやすい"},missile:{id:"missile",label:"ミサイルランチャー",kind:"ranged",range:999,aim:.05,speed:1.4,move:.94,volley:4,volleyIntervalMs:0,projectileSpeed:38,fire:"homing",profile:"ロックオンして誘導弾4発を一斉発射。横へ大きく振られると外れる"},shotgun:{id:"shotgun",label:"ショットガン",kind:"ranged",range:999,aim:-.04,speed:1.05,move:1,volley:5,volleyIntervalMs:0,projectileSpeed:120,reach:.55,fanDeg:6,maxRange:28,profile:"5粒の散弾を扇に撃つ。近くでしか届かない"},cannon:{id:"cannon",label:"キャノン",kind:"ranged",range:999,aim:.1,speed:1.5,move:.86,volley:1,volleyIntervalMs:0,projectileSpeed:110,hitBonus:.4,profile:"太い1発。当たり判定が広いが、溜めが長く重い"},rocket:{id:"rocket",label:"ロケット",kind:"ranged",range:999,aim:.05,speed:1.2,move:.98,volley:1,volleyIntervalMs:0,projectileSpeed:72,fire:"homing",profile:"速い誘導弾を1発。曲がりは鈍い"},mortar:{id:"mortar",label:"迫撃砲",kind:"ranged",range:999,aim:0,speed:1.45,move:.92,volley:2,volleyIntervalMs:240,projectileSpeed:30,fire:"lob",profile:"山なりの榴弾を2発。落ちる場所が先に見える"},fist:{id:"fist",label:"素手",kind:"melee",range:58,aim:-.1,speed:.7,move:1.14,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"武器を全部捨てた後の最後の手段。一番身軽"}};function Ld(t){const e=Oe[t];return e.kind==="melee"?"melee":e.fire??"bolt"}function bc(t){return Oe[t].reach??1}const OT={dagger:180,blade:240,wand:240,blaster:280,hammer:380,missile:380,fist:200,rocket:260,shotgun:300,mortar:340,cannon:380},zT={dagger:144,blade:228,wand:238,blaster:248,hammer:418,missile:400,fist:170,rocket:250,shotgun:300,mortar:360,cannon:418},BT=440;function kT(t){return Math.round(BT*Oe[t].speed)}const Pd=90;function da(t){return t==="ranged"?14:1.1}const Ec=.6,Tc=1.2,Un=100,jr={x:55,z:0},HT=32,GT=1700263,a0=12,o0=6,VT=6,l0=10;function Go(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function WT(){const t=Go(GT),e=[],n=[{x:-55,z:jr.z},{x:jr.x,z:-0}],i=a=>{const o=Math.hypot(a.x,a.z);if(o-a.r<a0||o+a.r>Un-o0||Math.abs(a.z)<a.r+1.5&&Math.abs(a.x)<jr.x+l0)return!1;for(const l of n)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r<l0)return!1;for(const l of e)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r-l.r<VT)return!1;return!0},s=a0+1.5,r=Un-o0-1.5;for(let a=0;a<2e4&&e.length<HT*2;a++){const o=t()*Math.PI*2,l=Math.sqrt(s*s+t()*(r*r-s*s)),c=Math.round((1.5+t()*2)*20)/20,u=Math.round((10+t()*20)*2)/2,h={x:Math.cos(o)*l,z:Math.sin(o)*l,r:c,h:u};if(!i(h))continue;e.push(h);const d={...h,x:-h.x,z:-h.z};if(!i(d)){e.pop();continue}e.push(d)}return e}const jt=WT();function c_(t,e,n,i=jt){for(const s of i){const r=s.r+n;let a=t-s.x,o=e-s.z;const l=Math.hypot(a,o);if(!(l>=r)){if(l<1e-6){const c=Math.hypot(s.x,s.z);a=c>1e-6?s.x/c:1,o=c>1e-6?s.z/c:0}else a/=l,o/=l;t=s.x+a*r,e=s.z+o*r}}return{x:t,z:e}}function Id(t,e,n,i,s,r=jt){const a=n-t,o=i-e,l=a*a+o*o;let c=null,u=1/0;for(const h of r){const d=l>0?Math.min(1,Math.max(0,((h.x-t)*a+(h.z-e)*o)/l)):0;Math.hypot(t+a*d-h.x,e+o*d-h.z)<h.r+s&&d<u&&(c=h,u=d)}return c}function Fn(t,e,n,i,s,r,a,o=jt){const l=i-t,c=s-e,u=r-n,h=l*l+u*u;let d=null,p=1/0;for(const g of o){const _=g.r+a,f=t-g.x,m=n-g.z,v=f*f+m*m-_*_;let T,M;if(h<1e-12){if(v>=0)continue;T=0,M=1}else{const R=2*(f*l+m*u),x=R*R-4*h*v;if(x<=0)continue;const b=Math.sqrt(x);if(T=Math.max(0,(-R-b)/(2*h)),M=Math.min(1,(-R+b)/(2*h)),T>M)continue}Math.min(e+c*T,e+c*M)<g.h&&T<p&&(d=g,p=T)}return d}const Dd=30,XT=10,u_=6,Nd=2,h_=5,$T=1.5,qT=3;function d_(t,e,n){const i=t>Dd?XT:Math.max(0,e);return n?Math.max(i,u_):i}const Vo=14,fa=26,YT=1.4,KT=9,ZT=-20,JT=3,f_=-3,jT=11,p_=22,wh=1.3,c0=.5,QT=.3,eA=24,tA=.5,nA=4,iA=9,sA=250,rA=550,aA=.35,oA=.08;function Vr(t){const e=-t;return e>=iA?2:e>=nA?1:0}function lA(t){return t===2?rA:t===1?sA:0}function cA(t,e,n){const i=lA(t),s=e+i-n;return i<=0||s<=0||n<e?{tier:0,remainingMs:0,remaining:0}:{tier:t,remainingMs:s,remaining:s/i}}function uA(t){return t===2?oA:t===1?aA:1}function hA(t){return t.tier===2}const dA=0;function fA(t,e){const n=Math.min(KT,Math.max(ZT,(e-t)*YT));return e<=0&&t>dA?Math.min(n,-4.5):n}function m_(t,e,n){const i=fA(t,n);return t<=0&&i<=0&&e<=0?0:Math.min(fa,Math.max(0,Vo+(i-e)*JT))}const pA=800;function mA(t,e){if(t<e)return 0;const n=(t-e)/pA;return n>=1?fa:fa*n*n}function gA(t,e,n,i,s=fa){const r=Math.max(0,i),a=e+(Math.min(s,m_(t,e,n))-Vo)*r,o=t+a*r;return o<=0?[0,Math.max(0,a)]:[o,a]}const Ac=100,_A=22,xA=8,vA=-35,MA=-6,Ud=35,oo=80,yA=-12;function SA(t,e){return e>0?t>Nd?"boost":"flight":t<=0?"ground":"fall"}function bA(t){switch(t){case"boost":return _A;case"flight":return xA;case"ground":return vA;case"fall":return MA}}function EA(t,e,n){return Math.min(Ac,Math.max(0,t+bA(e)*Math.max(0,n)))}function TA(t,e){return t?e>Ud:e>=Ac}function AA(t,e,n=oo){return e?t>Ud:t>=n}function wA(t,e,n){const i=Math.max(0,n),s=Math.max(yA,e-Vo*i),r=t+s*i;return r<=0?{alt:0,vy:0,landedVy:t>0?s:null}:{alt:r,vy:s,landedVy:null}}function RA(t,e,n){return t>0&&n<=0&&e<f_}function g_(t,e,n,i,s,r){const a=n-t,o=i-e,l=Math.hypot(a,o),c=Math.max(0,s)*Math.max(0,r);return l<=c?[n,i]:[t+a/l*c,e+o/l*c]}function CA(t){const e=Math.min(1,Math.max(0,t)/eA);return c0+(QT-c0)*e}function LA(t,e,n,i,s,r){const a=Math.max(0,s),o=Math.max(0,r),l=Math.hypot(t,e);if(l<tA){const T=Math.hypot(n,i)<l?a*wh:a;return g_(t,e,n,i,T,o)}const c=t/l,u=e/l,h=n-t,d=i-e,p=h*c+d*u,g=-h*u+d*c,_=(p>=0?a:a*wh)*o,f=a*CA(l)*o,m=Math.max(-_,Math.min(_,p)),v=Math.max(-f,Math.min(f,g));return m===p&&v===g?[n,i]:[t+m*c-v*u,e+m*u+v*c]}function __(t){return t>Nd?p_:jT}function Vl(t){return __(t)*wh}function PA(t,e){return t>0&&e>0?t*t/(2*e):0}function IA(t,e,n){return PA(Math.max(0,t)+Math.max(0,e),n)}const x_=32,DA=8;function Rh(){return x_/h_}function To(t){return t>=$T}function fs(t){return t>Nd?h_:1}const Fd=1.7,NA=10,UA=900,FA=30,OA=18,u0=.4,zA=36,BA=1100,kA=-30,HA=-13,GA=-20,VA=1.5,vn=(t,e)=>({x:t.x-e.x,y:t.y-e.y,z:t.z-e.z}),vi=(t,e)=>t.x*e.x+t.y*e.y+t.z*e.z,Ks=t=>Math.hypot(t.x,t.y,t.z);function WA(t,e,n,i,s){return t<Fd&&e>=NA&&n&&i-s>=UA}function XA(t){return t>=FA}function Od(t,e,n,i){const s=vn(t,n),r=vn(vn(e,i),s),a=vi(r,r),o=a<1e-12?1:Math.min(1,Math.max(0,-vi(s,r)/a));return{dist:Ks({x:s.x+r.x*o,y:s.y+r.y*o,z:s.z+r.z*o}),t:o,closing:vi(s,r)<0}}function zd(t,e,n,i,s){const r=vn(t,n),a=vn(vn(e,i),r),o=vi(r,r)-s*s;if(o<=0)return 0;const l=vi(a,a),c=vi(r,a),u=c*c-l*o;if(l<1e-12||u<0)return null;const h=(-c-Math.sqrt(u))/l;return h>=0&&h<=1?h:null}function $A(t,e,n,i){let s=vn(t,n),r=Ks(s);r<1e-6&&(s=vn(i,e),r=Ks(s),r<1e-6&&(s={x:1,y:0,z:0},r=1)),s={x:s.x/r,y:s.y/r,z:s.z/r};const a=vi(vn(e,i),s),o=a<0?-1.55*a/2:0,l={x:(t.x+n.x)/2,y:(t.y+n.y)/2,z:(t.z+n.z)/2},c=Fd/2;return{pa:{x:l.x+s.x*c,y:l.y+s.y*c,z:l.z+s.z*c},va:{x:e.x+s.x*o,y:e.y+s.y*o,z:e.z+s.z*o},pb:{x:l.x-s.x*c,y:l.y-s.y*c,z:l.z-s.z*c},vb:{x:i.x-s.x*o,y:i.y-s.y*o,z:i.z-s.z*o}}}function qA(t,e,n,i){const s=Math.hypot(n,i);if(s<1e-9)return null;const r=n/s,a=i/s,o=t*r+e*a,l=-o;return l<=OA?null:{speed:l,destroys:l>=zA,vx:(t-2*o*r)*u0,vz:(e-2*o*a)*u0}}function YA(t){return t<=GA?"destroyed":t<=HA?"crash":null}function KA(t,e,n){const i=Math.max(0,n),s=Math.max(kA,e-Vo*i),r=t+s*i;return r<=0?{alt:0,vy:0,landedVy:t>0?s:null}:{alt:r,vy:s,landedVy:null}}function ZA(t,e){return t&&e?"draw":e?"win":t?"lose":null}function JA(t){return t>=VA}function jA(t,e,n,i){return t<=e&&Math.abs(n-i)<=qT}const Ao=14,QA=.9;function Ch(t,e=jt){let n=Un-Math.hypot(t.x,t.z);for(const i of e)n=Math.min(n,Math.hypot(t.x-i.x,t.z-i.z)-i.r);return n}function ew(t,e=jt){const n=Math.hypot(t.x,t.z);let i=Un-n,s=n>1e-6?{x:t.x/n*Un,z:t.z/n*Un}:{x:Un,z:0};for(const r of e){const a=Math.hypot(t.x-r.x,t.z-r.z)-r.r;a<i&&(i=a,s={x:r.x,z:r.z})}return s}function tw(t,e,n,i=jt){let s=Id(t.x,t.z,e.x,e.z,0,i);if(!s){let d=1/0;for(const p of i){const g=Math.hypot(t.x-p.x,t.z-p.z)-p.r;g<d&&(d=g,s=p)}d>Ao&&(s=null)}if(!s)return null;let r=s.x-e.x,a=s.z-e.z,o=Math.hypot(r,a);o<1e-6&&(r=t.x-s.x,a=t.z-s.z,o=Math.hypot(r,a),o<1e-6&&(r=1,a=0,o=1));let l=s.x+r/o*(s.r+n),c=s.z+a/o*(s.r+n);const u=Un-1,h=Math.hypot(l,c);return h>u&&(l*=u/h,c*=u/h),c_(l,c,n,i)}function v_(t,e,n=jt){const i=ew(t,n);let s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r);if(a<1e-6){const o=Math.hypot(t.x,t.z);s=o>1e-6?-t.x:1,r=o>1e-6?-t.z:0,a=o>1e-6?o:1}return{x:t.x+s/a*e,z:t.z+r/a*e}}function nw(t){return OT[t]}function h0(t){return zT[t]}const iw=.7;function sw(t,e=1){const n=Math.min(1,Math.max(0,e));return{move:1,dodge:M_[t]*n*iw,aim:0}}const wo={aggressive:{id:"aggressive",label:"好戦的",description:"ぐいぐい前に出て攻める。反応はやや粗い。",weights:{approach:34,shoot:30,evade:8,guard:6,retreat:2,strafe:14,jump:22}},cautious:{id:"cautious",label:"慎重",description:"距離を見て、守りと引き際を大事にする。反応は鋭い。",weights:{approach:12,shoot:24,evade:16,guard:22,retreat:14,strafe:16,jump:6}},calm:{id:"calm",label:"冷静",description:"どの行動も均等に選び、状況補正がそのまま効く。反応はいちばん確か。",weights:{approach:20,shoot:22,evade:14,guard:16,retreat:8,strafe:16,jump:12}},cheerful:{id:"cheerful",label:"元気",description:"よく動き、よく撃つ。回避も多め。反応はふつう。",weights:{approach:24,shoot:26,evade:20,guard:6,retreat:4,strafe:20,jump:18}},free:{id:"free",label:"自由奔放",description:"ウェイトの偏りが小さく、その場の気分(乱数)で大きく揺れる。反応はムラが大きい。",weights:{approach:18,shoot:18,evade:16,guard:14,retreat:14,strafe:20,jump:16}},shy:{id:"shy",label:"臆病",description:"距離を取りたがり、詰められると露骨に下がる。反応は遅れがち。",weights:{approach:8,shoot:20,evade:18,guard:18,retreat:22,strafe:12,jump:5}}},Lh=Object.keys(wo),fu=480*60*1e3;function rw(t){const e=Math.min(Math.max(0,t),fu),n=Math.floor(e/6e4);return n<5?{coins:0,minutes:n,capped:t>fu}:{coins:n*2,minutes:n,capped:t>fu}}function aw(t){const e=t.foe;return e?e.windingUp&&e.windupKind==="melee"?"windup_melee":e.windingUp&&e.windupKind==="ranged"?"windup_ranged":e.airborne?"airborne":e.dashingToward?"dash_in":e.guarding?"foe_guard":e.tumbling?"foe_tumbling":null:null}const M_={calm:.85,cautious:.8,cheerful:.7,aggressive:.65,shy:.6,free:.5};function y_(t){return Math.min(1,Math.max(0,.45+t*.11))}function ow(t){const e=Math.min(1,Math.max(0,t.skillScale??1));return M_[t.personality]*e}const lw={aggressive:.1,cautious:.2,calm:.26,cheerful:.14,free:.24,shy:.16};function d0(t,e){const n=lw[t];return e===void 0?n:n*y_(e)}const f0=.6,cw=.9,p0=600,uw=300,S_=2e3,m0=600,hw=.8,dw=1.2;function fw(t,e,n){const i=f0+(cw-f0)*Math.min(1,Math.max(0,n));return t+e*i}function pw(t){return t.losClear&&t.distW>t.holdDist*dw?"forward":"side"}function mw(t,e,n){return n>=t&&n<=e+uw}function gw(t,e){return e>=t&&e-t<=S_}const _w=.5;function xw(t){return t.baited&&t.startMs>=t.cutAtMs&&t.startMs-t.cutAtMs<=S_?_w:1}function vw(t,e){return Math.max(t,e??0)+hw}const Mw={windup_melee:{aggressive:{shoot:1.6,jump:1.5},cautious:{guard:2,evade:1.6},calm:{strafe:1.7,evade:1.3},cheerful:{evade:1.9},free:{jump:1.5},shy:{guard:1.7,retreat:1.8}},windup_ranged:{aggressive:{approach:1.6},cautious:{guard:1.9},calm:{evade:1.7},cheerful:{evade:2,strafe:1.4},free:{evade:1.3,jump:1.3},shy:{guard:1.7}},airborne:{aggressive:{shoot:1.6},cautious:{evade:1.8},calm:{shoot:1.4,evade:1.4},cheerful:{evade:1.8},free:{jump:1.5},shy:{retreat:1.8}},dash_in:{aggressive:{jump:1.6},cautious:{guard:2,evade:1.6},calm:{strafe:1.7},cheerful:{evade:1.8,strafe:1.4},free:{jump:1.3},shy:{retreat:2,guard:1.6}},foe_guard:{aggressive:{shoot:1.3},cautious:{strafe:1.7},calm:{strafe:1.5},cheerful:{strafe:1.6},free:{jump:1.4},shy:{shoot:1.2}},foe_tumbling:{aggressive:{approach:1.5,jump:1.4},cautious:{shoot:1.4},calm:{shoot:1.3},cheerful:{approach:1.4},free:{jump:1.4},shy:{shoot:1.5}}},yw={windup_melee:{guard:"近接予備動作を検知。防御",strafe:"大振り予備動作を検知。側方へ移動",evade:"振りかぶり中に回避",shoot:"振りかぶり中に先制攻撃",jump:"斬撃を跳躍回避。上方から照準",retreat:"斬撃範囲外まで後退"},windup_ranged:{evade:"射撃チャージを検知。発射前に回避",guard:"射撃チャージを検知。正面防御",approach:"発射前に近距離へ進入",strafe:"射線外へ側方移動"},airborne:{shoot:"跳躍中の敵機を射撃",evade:"降下攻撃を回避",jump:"空中迎撃",retreat:"着地点から離脱"},dash_in:{jump:"急接近を検知。跳躍迎撃",guard:"突進を検知。迎撃防御",strafe:"急接近をいなし、側方から後方へ回り込み",evade:"突進を側方跳躍で回避",retreat:"後退して間合いを復元"},foe_guard:{strafe:"正面防御を避けて攻撃角を変更",shoot:"敵機の防御越しに攻撃",jump:"防御を跳び越え、上方から照準"},foe_tumbling:{shoot:"敵機の姿勢制御喪失。回避復帰前に射撃",approach:"敵機の姿勢制御喪失。急速接近",jump:"敵機の姿勢制御喪失。跳躍攻撃"}},Sw={windup_melee:"近接攻撃予備動作に対応",windup_ranged:"射撃チャージに対応",airborne:"敵機の跳躍接近に対応",dash_in:"敵機の急接近に対応",foe_guard:"敵機の防御態勢に対応",foe_tumbling:"敵機の姿勢制御喪失に合わせて攻撃を変更"};function Bd(t,e){var n;return((n=yw[t])==null?void 0:n[e])??Sw[t]}function b_(t,e){const i={...wo[t.personality].weights},s=[`性格「${wo[t.personality].label}」の基本傾向`],r=Oe[t.weapon].kind,a=r==="melee",o=Xd(t.weapon,t.rangeBand,t.engageRange);if(o){const u=t.distance/Pd,h=Wd(t.engageRange)?`攻撃の間合い(${wc(t.weapon,t.engageRange).toFixed(1)}m)`:`基本間合い(${o.min.toFixed(1)}〜${o.max.toFixed(1)}m)`;u>o.max?(i.approach*=1.8,i.jump*=1.4,a?(i.shoot*=.4,i.jump*=1.6,s.push(`${h}より遠いので近づきたい(近接武器は遠距離が苦手)`)):s.push(`${h}より遠いので接近を優先`)):u<o.min?(i.retreat*=2.6,i.strafe*=1.8,i.approach*=.3,i.jump*=.5,s.push(`${h}より近いので、下がって距離を取り直す`)):s.push(`${h}の内。動きは相棒の判断に任せる`)}else bw(i,s,t.distance,r);Ew(i,s,t);const l=aw(t),c=l!==null&&e!==void 0&&e<ow(t);if(c&&l){const u=Mw[l][t.personality];for(const h of Object.keys(u))i[h]*=u[h]??1}return{weights:i,reasons:s,trigger:l,reacted:c}}function bw(t,e,n,i){const s=i==="melee",r=da(i)*Pd,a=!s&&n<r*Ec,o=!s&&!a&&n<=r*Tc;n>110?(t.approach*=1.8,t.jump*=1.4,s?(t.shoot*=.4,t.jump*=1.6,e.push("遠いので近づきたい(近接武器は遠距離が苦手)")):!a&&!o&&e.push("距離が遠いので接近を優先")):n<=55?(t.approach*=.3,t.shoot*=1.5,t.jump*=.5,t.strafe*=.7,e.push("間合いに入ったので攻撃寄り")):(t.shoot*=1.25,t.strafe*=1.6,e.push("間合いを保ちながら攻撃寄り")),a?(t.retreat*=2.6,t.strafe*=1.8,t.approach*=.3,e.push("射撃の間合いより近いので、下がって距離を取り直す")):o&&(t.approach*=.3,t.shoot*=1.2,t.strafe*=1.3,e.push("射撃の間合いを保って撃ち合う"))}function Ew(t,e,n){n.selfHpRatio>.3||(n.personality==="shy"||n.personality==="cautious"?(t.retreat*=2.2,t.guard*=1.8,t.approach*=.4,t.jump*=.3,e.push("HPが少なくて慎重になっている")):n.personality==="aggressive"?(t.shoot*=1.3,t.jump*=1.2,e.push("HPが少ないが攻めの姿勢は崩さない")):(t.evade*=1.5,t.guard*=1.3,t.jump*=.7,e.push("HPが少なくて守りを意識")))}function Tw(t,e,n,i){if(i!=null&&i.gambit)return Aw(t,i.gambit);const{weights:s,reasons:r,trigger:a,reacted:o}=b_(t,n),l=Object.entries(s),c=l.reduce((g,[,_])=>g+_,0);let u=Math.min(.999999,Math.max(0,e))*c,h="shoot";for(const[g,_]of l)if(u-=_,u<0){h=g;break}const d={base:r[0]};r.length>1&&(d.situation=r.slice(1).join(" / ")),o&&a&&(d.reaction=Bd(a,h));const p=d.reaction?[...r,d.reaction].join(" / "):r.join(" / ");return{action:h,trigger:a,reacted:o,reasonParts:d,reason:p}}function Aw(t,e){const{reasons:n}=b_(t),i=kw(e.rule),s=e.action,r=e.rule.cond,a=`ガンビット「${i}」`,o={base:n[0],gambit:a};n.length>1&&(o.situation=n.slice(1).join(" / "));let l=null;zw(r)&&(l=r,o.reaction=Bd(r,s));const c=[...n,a,...o.reaction?[o.reaction]:[]].join(" / ");return{action:s,trigger:l,reacted:o.reaction!==void 0,reasonParts:o,reason:c,gambitLabel:i}}const g0={windup_melee:"近接攻撃予備動作",windup_ranged:"射撃チャージ中",airborne:"跳躍接近",dash_in:"急接近",foe_guard:"防御態勢",foe_tumbling:"姿勢制御喪失"},_0={evade:"回避",guard:"ガード",lamp:"灯"},E_=["approach","shoot","evade","guard","retreat","strafe","jump","cover","corner"],T_={approach:"接近",shoot:"攻撃",evade:"回避",guard:"ガード",retreat:"後退",strafe:"回り込み",jump:"ジャンプ",cover:"壁陰に隠れる",corner:"壁際に追い込む"},x0={approach:"前に出る",shoot:"先に打ち込む",evade:"身をかわす",guard:"ガードで受ける",retreat:"下がって間合いを取る",strafe:"横へ回り込む",jump:"跳んで仕掛ける",cover:"壁陰に隠れる",corner:"壁際に追い込む"};function ww(t){if(!t||typeof t!="object")return null;const e=t;return e.version!==1||typeof e.rivalName!="string"||!Array.isArray(e.decisions)||!Array.isArray(e.hits)||e.result!=="win"&&e.result!=="lose"&&e.result!=="draw"||!Lh.includes(e.rivalPersonality)||!Lh.includes(e.playerPersonality)?null:e}function v0(t){let e=null;for(const n of E_)t[n]>0&&(e===null||t[n]>t[e])&&(e=n);return e}function M0(){return{approach:0,shoot:0,evade:0,guard:0,retreat:0,strafe:0,jump:0,cover:0,corner:0}}function Rw(t){const e=t.decisions.filter(u=>u.actor==="player"),n=M0(),i=M0();let s=0,r=0;for(const u of e)n[u.action]+=1,u.trigger!==null&&(r+=1,u.reacted&&(s+=1,i[u.action]+=1));const a=wo[t.playerPersonality].label,o=v0(n);if(!o)return{actionCounts:n,reactionsHit:s,reactionsTotal:r,summaryText:`${a}な性格だが、今回は判断を下す前に決着した。`};const l=`${a}らしく、${x0[o]}判断が目立った（${e.length}回中${n[o]}回）。`;let c;if(r===0)c="相手の仕掛けを読む場面はなかった。";else if(s===0)c=`相手の仕掛けには${r}回とも反応できなかった。`;else{const u=v0(i);c=`相手の仕掛けには${r}回中${s}回反応し、${x0[u]}場面が多かった。`}return{actionCounts:n,reactionsHit:s,reactionsTotal:r,summaryText:l+c}}const Cw=2500,Lw=10,A_=25,Pw=1.8,kd={windup_melee:null,windup_ranged:null,airborne:null,dash_in:null,foe_guard:null,foe_tumbling:null,foe_far:{min:2,max:60,def:A_,step:.5,unit:"m"},foe_near:{min:.5,max:20,def:Pw,step:.1,unit:"m"},los_blocked:null,foe_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},self_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},foe_overheated:null},Ht=(t,e,n)=>Math.min(n,Math.max(e,t));function w_(t){const e=kd[t.cond];return e?typeof t.param=="number"&&Number.isFinite(t.param)?t.param:e.def:null}function Iw(t){const e=t.cooldownSec;return typeof e=="number"&&Number.isFinite(e)&&e>=0?e*1e3:Cw}function Dw(t,e){const n=kd[t];if(!(!n||typeof e!="number"||!Number.isFinite(e)))return Ht(e,n.min,n.max)}function Nw(t){if(!(typeof t!="number"||!Number.isFinite(t)))return Ht(t,0,Lw)}const R_={approach:{label:"停止距離",min:.8,max:30,step:.1,unit:"m"},shoot:{label:"間合い",min:.8,max:60,step:.2,unit:"m"},evade:null,guard:null,retreat:{label:"距離",min:.5,max:40,step:.5,unit:"m"},strafe:{label:"半径",min:.8,max:30,step:.2,unit:"m"},jump:null,cover:{label:"壁からの距離",min:.5,max:3,step:.1,unit:"m"},corner:{label:"間合い",min:.8,max:30,step:.2,unit:"m"}},pu=2500;function C_(t,e){const n=R_[t];if(!(!n||typeof e!="number"||!Number.isFinite(e)))return Ht(e,n.min,n.max)}function L_(t){return C_(t.action,t.aparam)??null}const P_=["windup_melee","windup_ranged","airborne","dash_in","foe_guard","foe_tumbling"],Uw=[...P_,"foe_far","foe_near","los_blocked","foe_near_wall","self_near_wall","foe_overheated"],Fw={windup_ranged:"相手が射撃チャージ",windup_melee:"相手が斬りかかり",airborne:"相手が滞空",dash_in:"相手が詰めてきた",foe_guard:"相手が防御中",foe_tumbling:"相手がタンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線が遮られている",foe_near_wall:"敵が壁際",self_near_wall:"自分が壁際",foe_overheated:"相手がオーバーヒート中"},Ow={windup_ranged:"射撃チャージ中",windup_melee:"斬りかかり",airborne:"滞空中",dash_in:"詰めてきた",foe_guard:"防御中",foe_tumbling:"タンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線遮断",foe_near_wall:"敵壁際",self_near_wall:"自分壁際",foe_overheated:"オーバーヒート中"};function zw(t){return P_.includes(t)}function I_(t,e=!1){const n=(e?Ow:Fw)[t.cond],i=w_(t),s=kd[t.cond];if(i===null||!s)return n;const r=`${+i.toFixed(2)}${s.unit}`,a=t.cond==="foe_far"?"超":t.cond==="foe_near"?"未満":"以下";return`${n}(${r}${a})`}function Bw(t){const e=t.side==="right"?"（右）":t.side==="left"?"（左）":"",n=L_(t),i=R_[t.action],s=n!==null&&i?`（${i.label}${n.toFixed(1)}${i.unit}）`:"";return`${T_[t.action]}${e}${s}`}function kw(t){return`${I_(t)} → ${Bw(t)}`}function Hw(t,e){const n=e.snap,i=w_(t)??0;switch(t.cond){case"windup_melee":return n.windingUp&&n.windupKind==="melee";case"windup_ranged":return n.windingUp&&n.windupKind==="ranged";case"airborne":return n.airborne;case"dash_in":return n.dashingToward;case"foe_guard":return n.guarding;case"foe_tumbling":return n.tumbling;case"foe_far":return e.distance>i;case"foe_near":return e.distance<i;case"los_blocked":return!!e.selfPos&&!!e.foePos&&Fn(e.selfPos.x,e.selfAlt??0,e.selfPos.z,e.foePos.x,e.foeAlt??0,e.foePos.z,0)!==null;case"foe_near_wall":return!!e.foePos&&Ch(e.foePos)<=i;case"self_near_wall":return!!e.selfPos&&Ch(e.selfPos)<=i;case"foe_overheated":return!!n.overheated}}function Gw(t,e,n,i){for(const s of t){const r=n[s.id];if(!(r!==void 0&&i-r<Iw(s))&&Hw(s,e))return{rule:s,action:s.action}}return null}function Ph(){return[{id:"g1",cond:"windup_ranged",action:"guard"},{id:"g2",cond:"dash_in",action:"strafe",side:"right"}]}const y0=[[],[{cond:"windup_ranged",action:"guard"}],[{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"}],[{cond:"windup_ranged",action:"retreat"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_ranged",action:"retreat"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"foe_guard",action:"approach"},{cond:"windup_ranged",action:"cover"}]];function Vw(t){const e=Math.min(y0.length-1,Math.max(0,Math.floor(t)||0));return y0[e].map((n,i)=>({...n,id:`r${i+1}`}))}function Ww(t){if(!Array.isArray(t))return Ph();const e=[],n=new Set;for(const i of t){if(!i||typeof i!="object")continue;const s=i;if(typeof s.id!="string"||!s.id||n.has(s.id)||!Uw.includes(s.cond)||!E_.includes(s.action))continue;const r={id:s.id,cond:s.cond,action:s.action};(s.side==="left"||s.side==="right")&&(r.side=s.side);const a=Dw(r.cond,s.param);a!==void 0&&(r.param=a);const o=Nw(s.cooldownSec);o!==void 0&&(r.cooldownSec=o);const l=C_(r.action,s.aparam);l!==void 0&&(r.aparam=l),n.add(s.id),e.push(r)}return t.length>0&&e.length===0?Ph():e}const El={min:.8,max:60},Hd=1.8,Xw=1;function Gd(t){if(Oe[t].kind!=="ranged")return{min:.8,max:1.6};const e=bc(t);return{min:10*e,max:18*e}}function $w(t,e,n="min"){const i=t&&typeof t=="object"?t:null,s=o=>typeof o=="number"&&Number.isFinite(o);if(!i||!s(i.min)||!s(i.max))return Gd(e);let r=Ht(i.min,El.min,El.max),a=Ht(i.max,El.min,El.max);return r>a&&(n==="min"?a=r:r=a),{min:r,max:a}}function Vd(t,e){if(Oe[e].kind==="ranged")return{min:t.min,max:t.max};const n=Math.min(t.max,Hd);return{min:Math.min(t.min,Xw,n),max:n}}function Wd(t){return typeof t=="number"&&Number.isFinite(t)&&t>0}function wc(t,e){return Oe[t].kind==="melee"?Math.min(e,Hd):e}function qw(t,e){const n=wc(t,e);let i=n*Tc;return Oe[t].kind==="melee"&&(i=Math.min(i,Hd)),{min:Math.min(n*Ec,i),max:i}}function Xd(t,e,n){return Wd(n)?qw(t,n):e?Vd(e,t):null}const Ih={min:.7,max:1.6},Yw=900,Kw=["evade","strafe","retreat","guard"];function S0(t){return Kw.includes(t)}function Wo(t,e,n){const i=Oe[t].kind;if(i!=="ranged")return null;const s=da(i),r=Xd(t,e,n)??{min:s*Ec,max:s*Tc};return{min:r.min*Ih.min,max:r.max*Ih.max}}function Zw(t,e,n,i){const s=Wo(t,n,i);return s!==null&&e>=s.min&&e<=s.max}function Jw(t,e){return Oe[t].kind==="ranged"&&e.inEnvelope&&e.losClear&&e.cooldownReady}const jw={fire_first:"撃てる間合い。かわしながら撃ち返す",counter:"かわした直後、反撃に転じる"};function Qw(t,e){const n=Oe[e.weapon].kind==="ranged",i=e.counterUntil>e.nowMs,s=h=>{let d=i?e.counterUntil:0;return n?h.action==="shoot"?d=0:h.reacted&&S0(h.action)&&(d=e.nowMs+Yw):d=0,{decision:h,override:null,moveAlong:null,counterUntil:d}};if(t.gambitLabel!==void 0||!n||!e.fireReady||t.action==="shoot")return s(t);let r=null;if(i?r="counter":t.reacted&&S0(t.action)&&(r="fire_first"),!r)return s(t);const a=t.action,o=a==="evade"||a==="strafe"||a==="retreat"?a:null,l={...t.reasonParts};t.reacted&&t.trigger&&(l.reaction=Bd(t.trigger,"shoot"));const c=jw[r],u=[l.base,l.situation,l.reaction,c].filter(h=>!!h);return{decision:{...t,action:"shoot",reasonParts:l,reason:u.join(" / ")},override:r,moveAlong:o,counterUntil:0}}function Xo(t,e,n){const i=Wo(t,e,n);return i?i.max:DA}const eR="遠いので全速で間合いへ詰める",b0=["windup_melee","windup_ranged"];function tR(t,e){const n=t.reacted&&t.trigger!==null&&b0.includes(t.trigger);if(t.gambitLabel!==void 0||n||e.distWorld<=Xo(e.weapon,e.band,e.engageRange))return{decision:t,rush:!1};const{base:i,situation:s}=t.reasonParts,r=[i,s,eR].filter(l=>!!l).join(" / "),a=t.trigger!==null&&b0.includes(t.trigger)?t.trigger:null,o={base:i};return s&&(o.situation=s),{decision:{...t,action:"approach",trigger:a,reacted:!1,reasonParts:o,reason:r},rush:!0}}const E0=[2,2,3,3,4,4];function cc(t,e){const n=Oe[t].volley;if(t!=="missile"||e===void 0||e===null)return n;const i=Math.min(E0.length-1,Math.max(0,Math.floor(e)||0));return Math.min(n,E0[i])}function Dh(t,e=Oe[t].volley){return Math.max(0,e-1)*Oe[t].volleyIntervalMs}const nR=.06;function iR(t,e){return Math.max(0,Math.floor(t))*(1-Ht(e,0,1))*nR}const D_=2.4,sR=3500,N_=1.3,rR=.8,aR=300,T0=.4,oR=.2,lR=.15,cR=D_,U_=120,$d={turnRate:D_,seekerHalfAngle:rR,armMs:aR,lifeMs:sR,hitRadius:N_,losRateLimit:cR,losHoldMs:U_,gravity:0},uR={turnRate:.9,seekerHalfAngle:.45,armMs:60,lifeMs:1800,hitRadius:N_,losRateLimit:.9,losHoldMs:U_,gravity:0},F_=14,Fi=3.2,hR={turnRate:0,seekerHalfAngle:0,armMs:0,lifeMs:4e3,hitRadius:0,losRateLimit:0,losHoldMs:0,gravity:F_},dR=.6;function O_(t,e,n){const i=fR(Ks(vn(e,t))),s=i*dR;return{aim:{x:e.x+n.x*s,y:Math.max(.3,e.y+n.y*s),z:e.z+n.z*s},flightSec:i}}function fR(t){return Ht(.9+Math.max(0,t)/40,1,1.8)}function pR(t,e,n){const i=Math.max(.1,n);return{pos:{...t},vel:{x:(e.x-t.x)/i,y:(e.y-t.y)/i+.5*F_*i,z:(e.z-t.z)/i},ageMs:0,locked:!1}}const qd=(t,e)=>({x:t.x*e,y:t.y*e,z:t.z*e}),Kn=t=>{const e=Ks(t);return e>1e-9?qd(t,1/e):{x:0,y:0,z:1}},z_=(t,e)=>Math.acos(Ht(vi(Kn(t),Kn(e)),-1,1));function mR(t){const e=Math.max(1,Math.floor(t));return Array.from({length:e},(n,i)=>({yaw:e===1?0:-T0+2*T0*i/(e-1),pitch:oR}))}function A0(t,e,n,i,s=Oe.missile.projectileSpeed){const r=e.x-t.x,a=e.z-t.z,o=(Math.hypot(r,a)>1e-6?Math.atan2(r,a):0)+n,l=Math.cos(i);return{pos:{...t},vel:{x:Math.sin(o)*l*s,y:Math.sin(i)*s,z:Math.cos(o)*l*s},ageMs:0,locked:!0,los:Kn(vn(e,t)),losOverMs:0}}function gR(t,e,n){return n>0?z_(t,e)/n:0}function _R(t,e,n){const i=Kn(t),s=Kn(e),r=Math.acos(Ht(vi(i,s),-1,1)),a=Math.max(0,n);if(r<=a)return s;const o=Math.sin(r);if(o<1e-6){const u=Kn({x:i.z,y:0,z:-i.x});return Kn({x:i.x*Math.cos(a)+u.x*Math.sin(a),y:i.y*Math.cos(a),z:i.z*Math.cos(a)+u.z*Math.sin(a)})}const l=Math.sin(r-a)/o,c=Math.sin(a)/o;return Kn({x:i.x*l+s.x*c,y:i.y*l+s.y*c,z:i.z*l+s.z*c})}function xR(t,e,n,i=$d){const s=Math.max(0,n);if(i.gravity>0){const h=t.vel.y-i.gravity*s;return{pos:{x:t.pos.x+t.vel.x*s,y:t.pos.y+(t.vel.y+h)*.5*s,z:t.pos.z+t.vel.z*s},vel:{x:t.vel.x,y:h,z:t.vel.z},ageMs:t.ageMs+s*1e3,locked:!1}}const r=Ks(t.vel);let a=Kn(t.vel),o=t.locked,l=t.los,c=t.losOverMs??0;if(o){const h=vn(e,t.pos),d=Kn(h),p=t.ageMs>=i.armMs;p&&l&&(c=gR(l,d,s)>i.losRateLimit?c+s*1e3:0),l=d,p&&(z_(a,h)>i.seekerHalfAngle||c>=i.losHoldMs)?o=!1:a=_R(a,h,i.turnRate*s)}const u=qd(a,r);return{pos:{x:t.pos.x+u.x*s,y:t.pos.y+u.y*s,z:t.pos.z+u.z*s},vel:u,ageMs:t.ageMs+s*1e3,locked:o,los:l,losOverMs:c}}function vR(t,e,n){const i=vn(e,t),s=vi(i,i),r=s<1e-12?0:Ht(vi(vn(n,t),i)/s,0,1);return Ks(vn(n,{x:t.x+i.x*r,y:t.y+i.y*r,z:t.z+i.z*r}))}function w0(t,e,n,i,s=jt,r=$d){return Fn(t.x,t.y,t.z,e.x,e.y,e.z,lR,s)?"tower":vR(t,e,n)<=r.hitRadius?"hit":e.y<=0?"ground":i>=r.lifeMs?"expired":null}const Yd=1.2,MR=.5,yR=Math.PI/3,SR=5,bR=25,ER=1.5,TR=8,Nh=.1,Kd=120,Ro=14,AR=4.3*1.5*1.4*1.6,wR=5.2,RR=2.2,R0=(t,e)=>({x:t.y*e.z-t.z*e.y,y:t.z*e.x-t.x*e.z,z:t.x*e.y-t.y*e.x});function CR(t){return Ht(SR-t*bR,ER,TR)}function Zd(t,e,n,i){const s=i>0?Ks(vn(e,t))/i:0;return{x:e.x+n.x*s,y:e.y+n.y*s,z:e.z+n.z*s}}function LR(t,e){return Ht(Math.min(t,e),0,1)}function PR(t,e,n,i,s){const r=Kn(t),a=Math.abs(r.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},o=Kn(R0(r,a)),l=R0(r,o),c=Math.max(0,e)*Math.PI/180*LR(i,s),u=n*Math.PI*2,h=Math.cos(c),d=Math.sin(c),p=o.x*Math.cos(u)+l.x*Math.sin(u),g=o.y*Math.cos(u)+l.y*Math.sin(u),_=o.z*Math.cos(u)+l.z*Math.sin(u);return Kn({x:r.x*h+p*d,y:r.y*h+g*d,z:r.z*h+_*d})}function IR(t,e,n,i,s){const r=s(),a=s(),o=s();return qd(PR(vn(e,t),i,r,a,o),n)}function B_(t,e){const n=-e.x,i=-e.z,s=Math.hypot(n,i);return s<1e-9?!1:(Math.sin(t)*n+Math.cos(t)*i)/s>=Math.cos(yR)-1e-12}function DR(t,e,n){return t&&B_(e,n)?MR:Yd}function C0(t,e,n,i,s,r,a=jt){const o=Od(t,e,n,i);if(o.dist<=s){const c=zd(t,e,n,i,s)??o.t,u={x:t.x+(e.x-t.x)*c,y:t.y+(e.y-t.y)*c,z:t.z+(e.z-t.z)*c},h=Fn(t.x,t.y,t.z,u.x,u.y,u.z,Nh,a);return h?{kind:"tower",obstacle:h}:{kind:"hit",t:c}}const l=Fn(t.x,t.y,t.z,e.x,e.y,e.z,Nh,a);return l?{kind:"tower",obstacle:l}:e.y<=0?{kind:"ground"}:r>=Kd?{kind:"spent"}:null}function Jd(t,e,n,i,s=Ro){const r=Math.hypot(n,i);if(r<1e-9)return[t,e];const a=n/r,o=i/r,l=t*a+e*o;return l>=s?[t,e]:[t+a*(s-l),e+o*(s-l)]}const NR=1;function Co(t,e,n=NR){if(!t)return{x:e.x,y:e.y,z:e.z};const i=Ht(n,0,1);return{x:t.x*i+e.x*(1-i),y:t.y*i+e.y*(1-i),z:t.z*i+e.z*(1-i)}}const L0=450,UR=900,Uh=3.1*1.4*1.6,k_=.8,FR=1.6,OR=.6,zR=8,jd=.5,H_=60,BR=.45;function Qd(t){return L0+Ht(t,0,1)*(UR-L0)}function Lo(t,e,n){const i=da(Oe[t].kind),s=Xd(t,e,n)??{min:i*Ec,max:i*Tc};return{hold:(s.min+s.max)/2,far:s.max}}function kR(t){let e=Uh*k_*Math.max(0,t.moveMul);t.melee&&t.distW<=zR&&(e=Math.min(e,Uh/Math.max(1,t.boostMul)));const n=e*OR,i=Ht((t.distW-t.holdDist)*FR,-n,n);return{x:t.dirX*i-t.dirZ*t.side*e,z:t.dirZ*i+t.dirX*t.side*e}}const HR=80,P0=100,GR=250,I0=350,VR=550;function G_(t,e,n){const i=n!==null?HR:H_,s=n!==null?n:e;if(t>=i)return 0;const r=Math.max(1e-6,i-s);return BR*Ht((i-t)/r,0,1)}function WR(t){return P0+Ht(t,0,1)*(GR-P0)}function XR(t){return I0+Ht(t,0,1)*(VR-I0)}function D0(t,e,n,i,s,r,a,o=jt){if(s<=0)return!1;const l=r>0?o.filter(c=>c.h>r):o;return Id(t,e,t+n*s,e+i*s,a,l)!==null}function $R(t,e,n,i,s=0){const r=Math.hypot(e.x,e.z);if(r<1e-9)return{vx:e.x,vz:e.z};const a=i??r*jd;if(!(a>0))return{vx:e.x,vz:e.z};const o=e.x/r,l=e.z/r,c=-l,u=o;let h=null;for(const T of n){const M=T.x-t.x,w=T.z-t.z,R=T.r+s,x=M*o+w*l,b=M*c+w*u;x<=0||x-R>a||Math.abs(b)>=R||(!h||x<h.along)&&(h={rx:M,rz:w,along:x,lat:b,c:R})}if(!h)return{vx:e.x,vz:e.z};const d=h.lat>0?-1:1,p=Math.hypot(h.rx,h.rz),g=h.rx/p,_=h.rz/p,f=p>h.c?Math.asin(h.c/p):Math.PI/2,m=Math.cos(f),v=Math.sin(f)*d;return{vx:(g*m-_*v)*r,vz:(_*m+g*v)*r}}const N0=3.5,qR=16,YR=3,U0=1e3,KR=2e3;function ZR(t,e){return(Math.max(0,t)+Math.max(0,e))/2}function JR(t){return(Ht(t,0,1)*2-1)*YR}function jR(t){return U0+Ht(t,0,1)*(KR-U0)}function QR(t,e,n,i,s,r){if(i===null||r||t>Dd||i<N0)return d_(t,e,n);const a=Ht(i+s,N0,qR);return n?Math.max(a,u_):a}const e2=700,F0=250,t2=500,n2=x_;function ef(t,e){return Math.min(AR*Math.max(0,t),n2/Math.max(1,e))}function i2(t,e,n,i){const s=i?i==="right"?1:-1:n<.5?1:-1;return{startMs:t,untilMs:t+e2,flipAtMs:t+F0+Ht(e,0,1)*(t2-F0),side:s}}function tf(t,e){return!t||e<t.startMs||e>=t.untilMs?0:e<t.flipAtMs?t.side:t.side===1?-1:1}function fr(t,e,n,i){if(Wd(n))return wc(t,n);const s=da(Oe[t].kind);if(!e)return s;const r=Vd(e,t),a=Ht(s,r.min,r.max);return i!==void 0&&i<=a?r.min:a}const s2={ranged:[{min:6.6,max:30},{min:8,max:26.6},{min:9.4,max:23.4},{min:10,max:20.6},{min:11.4,max:18.6},{min:12,max:16.6}],melee:[{min:.8,max:3},{min:.8,max:2.6},{min:.8,max:2.2},{min:.8,max:1.8},{min:.8,max:1.6},{min:.8,max:1.4}]};function r2(t,e){const n=s2[Oe[e].kind],i=Math.min(n.length-1,Math.max(0,Math.floor(t)||0)),s=Oe[e].kind==="ranged"?bc(e):1;return{min:n[i].min*s,max:n[i].max*s}}const V_=30;function W_(t,e){return Oe[e].kind!=="ranged"||bc(e)<1?{...t}:{min:t.min,max:Math.max(t.max,V_)}}const a2=V_;function o2(t){return Math.max(t,a2)*Ih.max}function l2(t,e,n){return t+Math.max(0,e)*(n/1e3)}function c2(t){return Oe[t.weapon].kind==="ranged"&&t.approaching&&t.intent&&!t.windingUp&&!t.tumbling&&t.cooldownReady&&t.distWorld<=t.lockRange&&t.losClear}const zr={normal:.25,rare:.15,super:.05},u2=[{id:"back:ribbon",label:"リボン",kind:"back",value:"ribbon",rarity:"normal",unlockable:!0},{id:"weapon:hammer",label:"ハンマー",kind:"weapon",value:"hammer",rarity:"normal",unlockable:!0},{id:"ear:rabbit",label:"うさ耳",kind:"ear",value:"rabbit",rarity:"rare",unlockable:!0},{id:"back:jet",label:"ジェットパック",kind:"back",value:"jet",rarity:"rare",unlockable:!0},{id:"ear:headgear",label:"ヘッドギア",kind:"ear",value:"headgear",rarity:"super",unlockable:!0},{id:"weapon:dagger",label:"デュアルダガー",kind:"weapon",value:"dagger",rarity:"super",unlockable:!0}];function h2(t,e){const n=Math.min(.999999,Math.max(0,e)),i=n<zr.super?["super","rare","normal"]:n<zr.super+zr.rare?["rare","normal"]:n<zr.super+zr.rare+zr.normal?["normal"]:[];if(i.length===0)return{droppedId:null,rarity:null,bonusCoins:0};for(const s of i){const r=u2.filter(a=>a.rarity===s&&!t.includes(a.id));if(r.length>0){const a=n*997%1;return{droppedId:r[Math.floor(a*r.length)%r.length].id,rarity:s,bonusCoins:0}}}return{droppedId:null,rarity:null,bonusCoins:50}}function d2(t,e){return t?{coins:35+Math.max(0,Math.floor(e)||0)*10}:{coins:8}}const cr=[{name:"ブロンズ",minWins:0},{name:"シルバー",minWins:5},{name:"ゴールド",minWins:12},{name:"プラチナ",minWins:22},{name:"ダイヤ",minWins:35},{name:"マスター",minWins:55}];function ur(t){let e=0;for(let i=0;i<cr.length;i++)t>=cr[i].minWins&&(e=i);const n=e+1<cr.length?cr[e+1]:null;return{rank:cr[e],index:e,next:n,winsToNext:n?n.minWins-t:0}}const mu=[{name:"ミント",personality:"cheerful",weapon:"blaster",hairStyle:"twin",hairColor:"#57b96a",outfitColor:"#3cb8a6",ear:"cat",back:"wing"},{name:"ソラ",personality:"free",weapon:"blaster",hairStyle:"short",hairColor:"#5aa7e5",outfitColor:"#5aa7e5",ear:"antenna",back:"none"},{name:"ピノ",personality:"shy",weapon:"wand",hairStyle:"braid",hairColor:"#b58a3c",outfitColor:"#e5a83c",ear:"none",back:"pack"},{name:"カエデ",personality:"calm",weapon:"blade",hairStyle:"long",hairColor:"#a03c2e",outfitColor:"#9a6ff0",ear:"none",back:"ribbon"},{name:"ユズ",personality:"aggressive",weapon:"hammer",hairStyle:"ponytail",hairColor:"#e5a83c",outfitColor:"#e56363",ear:"cat",back:"none"},{name:"リン",personality:"cautious",weapon:"wand",hairStyle:"bob",hairColor:"#666f7a",outfitColor:"#7a6ff0",ear:"headgear",back:"pack"},{name:"アカリ",personality:"aggressive",weapon:"dagger",hairStyle:"twin",hairColor:"#e56363",outfitColor:"#e5639a",ear:"rabbit",back:"jet"},{name:"ハヤテ",personality:"cheerful",weapon:"missile",hairStyle:"short",hairColor:"#d9d9e3",outfitColor:"#5a6b8c",ear:"antenna",back:"jet"},{name:"シズク",personality:"calm",weapon:"blade",hairStyle:"braid",hairColor:"#3cb8a6",outfitColor:"#4455cc",ear:"antenna",back:"wing"}];function f2(t){return{spec:mu[Math.floor(Math.min(.999999,Math.max(0,t))*mu.length)%mu.length]}}const p2=6,m2=3.33,g2=10;function _2(t){return t==="foe_low_hp"?"foe_tumbling":t==="self_low_hp"?"windup_ranged":null}function x2(t,e){let n=t.rangeBand;const i=n&&typeof n=="object"?n:null;if(Oe[e].kind==="ranged"&&i&&typeof i.min=="number"&&typeof i.max=="number"&&Number.isFinite(i.min)&&Number.isFinite(i.max)&&i.max<=p2){const r=a=>Math.round(a*m2*100)/100;n={min:r(i.min),max:r(i.max)}}const s=Array.isArray(t.gambits)?t.gambits.map(r=>{if(!r||typeof r!="object")return r;const a=r,o=_2(a.cond);if(o){const l={...a,cond:o};return delete l.param,l}return a.cond==="foe_far"&&typeof a.param=="number"&&a.param<g2?{...a,param:A_}:r}):t.gambits;return{rangeBand:n,gambits:s}}const Fh=3,X_=3,v2=4e3,M2=5,y2=Ro;function S2(t=0){return{lamps:Fh,used:0,lastAttackAt:t,lastThreatAt:t,lastRegenAt:t}}function b2(t,e,n){return t||n<e}function E2(t,e,n){return e||t.lamps<=0?!1:(t.lamps-=1,t.used+=1,t.lastThreatAt=n,!0)}function T2(t,e,n){if(e&&(t.lastAttackAt=n),t.lamps>=X_)return!1;const i=Math.max(t.lastAttackAt,t.lastThreatAt,t.lastRegenAt);return n-i<v2?!1:(t.lamps+=1,t.lastRegenAt=n,!0)}function A2(t,e=jt){const n=Math.hypot(t.shotVel.x,t.shotVel.z),i=n<1e-9?1:-t.shotVel.z/n,s=n<1e-9?0:t.shotVel.x/n,r=(t.center.x-t.shotFrom.x)*i+(t.center.z-t.shotFrom.z)*s,a=t.vel.x*i+t.vel.z*s,o=1e-6,l=r>o?1:r<-o||a<-o?-1:1,c=p=>{const g=M2+(p===l?0:Math.abs(r));return{x:t.center.x+i*p*g,z:t.center.z+s*p*g,dirX:i*p,dirZ:s*p,side:p}},u=p=>Math.hypot(p.x,p.z)>Un||Fn(t.center.x,t.altitude,t.center.z,p.x,t.altitude,p.z,t.bodyR,e)!==null,h=c(l);if(!u(h))return h;const d=c(l===1?-1:1);return u(d)?h:d}const Qr={blade:{short:"ブレード",ammo:0,carry:2,size:[.12,.12,.9]},hammer:{short:"ハンマー",ammo:0,carry:5,size:[.3,.3,.9]},dagger:{short:"ダガー",ammo:0,carry:1,size:[.08,.08,.45]},fist:{short:"素手",ammo:0,carry:0,size:[.1,.1,.1]},blaster:{short:"ブラスター",ammo:6,carry:3,size:[.16,.22,.62]},wand:{short:"ステッキ",ammo:5,carry:3,size:[.14,.14,.95]},shotgun:{short:"散弾",ammo:5,carry:3,size:[.16,.2,.8]},cannon:{short:"キャノン",ammo:4,carry:6,size:[.3,.32,1.15]},missile:{short:"ミサイル",ammo:3,carry:5,size:[.36,.32,.6]},rocket:{short:"ロケット",ammo:3,carry:3,size:[.2,.2,.85]},mortar:{short:"迫撃砲",ammo:4,carry:5,size:[.26,.26,.8]},mine:{short:"機雷",ammo:3,carry:2,size:[.5,.3,.36]}};function O0(t){const e=Qr[t].ammo;return{id:t,left:e,max:e,dropped:!1}}function w2(t){let e=0;for(const n of t)e=e*31+n.charCodeAt(0)>>>0;return e}const $_=t=>Oe[t].kind==="ranged";function R2(t){return $_(t)?{arms:[t],mines:!0}:{arms:["rocket",t],mines:!1}}const C2={blaster:[["blaster"],["blaster","shotgun"],["blaster","shotgun","cannon"]],wand:[["wand"],["wand","cannon"],["wand","cannon","mortar"]],missile:[["missile"],["missile","rocket"],["missile","rocket","mortar"]]};function L2(t,e,n){var c;const i=Math.min(5,Math.max(0,Math.floor(e)||0)),s=i>=4?2:i>=2?1:0,r=w2(n)+i*7;if(!$_(t))return{arms:s>=1?["rocket",t]:[t],mines:!1};const a=((c=C2[t])==null?void 0:c[s])??[t],o=a[r%a.length],l=[o];return s===2&&o!=="rocket"&&(r>>>2)%2===0&&l.push("rocket"),{arms:l,mines:i>=3||i>=1&&(r>>>4)%3!==0}}function q_(t){return t.isPlayer?t.weapon===t.main?{...t.saved}:Gd(t.weapon):r2(t.rankIndex,t.weapon)}const P2=.02;function Y_(t,e){let n=Oe[t].move;for(const i of e)n*=1-P2*Qr[i].carry;return n}function K_(t,e){const n=[];let i=!1;for(const s of t)if(!s.dropped){if(!i&&s.id===e){i=!0;continue}n.push(s.id)}return n}function I2(t){for(const e of t)if(!e.dropped&&e.id!=="mine")return e.id;return"fist"}const Z_={aggressive:{dumpAt:1,conserveAt:0,mineGapMs:4500},cheerful:{dumpAt:1,conserveAt:0,mineGapMs:3500},free:{dumpAt:2,conserveAt:0,mineGapMs:3e3},calm:{dumpAt:1,conserveAt:1,mineGapMs:3e3},cautious:{dumpAt:0,conserveAt:2,mineGapMs:2600},shy:{dumpAt:0,conserveAt:2,mineGapMs:2400}},D2=.35,N2=70;function U2(t){const e=Z_[t.personality];if(t.left<=0||t.left>e.dumpAt)return null;const n=Oe[t.weapon].move<1;switch(t.personality){case"aggressive":return"残り1発は当てにしない。軽くして詰める";case"cheerful":return n?"重い。残り1発は捨てて身軽に":null;case"free":return t.rand<D2?"気が変わった。もう捨てる":null;case"calm":return n&&t.heat>=N2?"熱がきつい。重い武器を手放す":null;default:return null}}function J_(t,e){return!!e&&e.max>0&&e.left>0&&e.left<=t.conserveAt}const Bt={armMs:700,triggerR:3,fuseMs:320,blastR:4.4,noticeDist:14,avoidR:6.5,max:8,ahead:2.5,gap:7};function F2(t){return Math.min(.95,Math.max(0,.35+.55*t))}function O2(t){return Math.min(.95,Math.max(0,.3+.6*t))}function z2(t){return t.inCover?"塔の陰の出口に置く":t.plan==="kite"&&t.distWorld<=30?"下がる道に置く":t.distWorld<=18&&t.foeClosing>=6?"詰めてくる相手の前に置く":t.ownLamps<=1&&t.distWorld<=16?"灯が残り1。足元を固める":t.stalledMs>=5e3&&t.distWorld<=24?"膠着。相手の通り道に置く":null}function B2(t,e,n,i=Bt.avoidR,s=Bt.triggerR){const r=n.x-t.x,a=n.z-t.z,o=Math.hypot(r,a),l=Math.hypot(e.x,e.z);if(o>=i||o<1e-6||l<1e-6)return{x:e.x,z:e.z};const c=r/o,u=a/o,h=e.x*c+e.z*u;if(h<=0)return{x:e.x,z:e.z};const d=Math.min(1,Math.max(0,1-(o-s)/Math.max(1e-6,i-s))),p=h*(.4+.6*d);let g=e.x-c*p,_=e.z-u*p;const m=e.x*-u+e.z*c<0?-1:1;g+=-u*m*p,_+=c*m*p;const v=Math.hypot(g,_);return v<1e-6?{x:-u*m*l,z:c*m*l}:{x:g/v*l,z:_/v*l}}const k2=t=>t==="strafe"||t==="evade";function H2(t){const e=k2(t.action)?t.side==="left"?"（左）":"（右）":"";return`${T_[t.action]}${e}`}function G2(t){return`${I_(t,!0)} → ${H2(t)}`}function V2(t,e){if(!Array.isArray(t))return[];const n=new Set(e.map(s=>s.id)),i=[];for(const s of t)typeof s=="string"&&n.has(s)&&!i.includes(s)&&i.push(s);return i}function W2(t,e){const n=[];return t.forEach((i,s)=>{e.includes(i.id)||n.push({rule:i,no:s+1})}),n}const bs={minCutIntervalMs:2600,blendMs:450,hardCutDist:14,killcamBlendMs:700,foeCutMs:1100,missileCutMs:1300,dollyRiseMs:160,dollyHoldMs:220,dollyReleaseMs:380,dollyAmount:.045,approachFarDist:90,approachNearDist:25,fovBase:44,fovWide:46,fovDolly:43.5,killcamFollowBreakupMs:1500,killcamFollowGroundMs:600,killcamHoldMs:1400,aimRate:3.5},z0={back:8,height:-.5,shoulder:1.5},X2={back:4.7,height:-.35,shoulder:1.2},j_=1.2,Rc=.6,B0=.95;function Q_(t){return{shot:"base",since:t,until:1/0,lastCutAt:t,cuts:0,dollyFrom:-1/0,dollyLast:-1/0}}const Po=t=>Math.min(1,Math.max(0,t)),lo=t=>{const e=Po(t);return e*e*(3-2*e)},ea=(t,e,n)=>t+(e-t)*n,k0=(t,e,n)=>({x:ea(t.x,e.x,n),y:ea(t.y,e.y,n),z:ea(t.z,e.z,n)});function ex(t,e,n){const i=Po((e-t.dollyFrom)/n.dollyRiseMs),s=1-Po((e-t.dollyLast-n.dollyHoldMs)/n.dollyReleaseMs);return Math.min(i,s)}function $2(t,e,n=bs){return lo(ex(t,e,n))}function q2(t,e,n,i=bs){if(e==="ko")return t.shot==="killcam"?t:{...t,shot:"killcam",since:n,until:1/0,lastCutAt:n,cuts:t.cuts+1};if(t.shot==="killcam")return t;if(e==="playerFire"){const r=ex(t,n,i);return{...t,dollyFrom:n-r*i.dollyRiseMs,dollyLast:n}}if(t.shot==="foeCut")return e==="foeSalvo"?{...t,shot:"missileCut",since:n,until:n+i.missileCutMs}:t;if(t.shot!=="base"||n-t.lastCutAt<i.minCutIntervalMs)return t;const s=e==="foeSalvo";return{...t,shot:s?"missileCut":"foeCut",since:n,until:n+(s?i.missileCutMs:i.foeCutMs),lastCutAt:n,cuts:t.cuts+1}}function Y2(t,e,n){return!(t.shot==="foeCut"||t.shot==="missileCut")||!(e>=t.until||t.shot==="missileCut"&&!n&&e-t.since>250)?t:{...t,shot:"base",since:e,until:1/0,lastCutAt:e,cuts:t.cuts+1}}function K2(t,e,n,i=bs){const s=n?i.killcamFollowBreakupMs:i.killcamFollowGroundMs;return e-t.since<s?"follow":"orbit"}function gu(t,e){return{...t,shoulder:t.shoulder*Math.min(1,Math.max(.45,e))}}function co(t,e){const n=e.x-t.x,i=e.z-t.z,s=Math.hypot(n,i),r=Math.max(-B0,Math.min(B0,Math.atan2(e.y-t.y,s)));return{yaw:s>1e-6?Math.atan2(n,i):0,pitch:r}}function H0(t,e,n){let i=(e-t)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),t+i*n}function Z2(t,e,n=bs){const i=n.aimRate*Math.min(1,Math.max(.25,t/4));return 1-Math.exp(-i*e)}const ri=t=>({x:t.x,y:t.y+j_,z:t.z});function tx(t,e){let n=0,i=0,s=0,r=0;for(const l of e){const c=l.x-t.x,u=l.y-t.y,h=l.z-t.z,d=Math.hypot(c,u,h);d<1e-6||(n+=c/d,i+=u/d,s+=h/d,r+=d)}const a=Math.hypot(n,i,s);if(a<1e-6||r<=0)return e.length>0?{...e[0]}:{...t,z:t.z+1};const o=Math.max(1,r/e.length);return{x:t.x+n/a*o,y:t.y+i/a*o,z:t.z+s/a*o}}const J2=.3;function _u(t,e,n,i,s,r){const a=ri(t),o=Math.min(i,J2),l=Math.cos(o),c={x:Math.sin(n)*l,y:Math.sin(o),z:Math.cos(n)*l},u={x:-Math.cos(n),z:Math.sin(n)},h={x:a.x-c.x*s.back+u.x*s.shoulder,y:Math.max(Rc,a.y-c.y*s.back+s.height),z:a.z-c.z*s.back+u.z*s.shoulder};return{pos:h,look:tx(h,r??[a,ri(e)])}}const Wt={fovNear:50,fovFar:36,backNear:6,backFar:8.6,nearDist:12,farDist:60,height:2.4,shoulder:.75,lookBias:.75,lookBiasFar:.62,aboveMax:8,heightPerAbove:.3,shoulderAbove:.75,meleeDist:8,meleeSpan:6,meleeBack:1,meleeHeight:.6,meleeShoulder:.4,meleeYaw:.85,dollyBack:.06,dollyFov:1.5};function j2(t){const e=lo((t.dist-Wt.nearDist)/(Wt.farDist-Wt.nearDist)),n=lo((Wt.meleeDist-t.dist)/Wt.meleeSpan),i=Math.min(Wt.aboveMax,Math.max(0,t.above)),s=Po(t.dolly),r=Math.min(1,Math.max(.45,t.aspect))/.46;return{params:{back:(ea(Wt.backNear,Wt.backFar,e)+Wt.meleeBack*n)*(1-Wt.dollyBack*s),height:Wt.height-Wt.heightPerAbove*i+Wt.meleeHeight*n,shoulder:(Wt.shoulder+Wt.shoulderAbove*lo(i/3)+Wt.meleeShoulder*n)*r,yawOffset:Wt.meleeYaw*n,lookBias:ea(Wt.lookBias,Wt.lookBiasFar,e)},fov:ea(Wt.fovNear,Wt.fovFar,e)-Wt.dollyFov*s}}function Q2(t,e,n,i){const s=p=>{const g=p.x-t.x,_=p.y-t.y,f=p.z-t.z,m=Math.hypot(g,_,f);return m<1e-6?{x:0,y:0,z:0,len:0}:{x:g/m,y:_/m,z:f/m,len:m}},r=s(e),a=s(n),o=Po(i),l=r.x*(1-o)+a.x*o,c=r.y*(1-o)+a.y*o,u=r.z*(1-o)+a.z*o,h=Math.hypot(l,c,u);if(h<1e-6)return{...n};const d=Math.max(1,a.len);return{x:t.x+l/h*d,y:t.y+c/h*d,z:t.z+u/h*d}}function eC(t,e,n,i){const s=ri(t),r=n+i.yawOffset,a=Math.sin(r),o=Math.cos(r),l={x:s.x-a*i.back-o*i.shoulder,y:Math.max(Rc,s.y+i.height),z:s.z-o*i.back+a*i.shoulder};return{pos:l,look:Q2(l,s,ri(e),i.lookBias)}}function G0(t,e,n,i){const s={x:t.x,y:t.y+j_,z:t.z};return{pos:{x:s.x+Math.sin(e)*n,y:Math.max(Rc,s.y+i),z:s.z+Math.cos(e)*n},look:{x:s.x,y:s.y-.1,z:s.z}}}function tC(t,e,n){return n<=0?1:lo((t-e)/n)}function nC(t,e,n=bs){return Math.hypot(e.pos.x-t.pos.x,e.pos.y-t.pos.y,e.pos.z-t.pos.z)>n.hardCutDist}function iC(t,e,n){return{pos:k0(t.pos,e.pos,n),look:k0(t.look,e.look,n)}}function sC(t,e,n,i,s=.82){const r={x:t.look.x-t.pos.x,y:t.look.y-t.pos.y,z:t.look.z-t.pos.z},a=Math.hypot(r.x,r.y,r.z)||1;r.x/=a,r.y/=a,r.z/=a;let o={x:-r.z,y:0,z:r.x};const l=Math.hypot(o.x,o.z);l<1e-6?o={x:1,y:0,z:0}:(o.x/=l,o.z/=l);const c={x:o.y*r.z-o.z*r.y,y:o.z*r.x-o.x*r.z,z:o.x*r.y-o.y*r.x},u={x:e.x-t.pos.x,y:e.y-t.pos.y,z:e.z-t.pos.z},h=u.x*r.x+u.y*r.y+u.z*r.z;if(h<=.1)return!1;const d=Math.tan(n*Math.PI/360),p=(u.x*o.x+u.y*o.y+u.z*o.z)/h,g=(u.x*c.x+u.y*c.y+u.z*c.z)/h;return Math.abs(p)<=d*i*s&&Math.abs(g)<=d*s}function nx(t,e,n){if(e<=0)return t;const i={x:t.pos.x-t.look.x,y:t.pos.y-t.look.y,z:t.pos.z-t.look.z},s=Math.hypot(i.x,i.y,i.z)||1,r={x:t.pos.x+i.x/s*e,y:Math.max(Rc,t.pos.y+i.y/s*e),z:t.pos.z+i.z/s*e};return{pos:r,look:n?tx(r,n):t.look}}function rC(t,e,n,i,s,r=1.5,a=16,o=.82){for(let l=0;l<=a;l++){const c=nx(t,l*r,s);if(e.every(u=>sC(c,u,n,i,o)))return l*r}return a*r}function aC(t,e,n){return t+((e?1:0)-t)*(1-Math.exp(-2.8*n))}const oC={aggressive:.18,cautious:.45,calm:.39,cheerful:.29,free:.25,shy:.49};function lC(t,e){return oC[t]+Math.min(5,Math.max(0,e))*.075}const Wr=Ao,ix=4,Oh=new Map,sx=(t,e)=>`${t},${e}`;for(const t of jt){const e=Ao+t.r+ix+1e-6;for(let n=Math.floor((t.x-e)/Wr);n<=Math.floor((t.x+e)/Wr);n++)for(let i=Math.floor((t.z-e)/Wr);i<=Math.floor((t.z+e)/Wr);i++){const s=sx(n,i),r=Oh.get(s);r?r.push(t):Oh.set(s,[t])}}const cC=[];function uC(t,e,n,i,s=jt){const r=i+.25,a=s===jt&&r>=0&&r<=ix?Oh.get(sx(Math.floor(t.x/Wr),Math.floor(t.z/Wr)))??cC:s,o=(d,p)=>Math.hypot(d.x-p.x,d.z-p.z),l=d=>Math.hypot(d.x,d.z)<=Un-r&&Ch(d,a)>=r,c=(d,p)=>!Id(d.x,d.z,p.x,p.z,r,a);let u=null,h=Ao;for(const d of a){if(o(t,d)-d.r>Ao)continue;const p=Math.atan2(d.z-e.z,d.x-e.x),g=d.r+r+.65;for(const _ of[p,p+.37,p-.37]){const f={x:d.x+Math.cos(_)*g,z:d.z+Math.sin(_)*g};if(!l(f)||!Fn(e.x,e.y,e.z,f.x,n,f.z,-.25,[d]))continue;const m=o(t,f);if(!(m>=h)){if(c(t,f)){u={point:f,via:null,tower:d},h=m;continue}for(const v of[-1,1]){const T=p+v*Math.PI/2,M={x:d.x+Math.cos(T)*g*2,z:d.z+Math.sin(T)*g*2},w=o(t,M)+o(M,f);w>=h||!l(M)||!c(t,M)||!c(M,f)||(u={point:f,via:M,tower:d},h=w)}}}}return u}function rx(t){const e=nw(t);return Oe[t].kind==="ranged"?Math.round(e*1.4):e}function hC(t,e,n,i){const s=t.x-e.x,r=t.z-e.z;if(!B_(n,{x:-s,z:-r}))return 0;const a=Math.cos(n)*s-Math.sin(n)*r;return Math.abs(a)<1e-6?i:a>0?1:-1}const $o=t=>Math.min(1,Math.max(0,t)),V0=["duel","press","kite","peek","orbit","high"],W0={duel:"撃ち合う",press:"詰めて圧をかける",kite:"離れて立て直す",peek:"塔の陰から撃つ",orbit:"大きく回り込む",high:"頭上を取る"},dC={duel:"撃ち合い",press:"詰める",kite:"離れる",peek:"塔から撃つ",orbit:"回り込む",high:"頭上を取る"},nf={aggressive:{holdBias:.15,heatLand:88,evadeLean:.45,coverWaitMs:450,feintUp:.2,feintBack:0},cautious:{holdBias:.75,heatLand:68,evadeLean:-.3,coverWaitMs:1100,feintUp:0,feintBack:.4},calm:{holdBias:.5,heatLand:76,evadeLean:0,coverWaitMs:850,feintUp:.1,feintBack:.2},cheerful:{holdBias:.4,heatLand:84,evadeLean:.2,coverWaitMs:600,feintUp:.35,feintBack:0},free:{holdBias:.55,heatLand:80,evadeLean:0,coverWaitMs:700,feintUp:.3,feintBack:.3},shy:{holdBias:.95,heatLand:64,evadeLean:-.5,coverWaitMs:1300,feintUp:0,feintBack:.5}},fC={aggressive:{duel:30,press:40,kite:4,peek:4,orbit:16,high:16},cautious:{duel:30,press:8,kite:22,peek:30,orbit:10,high:6},calm:{duel:34,press:16,kite:14,peek:18,orbit:18,high:12},cheerful:{duel:30,press:22,kite:8,peek:6,orbit:24,high:22},free:{duel:18,press:18,kite:14,peek:14,orbit:20,high:22},shy:{duel:26,press:4,kite:32,peek:30,orbit:8,high:4}},X0=1,pC=65,mC=60,gC=6e3,_C=2400,xC={duel:2400,press:2600,kite:2e3,peek:3800,orbit:2400,high:2800},vC=900;function MC(t){const e={...fC[t.personality]},n={},i={},s=$o(t.skill),r=(l,c,u)=>{const h=1+(c-1)*s;e[l]*=h,h>(i[l]??1)&&(i[l]=h,n[l]=u)},a=t.personality==="aggressive",o=t.personality==="cautious"||t.personality==="shy"||t.personality==="calm";if(e.duel*=1.6-.9*s,t.ownLamps<=X0){const l=`灯が残り${Math.max(0,t.ownLamps)}`;r("press",a?.8:.35,l),r("kite",a?1.3:2.2,l),r("peek",a?1.3:2.4,l),r("high",.6,l)}if(t.foeLamps<=X0&&t.ownLamps>t.foeLamps){const l=`相手の灯が残り${Math.max(0,t.foeLamps)}`;r("press",2.4,l),r("kite",.4,l)}return t.foeOverheated?(r("press",3,"相手が過熱"),r("kite",.3,"相手が過熱")):t.foeHeat>=pC&&(r("press",1.9,"相手の熱が高い"),r("high",.7,"相手の熱が高い")),t.ownHeat>=mC&&(r("high",.2,"熱が高い"),r("press",.7,"熱が高い"),r("peek",1.8,"熱が高い"),r("kite",1.4,"熱が高い")),t.foeHidden&&(r("duel",.5,"相手が塔の陰"),r("orbit",o?1.6:3.2,"相手が塔の陰"),o&&r("kite",1.8,"相手が塔の陰。深追いしない")),t.stalledMs>=gC&&(r("press",3,"膠着"),r("orbit",2,"膠着"),e.kite=0,e.peek*=.2),t.current!=="duel"&&(e[t.current]*=.5),t.coverNear||(e.peek=0),t.melee&&(e.kite=0,e.peek=0,e.high=0),{weights:e,reasons:n}}function yC(t,e){const{weights:n,reasons:i}=MC(t);let s=0;for(const a of V0)s+=Math.max(0,n[a]);if(!(s>0))return{plan:"duel",reason:null};let r=Math.min(.999999,Math.max(0,e))*s;for(const a of V0)if(r-=Math.max(0,n[a]),r<0)return{plan:a,reason:i[a]??null};return{plan:"duel",reason:null}}function SC(t,e){return xC[t]+$o(e)*vC}const bC=7,EC=3,TC=6,AC=-3,wC=2;function RC(t,e,n,i){const s=(t.min+t.max)/2;if(i)return{band:{min:t.min,max:t.max},hold:s};const r=Math.min((t.max-t.min)/2,bC);if(e==="press")return{band:{min:t.min*.85,max:t.max},hold:Math.max(t.min*.9,s-r*.9)};if(e==="kite"){const a=Math.min(s+r*.9+EC,t.max*1.45);return{band:{min:s,max:Math.max(t.max,a*1.15)},hold:a}}return{band:{min:t.min,max:t.max},hold:s+r*($o(n)*2-1)*.6}}function CC(t){return t==="high"?TC:t==="press"?AC:null}function LC(t,e){return t==="free"?$o(e)-.5:nf[t].evadeLean}const PC=10;function ax(t,e,n,i){const s=-e*n+t*i,r=t*n+e*i,a=Math.hypot(s,r)||1;return{x:s/a,z:r/a}}function IC(t,e){const n=nf[t],i=$o(e);return i<n.feintUp?"up":i<n.feintUp+n.feintBack?"back":"base"}const Ct="#2a2f38",ns="#3b424d",ei="#15181f",It="#4fe3ff",Tl="#ffb347",$0="#5fe8ff",q0="#ffd9c0";function ti(t,e={}){const n=new Ys({color:t,metalness:e.metal??.7,roughness:e.rough??.42,flatShading:e.flat??!1,transparent:e.opacity!==void 0,opacity:e.opacity??1});return e.emissive!==void 0&&(n.emissive.set(e.emissive),n.emissiveIntensity=e.glow??1.3),n}function is(t,e=1.4,n){return ti(t,{metal:.2,rough:.3,emissive:t,glow:e,opacity:n})}const wn={metal:.12,rough:.58},Y0={metal:.03,rough:.72};function K0(t,e){return new Se(t).multiplyScalar(e).getStyle()}function DC(t,e){return new Se(t).lerp(new Se("#ffffff"),e).getStyle()}class NC{constructor(e){te(this,"group",new Nt);te(this,"inner",new Nt);te(this,"head",new Nt);te(this,"armR",new Nt);te(this,"eyes",[]);te(this,"mouth");te(this,"coreMat",null);te(this,"allMats",[]);te(this,"flash",!1);te(this,"swingAt",-1);te(this,"fallen",!1);te(this,"fallT",0);te(this,"celebrate",!1);te(this,"bank",0);te(this,"lean",0);te(this,"expression","normal");te(this,"flames",[]);te(this,"thrusterOn",!1);te(this,"thrusterT",0);te(this,"weaponTip",new xt);this.group.add(this.inner),this.build(e)}reg(e){const n=e.material;return n&&"emissive"in n&&this.allMats.push({m:n,em:n.emissive.clone(),ei:n.emissiveIntensity}),e}box(e,n,i,s,r,a,o,l){const c=new Ye(new Si(e,n,i),ti(s,l));return c.position.set(r,a,o),this.reg(c)}glowBox(e,n,i,s,r,a,o,l=1.4){const c=new Ye(new Si(e,n,i),is(s,l));return c.position.set(r,a,o),this.reg(c)}cyl(e,n,i,s,r,a,o,l=12,c){const u=new Ye(new mr(e,n,i,l),ti(s,c));return u.position.set(r,a,o),this.reg(u)}sphere(e,n,i,s,r,a=[1,1,1],o){const l=new Ye(new hs(e,20,16),ti(n,o));return l.position.set(i,s,r),l.scale.set(a[0],a[1],a[2]),this.reg(l)}glowSphere(e,n,i,s,r,a=1.6){const o=new Ye(new hs(e,12,10),is(n,a));return o.position.set(i,s,r),this.reg(o)}addFlame(e,n,i,s=1){const r=new Nt;r.position.copy(n),i==="back"&&(r.rotation.x=Math.PI/2);const a=new Ye(new ls(.07*s,.42*s,10),new Ys({color:$0,emissive:$0,emissiveIntensity:1.6,transparent:!0,opacity:.5,depthWrite:!1}));a.rotation.x=Math.PI,a.position.y=-.21*s,r.add(a);const o=new Ye(new ls(.04*s,.3*s,8),new Ys({color:Tl,emissive:Tl,emissiveIntensity:2.2,transparent:!0,opacity:.9,depthWrite:!1}));o.rotation.x=Math.PI,o.position.y=-.15*s,r.add(o),r.visible=!1,r.scale.y=.01,e.add(r),this.flames.push(r)}build(e){const n=e.outfitColor,i=K0(n,.55),s=e.hairColor,r=K0(s,.72),a=e.eyeColor,o=DC(a,.25),l=e.outfitPattern,c=l==="check"?i:n,u=l==="check"?n:i,h="#eef3f8",d=this.inner;for(const y of[-1,1]){const A=.16*y;d.add(this.sphere(.085,ns,A,.84,0)),d.add(this.cyl(.065,.06,.3,ns,A,.66,0,10)),d.add(this.box(.17,.2,.17,c,A,.69,.01)),d.add(this.sphere(.08,Ct,A,.5,0)),d.add(this.box(.1,.08,.05,u,A,.52,.09)),d.add(this.cyl(.06,.05,.32,ns,A,.32,0,10)),d.add(this.box(.16,.3,.12,c,A,.31,.06)),d.add(this.glowBox(.04,.2,.015,It,A,.31,.125)),l==="stripe"&&d.add(this.box(.165,.03,.125,h,A,.22,.06,{metal:.5})),d.add(this.box(.19,.13,.3,Ct,A,.065,.04)),d.add(this.box(.2,.08,.14,u,A,.11,.14));const D=this.cyl(.045,.055,.08,ei,A,.09,-.14,10);D.rotation.x=Math.PI/2,d.add(D),this.addFlame(d,new P(A,.09,-.18),"back",.45)}d.add(this.box(.4,.2,.28,ns,0,.92,0)),d.add(this.box(.46,.07,.34,Ct,0,1,0)),d.add(this.glowBox(.18,.02,.015,It,0,1,.175));for(const y of[-1,1]){const A=this.box(.19,.3,.035,c,.115*y,.8,.17);A.rotation.x=-.22,A.rotation.z=-.08*y,d.add(A);const D=this.box(.04,.32,.26,u,.26*y,.79,-.01);D.rotation.z=.25*y,d.add(D),l==="dot"&&d.add(this.glowSphere(.02,It,.115*y,.7,.2))}const p=this.box(.38,.28,.035,u,0,.8,-.17);p.rotation.x=.25,d.add(p),d.add(this.cyl(.17,.19,.2,ns,0,1.12,0,12)),d.add(this.cyl(.2,.18,.05,ei,0,1.12,0,12)),d.add(this.box(.5,.34,.34,c,0,1.38,0));const g=this.box(.44,.14,.12,u,0,1.5,.17);g.rotation.x=-.6,d.add(g);for(const y of[-1,1]){const A=this.box(.2,.22,.07,u,.15*y,1.36,.18);if(A.rotation.y=.35*y,d.add(A),l==="stripe"){const D=this.box(.03,.2,.075,h,.21*y,1.36,.18,{metal:.5});D.rotation.y=.35*y,d.add(D)}l==="dot"&&d.add(this.glowSphere(.02,It,.15*y,1.46,.23))}const _=this.cyl(.1,.1,.05,ei,0,1.37,.21,6);_.rotation.x=Math.PI/2,d.add(_);const f=new Ye(new mr(.065,.065,.03,6),is(o,1.5));f.rotation.x=Math.PI/2,f.position.set(0,1.37,.245),d.add(this.reg(f)),this.coreMat=f.material,d.add(this.box(.3,.08,.24,Ct,0,1.58,0)),d.add(this.cyl(.07,.08,.14,q0,0,1.64,0,10,Y0));for(const y of[-1,1]){d.add(this.sphere(.09,Ct,.33*y,1.5,0));const A=new Nt;if(A.position.set(.43*y,1.58,0),A.rotation.z=-.3*y,d.add(A),A.add(this.box(.28,.2,.32,c,0,0,0)),A.add(this.box(.22,.07,.26,u,.02*y,.12,0)),A.add(this.glowBox(.02,.02,.26,It,.145*y,.03,0)),l==="stripe"&&A.add(this.box(.29,.035,.33,h,0,-.04,0,{metal:.5})),l==="dot")for(const D of[-.09,.09])A.add(this.glowSphere(.022,It,.146*y,-.04,D))}const m=new Nt;if(m.position.set(0,1.3,-.26),d.add(m),e.back!=="none"&&m.add(this.box(.3,.3,.12,Ct,0,.02,-.03)),e.back==="wing")for(const y of[-1,1]){m.add(this.box(.3,.06,.05,ns,.22*y,.1,-.08));const A=this.box(.72,.16,.03,c,.62*y,.26,-.1);A.rotation.z=.5*y,A.rotation.y=-.25*y,m.add(A);const D=this.glowBox(.66,.025,.035,It,.62*y,.26,-.1);D.rotation.copy(A.rotation),D.position.add(new P(.03*y,.07,0).applyEuler(A.rotation)),m.add(D);const F=this.box(.5,.12,.03,u,.5*y,0,-.1);F.rotation.z=.18*y,F.rotation.y=-.25*y,m.add(F),m.add(this.cyl(.05,.065,.14,ei,.34*y,0,-.1,10)),this.addFlame(m,new P(.34*y,-.07,-.1),"down",.8)}else if(e.back==="jet"){m.add(this.box(.42,.5,.2,Ct,0,.05,-.12)),m.add(this.box(.46,.1,.22,c,0,.26,-.12)),m.add(this.glowBox(.3,.02,.015,It,0,.1,-.225));for(const y of[-1,1]){m.add(this.cyl(.07,.095,.2,ei,.12*y,-.28,-.12,12)),m.add(this.glowBox(.09,.02,.09,Tl,.12*y,-.36,-.12,1)),this.addFlame(m,new P(.12*y,-.38,-.12),"down",1);const A=this.cyl(.04,.05,.1,ei,.17*y,.14,-.26,10);A.rotation.x=Math.PI/2,m.add(A),this.addFlame(m,new P(.17*y,.14,-.31),"back",.55)}}else if(e.back==="pack"){m.add(this.box(.46,.5,.22,u,0,0,-.13)),m.add(this.box(.4,.08,.24,Ct,0,.2,-.13)),m.add(this.glowBox(.26,.02,.015,It,0,-.1,-.245)),m.add(this.cyl(.015,.015,.5,Ct,.18,.45,-.14,6)),m.add(this.glowSphere(.03,o,.18,.72,-.14));for(const y of[-1,1]){const A=this.cyl(.04,.045,.56,Ct,.2*y,.34,0,10);A.rotation.x=Math.PI/2-.35,m.add(A);const D=this.cyl(.05,.05,.06,c,.2*y,.43,.26,10);D.rotation.x=Math.PI/2-.35,m.add(D),m.add(this.cyl(.04,.05,.1,ei,.14*y,-.29,-.13,10)),this.addFlame(m,new P(.14*y,-.34,-.13),"down",.6)}}else if(e.back==="ribbon"){for(const A of[-1,1]){const D=this.box(.34,.14,.025,c,.26*A,.1,-.1);D.rotation.z=.5*A,m.add(D);const F=this.glowBox(.3,.03,.03,It,.26*A,.1,-.1);F.rotation.z=.5*A,F.position.add(new P(0,.06,0).applyEuler(D.rotation)),m.add(F),m.add(this.box(.06,.34,.02,u,.1*A,-.3,-.1))}const y=this.cyl(.08,.08,.06,Ct,0,.1,-.11,8);y.rotation.x=Math.PI/2,m.add(y),m.add(this.glowSphere(.04,o,0,.1,-.15)),m.add(this.cyl(.04,.05,.1,ei,0,-.18,-.1,10)),this.addFlame(m,new P(0,-.23,-.1),"down",.55)}const v=y=>{const A=new Nt;return A.position.set(.33*y,1.5,0),A.add(this.cyl(.05,.045,.26,ns,0,-.15,0,10)),A.add(this.box(.12,.14,.12,u,.01*y,-.14,0)),A.add(this.sphere(.07,Ct,0,-.3,0)),A.add(this.cyl(.045,.04,.26,ns,0,-.45,0,10)),A.add(this.box(.14,.24,.15,c,0,-.46,0)),A.add(this.glowBox(.015,.14,.02,It,.075*y,-.46,.02)),l==="stripe"&&A.add(this.box(.145,.03,.155,h,0,-.4,0,{metal:.5})),A.add(this.box(.09,.1,.09,Ct,0,-.63,0)),A.rotation.z=.35*y,A.rotation.x=-.15,d.add(A),A},T=v(-1);this.armR=v(1);const M=new Nt;M.position.set(0,-.62,.03),this.armR.add(M);const w=e.weapon==="shotgun"||e.weapon==="cannon"?"blaster":e.weapon==="rocket"||e.weapon==="mortar"?"missile":e.weapon;if(w==="blade"){M.add(this.cyl(.03,.03,.22,Ct,0,-.06,0,8)),M.add(this.box(.18,.05,.09,c,0,-.16,0)),M.add(this.glowBox(.06,.74,.14,It,0,-.55,0,1.6)),M.add(this.glowBox(.025,.74,.06,"#ffffff",0,-.55,0,1.2));const y=new Ye(new ls(.07,.16,4),is(It,1.6));y.rotation.x=Math.PI,y.rotation.y=Math.PI/4,y.position.y=-.99,M.add(this.reg(y)),this.weaponTip.position.set(0,-1.02,0)}else if(w==="blaster"){M.add(this.box(.13,.18,.5,Ct,0,-.08,.16)),M.add(this.box(.1,.06,.4,c,0,.04,.14)),M.add(this.box(.15,.1,.16,u,0,-.1,.36));for(const D of[-1,1])M.add(this.glowBox(.01,.06,.2,It,.07*D,-.08,.14));const y=this.cyl(.045,.045,.3,ns,0,-.05,.5,10);y.rotation.x=Math.PI/2,M.add(y);const A=new Ye(new fi(.055,.018,8,16),is(It,1.6));A.position.set(0,-.05,.64),M.add(this.reg(A)),this.weaponTip.position.set(0,-.05,.66)}else if(w==="wand"){M.add(this.cyl(.028,.028,.95,Ct,0,-.2,0,8)),M.add(this.cyl(.04,.04,.1,c,0,-.58,0,8)),M.add(this.glowSphere(.09,o,0,-.76,0,1.6));const y=new Ye(new fi(.13,.018,8,20),ti(u));y.position.y=-.76,M.add(this.reg(y));for(let A=0;A<3;A++){const D=this.box(.03,.24,.08,c,0,-.66,0);D.rotation.y=A/3*Math.PI*2,D.position.add(new P(0,0,.1).applyEuler(D.rotation)),M.add(D)}this.weaponTip.position.set(0,-.76,0)}else if(w==="hammer"){M.add(this.cyl(.035,.035,.82,Ct,0,-.42,0,8)),M.add(this.box(.4,.22,.22,c,0,-.86,0)),M.add(this.box(.08,.26,.26,u,.22,-.86,0)),M.add(this.glowBox(.3,.02,.23,It,0,-.86,0));const y=this.cyl(.07,.09,.12,ei,-.25,-.86,0,12);y.rotation.z=Math.PI/2,M.add(y),M.add(this.glowBox(.02,.1,.1,Tl,-.3,-.86,0,1)),this.weaponTip.position.set(.1,-.86,0)}else if(w==="missile"){M.add(this.box(.26,.24,.46,Ct,0,-.08,.16)),M.add(this.box(.28,.05,.4,c,0,.07,.15));for(const y of[-1,1])for(const A of[-1,1]){const D=this.cyl(.045,.045,.06,ei,.065*y,-.08+.06*A,.4,10);D.rotation.x=Math.PI/2,M.add(D),M.add(this.glowBox(.04,.04,.02,It,.065*y,-.08+.06*A,.43,1.4))}M.add(this.glowBox(.05,.05,.08,It,.15,.04,.3,1.6)),this.weaponTip.position.set(0,-.08,.45)}else if(w==="fist")this.weaponTip.position.set(0,-.1,0);else{for(const[y,A]of[[M,1],[null,-1]]){const D=y??new Nt;y||(D.position.set(0,-.62,.03),T.add(D)),D.add(this.cyl(.025,.025,.14,Ct,0,-.04,0,8)),D.add(this.box(.12,.035,.07,c,0,-.1,0)),D.add(this.glowBox(.04,.36,.09,It,0,-.3,0,1.6));const F=new Ye(new ls(.045,.1,4),is(It,1.6));F.rotation.x=Math.PI,F.position.y=-.53,D.add(this.reg(F))}this.weaponTip.position.set(0,-.55,0)}M.add(this.weaponTip),this.head.position.y=1.98,d.add(this.head),this.head.add(this.sphere(.42,q0,0,0,0,[1,.94,.96],Y0));for(const y of[-1,1]){this.head.add(this.box(.17,.13,.02,ei,.16*y,.02,.383));const A=new Ye(new hs(.066,20,16),is(o,1.5));A.position.set(.16*y,.02,.395),A.scale.set(.85,1.25,.55),this.head.add(this.reg(A)),this.eyes.push(A),this.head.add(this.glowSphere(.02,"#ffffff",.16*y+.02,.07,.44,1));const D=this.box(.11,.022,.02,r,.16*y,.17,.415,wn);D.name=`brow${y}`,this.head.add(D)}const R=new Ye(new fi(.07,.016,6,12,Math.PI),ti("#b3543f",wn));R.rotation.z=Math.PI,R.position.set(0,-.14,.415),this.head.add(this.reg(R)),this.mouth=R;const x=new Nt;this.head.add(x);const b=new Ye(new hs(.45,20,14,0,Math.PI*2,0,Math.PI*.58),ti(s,wn));if(b.position.y=.05,x.add(this.reg(b)),x.add(this.sphere(.43,s,0,.18,.04,[1,.55,.95],wn)),x.add(this.sphere(.2,"#ffffff",-.16,.3,.22,[1,.4,.5],{...wn,opacity:.14})),e.hairStyle==="bob"){for(const y of[-1,1])x.add(this.box(.13,.44,.34,s,.4*y,-.18,0,wn));x.add(this.box(.7,.4,.12,s,0,-.16,-.36,wn))}else if(e.hairStyle==="long"){x.add(this.box(.72,1.15,.14,s,0,-.55,-.34,wn));for(const y of[-1,1])x.add(this.box(.11,.5,.3,s,.4*y,-.2,0,wn))}else if(e.hairStyle==="twin")for(const y of[-1,1]){x.add(this.sphere(.13,s,.46*y,.08,0,[1,1,1],wn));const A=new Ye(new ro(.1,.34,4,8),ti(s,wn));A.position.set(.5*y,-.28,0),A.rotation.z=.15*y,x.add(this.reg(A));const D=this.cyl(.07,.07,.05,Ct,.5*y,-.05,0,8);x.add(D),x.add(this.glowSphere(.02,It,.5*y+.06*y,-.05,.03))}else if(e.hairStyle==="ponytail"){const y=new Ye(new ro(.11,.4,4,8),ti(s,wn));y.position.set(0,.18,-.5),y.rotation.x=.7,x.add(this.reg(y));const A=this.cyl(.08,.08,.06,Ct,0,.32,-.34,8);A.rotation.x=.7,x.add(A)}else if(e.hairStyle==="braid"){for(let y=0;y<4;y++)x.add(this.sphere(.11-y*.012,y%2?r:s,y%2?.05:-.05,-.25-y*.17,-.4,[1,1,1],wn));x.add(this.cyl(.05,.05,.05,Ct,0,-.95,-.4,8));for(const y of[-1,1])x.add(this.box(.1,.3,.26,s,.4*y,-.12,0,wn))}const L=new Nt;if(this.head.add(L),e.ear!=="antenna"){for(const y of[-1,1]){const A=this.box(.035,.24,.03,u,.09*y,.44,.3);A.rotation.z=-.55*y,A.rotation.x=-.15,L.add(A);const D=this.glowBox(.012,.2,.012,It,.09*y,.44,.3);D.rotation.copy(A.rotation),D.position.add(new P(0,0,.016).applyEuler(A.rotation)),L.add(D)}L.add(this.box(.14,.06,.06,Ct,0,.33,.36)),L.add(this.glowBox(.08,.025,.02,o,0,.33,.39))}if(e.ear!=="headgear")for(const y of[-1,1])L.add(this.box(.1,.2,.22,Ct,.46*y,-.08,.04)),L.add(this.box(.06,.12,.14,c,.5*y,-.08,.04)),L.add(this.glowSphere(.028,It,.53*y,-.06,.06));if(e.ear==="cat")for(const y of[-1,1]){const A=new Ye(new ls(.11,.26,4),ti(s,wn));A.position.set(.27*y,.44,0),A.rotation.z=-.25*y,x.add(this.reg(A));const D=new Ye(new ls(.05,.13,4),is(It,1.2));D.position.set(.27*y,.43,.05),D.rotation.z=-.25*y,x.add(this.reg(D))}else if(e.ear==="rabbit")for(const y of[-1,1]){const A=new Ye(new ro(.07,.3,4,8),ti(s,wn));A.position.set(.2*y,.58,0),A.rotation.z=-.18*y,x.add(this.reg(A));const D=this.glowBox(.025,.22,.02,It,.2*y,.6,.065);D.rotation.z=-.18*y,x.add(D)}else if(e.ear==="antenna"){const y=this.cyl(.018,.018,.34,Ct,.12,.54,0,6);y.rotation.z=-.4,x.add(y),x.add(this.glowSphere(.05,o,.19,.7,0)),x.add(this.box(.12,.05,.08,Ct,.1,.38,0))}else if(e.ear==="headgear"){const y=new Ye(new fi(.44,.035,8,20,Math.PI),ti(ei));y.position.y=.06,x.add(this.reg(y));for(const A of[-1,1]){const D=this.cyl(.13,.13,.08,Ct,.45*A,0,0,12);D.rotation.z=Math.PI/2,x.add(D);const F=new Ye(new mr(.08,.08,.02,12),is(It,1.4));F.rotation.z=Math.PI/2,F.position.set(.5*A,0,0),x.add(this.reg(F))}}}setExpression(e){this.expression=e,e==="smile"?this.mouth.scale.set(1.35,1.3,1):e==="serious"?this.mouth.scale.set(.6,.4,1):this.mouth.scale.set(1,1,1);for(const n of[-1,1]){const i=this.head.getObjectByName(`brow${n}`);i&&(i.rotation.z=e==="serious"?-.45*n:e==="smile"?.25*n:0)}}setFlash(e){if(this.flash!==e){this.flash=e;for(const n of this.allMats)e?(n.m.emissive.setHex(16722474),n.m.emissiveIntensity=Math.max(.85,n.ei)):(n.m.emissive.copy(n.em),n.m.emissiveIntensity=n.ei)}}setBank(e){this.bank=e}setLean(e){this.lean=e}setThruster(e){this.thrusterOn=e}setLocomotion(e){}triggerSwing(e){this.swingAt=e}setFallen(e){this.fallen=e}setCelebrate(e){this.celebrate=e,e||(this.inner.rotation.y=0)}get isFallen(){return this.fallen}update(e){const n=e/1e3,i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12,this.inner.rotation.x=-this.fallT*Math.PI*.48+this.lean*(1-this.fallT),this.inner.rotation.z=this.bank*(1-this.fallT),this.inner.position.y=-this.fallT*.4,this.fallen||(this.celebrate?(this.inner.position.y=Math.abs(Math.sin(n*7))*.22,this.inner.rotation.y=Math.sin(n*3.5)*.7):(this.inner.position.y=Math.sin(n*2.1)*.035,this.head.rotation.z=Math.sin(n*.9)*.05,this.head.rotation.x=Math.sin(n*1.3)*.03));const s=e%3400<110?.12:1,r=this.expression==="smile"?.45:s;for(const o of this.eyes)o.scale.y=1.25*r;if(this.swingAt>0){const o=(e-this.swingAt)/260;o>=1?(this.swingAt=-1,this.armR.rotation.x=-.15):this.armR.rotation.x=-.15-Math.sin(o*Math.PI)*1.9}this.thrusterT+=((this.thrusterOn?1:0)-this.thrusterT)*.28;const a=this.thrusterT>.03;for(let o=0;o<this.flames.length;o++){const l=this.flames[o];if(l.visible=a,!a)continue;const c=.8+.3*Math.sin(e*.045+o*1.7)+.15*Math.sin(e*.11+o);l.scale.set(.85+.15*this.thrusterT,Math.max(.01,this.thrusterT*c),.85+.15*this.thrusterT)}this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=1.4+Math.sin(n*3)*.35)}}function ox(){const t=new Ye(new xs(3.6,3.6),new Jn({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.76}},vertexShader:"varying vec2 point; void main(){ point = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float opacity; varying vec2 point; void main(){ gl_FragColor = vec4(0.045, 0.033, 0.04, opacity * (1.0 - smoothstep(0.12, 1.0, length(point)))); }"}));return t.rotation.x=-Math.PI/2,t}const ct={haze:7300956,skyZenith:1317671,skyMid:5068132,skyHorizon:14853484,skyGlow:16749640,sunDir:new P(.99,.087,-.08).normalize(),sunColor:16758904,sunIntensity:3.6,hemiSky:10660278,hemiGround:6970702,hemiIntensity:1.25,rimColor:13624063,rimIntensity:1.6,rimElevation:.36,ashCount:320,ashSize:190,ashMaxPx:9,concrete:[11117723,9999500,11840929],concreteDark:4933956,ground:9274485},UC="varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",FC=`
uniform vec3 uZenith; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uBelow; uniform vec3 uGlow; uniform vec3 uSun;
varying vec3 vPos;
void main() {
  vec3 ray = normalize(vPos);
  float h = ray.y;
  float up = max(h, 0.0);
  // 天頂の鋼色 → 中空 → 地平の琥珀の帯(帯は地平の近くに集める)
  vec3 col = mix(uMid, uZenith, smoothstep(0.04, 0.55, up));
  col = mix(col, uHorizon, exp(-up * 9.0));
  // 太陽側の焼け: 地平に沿った広いにじみ + 太陽の周りの光芒 + 円盤(縁をぼかす)
  float sd = max(0.0, dot(ray, uSun));
  float low = exp(-up * 3.5);
  col += uGlow * (pow(sd, 6.0) * 0.55 * low + pow(sd, 48.0) * 0.9);
  col += vec3(1.0, 0.86, 0.62) * (pow(sd, 700.0) * 1.2 + smoothstep(0.99965, 0.99985, sd) * 2.0);
  // 低い雲の筋
  float band = sin(ray.x * 6.0 + sin(ray.z * 4.0) * 1.4 + h * 34.0) * 0.5 + 0.5;
  col *= 1.0 - 0.22 * band * smoothstep(0.02, 0.14, h) * (1.0 - smoothstep(0.14, 0.45, h));
  col = mix(col, uBelow, smoothstep(-0.005, -0.06, h));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,OC=`
uniform float uTime; uniform vec3 uCam; uniform float uSize; uniform float uMaxPx;
varying float vFade;
void main() {
  vec3 p = position + vec3(uTime * 0.9, uTime * 0.35 + sin(uTime * 0.7 + position.x) * 0.4, uTime * 0.4);
  p = mod(p - uCam + 30.0, 60.0) - 30.0 + uCam;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float depth = max(-mv.z, 0.5);
  gl_PointSize = clamp(uSize / depth, 1.5, uMaxPx);
  vFade = smoothstep(30.0, 18.0, depth) * smoothstep(1.0, 4.0, depth) * (0.5 + 0.5 * sin(uTime * 2.3 + position.z * 3.0));
}`,zC=`
varying float vFade;
void main() {
  float r = length(gl_PointCoord * 2.0 - 1.0);
  gl_FragColor = vec4(1.0, 0.62, 0.3, vFade * 0.9 * (1.0 - smoothstep(0.2, 1.0, r)));
  #include <colorspace_fragment>
}`;function BC(t){const n=document.createElement("canvas");n.width=n.height=1024;const i=n.getContext("2d");i.fillStyle="#ffffff",i.fillRect(0,0,1024,1024);for(let r=0;r<4;r++){const a=215+Math.floor(t()*34);i.fillStyle=`rgb(${a},${a},${a})`,i.fillRect(r%2*512,Math.floor(r/2)*512,512,512)}for(let r=0;r<26e3;r++){const a=1+t()*3;i.fillStyle=t()<.6?"rgba(40,36,30,0.10)":"rgba(255,250,240,0.10)",i.fillRect(t()*1024,t()*1024,a,a)}for(let r=0;r<46;r++){const a=t()*1024,o=t()*1024,l=30+t()*120,c=i.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,`rgba(35,30,26,${.1+t()*.16})`),c.addColorStop(1,"rgba(35,30,26,0)"),i.fillStyle=c,i.fillRect(a-l,o-l,l*2,l*2)}i.strokeStyle="rgba(28,24,20,0.6)";for(let r=0;r<34;r++){let a=t()*1024,o=t()*1024;const l=t()*Math.PI*2;i.beginPath(),i.moveTo(a,o);for(let c=0;c<7;c++){const u=l+(t()-.5)*1.7;a+=Math.cos(u)*(8+t()*24),o+=Math.sin(u)*(8+t()*24),i.lineTo(a,o)}i.lineWidth=1+t()*1.6,i.stroke()}i.fillStyle="rgba(22,19,16,0.72)";for(const r of[0,512])i.fillRect(r-2,0,4,1024),i.fillRect(0,r-2,1024,4);i.fillRect(1022,0,2,1024),i.fillRect(0,1022,1024,2);const s=new bd(n);return s.colorSpace=Zt,s.wrapS=s.wrapT=gr,s}function kC(t){const n=document.createElement("canvas");n.width=n.height=1024;const i=n.getContext("2d");i.clearRect(0,0,1024,1024);const s=(l,c,u,h,d)=>{const p=i.createRadialGradient(l,c,0,l,c,u);p.addColorStop(0,`rgba(${h},${d})`),p.addColorStop(.6,`rgba(${h},${d*.5})`),p.addColorStop(1,`rgba(${h},0)`),i.fillStyle=p,i.fillRect(l-u,c-u,u*2,u*2)};for(let l=0;l<60;l++)s(t()*1024,t()*1024,30+t()*110,"18,15,13",.22+t()*.3);for(let l=0;l<40;l++)s(t()*1024,t()*1024,40+t()*130,"196,170,128",.1+t()*.14);for(let l=0;l<26;l++){const c=t()*1024,u=t()*1024,h=6+t()*14;s(c,u,h*2.2,"205,186,150",.25),s(c,u,h,"10,8,7",.8)}const r=1024/2,a=1024/2/1.1;i.strokeStyle="rgba(226,170,70,0.55)",i.lineWidth=5,i.setLineDash([26,14]),i.beginPath(),i.arc(r,r,a,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle="rgba(230,225,210,0.28)",i.lineWidth=3,i.beginPath(),i.arc(r,r,a*.12,0,Math.PI*2),i.moveTo(r-a*.2,r),i.lineTo(r+a*.2,r),i.moveTo(r,r-a*.2),i.lineTo(r,r+a*.2),i.stroke();const o=new bd(n);return o.colorSpace=Zt,o}function HC(){const t=document.createElement("canvas");t.width=8,t.height=64;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,64);return n.addColorStop(0,"rgba(0,0,0,1)"),n.addColorStop(.65,"rgba(0,0,0,0.55)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,8,64),new bd(t)}function GC(t,e){const n=Go(5427287),i=new Fg;i.background=new Se(ct.haze);const s=new gd(ct.haze,30,210);i.fog=s,i.add(new My(ct.hemiSky,ct.hemiGround,ct.hemiIntensity));const r=new Eh(ct.sunColor,ct.sunIntensity);r.position.copy(ct.sunDir).multiplyScalar(100),i.add(r);const a=new Eh(ct.rimColor,ct.rimIntensity);i.add(a,a.target);const o=new Ye(new hs(700,32,16),new Jn({side:Ln,depthWrite:!1,fog:!1,uniforms:{uZenith:{value:new Se(ct.skyZenith)},uMid:{value:new Se(ct.skyMid)},uHorizon:{value:new Se(ct.skyHorizon)},uBelow:{value:new Se(ct.haze)},uGlow:{value:new Se(ct.skyGlow)},uSun:{value:ct.sunDir.clone()}},vertexShader:UC,fragmentShader:FC}));o.renderOrder=-10,o.frustumCulled=!1,i.add(o);const l=BC(n),c=t*7;l.repeat.setScalar(c/24),l.anisotropy=Math.min(4,Math.max(1,e));const u=new Ye(new xs(c,c),new ac({color:ct.ground,map:l}));u.rotation.x=-Math.PI/2,i.add(u);const h=t*2.2,d=new Ye(new xs(h,h),new Bi({map:kC(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));d.rotation.x=-Math.PI/2,d.position.y=.01,d.renderOrder=-5,i.add(d);const p=new Si(1,1,1),g=new xt,_=new xt,f=new Ge,m=new Se,v=[],T=(z,B,ce,ye,q,Z,se,he,oe)=>{_.position.set(z,B,ce),_.rotation.set(0,0,se),_.scale.set(ye,q,Z),_.updateMatrix(),v.push({matrix:f.multiplyMatrices(g.matrix,_.matrix).clone(),color:he,shade:oe})},M=Math.hypot(ct.sunDir.x,ct.sunDir.z),w=Math.atan2(-ct.sunDir.x,-ct.sunDir.z),R=M/ct.sunDir.y,x=new xs(1,1).rotateX(-Math.PI/2).translate(0,0,.5),b=new Jr(x,new Bi({color:723468,map:HC(),transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),jt.length);b.renderOrder=-4;for(const[z,{x:B,z:ce,r:ye,h:q}]of jt.entries()){g.position.set(B,0,ce),g.rotation.set(0,Math.atan2(B,ce)+.24,0),g.updateMatrix();const Z=ye*Math.SQRT2,se=(z%2?1:-1)*Math.min(.05,ye*.19/q),he=ct.concrete[z%ct.concrete.length],oe=.86+n()*.14;for(const[Qe,Pe,nt,et,Xe]of[[q*.67,0,Z,0,1],[q*.24,q*.66,Z*.94,-Z*.02,.93],[q*.11,q*.89,Z*.57,Z*.16,.86]]){const zt=Pe+Qe/2;T(et-se*zt,zt,0,nt,Qe,Z*.98,se,he,oe*Xe)}T(0,.35,0,Z*1.3,.7,Z*1.3,0,ct.concreteDark,1);const Ie=Math.min(7,Math.floor(q*.86/3.6));for(let Qe=1;Qe<=Ie;Qe++){const Pe=Qe*3.6;T(-se*Pe,Pe,0,Z*1.05,.22,Z*1.03,se,ct.concreteDark,.9+n()*.3)}z%3!==0&&T(Z*.2-se*q,q+.9,Z*.18,.12,2.4+n()*1.6,.12,se+(n()-.5)*.3,2762532,1);for(let Qe=0;Qe<5;Qe++){const Pe=n()*Math.PI*2,nt=Z*(.75+n()*.9),et=.25+n()*.7;_.position.set(Math.cos(Pe)*nt,et*.2,Math.sin(Pe)*nt),_.rotation.set(n()*.6,n()*3,n()*.6),_.scale.set(et,et*.45,et*(.6+n())),_.updateMatrix(),v.push({matrix:f.multiplyMatrices(g.matrix,_.matrix).clone(),color:he,shade:.6+n()*.3})}_.position.set(B,.02,ce),_.rotation.set(0,w,0),_.scale.set(Z*1.05,1,Math.min(48,q*R)),_.updateMatrix(),b.setMatrixAt(z,_.matrix)}g.position.set(0,0,0),g.rotation.set(0,0,0),g.updateMatrix();for(let z=0;z<260;z++){const B=n()*Math.PI*2,ce=Math.sqrt(n())*t,ye=.12+n()*.5;_.position.set(Math.cos(B)*ce,ye*.14,Math.sin(B)*ce),_.rotation.set(n()*.4,B,n()*.4),_.scale.set(ye,ye*.4,ye*(.6+n())),_.updateMatrix(),v.push({matrix:_.matrix.clone(),color:ct.concrete[z%ct.concrete.length],shade:.55+n()*.4})}const L=new Jr(p,new ac({color:16777215}),v.length);for(const[z,B]of v.entries())L.setMatrixAt(z,B.matrix),L.setColorAt(z,m.setHex(B.color).multiplyScalar(B.shade));L.frustumCulled=!1,b.frustumCulled=!1,i.add(b,L);const y=new Se(ct.haze).multiplyScalar(.7).lerp(new Se(ct.skyHorizon),.2),A=[],D=11;for(let z=0;z<D;z++){const B=z/D*Math.PI*2+.3,ce=t*(2.3+n()*.9);g.position.set(Math.cos(B)*ce,0,Math.sin(B)*ce),g.rotation.set(0,-B+Math.PI/2,0),g.updateMatrix();const ye=38+n()*70;for(const[q,Z,se,he,oe]of[[-18,ye*.3,15,ye*.6,14],[14,ye*.5,20,ye,18],[0,ye*.56,40,7,11],[16,ye+6,4,12,4],[-30,ye*.16,9,ye*.32,9]])_.position.set(q,Z,0),_.rotation.set(0,0,0),_.scale.set(se,he,oe),_.updateMatrix(),A.push(f.multiplyMatrices(g.matrix,_.matrix).clone())}const F=new Jr(p,new Bi({color:y,fog:!1}),A.length);for(const[z,B]of A.entries())F.setMatrixAt(z,B);F.frustumCulled=!1,i.add(F);const I=ct.ashCount,X=new Float32Array(I*3);for(let z=0;z<X.length;z++)X[z]=n()*60;const k=new fn;k.setAttribute("position",new Hn(X,3));const $={uTime:{value:0},uCam:{value:new P},uSize:{value:ct.ashSize},uMaxPx:{value:ct.ashMaxPx}},ie=new Sd(k,new Jn({uniforms:$,vertexShader:OC,fragmentShader:zC,transparent:!0,depthWrite:!1,blending:Ui}));ie.frustumCulled=!1,ie.renderOrder=3,i.add(ie);for(const z of[u,d,b,L,F,ie])z.updateMatrix(),z.matrixAutoUpdate=!1;const G=new P;return{scene:i,fog:s,update(z,B,ce){o.position.copy(z),G.set(B.x-z.x,0,B.z-z.z),G.lengthSq()<1e-6&&G.set(0,0,1),G.normalize(),a.target.position.copy(B),a.position.set(B.x+G.x*40,B.y+40*ct.rimElevation,B.z+G.z*40),$.uTime.value=ce,$.uCam.value.copy(z)}}}const Z0={explosion:"explosion-flipbook-8x8.png",muzzle:"muzzle-flash-flipbook-8x8.png",impact:"impact-sparks-flipbook-8x8.png",smoke:"smoke-flipbook-8x8.png",thruster:"thruster-flame-flipbook-8x8.png"},Al=["explosion","muzzle","impact","smoke"],VC={explosion:8,muzzle:24,impact:32,smoke:96},WC=[-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],XC=[0,0,1,0,1,1,0,1],J0=["iA","iB","iC"];class wl{constructor(e,n,i){te(this,"mesh");te(this,"data");te(this,"attrs");te(this,"n",0);this.capacity=e;const s=new Ay;s.setAttribute("position",new Ft(WC,3)),s.setAttribute("uv",new Ft(XC,2)),s.setIndex([0,1,2,0,2,3]),this.data=J0.map(()=>new Float32Array(e*4)),this.attrs=this.data.map((r,a)=>{const o=new yo(r,4);return o.setUsage(Hl),s.setAttribute(J0[a],o),o}),s.instanceCount=0,this.mesh=new Ye(s,n),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=i,this.mesh.visible=!1}begin(){this.n=0}push(e,n,i,s,r,a,o,l,c,u,h,d){if(this.n>=this.capacity)return;const p=this.n++*4,[g,_,f]=this.data;g[p]=e,g[p+1]=n,g[p+2]=i,g[p+3]=s,_[p]=r,_[p+1]=a,_[p+2]=o,_[p+3]=l,f[p]=c,f[p+1]=u,f[p+2]=h,f[p+3]=d}commit(){if(this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0,this.n>0)for(const e of this.attrs)e.needsUpdate=!0}}class Ps{constructor(e,n){te(this,"items");te(this,"cursor",0);this.items=Array.from({length:e},n)}take(){const e=this.items.length;for(let i=0;i<e;i++){const s=this.items[(this.cursor+i)%e];if(!s.on)return this.cursor=(this.cursor+i+1)%e,s.on=!0,s}const n=this.items[this.cursor];return this.cursor=(this.cursor+1)%e,n.on=!0,n}clear(){for(const e of this.items)e.on=!1}}const Cc="attribute vec4 iA; attribute vec4 iB; attribute vec4 iC;",$C=`
${Cc}
varying vec2 vUv; varying vec4 vColor; varying float vRing;
void main() {
  vec4 mv = viewMatrix * vec4(iA.xyz, 1.0);
  mv.xy += position.xy * iA.w;
  vUv = uv * 2.0 - 1.0; vColor = iB; vRing = iC.x;
  gl_Position = projectionMatrix * mv;
}`,qC=`
varying vec2 vUv; varying vec4 vColor; varying float vRing;
void main() {
  float r = length(vUv);
  float a;
  vec3 rgb = vColor.rgb;
  if (vRing > 0.0) {
    a = 1.0 - smoothstep(0.0, vRing, abs(r - (1.0 - vRing)));
  } else {
    float f = max(0.0, 1.0 - r);
    a = f * f;
    rgb = mix(rgb, vec3(1.0), f * f * f * 0.65);
  }
  gl_FragColor = vec4(rgb, vColor.a * a);
  #include <colorspace_fragment>
}`,YC=`
${Cc}
varying vec2 vUv; varying vec4 vColor; varying float vTail;
void main() {
  vec4 h = viewMatrix * vec4(iA.xyz, 1.0);
  vec4 t = viewMatrix * vec4(iB.xyz, 1.0);
  vec2 d = h.xy - t.xy;
  float len = length(d);
  d = len > 0.00001 ? d / len : vec2(0.0, 1.0);
  vec2 n = vec2(-d.y, d.x);
  float u = position.x + 0.5;
  vec4 p = mix(t, h, u);
  p.xy += n * position.y * iA.w + d * (u * 2.0 - 1.0) * iA.w * 0.5;
  vUv = vec2(u, position.y * 2.0); vColor = iC; vTail = iB.w;
  gl_Position = projectionMatrix * p;
}`,KC=`
varying vec2 vUv; varying vec4 vColor; varying float vTail;
void main() {
  float across = 1.0 - abs(vUv.y);
  float core = across * across;
  float along = mix(vTail, 1.0, vUv.x) * smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
  vec3 rgb = mix(vColor.rgb, vec3(1.0), core * core * 0.6);
  gl_FragColor = vec4(rgb, vColor.a * core * along);
  #include <colorspace_fragment>
}`,ZC=`
${Cc}
varying vec2 vUv; varying vec4 vColor; varying vec2 vShape;
void main() {
  vec3 w = iA.xyz + vec3(position.x, 0.0, position.y) * iA.w;
  vUv = uv * 2.0 - 1.0; vColor = iB; vShape = iC.xy;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,JC=`
varying vec2 vUv; varying vec4 vColor; varying vec2 vShape;
void main() {
  float r = length(vUv);
  float soft = max(0.02, vShape.y);
  float a = smoothstep(vShape.x - soft, vShape.x, r) * (1.0 - smoothstep(1.0 - soft, 1.0, r));
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
  #include <colorspace_fragment>
}`,lx=`
vec2 frameUv(float f) {
  float col = mod(f, 8.0);
  float row = floor(f / 8.0);
  return (vec2(col, 7.0 - row) + uv * 0.94 + 0.03) / 8.0;
}`,jC=`
${Cc}
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend; varying vec4 vColor;
${lx}
void main() {
  vec4 mv = viewMatrix * vec4(iA.xyz, 1.0);
  float s = sin(iC.y);
  float c = cos(iC.y);
  mv.xy += vec2(position.x * c - position.y * s, position.x * s + position.y * c) * iA.w;
  float f = clamp(iC.x, 0.0, 63.0);
  float f0 = floor(f);
  vBlend = f - f0;
  vUv0 = frameUv(f0);
  vUv1 = frameUv(min(f0 + 1.0, 63.0));
  vColor = iB;
  gl_Position = projectionMatrix * mv;
}`,QC=`
uniform sampler2D map; uniform float uAlphaMap;
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend; varying vec4 vColor;
void main() {
  vec4 t = mix(texture2D(map, vUv0), texture2D(map, vUv1), vBlend);
  gl_FragColor = vec4(t.rgb * vColor.rgb, vColor.a * mix(1.0, t.a, uAlphaMap));
  #include <colorspace_fragment>
}`,e3=`
uniform float uFrame;
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend;
${lx}
void main() {
  float f = mod(uFrame, 64.0);
  float f0 = floor(f);
  vBlend = f - f0;
  vUv0 = frameUv(f0);
  vUv1 = frameUv(mod(f0 + 1.0, 64.0));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,t3=`
uniform sampler2D map; uniform vec3 uColor; uniform float uOpacity;
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend;
void main() {
  vec3 t = mix(texture2D(map, vUv0).rgb, texture2D(map, vUv1).rgb, vBlend);
  gl_FragColor = vec4(t * uColor, uOpacity);
  #include <colorspace_fragment>
}`;function Na(t,e,n,i={}){return new Jn({uniforms:i,vertexShader:t,fragmentShader:e,blending:n,transparent:!0,depthWrite:!1,side:ii})}const n3=new xs(1,1).translate(0,-.5,0),j0=24,i3=14,cx=12,xu=cx+12,s3=14,r3=.34,Q0=.55;class a3{constructor(e,n,i,s){te(this,"beams");te(this,"glows");te(this,"rings");te(this,"sheets");te(this,"sheetTex");te(this,"thrusterTex");te(this,"ready",new Set);te(this,"debrisMesh");te(this,"sprites",new Ps(160,()=>({on:!1,sheet:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,grav:0,born:0,life:1,from:1,to:1,r:1,g:1,b:1,opacity:1,rot:0,fadeIn:!1})));te(this,"sparkPool",new Ps(120,()=>({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,grav:0,born:0,life:1,r:1,g:1,b:1,width:.06})));te(this,"flashes",new Ps(24,()=>({on:!1,x:0,y:0,z:0,born:0,life:1,from:1,to:1,r:1,g:1,b:1,opacity:1,ring:0})));te(this,"shocks",new Ps(12,()=>({on:!1,x:0,y:0,z:0,born:0,life:1,from:1,to:1,r:1,g:1,b:1,opacity:1})));te(this,"streaks",new Ps(16,()=>({on:!1,hx:0,hy:0,hz:0,tx:0,ty:0,tz:0,born:0,life:1,width:1,r:1,g:1,b:1,opacity:1})));te(this,"slashes",new Ps(4,()=>({on:!1,x:0,y:0,z:0,yaw:0,born:0,life:1,r:1,g:1,b:1})));te(this,"debrisPool",new Ps(j0,()=>({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,sx:0,sy:0,sz:0,scale:1,born:0,life:1})));te(this,"drops",new Ps(cx,()=>({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,sx:0,sy:0,sz:0,w:1,h:1,d:1,r:0,g:0,b:0,rest:!1})));te(this,"solidMesh");te(this,"solidN",0);te(this,"rand",Go(16429541));te(this,"col",new Se);te(this,"dummy",new xt);var o;this.clock=s;const r=new Zg,a=l=>{const c=r.load(`${i}fx/${l}`,u=>{n.initTexture(u),this.ready.add(u)});return c.colorSpace=Zt,c.generateMipmaps=!0,c.minFilter=pi,c.magFilter=hn,c};this.sheetTex=Al.map(l=>a(Z0[l])),this.thrusterTex=a(Z0.thruster),this.rings=new wl(24,Na(ZC,JC,Ui),1),this.sheets=Al.map((l,c)=>new wl(VC[l],Na(jC,QC,l==="smoke"?Yr:Ui,{map:{value:this.sheetTex[c]},uAlphaMap:{value:l==="smoke"?1:0}}),l==="smoke"?2:4)),this.beams=new wl(160,Na(YC,KC,Ui),5),this.glows=new wl(96,Na($C,qC,Ui),6),this.debrisMesh=new Jr(new Si(.3,.16,.42),new ac({color:2763566}),j0),this.debrisMesh.count=0,this.debrisMesh.frustumCulled=!1,this.debrisMesh.instanceMatrix.setUsage(Hl),this.solidMesh=new Jr(new Si(1,1,1),new ac({color:16777215}),xu),this.solidMesh.count=0,this.solidMesh.frustumCulled=!1,this.solidMesh.instanceMatrix.setUsage(Hl);for(let l=0;l<xu;l++)this.solidMesh.setColorAt(l,this.col.setHex(2763566));(o=this.solidMesh.instanceColor)==null||o.setUsage(Hl),e.add(this.rings.mesh,...this.sheets.map(l=>l.mesh),this.beams.mesh,this.glows.mesh,this.debrisMesh,this.solidMesh)}rgb(e){return this.col.setHex(e)}begin(){this.beams.begin(),this.glows.begin(),this.rings.begin();for(const e of this.sheets)e.begin()}commit(){this.beams.commit(),this.glows.commit(),this.rings.commit();for(const e of this.sheets)e.commit();this.solidMesh.count=this.solidN,this.solidN>0&&(this.solidMesh.instanceMatrix.needsUpdate=!0,this.solidMesh.instanceColor&&(this.solidMesh.instanceColor.needsUpdate=!0))}reset(){this.sprites.clear(),this.sparkPool.clear(),this.flashes.clear(),this.shocks.clear(),this.streaks.clear(),this.slashes.clear(),this.debrisPool.clear(),this.debrisMesh.count=0,this.drops.clear(),this.solidN=0,this.solidMesh.count=0}solid(e,n,i,s,r,a,o,l){this.putSolid(e,n,i,0,s,0,r,a,o,this.rgb(l))}putSolid(e,n,i,s,r,a,o,l,c,u){this.solidN>=xu||(this.dummy.position.set(e,n,i),this.dummy.rotation.set(s,r,a),this.dummy.scale.set(o,l,c),this.dummy.updateMatrix(),this.solidMesh.setMatrixAt(this.solidN,this.dummy.matrix),this.solidMesh.setColorAt(this.solidN,u),this.solidN++)}dropProp(e,n,i,s,r,a){const o=this.rgb(a),l=this.drops.take();l.x=e.x,l.y=Math.max(e.y,r[1]/2),l.z=e.z,l.vx=n,l.vy=i,l.vz=s,l.rx=this.rand()*6,l.ry=this.rand()*6,l.rz=this.rand()*6,l.sx=(this.rand()-.5)*12,l.sy=(this.rand()-.5)*8,l.sz=(this.rand()-.5)*12,l.w=r[0],l.h=r[1],l.d=r[2],l.r=o.r,l.g=o.g,l.b=o.b,l.rest=!1}sheetReady(e){return this.ready.has(this.sheetTex[Al.indexOf(e)])}beam(e,n,i,s,r,a,o,l,c,u=0){const h=this.rgb(l);this.beams.push(e,n,i,o,s,r,a,u,h.r,h.g,h.b,c)}glow(e,n,i,s,r,a,o=0){const l=this.rgb(r);this.glows.push(e,n,i,s,l.r,l.g,l.b,a,o,0,0,0)}groundRing(e,n,i,s,r,a,o=.08,l=.04){const c=this.rgb(s);this.rings.push(e,l,n,i,c.r,c.g,c.b,r,a,o,0,0)}sparks(e,n,i,s,r,a){const o=this.rgb(n),{r:l,g:c,b:u}=o,h=this.clock();for(let d=0;d<i;d++){const p=this.sparkPool.take(),g=this.rand()*Math.PI*2,_=this.rand()*2-.6,f=Math.sqrt(Math.max(0,1-Math.min(1,_*_))),m=s*(.45+this.rand()*.9);p.x=e.x,p.y=e.y,p.z=e.z,p.vx=Math.cos(g)*f*m,p.vy=Math.min(1,_)*m,p.vz=Math.sin(g)*f*m,p.grav=a,p.born=h,p.life=r*(.6+this.rand()*.7),p.r=l,p.g=c,p.b=u,p.width=.05+this.rand()*.05}}puffs(e,n,i,s,r,a,o=.9,l=.5){for(let c=0;c<i;c++){const u=this.rand()*Math.PI*2,h=s*(.3+this.rand()*.8);this.sprite("smoke",e.x,e.y,e.z,Math.cos(u)*h,a*(.6+this.rand()*.8),Math.sin(u)*h,r*(.7+this.rand()*.6),o*.45,o*(1+this.rand()*.6),n,l,this.rand()*Math.PI*2,!0)}}puffJet(e,n,i,s,r,a,o){if(Math.hypot(n,i)<1e-6)return;const c=Math.atan2(i,n);for(let u=0;u<s;u++){const h=c+(this.rand()-.5)*.9,d=r*(.5+this.rand()*.7);this.sprite("smoke",e.x+(this.rand()-.5)*.4,e.y,e.z+(this.rand()-.5)*.4,Math.cos(h)*d,.3+this.rand()*.5,Math.sin(h)*d,a*(.7+this.rand()*.6),.35,.9+this.rand()*.5,o,.42,this.rand()*Math.PI*2,!0)}}flipbook(e,n,i,s,r,a,o,l=1,c=0){return this.sheetReady(e)?(this.sprite(e,n.x,n.y,n.z,0,c,0,i,s,r,a,l,o??this.rand()*Math.PI*2,e==="smoke"),!0):!1}sprite(e,n,i,s,r,a,o,l,c,u,h,d,p,g){const _=this.rgb(h),f=this.sprites.take();f.sheet=Al.indexOf(e),f.x=n,f.y=i,f.z=s,f.vx=r,f.vy=a,f.vz=o,f.grav=0,f.born=this.clock(),f.life=l,f.from=c,f.to=u,f.r=_.r,f.g=_.g,f.b=_.b,f.opacity=d,f.rot=p,f.fadeIn=g}flash(e,n,i,s,r,a,o=0){const l=this.rgb(r),c=this.flashes.take();c.x=e.x,c.y=e.y,c.z=e.z,c.born=this.clock(),c.life=n,c.from=i,c.to=s,c.r=l.r,c.g=l.g,c.b=l.b,c.opacity=a,c.ring=o}shock(e,n,i,s,r,a,o,l=.05){const c=this.rgb(a),u=this.shocks.take();u.x=e,u.y=l,u.z=n,u.born=this.clock(),u.life=i,u.from=s,u.to=r,u.r=c.r,u.g=c.g,u.b=c.b,u.opacity=o}streak(e,n,i,s,r,a){const o=this.rgb(s),l=this.streaks.take();l.hx=e.x,l.hy=e.y,l.hz=e.z,l.tx=n.x,l.ty=n.y,l.tz=n.z,l.born=this.clock(),l.life=r,l.width=i,l.r=o.r,l.g=o.g,l.b=o.b,l.opacity=a}slash(e,n,i,s){const r=this.rgb(i),a=this.slashes.take();a.x=e.x,a.y=e.y,a.z=e.z,a.yaw=n,a.born=this.clock(),a.life=s,a.r=r.r,a.g=r.g,a.b=r.b}debris(e,n,i,s,r){const a=this.clock();for(let o=0;o<n;o++){const l=this.debrisPool.take(),c=this.rand()*Math.PI*2,u=4+this.rand()*7;l.x=e.x,l.y=e.y,l.z=e.z,l.vx=Math.cos(c)*u+i,l.vy=2+this.rand()*7+s,l.vz=Math.sin(c)*u+r,l.rx=this.rand()*6,l.ry=this.rand()*6,l.rz=this.rand()*6,l.sx=(this.rand()-.5)*18,l.sy=(this.rand()-.5)*18,l.sz=(this.rand()-.5)*18,l.scale=.7+this.rand()*1.5,l.born=a,l.life=2600*(.8+this.rand()*.4)}}update(e){const n=this.clock();for(const s of this.sprites.items){if(!s.on)continue;const r=n-s.born;if(r>=s.life||r<0){s.on=!1;continue}s.vy-=s.grav*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.y<.06&&(s.y=.06);const a=r/s.life,o=1-(1-a)*(1-a);let l=s.opacity*(a<.7?1:(1-a)/.3);s.fadeIn&&(l*=Math.min(1,a*8)),this.sheets[s.sheet].push(s.x,s.y,s.z,s.from+(s.to-s.from)*o,s.r,s.g,s.b,l,a*63,s.rot,0,0)}for(const s of this.sparkPool.items){if(!s.on)continue;const r=n-s.born;if(r>=s.life||r<0){s.on=!1;continue}s.vy-=s.grav*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.y<.04&&(s.y=.04,s.vy=Math.abs(s.vy)*.35,s.vx*=.6,s.vz*=.6);const a=1-r/s.life,o=.045;this.beams.push(s.x,s.y,s.z,s.width,s.x-s.vx*o,s.y-s.vy*o,s.z-s.vz*o,0,s.r,s.g,s.b,a)}for(const s of this.flashes.items){if(!s.on)continue;const r=(n-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}const a=1-(1-r)*(1-r);this.glows.push(s.x,s.y,s.z,s.from+(s.to-s.from)*a,s.r,s.g,s.b,s.opacity*(1-r),s.ring,0,0,0)}for(const s of this.shocks.items){if(!s.on)continue;const r=(n-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}const a=1-(1-r)*(1-r);this.rings.push(s.x,s.y,s.z,s.from+(s.to-s.from)*a,s.r,s.g,s.b,s.opacity*(1-r),.78,.12,0,0)}for(const s of this.streaks.items){if(!s.on)continue;const r=(n-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}this.beams.push(s.hx,s.hy,s.hz,s.width,s.tx,s.ty,s.tz,0,s.r,s.g,s.b,s.opacity*(1-r))}for(const s of this.slashes.items){if(!s.on)continue;const r=(n-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}const a=7,o=1.05,l=-1.25+r*1.6;let c=0,u=0,h=0;for(let d=0;d<=a;d++){const p=s.yaw+l+d/a*1.9-.95,g=d/a*2-1,_=s.x+Math.sin(p)*o,f=s.y+g*.45,m=s.z+Math.cos(p)*o;d>0&&this.beams.push(_,f,m,.22*(1-Math.abs(g)*.6),c,u,h,1,s.r,s.g,s.b,.95*(1-r)),c=_,u=f,h=m}}let i=0;for(const s of this.debrisPool.items){if(!s.on)continue;const r=n-s.born;if(r>=s.life||r<0){s.on=!1;continue}s.y>.08&&(s.vy-=i3*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.rx+=s.sx*e,s.ry+=s.sy*e,s.rz+=s.sz*e,s.y<=.08&&(s.y=.08));const a=Math.min(1,(s.life-r)/400);this.dummy.position.set(s.x,s.y,s.z),this.dummy.rotation.set(s.rx,s.ry,s.rz),this.dummy.scale.setScalar(s.scale*a),this.dummy.updateMatrix(),this.debrisMesh.setMatrixAt(i++,this.dummy.matrix)}this.debrisMesh.count=i,i>0&&(this.debrisMesh.instanceMatrix.needsUpdate=!0),this.solidN=0;for(const s of this.drops.items)if(s.on){if(!s.rest){const r=Math.min(s.w,s.h)/2;s.vy-=s3*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.rx+=s.sx*e,s.ry+=s.sy*e,s.rz+=s.sz*e,s.y<=r&&(s.y=r,Math.abs(s.vy)<1.2&&Math.hypot(s.vx,s.vz)<.6?(s.rest=!0,s.vx=s.vy=s.vz=0,s.rx=0,s.rz=0,s.y=s.h/2):(s.vy=Math.abs(s.vy)*r3,s.vx*=Q0,s.vz*=Q0,s.sx*=.5,s.sy*=.6,s.sz*=.5))}this.putSolid(s.x,s.y,s.z,s.rx,s.ry,s.rz,s.w,s.h,s.d,this.col.setRGB(s.r,s.g,s.b))}}makeFlame(e){const n=new Se(e),i=[{value:0},{value:0}],s=i.map(a=>Na(e3,t3,Ui,{map:{value:this.thrusterTex},uFrame:a,uColor:{value:n},uOpacity:{value:.62}})),r=new Nt;return[-.17,.17].forEach((a,o)=>{for(const l of[0,Math.PI/2]){const c=new Ye(n3,s[o]);c.position.set(a,1.15,-.32),c.rotation.set(.3,l,0),c.renderOrder=4,r.add(c)}}),r.visible=!1,{group:r,color:n,setFrame:a=>{i[0].value=a,i[1].value=a+32},dispose:()=>{for(const a of s)a.dispose()}}}}function em(t,e){if(e===Kv)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(e===Sh||e===Ag){let n=t.getIndex();if(n===null){const r=[],a=t.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);t.setIndex(r),n=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}const i=n.count-2,s=[];if(e===Sh)for(let r=1;r<=i;r++)s.push(n.getX(0)),s.push(n.getX(r)),s.push(n.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(n.getX(r)),s.push(n.getX(r+1)),s.push(n.getX(r+2))):(s.push(n.getX(r+2)),s.push(n.getX(r+1)),s.push(n.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),t.setIndex(s),t.clearGroups(),t}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),t}function ux(t){const e=new Map,n=new Map,i=t.clone();return hx(t,i,function(s,r){e.set(r,s),n.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return n.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function hx(t,e,n){n(t,e);for(let i=0;i<t.children.length;i++)hx(t.children[i],e.children[i],n)}class o3 extends Ma{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new d3(n)}),this.register(function(n){return new f3(n)}),this.register(function(n){return new p3(n)}),this.register(function(n){return new b3(n)}),this.register(function(n){return new E3(n)}),this.register(function(n){return new T3(n)}),this.register(function(n){return new g3(n)}),this.register(function(n){return new _3(n)}),this.register(function(n){return new x3(n)}),this.register(function(n){return new v3(n)}),this.register(function(n){return new h3(n)}),this.register(function(n){return new M3(n)}),this.register(function(n){return new m3(n)}),this.register(function(n){return new S3(n)}),this.register(function(n){return new y3(n)}),this.register(function(n){return new c3(n)}),this.register(function(n){return new tm(n,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(n){return new tm(n,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(n){return new A3(n)})}load(e,n,i,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ao.extractUrlBase(e);a=ao.resolveURL(c,this.path)}else a=ao.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Kg(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){n(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,n,i,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===dx){try{a[Je.KHR_BINARY_GLTF]=new w3(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new k3(r,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:a[h]=new u3;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[h]=new R3(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[h]=new C3;break;case Je.KHR_MESH_QUANTIZATION:a[h]=new L3;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,n){const i=this;return new Promise(function(s,r){i.parse(e,n,s,r)})}}function l3(){let t={};return{get:function(e){return t[e]},add:function(e,n){t[e]=n},remove:function(e){delete t[e]},removeAll:function(){t={}}}}function Gt(t,e,n){const i=t.json.materials[e];return i.extensions&&i.extensions[n]?i.extensions[n]:null}const Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class c3{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,n=this.parser.json.nodes||[];for(let i=0,s=n.length;i<s;i++){const r=n[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const n=this.parser,i="light:"+e;let s=n.cache.get(i);if(s)return s;const r=n.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Se(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Zn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Eh(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ey(u),c.distance=h;break;case"spot":c=new Sy(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=n.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),n.cache.add(i,s),s}getDependency(e,n){if(e==="light")return this._loadLight(n)}createNodeAttachment(e){const n=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(n.cache,o,l)})}}class u3{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Bi}extendParams(e,n,i){const s=[];e.color=new Se(1,1,1),e.opacity=1;const r=n.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Zn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Zt))}return Promise.all(s)}}class h3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(n.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class d3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(n.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(n,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(n,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(n,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new je(r,r)}return Promise.all(s)}}class f3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return n.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(n,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class p3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);return i===null||(n.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class m3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(n.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(n,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(n.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(n,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class g3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(n.sheenColor=new Se(0,0,0),n.sheenRoughness=0,n.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;n.sheenColor.setRGB(r[0],r[1],r[2],Zn)}return i.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(n,"sheenColorMap",i.sheenColorTexture,Zt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(n,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class _3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(n.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(n,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class x3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];n.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(n,"thicknessMap",i.thicknessTexture)),n.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return n.attenuationColor=new Se().setRGB(r[0],r[1],r[2],Zn),Promise.all(s)}}class v3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);return i===null||(n.ior=i.ior!==void 0?i.ior:1.5,n.ior===0&&(n.ior=1e3)),Promise.resolve()}}class M3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];n.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(n,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return n.specularColor=new Se().setRGB(r[0],r[1],r[2],Zn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(n,"specularColorMap",i.specularColorTexture,Zt)),Promise.all(s)}}class y3{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return n.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(n,"bumpMap",i.bumpTexture)),Promise.all(s)}}class S3{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,n){const i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(n.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(n.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(n,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class b3{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){const n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=n.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(e,r.source,a)}}class E3{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){const n=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[n])return null;const a=r.extensions[n],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class T3{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){const n=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[n])return null;const a=r.extensions[n],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class tm{constructor(e,n){this.name=n,this.parser=e}loadBufferView(e){const n=this.parser.json,i=n.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}}class A3{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const n=this.parser.json,i=n.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=n.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(const g of h){const _=new Ge,f=new P,m=new Rn,v=new P(1,1,1),T=new Jr(g.geometry,g.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),T.setMatrixAt(w,_.compose(f,m,v));let M=null;for(const w in l)if(w==="_COLOR_0"){const R=l[w];T.instanceColor=new yo(R.array,R.itemSize,R.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){const x=T.geometry;M=new fn,M.name=x.name;for(const b in x.attributes)M.setAttribute(b,x.attributes[b]);for(const b in x.morphAttributes)M.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const b of x.groups)M.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),T.geometry=M}const R=l[w];M.setAttribute(w,new yo(R.array,R.itemSize,R.normalized))}xt.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),p.push(T)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const dx="glTF",Ua=12,nm={JSON:1313821514,BIN:5130562};class w3{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;const n=new DataView(e,0,Ua),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==dx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ua,r=new DataView(e,Ua);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===nm.JSON){const c=new Uint8Array(e,Ua+a,o);this.content=i.decode(c)}else if(l===nm.BIN){const c=Ua+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class R3{constructor(e,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(e,n){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=zh[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=zh[u]||u.toLowerCase();if(a[u]!==void 0){const d=i.accessors[e.attributes[u]],p=ta[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return n.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(const g in p.attributes){const _=p.attributes[g],f=l[g];f!==void 0&&(_.normalized=f)}h(p)},o,c,Zn,d)})})}}class C3{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,n){if((n.texCoord===void 0||n.texCoord===e.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return e;if(e=e.clone(),n.texCoord!==void 0&&(e.channel=n.texCoord),n.offset!==void 0&&e.offset.fromArray(n.offset),n.rotation!==void 0&&(e.rotation=n.rotation),n.scale!==void 0&&e.repeat.fromArray(n.scale),n.rotation!==void 0){const i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class L3{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}}class fx extends _a{constructor(e,n,i,s){super(e,n,i,s)}copySampleValue_(e){const n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)n[a]=i[r+a];return n}interpolate_(e,n,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-n,h=(i-n)/u,d=h*h,p=d*h,g=e*c,_=g-c,f=-2*p+3*d,m=p-d,v=1-f,T=m-d+h;for(let M=0;M!==o;M++){const w=a[_+M+o],R=a[_+M+l]*u,x=a[g+M+o],b=a[g+M]*u;r[M]=v*w+T*R+f*x+m*b}return r}}const P3=new Rn;class I3 extends fx{interpolate_(e,n,i,s){const r=super.interpolate_(e,n,i,s);return P3.fromArray(r).normalize().toArray(r),r}}const ni={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},im={9728:en,9729:hn,9984:vg,9985:Fl,9986:Wa,9987:pi},sm={33071:zi,33648:jl,10497:gr},vu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},D3={CUBICSPLINE:void 0,LINEAR:xo,STEP:_o},Mu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function N3(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new Ys({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$s})),t.DefaultMaterial}function sr(t,e,n){for(const i in n.extensions)t[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=n.extensions[i])}function Di(t,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(t.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function U3(t,e,n){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(t);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(i){const d=h.POSITION!==void 0?n.getDependency("accessor",h.POSITION):t.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?n.getDependency("accessor",h.NORMAL):t.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?n.getDependency("accessor",h.COLOR_0):t.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return i&&(t.morphAttributes.position=u),s&&(t.morphAttributes.normal=h),r&&(t.morphAttributes.color=d),t.morphTargetsRelative=!0,t})}function F3(t,e){if(t.updateMorphTargets(),e.weights!==void 0)for(let n=0,i=e.weights.length;n<i;n++)t.morphTargetInfluences[n]=e.weights[n];if(e.extras&&Array.isArray(e.extras.targetNames)){const n=e.extras.targetNames;if(t.morphTargetInfluences.length===n.length){t.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++)t.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function O3(t){let e;const n=t.extensions&&t.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(n?e="draco:"+n.bufferView+":"+n.indices+":"+yu(n.attributes):e=t.indices+":"+yu(t.attributes)+":"+t.mode,t.targets!==void 0)for(let i=0,s=t.targets.length;i<s;i++)e+=":"+yu(t.targets[i]);return e}function yu(t){let e="";const n=Object.keys(t).sort();for(let i=0,s=n.length;i<s;i++)e+=n[i]+":"+t[n[i]]+";";return e}function Bh(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function z3(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const B3=new Ge;class k3{constructor(e={},n={}){this.json=e,this.extensions={},this.plugins={},this.options=n,this.cache=new l3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Zg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wy(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kg(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,n){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return sr(r,o,s),Di(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(n)}_markDefs(){const e=this.json.nodes||[],n=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=n.length;s<r;s++){const a=n[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,n){n!==void 0&&(e.refs[n]===void 0&&(e.refs[n]=e.uses[n]=0),e.refs[n]++)}_getNodeRef(e,n,i){if(e.refs[n]<=1)return i;const s=i.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[n]++,s}_invokeOne(e){const n=Object.values(this.plugins);n.push(this);for(let i=0;i<n.length;i++){const s=e(n[i]);if(s)return s}return null}_invokeAll(e){const n=Object.values(this.plugins);n.unshift(this);const i=[];for(let s=0;s<n.length;s++){const r=e(n[s]);r&&i.push(r)}return i}getDependency(e,n){const i=e+":"+n;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(n);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(n)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(n)});break;case"accessor":s=this.loadAccessor(n);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(n)});break;case"buffer":s=this.loadBuffer(n);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(n)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(n)});break;case"skin":s=this.loadSkin(n);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(n)});break;case"camera":s=this.loadCamera(n);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,n)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let n=this.cache.get(e);if(!n){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];n=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,n)}return n}loadBuffer(e){const n=this.json.buffers[e],i=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){i.load(ao.resolveURL(n.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(e){const n=this.json.bufferViews[e];return this.getDependency("buffer",n.buffer).then(function(i){const s=n.byteLength||0,r=n.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const n=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=vu[s.type],o=ta[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Hn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=vu[s.type],c=ta[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,f;if(p&&p!==h){const m=Math.floor(d/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let T=n.cache.get(v);T||(_=new c(o,m*p,s.count*p/u),T=new kM(_,p/u),n.cache.add(v,T)),f=new _d(T,l,d%p/u,g)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),f=new Hn(_,l,g);if(s.sparse!==void 0){const m=vu.SCALAR,v=ta[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,w=new v(a[1],T,s.sparse.count*m),R=new c(a[2],M,s.sparse.count*l);o!==null&&(f=new Hn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let x=0,b=w.length;x<b;x++){const L=w[x];if(f.setX(L,R[x*l]),l>=2&&f.setY(L,R[x*l+1]),l>=3&&f.setZ(L,R[x*l+2]),l>=4&&f.setW(L,R[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){const n=this.json,i=this.options,r=n.textures[e].source,a=n.images[r];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,n,i){const s=this,r=this.json,a=r.textures[e],o=r.images[n],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(n,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=im[d.magFilter]||hn,u.minFilter=im[d.minFilter]||pi,u.wrapS=sm[d.wrapS]||gr,u.wrapT=sm[d.wrapT]||gr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==hn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,n){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(n.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,g){n.parse(d,p,g)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,g){let _=p;n.isImageBitmapLoader===!0&&(_=function(f){const m=new nn(f);m.needsUpdate=!0,p(m)}),n.load(ao.resolveURL(d,r.path),_,void 0,g)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),Di(d,a),d.userData.mimeType=a.mimeType||z3(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,n,i,s){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[n]=a,a})}assignFinalMaterial(e){const n=e.geometry;let i=e.material;const s=n.attributes.tangent===void 0,r=n.attributes.color!==void 0,a=n.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Gg,xi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Hg,xi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ys}loadMaterial(e){const n=this,i=this.json,s=this.extensions,r=i.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){const h=s[Je.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,n))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Se(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Zn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(n.assignTexture(o,"map",h.baseColorTexture,Zt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(n.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(n.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ii);const u=r.alphaMode||Mu.OPAQUE;if(u===Mu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Mu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Bi&&(c.push(n.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Bi&&(c.push(n.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Bi){const h=r.emissiveFactor;o.emissive=new Se().setRGB(h[0],h[1],h[2],Zn)}return r.emissiveTexture!==void 0&&a!==Bi&&c.push(n.assignTexture(o,"emissiveMap",r.emissiveTexture,Zt)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Di(h,r),n.associations.set(h,{materials:e}),r.extensions&&sr(s,h,r),h})}createUniqueName(e){const n=St.sanitizeNodeName(e||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(e){const n=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,n).then(function(l){return rm(l,o,n)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=O3(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=rm(new fn,c,n),c.mode===ni.TRIANGLE_STRIP?d=d.then(p=>em(p,Ag)):c.mode===ni.TRIANGLE_FAN&&(d=d.then(p=>em(p,Sh))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const n=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?N3(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(n.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){const _=u[p],f=a[p];let m;const v=c[p];if(f.mode===ni.TRIANGLES||f.mode===ni.TRIANGLE_STRIP||f.mode===ni.TRIANGLE_FAN||f.mode===void 0){const T=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=T&&M?new Bg(_,v):new Ye(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(f.mode===ni.LINES)m=new KM(_,v);else if(f.mode===ni.LINE_STRIP)m=new yd(_,v);else if(f.mode===ni.LINE_LOOP)m=new ZM(_,v);else if(f.mode===ni.POINTS)m=new Sd(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&F3(m,r),m.name=n.createUniqueName(r.name||"mesh_"+e),Di(m,r),f.extensions&&sr(s,m,f),n.assignFinalMaterial(m),h.push(m)}for(let p=0,g=h.length;p<g;p++)n.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&sr(s,h[0],r),h[0];const d=new Nt;r.extensions&&sr(s,d,r),n.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let n;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?n=new Bn(dn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(n=new Td(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(n.name=this.createUniqueName(i.name)),Di(n,i),Promise.resolve(n)}loadSkin(e){const n=this.json.skins[e],i=[];for(let s=0,r=n.joints.length;s<r;s++)i.push(this._loadNodeShallow(n.joints[s]));return n.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",n.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new Ge;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[c])}return new vd(o,l)})}loadAnimation(e){const n=this.json,i=this,s=n.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const p=s.channels[h],g=s.samplers[p.sampler],_=p.target,f=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],g=h[2],_=h[3],f=h[4],m=[];for(let T=0,M=d.length;T<M;T++){const w=d[T],R=p[T],x=g[T],b=_[T],L=f[T];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const y=i._createAnimationTracks(w,R,x,b,L);if(y)for(let A=0;A<y.length;A++)m.push(y[A])}const v=new fy(r,void 0,m);return Di(v,s),v})}createNodeMesh(e){const n=this.json,i=this,s=n.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const n=this.json,i=this,s=n.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,B3)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,g=h[0];u.pivot=new P().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const n=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=n.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new kg:c.length>1?u=new Nt:c.length===1?u=c[0]:u=new xt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Di(u,r),r.extensions&&sr(i,u,r),r.matrix!==void 0){const h=new Ge;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const n=this.extensions,i=this.json.scenes[e],s=this,r=new Nt;i.name&&(r.name=s.createUniqueName(i.name)),Di(r,i),i.extensions&&sr(n,r,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(ux(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,p]of s.associations)(d instanceof xi||d instanceof nn)&&h.set(d,p);return u.traverse(d=>{const p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,n,i,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Is[r.path]===Is.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Is[r.path]){case Is.weights:u=bo;break;case Is.rotation:u=Eo;break;case Is.translation:case Is.scale:u=oc;break;default:switch(i.itemSize){case 1:u=bo;break;case 2:case 3:default:u=oc;break}break}const h=s.interpolation!==void 0?D3[s.interpolation]:xo,d=this._getArrayFromAccessor(i);for(let p=0,g=l.length;p<g;p++){const _=new u(l[p]+"."+Is[r.path],n.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let n=e.array;if(e.normalized){const i=Bh(n.constructor),s=new Float32Array(n.length);for(let r=0,a=n.length;r<a;r++)s[r]=n[r]*i;n=s}return n}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Eo?I3:fx;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function H3(t,e,n){const i=e.attributes,s=new yi;if(i.POSITION!==void 0){const o=n.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){const u=Bh(ta[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=n.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){const _=Bh(ta[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}t.boundingBox=s;const a=new wi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,t.boundingSphere=a}function rm(t,e,n){const i=e.attributes,s=[];function r(a,o){return n.getDependency("accessor",a).then(function(l){t.setAttribute(o,l)})}for(const a in i){const o=zh[a]||a.toLowerCase();o in t.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!t.index){const a=n.getDependency("accessor",e.indices).then(function(o){t.setIndex(o)});s.push(a)}return it.workingColorSpace!==Zn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Di(t,e),H3(t,e,n),Promise.all(s).then(function(){return e.targets!==void 0?U3(t,e.targets,n):t})}const qn=(t,e)=>Math.max(-e,Math.min(e,t)),sf=(t,e,n)=>Math.max(e,Math.min(n,t)),rf=t=>{const e=sf(t,0,1);return e*e*(3-2*e)};function Ut(t,e,n,i){return i<=0?t:e+(t-e)*Math.exp(-n*i)}function rr(t,e,n,i){if(i<=0)return;const s=Math.max(1,Math.ceil(i*120)),r=i/s;for(let a=0;a<s;a++)t.v+=(-e*e*t.x-2*n*e*t.v)*r,t.x+=t.v*r;Math.abs(t.x)<1e-5&&Math.abs(t.v)<1e-4&&(t.x=0,t.v=0)}function kn(t,e){t.v+=e}function af(t){const e=Math.hypot(t.x,t.z);return e<1e-9&&Math.abs(t.y)<1e-9?{yaw:0,elev:0}:{yaw:Math.atan2(t.x,t.z),elev:Math.atan2(t.y,e)}}function of(t,e){const n=Math.cos(e);return{x:Math.sin(t)*n,y:Math.sin(e),z:Math.cos(t)*n}}const G3=-1.5,V3=.6,W3=1.1;function X3(t){const e=af(t);return of(sf(e.yaw,G3,V3),qn(e.elev,W3))}function am(t){const e=rf(t),n=-1.35+(.85+1.35)*e,i=.75+(-.4-.75)*e;return of(n,i)}function $3(t){return t<=0||t>=1?0:t<.7?1:1-rf((t-.7)/.3)}function q3(t){return sf((t-3)/10,0,1)}const Y3=.35;function K3(t){return rf(t/Y3)}const Z3=3.2,J3=-2.6,ar=(t,e,n)=>Math.max(e,Math.min(n,t)),qa=t=>ar(t,0,1),Fa=t=>{const e=qa(t);return e*e*(3-2*e)},re={armRU:0,armRF:3,armLU:6,armLF:9,legRT:12,legRS:15,legLT:18,legLS:21,weapon:24,spinePitch:27,spineYaw:28,spineRoll:29,headPitch:30,headYaw:31,headRoll:32,bodyPitch:33,bodyRoll:34,bodyYaw:35,bodyZ:36},pa=37,Gs=[0,-1,0],om=[0,0,0];function Ot(t){var r,a,o,l,c,u;const e=new Float32Array(pa),n=(h,d)=>{const p=Math.hypot(d[0],d[1],d[2])||1;e[h]=d[0]/p,e[h+1]=d[1]/p,e[h+2]=d[2]/p};n(re.armRU,t.armR[0]),n(re.armRF,t.armR[1]),n(re.armLU,t.armL[0]),n(re.armLF,t.armL[1]),n(re.legRT,((r=t.legR)==null?void 0:r[0])??Gs),n(re.legRS,((a=t.legR)==null?void 0:a[1])??Gs),n(re.legLT,((o=t.legL)==null?void 0:o[0])??Gs),n(re.legLS,((l=t.legL)==null?void 0:l[1])??Gs),n(re.weapon,t.weapon);const i=t.spine??om;e[re.spinePitch]=i[0],e[re.spineYaw]=i[1],e[re.spineRoll]=i[2],e[re.headPitch]=((c=t.head)==null?void 0:c[0])??0,e[re.headYaw]=((u=t.head)==null?void 0:u[1])??0;const s=t.body??om;return e[re.bodyPitch]=s[0],e[re.bodyRoll]=s[1],e[re.bodyYaw]=s[2],e}function Io(t,e,n,i,s){if(n<=0)return;const r=Math.min(1,n);for(let a=i;a<s;a++)t[a]+=(e[a]-t[a])*r}const Ds=(t,e,n)=>Io(t,e,n,0,pa),Xn=(t,e,n)=>{Io(t,e,n,0,re.legRT),Io(t,e,n,re.weapon,pa)},j3=(t,e,n)=>Io(t,e,n,0,re.legRT),Q3=(t,e,n)=>Io(t,e,n,re.legRT,re.weapon);function Ns(t,e,n,i,s){t[e]+=n,t[e+1]+=i,t[e+2]+=s}const kh=Ot({armR:[[-.32,-.9,-.12],[-.12,-.62,.74]],armL:[[.36,-.9,.02],[.2,-.8,.52]],legR:[[-.2,-.96,-.06],[-.04,-.97,-.22]],legL:[[.18,-.92,.3],[.03,-.99,-.1]],weapon:[.05,-.22,1],spine:[.06,-.14,0],body:[0,0,-.18]}),eL=Ot({armR:[[-.4,-.8,-.2],[-.05,-.35,.93]],armL:[[.48,-.8,.15],[.05,-.45,.89]],legR:[[-.45,-.35,.55],[-.02,-.8,-.75]],legL:[[.42,-.3,.7],[0,-.9,-.42]],weapon:[0,-.1,1],spine:[.38,-.2,0],body:[.1,0,-.2]}),tL=Ot({armR:[[-.42,-.85,-.15],[-.2,-.6,.75]],armL:[[.5,-.82,-.1],[.38,-.8,.45]],legR:[[-.16,-.9,.4],[-.06,-.78,-.62]],legL:[[.14,-.97,.12],[.05,-.9,-.42]],weapon:[0,-.2,1],spine:[.05,-.08,0]}),nL=Ot({armR:[[-.3,-.9,-.3],[-.22,-.9,.25]],armL:[[.34,-.88,-.32],[.26,-.92,.18]],legR:[[-.08,-.99,-.08],[-.04,-.97,-.22]],legL:[[.08,-.995,.05],[.04,-.98,-.18]],weapon:[0,-.5,.85],spine:[-.18,0,0],head:[-.1,0]}),iL=Ot({armR:[[-.8,-.45,.1],[-.55,-.35,.75]],armL:[[.85,-.35,.05],[.7,-.05,.55]],legR:[[-.4,-.72,.5],[-.1,-.92,-.36]],legL:[[.38,-.8,.42],[.08,-.95,-.28]],weapon:[0,-.15,1],spine:[.2,0,0],head:[.15,0]}),sL=Ot({armR:[Gs,Gs],armL:[Gs,Gs],weapon:[0,0,1],legR:[[-.22,-.55,.8],[-.06,-.8,-.6]],legL:[[.2,-.7,.7],[.05,-.85,-.52]]}),rL=Ot({armR:[[-.1,-.1,1],[-.1,-.1,1]],armL:[[-.05,-.5,.86],[-.62,.05,.78]],weapon:[0,0,1],spine:[.22,-.42,0],body:[.06,0,-.25]}),aL=Ot({armR:[[-.35,.45,.8],[-.35,.45,.8]],armL:[[.8,-.35,-.45],[.85,-.5,-.1]],weapon:[0,.35,1],spine:[-.28,.3,-.15],head:[.1,0],body:[-.04,0,.15]}),oL=Ot({armR:[[-.25,-.55,.8],[-.1,-.3,.95]],armL:[[-.2,-.45,.87],[-.55,-.1,.83]],weapon:[0,-.05,1],spine:[.34,-.5,0],body:[.1,0,-.3]}),lL=Ot({armR:[[-.3,.7,.62],[-.25,.8,.52]],armL:[[.55,-.8,.1],[.45,-.88,.2]],weapon:[0,.8,.6],spine:[-.38,.25,-.1],head:[-.2,0],body:[-.08,0,.12]}),cL=Ot({armR:[[-.71,.68,.16],[-.25,.75,-.6]],armL:[[.25,-.35,.9],[-.15,-.1,.98]],weapon:[-.2,.7,-.7],spine:[.3,-.6,0],body:[.1,0,-.3]}),uL=Ot({armR:[[-.3,-.4,.86],[.5,.72,.48]],armL:[[.3,-.4,.86],[-.5,.72,.48]],weapon:[.6,.75,.3],spine:[.32,0,0],head:[.28,0],body:[.06,0,0]}),hL=Ot({armR:[[-.35,-.75,.1],[-.05,.55,.83]],armL:[[.3,-.8,.3],[-.3,-.2,.93]],weapon:[0,.85,.5],spine:[.3,.25,0],body:[.08,0,.1]}),dL=Ot({armR:[[-.25,-.45,.86],[-.1,-.2,.97]],armL:[[.45,-.75,-.48],[.4,-.6,-.69]],weapon:[0,-.12,1],spine:[.42,-.1,0],body:[.16,0,-.1]}),fL=Ot({armR:[[-.4,-.8,.25],[-.1,.1,.99]],armL:[[.85,-.45,.1],[.8,-.3,.5]],weapon:[0,.25,.97],spine:[-.22,.12,0],body:[-.1,0,.12]}),pL=Ot({armR:[[-.7,-.6,.38],[-.4,-.35,.85]],armL:[[.78,-.55,.3],[.6,-.5,.62]],weapon:[0,-.15,1],spine:[.2,0,0],body:[.06,0,0]}),mL=Ot({armR:[[-.35,-.7,.6],[-.1,-.55,.83]],armL:[[.7,-.6,.3],[.55,-.75,.35]],legR:[[-.18,-.95,-.25],[-.08,-.8,-.6]],legL:[[.25,-.55,.8],[.08,-.85,-.52]],weapon:[0,-.45,.89],spine:[.3,0,0],body:[.12,0,0]}),gL=Ot({armR:[[-.5,-.7,-.35],[-.45,-.55,.55]],armL:[[.25,-.8,.55],[.1,-.97,.2]],weapon:[-.2,-.3,.93],spine:[.55,.15,0],head:[.35,0],body:[.14,0,0]}),_L=Ot({armR:[[-.75,.45,-.2],[-.55,.8,.1]],armL:[[.8,.35,-.25],[.6,.75,.15]],legR:[[-.3,-.85,.4],[-.15,-.7,-.7]],legL:[[.35,-.9,.15],[.2,-.8,-.55]],weapon:[-.2,.6,.5],spine:[.5,.1,.1],head:[.7,0]}),xL=Ot({armR:[[-.3,-.92,.22],[-.18,-.9,.4]],armL:[[.3,-.92,.25],[.15,-.85,.5]],weapon:[0,-.95,.3],spine:[.75,0,.06],head:[.6,0],body:[.1,0,0]}),lm=Ot({armR:[[-.85,.4,-.3],[-.9,.1,.4]],armL:[[.8,.55,.2],[.6,.3,-.7]],legR:[[-.5,-.7,.5],[-.4,-.6,-.7]],legL:[[.45,-.85,-.3],[.5,-.5,-.7]],weapon:[-.5,.5,.7],spine:[-.25,.3,.2],head:[-.3,.3]}),vL=Ot({armR:[[-.35,-.88,.05],[-.12,.85,.5]],armL:[[.34,-.93,-.05],[.25,-.95,.15]],weapon:[0,1,.12],spine:[-.05,-.1,0],head:[.12,0],body:[0,0,-.12]}),ML=Ot({armR:[[-.5,-.8,-.15],[-.65,-.72,-.1]],armL:[[.34,-.93,-.05],[.25,-.95,.15]],weapon:[-.55,-.75,.35],spine:[-.05,-.1,0],head:[.12,0],body:[0,0,-.12]}),yL=Ot({armR:[[-.25,-.95,.15],[-.15,-.97,.2]],armL:[[.25,-.95,.15],[.15,-.97,.2]],legR:[[-.25,-.45,.85],[-.05,-.15,-.98]],legL:[[.3,-.5,.8],[.1,-.35,-.93]],weapon:[0,-.9,.4],spine:[.85,.15,.2],head:[.7,0],body:[.15,0,0]}),SL=Ot({armR:[[-.75,.45,.35],[-.5,.8,.3]],armL:[[.6,-.5,.6],[.3,-.8,.5]],legR:[[-.2,-.9,.3],[-.1,-.75,-.65]],legL:[[.25,-.97,0],[.15,-.85,-.5]],weapon:[-.4,.8,.4],spine:[.25,.3,.15],head:[.2,.5],body:[1.38,.3,.2]}),cm=7,um=.45,hm=12,bL=30,dm=30,fm=.3,EL=.85,Us=.45,TL=.38,AL=.18,wL=.4,RL=9,CL=12,LL=.55,PL=2.5,IL=7,DL=[1,1.35,1.8],pm=[0,.55,1],uc=8,NL=5,UL=22,FL=.35,OL=7,zL=14,BL=.4,px=5,kL=10,HL=.24,GL=13,VL=.3,WL=6,XL=9,Oa={beam:.45,missile:.5,melee:.6,cannon:.85,lob:.55},za=.22,Su=.6,$L=.38,qL=.9,YL=.42,KL=.36,ZL=.38,JL=.7,mm=.12,jL=.62,gm=.65,QL=1.2,Rl=.8,eP=.24,tP=.32;function nP(){return{vx:0,vy:0,vz:0,ax:0,az:0,altitude:0,thrust:0,dashing:!1,weapon:"beam",windup:-1,aiming:!1,look:null,guarding:!1,overheated:!1,tumbling:!1,cover:0,stance:"none",stanceSide:0,impactTier:0,impactRemaining:0,fallen:!1,victory:!1}}const ss=()=>({x:0,v:0});function iP(){const t=new Float32Array(pa);return t.set(kh),{pose:t,aimW:0,aimLoft:0,armKick:0,groundW:1,sprawl:0,crouch:0,airPose:new Float32Array(pa),dragX:ss(),dragZ:ss(),dragY:ss(),crouchS:ss(),tuckS:ss(),kickS:ss(),armKickS:ss(),wobbleS:ss(),joltS:ss(),wBeam:0,wMissile:0,wMelee:0,charge:0,wCannon:0,wLob:0,discardT:-1,plantT:-1,wGuard:0,wCover:0,wWait:0,wHeat:0,wFlail:0,wVictory:0,wStrong:0,wHeavy:0,wPress:0,wKite:0,wOrbit:0,wHigh:0,orbitSide:0,thrust:0,lookYaw:0,lookElev:0,phase:0,fallT:-1,swingT:-1,prevDash:!1,prevAir:!1,prevTier:0}}function sP(t,e){const n=Math.max(0,e);kn(t.armKickS,OL*n),kn(t.kickS,px*n)}function rP(t,e,n){kn(t.crouchS,(PL+IL*q3(e))*DL[n]),n===2&&kn(t.wobbleS,Z3)}function aP(t,e){kn(t.joltS,WL*Math.max(0,e))}function oP(t,e,n){const i=Math.hypot(e,n);i<1e-9||(t.dragX.x=qn(t.dragX.x-e/i*.9,1.3),t.dragZ.x=qn(t.dragZ.x-n/i*.9,1.3),kn(t.tuckS,uc),kn(t.crouchS,uc*.6))}function lP(t){t.swingT=0}function cP(t){t.discardT=0,kn(t.kickS,-px*.5)}function uP(t){t.plantT=0}function bu(t,e,n,i,s){t.x-=e,rr(t,n,i,s),t.x+=e}function hP(t,e,n){const i=t.pose;t.phase+=n;const s=Fa((e.altitude-.05)/.9),r=1-s,a=e.fallen||e.tumbling||e.overheated;e.dashing&&!t.prevDash?(kn(t.crouchS,uc*r),kn(t.tuckS,uc*s)):!e.dashing&&t.prevDash&&kn(t.crouchS,NL*r),t.prevDash=e.dashing,!t.prevAir&&s>.5?(t.prevAir=!0,kn(t.crouchS,-5)):t.prevAir&&s<.1&&(t.prevAir=!1),t.prevTier===2&&e.impactTier!==2&&!e.fallen&&kn(t.wobbleS,J3),t.prevTier=e.impactTier;const o=hm+(bL-hm)*s;let l=-(e.vx/o)*.8-e.ax/dm*.5,c=-(e.vz/o)*.8-e.az/dm*.5;const u=Math.hypot(l,c);u>1&&(l/=u,c/=u),bu(t.dragX,l,cm,um,n),bu(t.dragZ,c,cm,um,n),bu(t.dragY,ar(-e.vy/RL,-1,1),8,.6,n);const h=qn(t.dragX.x,1.3),d=qn(t.dragZ.x,1.3),p=Math.min(1,Math.hypot(h,d));rr(t.crouchS,CL,LL,n),rr(t.tuckS,10,.6,n),rr(t.kickS,zL,BL,n),rr(t.armKickS,UL,FL,n),rr(t.wobbleS,kL,HL,n),rr(t.joltS,GL,VL,n);const g=t.kickS.x,_=t.joltS.x,f=e.fallen?0:ar(t.wobbleS.x,-.35,.45),m=e.aiming&&!a,v=e.windup>=0?1:Su;t.wBeam=Ut(t.wBeam,m&&e.weapon==="beam"?v:0,12,n),t.wMissile=Ut(t.wMissile,m&&e.weapon==="missile"?v:0,12,n),t.wMelee=Ut(t.wMelee,m&&e.weapon==="melee"?v:0,12,n),t.wCannon=Ut(t.wCannon,m&&e.weapon==="cannon"?v:0,12,n),t.wLob=Ut(t.wLob,m&&e.weapon==="lob"?v:0,12,n),t.charge=Ut(t.charge,m&&e.windup>=0?qa(e.windup):0,10,n),t.aimW=Ut(t.aimW,m&&e.weapon!=="melee"?1:0,14,n),t.wGuard=Ut(t.wGuard,e.guarding&&!a?1:0,14,n),t.wCover=Ut(t.wCover,e.cover===1&&!a?1:0,6,n),t.wWait=Ut(t.wWait,e.cover===2&&!a?1:0,6,n),t.wHeat=Ut(t.wHeat,e.overheated&&!e.fallen?1:0,6,n),t.wFlail=Ut(t.wFlail,e.tumbling&&!e.fallen?1:0,10,n),t.wVictory=Ut(t.wVictory,e.victory&&!e.fallen?1:0,3,n);const T=e.impactTier>0&&!a?K3(e.impactRemaining):0;t.wStrong=Ut(t.wStrong,e.impactTier===1?T:0,28,n),t.wHeavy=Ut(t.wHeavy,e.impactTier===2?T:0,28,n),t.thrust=Ut(t.thrust,qa(e.thrust),8,n);const M=!a&&!e.victory&&e.cover===0&&!e.guarding;t.wPress=Ut(t.wPress,M&&e.stance==="press"?1:0,5,n),t.wKite=Ut(t.wKite,M&&e.stance==="kite"?1:0,5,n),t.wOrbit=Ut(t.wOrbit,M&&e.stance==="orbit"?1:0,5,n),t.wHigh=Ut(t.wHigh,M&&e.stance==="high"?1:0,5,n),t.orbitSide=Ut(t.orbitSide,ar(e.stanceSide,-1,1),6,n);const w=t.charge,R=Math.min(1,t.wBeam+t.wMissile+t.wMelee+t.wCannon+t.wLob),x=Math.sin(t.phase*1.5),b=Math.sin(t.phase*5)*t.wHeat,L=ar(p*wL+t.crouchS.x+pm[1]*t.wStrong+pm[2]*t.wHeavy+t.wBeam*(Oa.beam+za*w)+t.wMissile*(Oa.missile+za*w)+t.wMelee*(Oa.melee+za*w)+t.wCannon*(Oa.cannon+za*w)+t.wLob*(Oa.lob+za*w)+t.wGuard*.65+t.wCover*.45+t.wWait*.85+t.wHeat*.7+t.wPress*.3+t.wOrbit*.35-t.wKite*.08+Math.max(0,g)*.6+Math.abs(_)*.5-t.wVictory*.1+x*.035+b*.05,-.2,1.1);t.crouch=L;for(let z=0;z<pa;z++)i[z]=kh[z]+(eL[z]-kh[z])*L;if(s>0){const z=t.airPose;z.set(tL);const B=t.dragY.x;B>0?Ds(z,iL,B):Ds(z,nL,-B*(.35+.65*t.thrust)),Q3(z,sL,qa(t.tuckS.x+t.wGuard+.7*R)),Ds(i,z,s)}const y=fm+(EL-fm)*s,A=Math.sin(t.phase*1.9)*.05*s;Ns(i,re.legRT,h*y,0,d*y+A),Ns(i,re.legLT,h*y,0,d*y-A),Ns(i,re.legRS,h*y*1.3,0,d*y*1.3),Ns(i,re.legLS,h*y*1.3,0,d*y*1.3),Ns(i,re.armRU,h*Us,0,d*Us),Ns(i,re.armLU,h*Us,0,d*Us),Ns(i,re.armRF,h*Us*1.4,0,d*Us*1.4),Ns(i,re.armLF,h*Us*1.4,0,d*Us*1.4);const D=TL*r+AL*s;if(i[re.spinePitch]+=-d*D+x*.015-.08*t.thrust*s,i[re.spineRoll]+=h*D+Math.sin(t.phase*.7)*.03,Xn(i,dL,t.wPress*Rl),Xn(i,fL,t.wKite*Rl),Xn(i,pL,t.wOrbit*Rl),i[re.bodyRoll]+=eP*t.orbitSide*t.wOrbit,i[re.spineYaw]-=tP*t.orbitSide*t.wOrbit,Ds(i,mL,t.wHigh*s*Rl),i[re.spinePitch]+=.25*t.wCover,Xn(i,hL,t.wWait),Xn(i,rL,t.wBeam),i[re.spinePitch]+=.1*w*t.wBeam,i[re.spineYaw]-=.15*w*t.wBeam,Xn(i,aL,t.wMissile),i[re.spinePitch]-=.1*w*t.wMissile,Xn(i,oL,t.wCannon),i[re.spinePitch]+=.16*w*t.wCannon,i[re.spineYaw]-=.1*w*t.wCannon,Xn(i,lL,t.wLob),i[re.spinePitch]-=.14*w*t.wLob,Xn(i,cL,t.wMelee),i[re.spineYaw]-=.2*w*t.wMelee,Xn(i,uL,t.wGuard),i[re.spinePitch]+=.2*t.wStrong,Xn(i,gL,t.wHeavy),Ds(i,_L,t.wHeat*s),Xn(i,xL,t.wHeat*r),i[re.spinePitch]+=b*.05,j3(i,lm,Math.abs(_)*2),Ds(i,lm,t.wFlail),Xn(i,e.weapon==="melee"?ML:vL,t.wVictory),t.swingT>=0){t.swingT+=n;const z=t.swingT/ZL;if(z>=1||e.fallen)t.swingT=-1;else{const B=$3(z),ce=am(z),ye=am(Math.min(1,z+.12)),q=re.armRU;i[q]+=(ce.x-i[q])*B,i[q+1]+=(ce.y-i[q+1])*B,i[q+2]+=(ce.z-i[q+2])*B;for(const he of[re.armRF,re.weapon])i[he]+=(ye.x-i[he])*B,i[he+1]+=(ye.y-i[he+1])*B,i[he+2]+=(ye.z-i[he+2])*B;i[re.armLU]+=(.5-i[re.armLU])*B*.7,i[re.armLU+2]+=(-.6-i[re.armLU+2])*B*.7;const Z=Fa(z/.7),se=Math.sin(z*Math.PI);i[re.spineYaw]+=(-.6+1.3*Z-i[re.spineYaw])*B,i[re.spinePitch]+=.2*B,i[re.bodyZ]+=se*JL,i[re.bodyPitch]+=se*.28}}let F=0;if(t.discardT>=0){t.discardT+=n;const z=t.discardT/YL;if(z>=1||e.fallen)t.discardT=-1;else{const B=Math.sin(z*Math.PI),ce=Fa(z);F=B;const ye=-.3-.65*ce,q=.2-.5*ce,Z=.9-1.15*ce;for(const se of[re.armRU,re.armRF,re.weapon])i[se]+=(ye-i[se])*B,i[se+1]+=(q-i[se+1])*B,i[se+2]+=(Z-i[se+2])*B;i[re.spineYaw]-=.4*B,i[re.spineRoll]-=.12*B}}if(t.plantT>=0){t.plantT+=n;const z=t.plantT/KL;if(z>=1||e.fallen)t.plantT=-1;else{const B=Math.sin(z*Math.PI),ce=Fa(z),ye=.3+.15*ce,q=-.6-.15*ce,Z=.7-1.2*ce;for(const se of[re.armLU,re.armLF])i[se]+=(ye-i[se])*B,i[se+1]+=(q-i[se+1])*B,i[se+2]+=(Z-i[se+2])*B;i[re.spinePitch]+=.18*B,i[re.spineYaw]+=.2*B}}let I=0;if(e.fallen){t.fallT<0?(t.fallT=0,kn(t.joltS,XL)):t.fallT+=n;const z=Fa((t.fallT-mm)/(jL-mm)),B=qa((t.fallT-gm)/(QL-gm));I=B*B,Ds(i,yL,z),Ds(i,SL,I),t.sprawl=Math.max(z,I)}else t.fallT=-1,t.sprawl=0;const X=Math.max(t.wHeat,t.wFlail,t.sprawl);let k=i[re.headYaw],$=i[re.headPitch];if(e.look){const z=af(e.look);t.lookYaw=Ut(t.lookYaw,qn(z.yaw,1.2),12,n),t.lookElev=Ut(t.lookElev,qn(z.elev,1),12,n)}else t.lookYaw=Ut(t.lookYaw,Math.sin(t.phase*.45)*.22,4,n),t.lookElev=Ut(t.lookElev,0,4,n);const ie=1-X;k+=t.lookYaw*ie,$+=-t.lookElev*ie,i[re.spineYaw]+=qn(t.lookYaw*.5,.6)*R*ie,i[re.spinePitch]+=qn(-t.lookElev*.4,.3)*R*ie,i[re.spinePitch]+=-g*1.3+f*.6-_*1.2,i[re.spineYaw]+=-g*.5,i[re.bodyPitch]+=f*.4*(1-I),i[re.bodyZ]+=-g*.5-_*.3*(1-I),i[re.spinePitch]=ar(i[re.spinePitch],-.7,1),i[re.spineYaw]=qn(i[re.spineYaw],.9),i[re.spineRoll]=qn(i[re.spineRoll],.5);const G=.85*ie;i[re.headPitch]=ar($-G*(i[re.spinePitch]+i[re.bodyPitch])+g*.5-_*.6,-.7,.7),i[re.headYaw]=qn(k-G*(i[re.spineYaw]+i[re.bodyYaw]),1),i[re.headRoll]=qn(-G*.6*(i[re.spineRoll]+i[re.bodyRoll]),.4),t.aimLoft=$L*Math.min(1,t.wMissile/Su)+qL*Math.min(1,t.wLob/Su),F>0&&(t.aimW=Math.min(t.aimW,1-F)),t.armKick=e.fallen?0:t.armKickS.x,t.groundW=r}function mx(){return{vx:0,vy:0,vz:0,ax:0,az:0,altitude:0,thrust:0,dashing:!1,weapon:"beam",windup:-1,aiming:!1,hasFoe:!1,foeX:0,foeY:0,foeZ:0,guarding:!1,overheated:!1,tumbling:!1,cover:0,stance:"none",stanceSide:0,impactTier:0,impactRemaining:0}}const $n=t=>Number.isFinite(t)?t:0,dP="./models/partner.glb",Eu=2.35;let Ba=null;function fP(){return Ba||(Ba=new o3().loadAsync(dP),Ba.catch(()=>{Ba=null})),Ba}const Cl={color:4869458,texFloor:.1,texGain:.32,normalScale:.55},gx=5228784,pP=16747066,_m=.55,mP=.004;function gP(t,e){const n=new Bi({side:Ln});return n.color=t,n.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normalize(normal) * ${e.toExponential(4)};`)},n}function _P(t){const e=t.clone();return e.color.setHex(Cl.color),e.normalScale.multiplyScalar(Cl.normalScale),e.metalness=.15,e.roughness=.6,e.roughnessMap=null,e.emissive.setHex(0),e.emissiveMap=null,e.emissiveIntensity=0,e.onBeforeCompile=n=>{const i=qe.map_fragment.replace("diffuseColor *= sampledDiffuseColor;",`
      float gray = dot(sampledDiffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
      sampledDiffuseColor.rgb = mix(vec3(gray), sampledDiffuseColor.rgb, 0.12);
      sampledDiffuseColor.rgb = vec3(${Cl.texFloor.toFixed(3)}) + sampledDiffuseColor.rgb * ${Cl.texGain.toFixed(3)};
      diffuseColor *= sampledDiffuseColor;
    `);n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",i)},e}const xP=.2,un=2764600,ka=3883597,rs=1382431,xm=16757575,Tu=new P(0,1,0),$t=[Math.PI/2,0,0],vm=[0,0,Math.PI/2],vP={headTop:.3,eyeY:.12,faceZ:.1,headBackZ:-.1,headHalfW:.1,chestFrontZ:.12,chestBackZ:-.1},Mm=new WeakMap,cs=dn.clamp;function MP(t,e,n){const i={...vP};if(e){let s=-1/0;for(let c=0;c<t.length;c+=3){const u=t[c+1];u>e.y&&u>s&&Math.abs(t[c]-e.x)<.2&&Math.abs(t[c+2]-e.z)<.25&&(s=u)}Number.isFinite(s)&&(i.headTop=cs(s-e.y,.15,.6)),i.eyeY=i.headTop*.4;const r=e.y+i.eyeY;let a=-1/0,o=1/0,l=0;for(let c=0;c<t.length;c+=3){if(Math.abs(t[c+1]-r)>.02)continue;const u=t[c]-e.x,h=t[c+2]-e.z;Math.abs(u)>.25||Math.abs(h)>.3||(l=Math.max(l,Math.abs(u)),Math.abs(u)<.03&&(a=Math.max(a,h),o=Math.min(o,h)))}Number.isFinite(a)&&(i.faceZ=cs(a,.02,.25)),Number.isFinite(o)&&(i.headBackZ=cs(o,-.25,-.02)),l>0&&(i.headHalfW=cs(l,.05,.2))}if(n){let s=-1/0,r=1/0;for(let a=0;a<t.length;a+=3){if(Math.abs(t[a+1]-n.y)>.03||Math.abs(t[a]-n.x)>.06)continue;const o=t[a+2]-n.z;Math.abs(o)>.4||(s=Math.max(s,o),r=Math.min(r,o))}Number.isFinite(s)&&(i.chestFrontZ=cs(s,.04,.3)),Number.isFinite(r)&&(i.chestBackZ=cs(r,-.3,-.03))}return i}function yP(t,e){const n=[],i=new Ge,s=new P;t.traverse(o=>{const l=o;if(!l.isMesh)return;const c=l.geometry.getAttribute("position");if(!c)return;i.multiplyMatrices(e,l.matrixWorld);const u=new Float32Array(c.count*3);for(let h=0;h<c.count;h++)s.fromBufferAttribute(c,h).applyMatrix4(i),u[h*3]=s.x,u[h*3+1]=s.y,u[h*3+2]=s.z;n.push(u)});const r=new Float32Array(n.reduce((o,l)=>o+l.length,0));let a=0;for(const o of n)r.set(o,a),a+=o.length;return r}const Au=(t,e)=>new Se(t).multiplyScalar(e),wu=t=>new Se(un).lerp(new Se(t),.18),Br=(t,e)=>new Se(t).lerp(new Se(16777215),e),Fe=(t,e,n)=>new Si(t,e,n),Dt=(t,e,n,i=10)=>new mr(t,e,n,i),Ii=t=>new hs(t,12,10),kr=(t,e,n=4)=>new ls(t,e,n);function SP(t,...e){for(const n of e){const i=t.find(s=>n.test(s.name));if(i)return i}return null}const bP=new P(-1,0,0),EP=new Rn,TP=.58,AP=.13,wP=.6;class Hh{constructor(){te(this,"group",new Nt);te(this,"inner",new Nt);te(this,"weaponTip",new xt);te(this,"onFail",null);te(this,"mats",[]);te(this,"rim",new Se(gx).multiplyScalar(_m));te(this,"flash",!1);te(this,"tint",null);te(this,"fallen",!1);te(this,"celebrate",!1);te(this,"lastNow",-1);te(this,"failed",!1);te(this,"config",null);te(this,"bodyTint",null);te(this,"mounts",null);te(this,"partGroups",[]);te(this,"weaponGroups",[]);te(this,"attachMats",[]);te(this,"coreMat",null);te(this,"poseBones",null);te(this,"poseList",[]);te(this,"restQ",[]);te(this,"ankleY",.16);te(this,"toeY",.04);te(this,"toeDirR",new P(0,-.5,.87));te(this,"toeDirL",new P(0,-.5,.87));te(this,"frame",mx());te(this,"input",nP());te(this,"motion",iP());te(this,"look",{x:0,y:0,z:1});te(this,"aimPoint",new P);te(this,"hasAimPoint",!1);te(this,"qInnerInv",new Rn);te(this,"qA",new Rn);te(this,"qB",new Rn);te(this,"qC",new Rn);te(this,"qS",new Rn);te(this,"eA",new $i);te(this,"vA",new P);te(this,"vB",new P);te(this,"vC",new P);te(this,"vD",new P);te(this,"aimArm",new P);this.group.add(this.inner),this.init()}async init(){var e;try{const n=await fP(),i=ux(n.scene);i.updateMatrixWorld(!0);const s=new yi,r=new yi;i.traverse(h=>{const d=h;d.isMesh&&(d.geometry.computeBoundingBox(),d.geometry.boundingBox&&(r.copy(d.geometry.boundingBox).applyMatrix4(d.matrixWorld),s.union(r)))});const a=s.max.y-s.min.y,o=a>0?Eu/a:1;i.scale.setScalar(o),i.position.y=-s.min.y*o,i.updateMatrixWorld(!0);const l=[];i.traverse(h=>{const d=h;if(d.isMesh){d.frustumCulled=!1;const p=d.material;if(p&&"emissive"in p){const g=_P(p);d.material=g,this.mats.push({m:g,em:g.emissive.clone(),ei:g.emissiveIntensity,c:g.color.clone()}),d.isSkinnedMesh&&l.push(d)}}});const c=new P;for(const h of l){const d=h.getWorldScale(c).x||1,p=new Bg(h.geometry,gP(this.rim,Eu*mP/d));p.bind(h.skeleton,h.bindMatrix),p.frustumCulled=!1,h.add(p)}this.inner.add(i);let u=null;i.traverse(h=>{!u&&/RightHand$/.test(h.name)&&(u=h)}),(u??i).add(this.weaponTip);try{this.mounts=this.setupMounts(n,i,u??i)}catch(h){console.warn("ModelDoll: アタッチメントの取り付けに失敗",h),this.mounts=null}this.setupPoseBones(i),this.config&&this.rebuildAttachments(),this.applyFlash(),this.applyTint()}catch{this.failed=!0,(e=this.onFail)==null||e.call(this)}}get isFailed(){return this.failed}setExpression(e){}setFlash(e){this.flash!==e&&(this.flash=e,this.applyFlash())}applyFlash(){for(const e of[...this.mats,...this.attachMats])this.flash?(e.m.emissive.setHex(16722474),e.m.emissiveIntensity=Math.max(.85,e.ei)):(e.m.emissive.copy(e.em),e.m.emissiveIntensity=e.ei)}setTeamTint(e){this.tint=new Se(e),this.applyTint()}setTeamRim(e){this.rim.setHex(e).multiplyScalar(_m)}applyTint(){for(const e of this.mats)e.m.color.copy(e.c),this.bodyTint&&e.m.color.multiply(this.bodyTint),this.tint&&e.m.color.multiply(this.tint)}applyConfig(e){this.config={...e},this.bodyTint=new Se(16777215).lerp(new Se(e.outfitColor),xP),this.applyTint(),this.mounts&&this.rebuildAttachments()}setupMounts(e,n,i){const s=[];n.traverse(_=>s.push(_));const r=(..._)=>{for(const f of _){const m=s.find(v=>f.test(v.name));if(m)return m}return null},a=r(/Head$/),o=r(/Spine2$/,/Spine1$/,/Spine$/),l=r(/RightHand$/),c=r(/LeftHand$/);this.inner.updateWorldMatrix(!0,!0);const u=new Ge().copy(this.inner.matrixWorld).invert(),h=_=>new P().setFromMatrixPosition(_.matrixWorld).applyMatrix4(u);let d=Mm.get(e);d||(d=MP(yP(n,u),a?h(a):null,o?h(o):null),Mm.set(e,d));const p=_=>{if(!_)return null;const f=new P,m=new Rn,v=new P;new Ge().multiplyMatrices(u,_.matrixWorld).decompose(f,m,v);const T=new Nt;return T.quaternion.copy(m).invert(),T.scale.setScalar(1/Math.max(1e-6,(Math.abs(v.x)+Math.abs(v.y)+Math.abs(v.z))/3)),_.add(T),T},g=(_,f)=>{if(!_||!f)return new P;const m=h(f).sub(h(_)).multiplyScalar(.55);return m.length()>.12?m.setLength(.12):m};return{head:p(a),chest:p(o),hand:p(l),handL:p(c),grip:g(l,r(/RightHandMiddle1$/)),gripL:g(c,r(/LeftHandMiddle1$/)),tipHome:i,metrics:d}}clearAttachments(){this.mounts&&this.weaponTip.parent!==this.mounts.tipHome&&(this.weaponTip.position.set(0,0,0),this.mounts.tipHome.add(this.weaponTip));for(const e of this.partGroups)e.removeFromParent(),e.traverse(n=>{const i=n;i.isMesh&&(i.geometry.dispose(),i.material.dispose())});this.partGroups=[],this.weaponGroups=[],this.attachMats=[],this.coreMat=null}setWeapon(e){if(!this.config)return;this.config.weapon=e;const n=this.mounts;if(n){try{this.weaponTip.parent!==n.tipHome&&(this.weaponTip.position.set(0,0,0),n.tipHome.add(this.weaponTip));const i=new Set;for(const r of this.weaponGroups)r.removeFromParent(),r.traverse(a=>{const o=a;if(!o.isMesh)return;o.geometry.dispose();const l=o.material;l.dispose(),i.add(l)});const s=this.weaponGroups;this.partGroups=this.partGroups.filter(r=>!s.includes(r)),this.attachMats=this.attachMats.filter(r=>!i.has(r.m)),this.weaponGroups=[],this.buildWeapons(this.config,n)}catch(i){console.warn("ModelDoll: 武器の付け替えに失敗",i)}this.applyFlash()}}triggerDiscard(){this.fallen||cP(this.motion)}triggerPlant(){this.fallen||uP(this.motion)}rebuildAttachments(){if(this.clearAttachments(),!(!this.config||!this.mounts)){try{this.buildAttachments(this.config,this.mounts)}catch(e){console.warn("ModelDoll: アタッチメントの生成に失敗",e),this.clearAttachments()}this.applyFlash()}}parts(e,n){const i=new Nt;return n&&i.position.copy(n),e.add(i),this.partGroups.push(i),i}part(e,n,i,s,r=[0,0,0]){const a=new Ye(n,i);return a.position.set(s[0],s[1],s[2]),a.rotation.set(r[0],r[1],r[2]),e.add(a),this.attachMats.push({m:i,em:i.emissive.clone(),ei:i.emissiveIntensity,c:i.color.clone()}),a}rod(e,n,i,s,r,a){const o=i.clone().normalize(),l=this.part(e,Dt(r,r,s,8),a,[0,0,0]);return l.position.copy(n).addScaledVector(o,s/2),l.quaternion.setFromUnitVectors(Tu,o),n.clone().addScaledVector(o,s)}metal(e,n=.7,i=.72){return new Ys({color:e,metalness:n,roughness:i})}lit(e,n=1.4,i){const s=new Ys({color:e,emissive:e,emissiveIntensity:n*.45,metalness:.2,roughness:.3});return i!==void 0&&(s.transparent=!0,s.opacity=i,s.depthWrite=!1),s}accent(e,n,i,s,r,a=[0,0,0]){if(n.outfitPattern==="stripe")this.part(e,Fe(s,.012,.006),this.metal(i),r,a);else if(n.outfitPattern==="dot"){const o=new Nt;o.position.set(r[0],r[1],r[2]),o.rotation.set(a[0],a[1],a[2]),e.add(o);for(const l of[-1,0,1])this.part(o,Ii(.011),this.metal(i),[l*s*.35,0,0])}}buildAttachments(e,n){const i=e.outfitPattern==="check",s=wu(e.hairColor),r=i?Br(s,.08):Au(s,.55),a=wu(e.outfitColor),o=i?Br(a,.08):Au(a,.55),l=Br(e.eyeColor,.3),c=Br(a,.18);n.head&&this.buildHead(e,n.head,n.metrics,s,r,l),n.chest&&this.buildChest(e,n.chest,n.metrics,a,o,l,c),this.buildWeapons(e,n)}buildWeapons(e,n){const i=e.outfitPattern==="check",s=wu(e.outfitColor),r=i?Br(s,.08):Au(s,.55),a=Br(e.eyeColor,.3);if(n.hand){const o=this.parts(n.hand,n.grip);this.weaponGroups.push(o),this.buildWeapon(e,o,s,r,a,!0)}if(e.weapon==="dagger"&&n.handL){const o=this.parts(n.handL,n.gripL);this.weaponGroups.push(o),this.buildWeapon(e,o,s,r,a,!1)}}buildHead(e,n,i,s,r,a){const o=this.parts(n),l=cs(i.headTop/.3,.7,1.3),c=i.headTop,u=i.eyeY,h=i.headHalfW,d=(i.faceZ+i.headBackZ)/2,p=(_,f,m)=>new P(_,f,m),g=cs(h*1.3,.07,.18);switch(this.part(o,Fe(g,.022*l,.01),this.lit(a,1.6),[0,u,i.faceZ+.004]),e.hairStyle){case"bob":{this.part(o,Fe(.05*l,.02*l,.14*l),this.metal(r),[0,c-.004,d]);const _=this.part(o,Fe(.018*l,.08*l,.16*l),this.metal(s),[0,c+.035*l,d-.01],[.12,0,0]);this.part(_,Fe(.02*l,.01,.13*l),this.metal(a.clone().multiplyScalar(.2)),[0,.042*l,0]),this.accent(_,e,a,.1*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"twin":{for(const _ of[-1,1]){const f=p(_*h*.72,c-.03*l,d);this.part(o,Dt(.022*l,.026*l,.03*l),this.metal(r),[f.x,f.y,f.z],[0,0,-.5*_]);const m=this.rod(o,f,p(.45*_,1,-.15),.2*l,.008*l,this.metal(s));this.part(o,Ii(.017*l),this.metal(a.clone().multiplyScalar(.2)),[m.x,m.y,m.z])}break}case"long":{const _=p(h*.45,c-.015,d-.02);this.part(o,Fe(.04*l,.03*l,.05*l),this.metal(r),[_.x,_.y,_.z]);const f=this.rod(o,_,p(.2,1,-.5),.34*l,.008*l,this.metal(s));this.part(o,Ii(.02*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"ponytail":{const _=this.part(o,Fe(.018*l,.06*l,.26*l),this.metal(s),[0,c-.035*l,i.headBackZ-.05*l],[.4,0,0]);this.part(_,Fe(.02*l,.01,.22*l),this.metal(a.clone().multiplyScalar(.2)),[0,.032*l,0]),this.accent(_,e,a,.14*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"braid":{const _=u+.02,f=i.headBackZ-.005;this.part(o,Fe(.1*l,.03*l,.035*l),this.metal(r),[0,_,f]);for(const m of[-1,0,1]){const v=this.rod(o,p(m*.028*l,_,f-.01),p(m*.08,-1,-.3),.2*l,.011*l,this.metal(m===0?r:s));this.part(o,Ii(.014*l),this.metal(a.clone().multiplyScalar(.2)),[v.x,v.y,v.z])}break}case"short":{for(const _ of[-1,1])this.part(o,Fe(.014*l,.045*l,.1*l),this.metal(s),[_*(h+.004),u+.045*l,d-.015],[.25,0,-.3*_]),this.part(o,Ii(.01*l),this.metal(a.clone().multiplyScalar(.2)),[_*(h+.012),u+.045*l,d+.03*l]);break}}switch(e.ear){case"cat":{for(const _ of[-1,1]){const f=_*h*.5;this.part(o,kr(.032*l,.075*l),this.metal(r),[f,c+.02*l,d],[0,0,-.3*_]),this.part(o,kr(.016*l,.045*l),this.metal(a.clone().multiplyScalar(.2)),[f,c+.015*l,d+.016*l],[0,0,-.3*_])}break}case"antenna":{const _=-(h+.008);this.part(o,Fe(.025,.05*l,.05*l),this.metal(un),[_,u,d]);const f=this.rod(o,p(_-.004,u+.02*l,d),p(-.15,1,-.1),.22*l,.006*l,this.metal(un));this.part(o,Ii(.018*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"rabbit":{for(const _ of[-1,1]){const f=this.part(o,Fe(.03*l,.2*l,.045*l),this.metal(s),[_*h*.42,c+.085*l,d-.01],[0,0,-.15*_]);this.part(f,Fe(.012*l,.15*l,.006),this.metal(a.clone().multiplyScalar(.2)),[0,0,.0225*l+.003])}break}case"headgear":{const _=this.part(o,new fi(h+.012,.012*l,6,20,Math.PI),this.metal(rs),[0,u+.01,d]);_.scale.y=Math.max(1,(c-u+.005)/(h+.012));for(const f of[-1,1])this.part(o,Dt(.04*l,.04*l,.03*l,12),this.metal(un),[f*(h+.012),u+.01,d],vm),this.part(o,Dt(.025*l,.025*l,.006,12),this.metal(a.clone().multiplyScalar(.2)),[f*(h+.012+.018*l),u+.01,d],vm);this.part(o,Fe(g+.02,.036*l,.008),this.metal(rs),[0,u,i.faceZ]);break}}}buildChest(e,n,i,s,r,a,o){const l=this.parts(n),c=i.chestFrontZ,u=i.chestBackZ;this.part(l,Dt(.042,.042,.012,6),this.metal(rs),[0,0,c+.002],$t);const h=this.part(l,Dt(.028,.028,.012,6),this.lit(o,1.5),[0,0,c+.007],$t);if(this.coreMat=h.material,e.back!=="none")switch(this.part(l,Fe(.16,.18,.05),this.metal(un),[0,.02,u-.02]),e.back){case"wing":{for(const d of[-1,1]){this.part(l,Fe(.14,.03,.03),this.metal(ka),[d*.1,.06,u-.05]);const p=this.part(l,Fe(.42,.09,.02),this.metal(s),[d*.32,.17,u-.07],[0,-.25*d,.5*d]);this.part(p,Fe(.38,.012,.024),this.metal(a.clone().multiplyScalar(.2)),[0,.045,0]),this.accent(p,e,a,.24,[0,-.01,-.012]),this.part(l,Fe(.3,.07,.02),this.metal(r),[d*.26,.02,u-.07],[0,-.25*d,.18*d])}break}case"pack":{this.part(l,Fe(.28,.3,.13),this.metal(s),[0,0,u-.09]),this.part(l,Fe(.24,.05,.14),this.metal(r),[0,.16,u-.09]),this.accent(l,e,a,.2,[0,-.04,u-.157]);const d=this.rod(l,new P(.1,.18,u-.09),Tu,.26,.007,this.metal(un));this.part(l,Ii(.02),this.metal(a.clone().multiplyScalar(.2)),[d.x,d.y,d.z]);for(const p of[-1,1])this.part(l,Dt(.03,.038,.06),this.metal(rs),[p*.08,-.18,u-.09]);break}case"jet":{this.part(l,Fe(.26,.3,.12),this.metal(un),[0,.02,u-.08]),this.part(l,Fe(.28,.06,.13),this.metal(s),[0,.17,u-.08]),this.part(l,Fe(.18,.012,.006),this.metal(a.clone().multiplyScalar(.2)),[0,.06,u-.143]),this.accent(l,e,a,.18,[0,-.04,u-.143]);for(const d of[-1,1])this.part(l,Dt(.045,.06,.12,12),this.metal(rs),[d*.075,-.18,u-.08]),this.part(l,Dt(.04,.04,.012,12),this.lit(xm,1.2),[d*.075,-.245,u-.08]),this.part(l,kr(.03,.1,10),this.lit(a,1.6,.55),[d*.075,-.3,u-.08],[Math.PI,0,0]);break}case"ribbon":{this.part(l,Dt(.05,.05,.04,8),this.metal(un),[0,.04,u-.06],$t),this.part(l,Ii(.022),this.metal(a.clone().multiplyScalar(.2)),[0,.04,u-.082]);for(const d of[-1,1]){const p=this.part(l,Fe(.22,.08,.02),this.metal(s),[d*.15,.07,u-.06],[0,0,.45*d]);this.accent(p,e,a,.16,[0,0,-.012]);for(const g of[0,1]){const _=this.rod(l,new P(d*(.03+g*.03),0,u-.06),new P(d*.15,-1,-.12),.26-g*.05,.008,this.metal(r));this.part(l,Ii(.012),this.metal(a.clone().multiplyScalar(.2)),[_.x,_.y,_.z])}}break}}}buildWeapon(e,n,i,s,r,a){let o=[0,0,0];switch(e.weapon){case"blade":{this.part(n,Dt(.022,.022,.16,8),this.metal(un),[0,0,0],$t),this.part(n,Fe(.04,.13,.035),this.metal(i),[0,0,.095]),this.accent(n,e,r,.08,[.021,0,.095],[0,0,Math.PI/2]),this.part(n,Fe(.016,.055,.58),this.lit(r,1.6),[0,0,.405]),this.part(n,Fe(.008,.025,.58),this.lit(16777215,1.2),[0,0,.405]);const l=this.part(n,kr(.04,.12),this.lit(r,1.6),[0,0,.755],$t);l.scale.x=.4,o=[0,0,.8];break}case"blaster":{this.part(n,Fe(.085,.12,.32),this.metal(un),[0,0,.08]),this.part(n,Fe(.06,.04,.26),this.metal(i),[0,.08,.07]),this.part(n,Fe(.1,.09,.12),this.metal(s),[0,0,.24]);for(const l of[-1,1])this.part(n,Fe(.006,.03,.16),this.lit(r,1.4),[l*.045,.02,.07]);this.accent(n,e,r,.14,[.0435,-.03,.07],[0,Math.PI/2,0]),this.part(n,Dt(.03,.03,.2),this.metal(ka),[0,0,.38],$t),this.part(n,new fi(.04,.012,8,16),this.lit(r,1.6),[0,0,.48]),o=[0,0,.5];break}case"wand":{this.part(n,Dt(.018,.018,.8,8),this.metal(un),[0,0,.2],$t),this.part(n,Dt(.032,.032,.08,8),this.metal(i),[0,0,.52],$t),this.part(n,Ii(.065),this.lit(r,1.6),[0,0,.66]),this.part(n,new fi(.1,.014,8,20),this.metal(s),[0,0,.66]);for(let l=0;l<3;l++){const c=l/3*Math.PI*2;this.part(n,Fe(.022,.07,.16),this.metal(i),[Math.cos(c)*.06,Math.sin(c)*.06,.58],[0,0,c-Math.PI/2])}this.accent(n,e,r,.12,[0,.02,.3],[0,Math.PI/2,0]),o=[0,0,.66];break}case"hammer":{this.part(n,Dt(.025,.025,.7,8),this.metal(un),[0,0,.25],$t),this.part(n,Fe(.16,.3,.16),this.metal(i),[0,0,.66]),this.part(n,Fe(.18,.05,.18),this.metal(s),[0,.165,.66]),this.part(n,Fe(.165,.015,.165),this.lit(r,1.4),[0,.05,.66]),this.accent(n,e,r,.12,[.082,-.04,.66],[0,Math.PI/2,0]),this.part(n,Dt(.05,.065,.08,12),this.metal(rs),[0,-.19,.66]),this.part(n,Fe(.06,.012,.06),this.lit(xm,1),[0,-.232,.66]),o=[0,.1,.66];break}case"missile":{this.part(n,Fe(.16,.14,.3),this.metal(un),[0,0,.1]),this.part(n,Fe(.17,.03,.26),this.metal(i),[0,.085,.09]);for(const l of[-1,1])for(const c of[-1,1])this.part(n,Dt(.028,.028,.04),this.metal(rs),[l*.04,c*.035,.27],$t),this.part(n,Fe(.025,.025,.012),this.lit(r,1.4),[l*.04,c*.035,.29]);this.part(n,Fe(.03,.03,.05),this.lit(r,1.6),[.095,.06,.2]),this.accent(n,e,r,.12,[.081,-.03,.1],[0,Math.PI/2,0]),o=[0,0,.3];break}case"dagger":{this.part(n,Dt(.018,.018,.11,8),this.metal(un),[0,0,0],$t),this.part(n,Fe(.03,.09,.03),this.metal(i),[0,0,.065]),this.accent(n,e,r,.05,[.016,0,.065],[0,0,Math.PI/2]),this.part(n,Fe(.012,.045,.28),this.lit(r,1.6),[0,0,.22]);const l=this.part(n,kr(.03,.08),this.lit(r,1.6),[0,0,.4],$t);l.scale.x=.4,o=[0,0,.42];break}case"shotgun":{this.part(n,Fe(.09,.13,.26),this.metal(un),[0,0,.04]),this.part(n,Fe(.07,.09,.16),this.metal(i),[0,-.02,-.14]);for(const l of[-1,1])this.part(n,Dt(.036,.036,.46,10),this.metal(ka),[l*.038,.02,.38],$t);this.part(n,Fe(.11,.06,.16),this.metal(s),[0,-.05,.32]),this.accent(n,e,r,.12,[.046,0,.04],[0,Math.PI/2,0]);for(const l of[-1,1])this.part(n,Dt(.03,.03,.012,10),this.lit(r,1.4),[l*.038,.02,.612],$t);o=[0,.02,.62];break}case"cannon":{this.part(n,Fe(.17,.19,.42),this.metal(un),[0,0,.06]),this.part(n,Fe(.19,.05,.3),this.metal(i),[0,.115,.06]),this.part(n,Dt(.07,.07,.34,12),this.metal(rs),[0,0,-.3],$t),this.part(n,Dt(.06,.07,.78,12),this.metal(ka),[0,0,.64],$t),this.part(n,Fe(.2,.15,.14),this.metal(s),[0,0,1.06]),this.part(n,new fi(.075,.016,8,16),this.lit(r,1.6),[0,0,1.14]),this.part(n,Fe(.03,.05,.12),this.lit(r,1.4),[.1,.1,.12]),this.accent(n,e,r,.2,[.086,-.04,.06],[0,Math.PI/2,0]),o=[0,0,1.16];break}case"rocket":{this.part(n,Dt(.055,.055,.86,12),this.metal(un),[0,.02,.16],$t),this.part(n,Dt(.07,.055,.1,12),this.metal(rs),[0,.02,-.3],$t),this.part(n,Fe(.07,.1,.12),this.metal(i),[0,-.05,.02]),this.part(n,Fe(.035,.06,.1),this.metal(s),[.07,.07,.2]),this.part(n,Fe(.02,.02,.012),this.lit(r,1.6),[.07,.07,.256]),this.part(n,kr(.05,.14,10),this.lit(r,1.5),[0,.02,.64],$t),this.accent(n,e,r,.1,[.056,.02,.3],[0,Math.PI/2,0]),o=[0,.02,.7];break}case"mortar":{this.part(n,Dt(.095,.075,.6,12),this.metal(un),[0,0,.24],$t),this.part(n,Fe(.24,.24,.04),this.metal(i),[0,0,-.08]),this.part(n,Dt(.105,.105,.06,12),this.metal(s),[0,0,.5],$t),this.part(n,new fi(.095,.014,8,16),this.lit(r,1.6),[0,0,.545]);for(const l of[-1,1])this.rod(n,new P(l*.06,-.04,.34),new P(l*.5,-1,.1),.3,.012,this.metal(ka));this.accent(n,e,r,.12,[.096,0,.2],[0,Math.PI/2,0]),o=[0,0,.56];break}}a&&(this.weaponTip.position.set(o[0],o[1],o[2]),n.add(this.weaponTip))}setBank(e){}setLean(e){}setThruster(e){}setLocomotion(e){}setMotion(e){const n=this.frame;n.vx=$n(e.vx),n.vy=$n(e.vy),n.vz=$n(e.vz),n.ax=$n(e.ax),n.az=$n(e.az),n.altitude=$n(e.altitude),n.thrust=$n(e.thrust),n.dashing=e.dashing,n.weapon=e.weapon,n.windup=$n(e.windup),n.aiming=e.aiming,n.hasFoe=e.hasFoe,n.foeX=$n(e.foeX),n.foeY=$n(e.foeY),n.foeZ=$n(e.foeZ),n.guarding=e.guarding,n.overheated=e.overheated,n.tumbling=e.tumbling,n.cover=e.cover,n.stance=e.stance,n.stanceSide=$n(e.stanceSide),n.impactTier=e.impactTier,n.impactRemaining=$n(e.impactRemaining)}notifyFire(e){this.fallen||sP(this.motion,e)}triggerEvade(e,n,i){if(this.fallen)return;this.group.getWorldQuaternion(this.qB).invert();const s=this.vA.set(e,0,n).applyQuaternion(this.qB);oP(this.motion,s.x,s.z)}notifyLanding(e,n=0){this.fallen||rP(this.motion,e,n)}notifyJolt(e){this.fallen||aP(this.motion,e)}setupPoseBones(e){const n=[];e.traverse(o=>n.push(o));const i=o=>SP(n,o),s={hips:i(/Hips$/),spine:[i(/Spine$/),i(/Spine1$/),i(/Spine2$/)].filter(o=>o!==null),head:i(/Head$/),armR:i(/RightArm$/),foreR:i(/RightForeArm$/),handR:i(/RightHand$/),armL:i(/LeftArm$/),foreL:i(/LeftForeArm$/),handL:i(/LeftHand$/),upLegR:i(/RightUpLeg$/),legR:i(/RightLeg$/),footR:i(/RightFoot$/),toeR:i(/RightToeBase$/),upLegL:i(/LeftUpLeg$/),legL:i(/LeftLeg$/),footL:i(/LeftFoot$/),toeL:i(/LeftToeBase$/)};this.poseList=[...s.spine,s.head,s.armR,s.foreR,s.handR,s.armL,s.foreL,s.handL,s.upLegR,s.legR,s.footR,s.upLegL,s.legL,s.footL].filter(o=>o!==null),this.restQ=this.poseList.map(o=>o.quaternion.clone()),this.inner.updateWorldMatrix(!0,!0);const r=(o,l)=>o?cs(this.posInDoll(o,this.vA).y,0,.4):l;this.ankleY=(r(s.footR,.16)+r(s.footL,.16))/2,this.toeY=(r(s.toeR,.04)+r(s.toeL,.04))/2;const a=(o,l,c)=>{if(!o||!l)return;const u=this.posInDoll(l,this.vA).sub(this.posInDoll(o,this.vB));u.lengthSq()>1e-8&&c.copy(u.normalize())};a(s.footR,s.toeR,this.toeDirR),a(s.footL,s.toeL,this.toeDirL),this.poseBones=s}fillInput(){const e=this.frame,n=this.input;this.group.getWorldQuaternion(this.qB).invert();const i=this.vA.set(e.vx,0,e.vz).applyQuaternion(this.qB);n.vx=i.x,n.vz=i.z,n.vy=e.vy;const s=this.vA.set(e.ax,0,e.az).applyQuaternion(this.qB);if(n.ax=s.x,n.az=s.z,n.altitude=e.altitude,n.thrust=e.thrust,n.dashing=e.dashing,n.weapon=e.weapon,n.windup=e.windup,n.aiming=e.aiming,e.hasFoe){this.aimPoint.set(e.foeX,e.foeY,e.foeZ),this.hasAimPoint=!0;const r=this.group.worldToLocal(this.vA.copy(this.aimPoint));this.look.x=r.x,this.look.y=r.y-Eu*TP,this.look.z=r.z,n.look=this.look}else n.look=null;n.guarding=e.guarding,n.overheated=e.overheated,n.tumbling=e.tumbling,n.cover=e.cover,n.stance=e.stance,n.stanceSide=e.stanceSide,n.impactTier=e.impactTier,n.impactRemaining=e.impactRemaining,n.fallen=this.fallen,n.victory=this.celebrate}rotateInDoll(e,n){const i=e.parent;i&&(i.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),this.qC.copy(this.qB).invert().multiply(n).multiply(this.qB),e.quaternion.premultiply(this.qC).normalize())}posInDoll(e,n){return this.inner.worldToLocal(e.getWorldPosition(n))}pointBone(e,n,i,s){if(!e||!n||s<.001)return;const r=this.posInDoll(n,this.vC).sub(this.posInDoll(e,this.vD));r.lengthSq()<1e-10||(this.qA.setFromUnitVectors(r.normalize(),this.vB.copy(i).normalize()),this.rotateInDoll(e,this.qA.slerp(EP,1-Math.min(1,s))))}turnBone(e,n,i){!e||Math.abs(i)<1e-4||this.rotateInDoll(e,this.qA.setFromAxisAngle(n,i))}mountForward(e,n){return e.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),n.set(0,0,1).applyQuaternion(this.qB)}alignWeapon(e,n,i){if(!e||!n)return;const s=this.mountForward(n,this.vB);s.lengthSq()<1e-10||this.rotateInDoll(e,this.qA.setFromUnitVectors(s.normalize(),i))}dirOf(e,n){const i=this.motion.pose;return n.set(i[e],i[e+1],i[e+2]),n.lengthSq()<1e-8?n.set(0,-1,0):n.normalize()}yInGroup(e){return this.group.worldToLocal(e.getWorldPosition(this.vC)).y}applyMotion(e){var p,g,_;const n=this.motion,i=n.pose;this.inner.rotation.set(i[re.bodyPitch],i[re.bodyYaw],i[re.bodyRoll],"YXZ"),this.inner.position.set(0,0,i[re.bodyZ]),this.inner.updateWorldMatrix(!0,!1),this.inner.getWorldQuaternion(this.qInnerInv).invert();const s=Math.max(1,e.spine.length);this.eA.set(i[re.spinePitch]/s,i[re.spineYaw]/s,i[re.spineRoll]/s,"YXZ"),this.qS.setFromEuler(this.eA);for(const f of e.spine)this.rotateInDoll(f,this.qS);e.head&&(this.eA.set(i[re.headPitch],i[re.headYaw],i[re.headRoll],"YXZ"),this.rotateInDoll(e.head,this.qS.setFromEuler(this.eA)));let r=null;const a=Math.min(1,n.aimW);if(a>.001&&this.hasAimPoint&&e.armR){const f=this.inner.worldToLocal(this.vD.copy(this.aimPoint)).sub(this.posInDoll(e.armR,this.vC)),m=af(f),v=X3(of(m.yaw,m.elev+n.aimLoft));r=this.aimArm.set(v.x,v.y,v.z)}const o=this.dirOf(re.armRU,this.vA);r&&o.lerp(r,a).normalize(),this.pointBone(e.armR,e.foreR,o,1);const l=this.dirOf(re.armRF,this.vA);r&&l.lerp(r,a).normalize(),this.pointBone(e.foreR,e.handR,l,1),this.pointBone(e.armL,e.foreL,this.dirOf(re.armLU,this.vA),1),this.pointBone(e.foreL,e.handL,this.dirOf(re.armLF,this.vA),1);const c=this.dirOf(re.weapon,this.vA);r&&c.lerp(r,a).normalize(),this.alignWeapon(e.handR,(p=this.mounts)==null?void 0:p.hand,c),((g=this.config)==null?void 0:g.weapon)==="dagger"&&this.alignWeapon(e.handL,(_=this.mounts)==null?void 0:_.handL,c);const u=n.armKick;if(u>1e-4&&e.armR&&e.foreR){const f=r??this.posInDoll(e.foreR,this.vC).sub(this.posInDoll(e.armR,this.vD)).normalize(),m=this.vB.crossVectors(f,Tu);m.lengthSq()<1e-6&&m.copy(bP),m.normalize(),this.turnBone(e.armR,m,u*.6),this.turnBone(e.foreR,m,u*.6)}this.pointBone(e.upLegR,e.legR,this.dirOf(re.legRT,this.vA),1),this.pointBone(e.legR,e.footR,this.dirOf(re.legRS,this.vA),1),this.pointBone(e.upLegL,e.legL,this.dirOf(re.legLT,this.vA),1),this.pointBone(e.legL,e.footL,this.dirOf(re.legLS,this.vA),1);const h=n.groundW,d=1-n.sprawl;if(d>.001){const f=wP*(1-h);this.vA.copy(this.toeDirR).y-=f,this.pointBone(e.footR,e.toeR,this.vA,d),this.vA.copy(this.toeDirL).y-=f,this.pointBone(e.footL,e.toeL,this.vA,d)}if(h>.001){let f=1/0;if(e.footR&&(f=Math.min(f,this.yInGroup(e.footR)-this.ankleY)),e.footL&&(f=Math.min(f,this.yInGroup(e.footL)-this.ankleY)),e.toeR&&(f=Math.min(f,this.yInGroup(e.toeR)-this.toeY)),e.toeL&&(f=Math.min(f,this.yInGroup(e.toeL)-this.toeY)),n.sprawl>.001)for(const m of[e.hips,e.spine[e.spine.length-1],e.head,e.handR,e.handL,e.legR,e.legL])m&&(f=Math.min(f,this.yInGroup(m)-AP));Number.isFinite(f)&&(this.inner.position.y-=f*h)}}triggerSwing(e){this.fallen||lP(this.motion)}setFallen(e){this.fallen=e}setCelebrate(e){this.celebrate=e}get isFallen(){return this.fallen}update(e){const n=this.lastNow<0?0:Math.min(.05,Math.max(0,(e-this.lastNow)/1e3));this.lastNow=e;const i=this.poseBones;if(i){for(let s=0;s<this.poseList.length;s++)this.poseList[s].quaternion.copy(this.restQ[s]);this.fillInput(),hP(this.motion,this.input,n),this.applyMotion(i)}this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=.55+Math.sin(e/1e3*3)*.12)}}const _x="pocket-partner-muted";let _n=null,ps=null,uo=null,Lc=RP();const ym=new Map;function RP(){try{return typeof localStorage<"u"&&localStorage.getItem(_x)==="1"}catch{return!1}}function CP(){if(typeof window>"u")return null;const t=window;return t.AudioContext??t.webkitAudioContext??null}function xx(){try{if(!_n){const t=CP();if(!t)return;_n=new t;const e=_n.createDynamicsCompressor();e.threshold.value=-12,e.knee.value=6,e.ratio.value=12,e.attack.value=.002,e.release.value=.12,ps=_n.createGain(),ps.gain.value=Lc?0:.5,ps.connect(e),e.connect(_n.destination),uo=_n.createBuffer(1,_n.sampleRate,_n.sampleRate);const n=uo.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1}_n.state==="suspended"&&_n.resume().catch(()=>{})}catch{_n=null,ps=null,uo=null}}function LP(t){Lc=t;try{typeof localStorage<"u"&&localStorage.setItem(_x,t?"1":"0")}catch{}try{_n&&ps&&ps.gain.setTargetAtTime(t?0:.5,_n.currentTime,.02)}catch{}}function vx(){return Lc}function PP(t,e){if(Lc||!_n||!ps||!uo||_n.state!=="running")return null;const n=_n.currentTime*1e3,i=ym.get(t);return i!==void 0&&n-i<e?null:(ym.set(t,n),_n)}function lt(t,e,n,i,s,r=ps){const a=t.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(n,e+i),a.gain.exponentialRampToValueAtTime(1e-4,e+i+s),a.connect(r),a}function Mn(t,e,n,i){const s=t.createBufferSource();s.buffer=uo,s.loop=!0,s.connect(i),s.start(e,Math.random()*.8),s.stop(e+n+.02)}function bi(t,e,n,i,s){const r=t.createBiquadFilter();return r.type=e,r.frequency.value=n,r.Q.value=i,r.connect(s),r}function an(t,e,n,i,s,r,a){const o=t.createOscillator();return o.type=e,o.frequency.setValueAtTime(s,n),r!==s&&o.frequency.exponentialRampToValueAtTime(Math.max(1,r),n+i),o.connect(a),o.start(n),o.stop(n+i+.02),o}function yn(t,e,n){try{const i=PP(t,e);i&&n(i,i.currentTime+.005)}catch{}}function IP(t=400){yn("charge",60,(e,n)=>{const i=Math.min(1.2,Math.max(.15,t/1e3)),s=e.createGain();s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(.12,n+i*.85),s.gain.exponentialRampToValueAtTime(1e-4,n+i+.05),s.connect(ps),an(e,"sine",n,i,220,880,s),an(e,"triangle",n,i,223,890,lt(e,n,.03,i*.8,.1,s));const r=e.createBiquadFilter();r.type="bandpass",r.Q.value=6,r.frequency.setValueAtTime(600,n),r.frequency.exponentialRampToValueAtTime(3200,n+i),r.connect(lt(e,n,.25,i*.9,.08,s)),Mn(e,n,i,r)})}function Mx(){yn("shoot",40,(t,e)=>{const n=t.createBiquadFilter();n.type="lowpass",n.Q.value=8,n.frequency.setValueAtTime(6e3,e),n.frequency.exponentialRampToValueAtTime(300,e+.18),n.connect(lt(t,e,.32,.004,.2)),an(t,"sawtooth",e,.2,1800,160,n);const i=bi(t,"highpass",2500,.7,lt(t,e,.12,.002,.07));Mn(t,e,.08,i)})}function DP(){yn("swing",40,(t,e)=>{const n=t.createBiquadFilter();n.type="bandpass",n.Q.value=2.2,n.frequency.setValueAtTime(700,e),n.frequency.exponentialRampToValueAtTime(2600,e+.08),n.frequency.exponentialRampToValueAtTime(900,e+.2),n.connect(lt(t,e,.4,.05,.17)),Mn(t,e,.24,n)})}function yx(t=!1){yn("hit",45,(e,n)=>{const i=bi(e,"lowpass",t?2600:3800,.8,lt(e,n,t?.55:.4,.002,t?.16:.09));Mn(e,n,t?.2:.11,i);const s=bi(e,"bandpass",t?1300:1900,9,lt(e,n,.18,.002,.12));Mn(e,n,.14,s);const r=lt(e,n,t?.6:.35,.003,t?.32:.13);an(e,"sine",n,t?.34:.15,t?150:200,t?42:70,r),t&&an(e,"triangle",n,.25,90,35,lt(e,n,.25,.004,.24))})}function NP(){yn("guard",45,(t,e)=>{for(const[i,s,r]of[[2210,.1,.22],[3370,.07,.16],[5130,.05,.1]])an(t,"sine",e,r,i,i*.985,lt(t,e,s,.001,r));const n=bi(t,"highpass",3e3,.7,lt(t,e,.2,.001,.035));Mn(t,e,.05,n)})}function lf(){yn("dash",120,(t,e)=>{const n=t.createBiquadFilter();n.type="bandpass",n.Q.value=1.4,n.frequency.setValueAtTime(500,e),n.frequency.exponentialRampToValueAtTime(1500,e+.14),n.connect(lt(t,e,.08,.04,.12)),Mn(t,e,.17,n)})}function UP(t=1){if(t===0)return;const e=t===2;yn("land",90,(n,i)=>{const s=lt(n,i,e?.6:.38,.003,e?.36:.18);an(n,"sine",i,e?.4:.2,e?110:150,e?34:55,s);const r=bi(n,"lowpass",e?700:1e3,.7,lt(n,i,e?.45:.28,.002,e?.22:.12));if(Mn(n,i,e?.26:.14,r),e){const a=bi(n,"bandpass",820,7,lt(n,i+.03,.1,.01,.22));Mn(n,i+.03,.24,a)}})}function Sx(){yn("whiff",40,(t,e)=>{const n=t.createBiquadFilter();n.type="bandpass",n.Q.value=3,n.frequency.setValueAtTime(1200,e),n.frequency.exponentialRampToValueAtTime(3200,e+.1),n.connect(lt(t,e,.2,.03,.09)),Mn(t,e,.13,n)})}function FP(){yn("ko",300,(t,e)=>{const n=t.createBiquadFilter();n.type="lowpass",n.Q.value=6,n.frequency.setValueAtTime(4e3,e),n.frequency.exponentialRampToValueAtTime(200,e+.7),n.connect(lt(t,e,.22,.01,.7)),an(t,"sawtooth",e,.7,900,60,n),an(t,"sine",e,.6,120,30,lt(t,e,.7,.003,.6));const i=bi(t,"lowpass",1800,.7,lt(t,e,.6,.002,.35));Mn(t,e,.4,i)})}function OP(){yn("alert",500,(t,e)=>{for(const[n,i]of[[0,1480],[.09,1480]])an(t,"square",e+n,.05,i,i,lt(t,e+n,.07,.002,.05))})}function Pc(){yn("boom",250,(t,e)=>{an(t,"sine",e,.9,95,24,lt(t,e,.85,.004,.85)),an(t,"triangle",e,.4,180,40,lt(t,e,.3,.003,.35));const n=t.createBiquadFilter();n.type="lowpass",n.Q.value=.8,n.frequency.setValueAtTime(3200,e),n.frequency.exponentialRampToValueAtTime(180,e+1.1),n.connect(lt(t,e,.7,.003,1.1)),Mn(t,e,1.15,n)})}function bx(t=!1){yn("heavyshot",60,(e,n)=>{an(e,"sine",n,t?.34:.2,t?130:170,t?36:60,lt(e,n,t?.7:.5,.003,t?.32:.18));const i=e.createBiquadFilter();i.type="lowpass",i.Q.value=1.2,i.frequency.setValueAtTime(t?3600:5200,n),i.frequency.exponentialRampToValueAtTime(260,n+(t?.3:.16)),i.connect(lt(e,n,.5,.002,t?.3:.16)),Mn(e,n,t?.32:.18,i)})}function zP(t=!1){yn("drop",150,(e,n)=>{const i=bi(e,"highpass",2600,.8,lt(e,n,.22,.001,.04));Mn(e,n,.05,i),an(e,"square",n,.04,t?520:760,t?300:420,lt(e,n,.06,.001,.04));for(const[s,r]of[[.42,.34],[.66,.16]]){const a=n+s,o=t?[[410,.6],[930,.35],[1480,.2]]:[[690,.5],[1570,.35],[2380,.22]];for(const[c,u]of o)an(e,"sine",a,.16,c,c*.97,lt(e,a,r*u,.001,.15));const l=bi(e,"lowpass",t?900:1500,.8,lt(e,a,r*.8,.001,.07));Mn(e,a,.08,l)}})}function BP(){yn("mineset",200,(t,e)=>{const n=bi(t,"bandpass",1800,5,lt(t,e,.2,.001,.05));Mn(t,e,.06,n);for(const[i,s]of[[.1,660],[.2,990]])an(t,"triangle",e+i,.07,s,s,lt(t,e+i,.07,.003,.07))})}function kP(){yn("minefuse",120,(t,e)=>{for(const n of[0,.1,.18])an(t,"square",e+n,.045,2100,2100,lt(t,e+n,.09,.001,.045))})}function HP(t){yn("result",500,(e,n)=>{const i=t?[523.25,659.25,783.99]:[392,329.63,261.63];i.forEach((s,r)=>{const a=n+r*.14,l=r===i.length-1?.5:.16,c=lt(e,a,.16,.008,l);an(e,"triangle",a,l,s,s,c),an(e,"sine",a,l,s*2,s*2,lt(e,a,.04,.008,l*.6))})})}function Ex(){yn("click",30,(t,e)=>{const n=bi(t,"bandpass",2400,4,lt(t,e,.15,.001,.025));Mn(t,e,.03,n)})}const GP="modulepreload",VP=function(t,e){return new URL(t,e).href},Sm={},WP=function(e,n,i){let s=Promise.resolve();if(n&&n.length>0){let a=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(n.map(u=>{if(u=VP(u,i),u in Sm)return;Sm[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=o.length-1;_>=0;_--){const f=o[_];if(f.href===u&&(!h||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":GP,h||(g.as="script"),g.crossOrigin="",g.href=u,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((_,f)=>{g.addEventListener("load",_),g.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */var ma;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(ma||(ma={}));class Ru extends Error{constructor(e,n,i){super(e),this.message=e,this.code=n,this.data=i}}const XP=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},$P=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},i=n.Plugins=n.Plugins||{},s=()=>e!==null?e.name:XP(t),r=()=>s()!=="web",a=h=>{const d=c.get(h);return!!(d!=null&&d.platforms.has(s())||o(h))},o=h=>{var d;return(d=n.PluginHeaders)===null||d===void 0?void 0:d.find(p=>p.name===h)},l=h=>t.console.error(h),c=new Map,u=(h,d={})=>{const p=c.get(h);if(p)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),p.proxy;const g=s(),_=o(h);let f;const m=async()=>(!f&&g in d?f=typeof d[g]=="function"?f=await d[g]():f=d[g]:e!==null&&!f&&"web"in d&&(f=typeof d.web=="function"?f=await d.web():f=d.web),f),v=(b,L)=>{var y,A;if(_){const D=_==null?void 0:_.methods.find(F=>L===F.name);if(D)return D.rtype==="promise"?F=>n.nativePromise(h,L.toString(),F):(F,I)=>n.nativeCallback(h,L.toString(),F,I);if(b)return(y=b[L])===null||y===void 0?void 0:y.bind(b)}else{if(b)return(A=b[L])===null||A===void 0?void 0:A.bind(b);throw new Ru(`"${h}" plugin is not implemented on ${g}`,ma.Unimplemented)}},T=b=>{let L;const y=(...A)=>{const D=m().then(F=>{const I=v(F,b);if(I){const X=I(...A);return L=X==null?void 0:X.remove,X}else throw new Ru(`"${h}.${b}()" is not implemented on ${g}`,ma.Unimplemented)});return b==="addListener"&&(D.remove=async()=>L()),D};return y.toString=()=>`${b.toString()}() { [capacitor code] }`,Object.defineProperty(y,"name",{value:b,writable:!1,configurable:!1}),y},M=T("addListener"),w=T("removeListener"),R=(b,L)=>{const y=M({eventName:b},L),A=async()=>{const F=await y;w({eventName:b,callbackId:F},L)},D=new Promise(F=>y.then(()=>F({remove:A})));return D.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await A()},D},x=new Proxy({},{get(b,L){switch(L){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return _?R:M;case"removeListener":return w;default:return T(L)}}});return i[h]=x,c.set(h,{name:h,proxy:x,platforms:new Set([...Object.keys(d),..._?[g]:[]])}),x};return n.convertFileSrc||(n.convertFileSrc=h=>h),n.getPlatform=s,n.handleError=l,n.isNativePlatform=r,n.isPluginAvailable=a,n.registerPlugin=u,n.Exception=Ru,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},qP=t=>t.Capacitor=$P(t),Gh=qP(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ic=Gh.registerPlugin;class cf{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(n);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(e);const a=async()=>this.removeListener(e,n);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,i){const s=this.listeners[e];if(!s){if(i){let r=this.retainedEventArguments[e];r||(r=[]),r.push(n),this.retainedEventArguments[e]=r}return}s.forEach(r=>r(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:i=>{this.notifyListeners(n,i)}}}unimplemented(e="not implemented"){return new Gh.Exception(e,ma.Unimplemented)}unavailable(e="not available"){return new Gh.Exception(e,ma.Unavailable)}async removeListener(e,n){const i=this.listeners[e];if(!i)return;const s=i.indexOf(n);s!==-1&&this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(i=>{this.notifyListeners(e,i)}))}}const bm=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Em=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class YP extends cf{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=Em(s).trim(),r=Em(r).trim(),n[s]=r}),n}async setCookie(e){try{const n=bm(e.key),i=bm(e.value),s=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${i||""}${s}; path=${r}; ${a};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Ic("CapacitorCookies",{web:()=>new YP});const KP=async t=>new Promise((e,n)=>{const i=new FileReader;i.onload=()=>{const s=i.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>n(s),i.readAsDataURL(t)}),ZP=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(s=>s.toLocaleLowerCase()).reduce((s,r,a)=>(s[r]=t[e[a]],s),{})},JP=(t,e=!0)=>t?Object.entries(t).reduce((i,s)=>{const[r,a]=s;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(a):a,l=`${r}=${o}`),`${i}&${l}`},"").substr(1):null,jP=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),s=ZP(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(s.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(t.data||{}))r.set(a,o);n.body=r.toString()}else if(s.includes("multipart/form-data")||t.data instanceof FormData){const r=new FormData;if(t.data instanceof FormData)t.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(t.data))r.append(o,t.data[o]);n.body=r;const a=new Headers(n.headers);a.delete("content-type"),n.headers=a}else(s.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class QP extends cf{async request(e){const n=jP(e,e.webFetchExtra),i=JP(e.params,e.shouldEncodeUrlParams),s=i?`${e.url}?${i}`:e.url,r=await fetch(s,n),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await KP(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const u={};return r.headers.forEach((h,d)=>{u[d]=h}),{data:l,headers:u,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Ic("CapacitorHttp",{web:()=>new QP});var Tm;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Tm||(Tm={}));var Am;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(Am||(Am={}));class eI extends cf{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Ic("SystemBars",{web:()=>new eI});var hc;(function(t){t.Heavy="HEAVY",t.Medium="MEDIUM",t.Light="LIGHT"})(hc||(hc={}));var wm;(function(t){t.Success="SUCCESS",t.Warning="WARNING",t.Error="ERROR"})(wm||(wm={}));const tI=Ic("Haptics",{web:()=>WP(()=>import("./web-eLb9X39f.js"),[],import.meta.url).then(t=>new t.HapticsWeb)}),nI=["projectile","missile","melee","mine","tower-crash","ground-crash","mutual-crash","timeout"],ga=["stationary","preEvading","moving","guarding","rushing"],Tx=1/60,Ax=3e5,iI=3,sI=2,rI=200,aI=1e4,oI=.05,lI=28.8,cI=48,uI=["light","strong","heavy"];function hI(t,e){const n=new URLSearchParams(t);if(n.get("sim")!=="1")return null;const i=(l,c,u,h)=>{const d=n.get(l);if(d===null||d==="")return c;const p=Number(d);return!Number.isInteger(p)||p<u||p>h?`${l}=${d} は ${u}〜${h} の整数で指定してください`:p},s=i("rank",0,0,e),r=i("seed",1,0,4294967295),a=i("battles",10,1,aI),o=[s,r,a].find(l=>typeof l=="string");return o!==void 0?{ok:!1,error:o}:{ok:!0,params:{rank:s,seed:r,battles:a}}}const Cu=t=>t!==null&&t>=rI;function dI(t){return Cu(t.evadeElapsedMs)||Cu(t.jumpElapsedMs)||Cu(t.dashElapsedMs)?"preEvading":t.guarding?"guarding":t.rushing?"rushing":t.speed<sI?"stationary":"moving"}function fI(t,e){return!e&&t<=iI}function pI(t){if(t.result!=="win"&&t.result!=="lose")return!1;const e=t.result==="win"?"player":"rival";return t.finishCause==="projectile"?t.shotsFired[e]>0&&t.shotsFired[e]<=t.volley[e]:t.finishCause==="missile"?t.missilesFired[e]>0&&t.missilesFired[e]<=t.volley[e]:!1}function mI(t,e){return Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)}function gI(t,e){const n=Math.hypot(e.x,e.y,e.z);if(n===0)return Math.hypot(t.x,t.y,t.z);const i=e.x/n,s=e.y/n,r=e.z/n,a=t.x*i+t.y*s+t.z*r;return Math.hypot(t.x-a*i,t.y-a*s,t.z-a*r)}function _I(t,e,n){if(t==="timeout")return"timeout";const i=t==="win"?"rival":t==="lose"?"player":n;return(i&&e[i])??"timeout"}function xI(t,e,n){const i=Math.max(e/2,e+Math.max(0,n));return i>0?t/i:1/0}function vI(t,e){return t&&e>oI}function MI(t){return t>=lI&&t<=cI}function yI(t,e,n){MI(e)&&(t.opportunities+=1,n&&(t.choseShoot+=1))}function SI(t,e){if(t!=="draw")return!1;const n=i=>i==="projectile"||i==="missile";return n(e.player)&&n(e.rival)}const zn=()=>({player:0,rival:0}),Rm=()=>Object.fromEntries(ga.map(t=>[t,{fired:0,hit:0}])),Cm=()=>Object.fromEntries(ga.map(t=>[t,{bursts:0,kills:0}])),Lm=t=>Object.fromEntries(ga.map(e=>[e,{...t[e]}])),Pm=t=>Object.fromEntries(ga.map(e=>[e,{...t[e]}]));class bI{constructor(){te(this,"shotsFired",zn());te(this,"projectileHits",zn());te(this,"nearMisses",zn());te(this,"missilesFired",zn());te(this,"missilesHit",zn());te(this,"missilesLost",zn());te(this,"meleeSwings",zn());te(this,"meleeHits",zn());te(this,"evadeActions",zn());te(this,"shotsByTargetState",{player:Rm(),rival:Rm()});te(this,"burstsByTargetState",{player:Cm(),rival:Cm()});te(this,"tumbles",zn());te(this,"bursts",[]);te(this,"lastEvadeAt",{});te(this,"causes",{});te(this,"firstDestroyed",null);te(this,"leadErr",{n:0,sum:0,rushingN:0,rushingSum:0});te(this,"latSpeed",{melee:{n:0,sum:0},shooting:{n:0,sum:0}});te(this,"firstShooter",null);te(this,"firstShotRec",{by:null,distW:null,flightSec:null,targetWeaving:null});te(this,"rivalBandShoot",{opportunities:0,choseShoot:0});te(this,"fireControlEngagedFlag",!1);te(this,"lampsUsed",zn());te(this,"landings",{light:0,strong:0,heavy:0});te(this,"overheats",zn());te(this,"feints",zn());te(this,"baits",zn());te(this,"feintKillFlag",!1)}feint(e){this.feints[e]+=1}bait(e){this.baits[e]+=1}feintKill(){this.feintKillFlag=!0}overheat(e){this.overheats[e]+=1}lampUsed(e){this.lampsUsed[e]+=1}landing(e){this.landings[uI[e]]+=1}get hasFirstShot(){return this.firstShotRec.by!==null}firstShotKinematics(e){this.firstShotRec.by===null&&(this.firstShotRec={by:e.by,distW:e.distW,flightSec:xI(e.distW,e.projectileSpeed,e.targetClosingSpeed),targetWeaving:vI(e.targetRushing,e.targetTiltAngle)})}rivalDecision(e,n){yI(this.rivalBandShoot,e,n)}fireControlEngage(){this.fireControlEngagedFlag=!0}shot(e,n){this.shotsFired[e]+=1,this.shotsByTargetState[e][n].fired+=1,this.firstShooter===null&&(this.firstShooter=e)}shotKinematics(e){if(e.lockVel){const i=mI(e.lockVel,e.targetVel);this.leadErr.n+=1,this.leadErr.sum+=i,e.state==="rushing"&&(this.leadErr.rushingN+=1,this.leadErr.rushingSum+=i)}const n=this.latSpeed[e.targetWeapon];n.n+=1,n.sum+=gI(e.targetVel,e.shotVel)}projectileEnd(e,n,i,s){i?(this.projectileHits[e]+=1,n&&(this.shotsByTargetState[e][n].hit+=1)):fI(s,i)&&(this.nearMisses[e]+=1)}burstStart(e,n){return this.bursts.push({shooter:e,state:n,killed:!1}),this.burstsByTargetState[e][n].bursts+=1,this.bursts.length-1}burstKill(e,n){const i=this.bursts[n];!i||i.shooter!==e||i.killed||(i.killed=!0,this.burstsByTargetState[e][i.state].kills+=1)}tumble(e){this.tumbles[e]+=1}missileFired(e){this.missilesFired[e]+=1,this.firstShooter===null&&(this.firstShooter=e)}missileEnd(e,n){n?this.missilesHit[e]+=1:this.missilesLost[e]+=1}meleeSwing(e){this.meleeSwings[e]+=1}meleeHit(e){this.meleeHits[e]+=1}evade(e,n){this.evadeActions[e]+=1,this.lastEvadeAt[e]=n}msSinceEvade(e,n){const i=this.lastEvadeAt[e];return i===void 0?null:n-i}destroyed(e,n){this.causes[e]||(this.causes[e]=n,this.firstDestroyed===null&&(this.firstDestroyed=e))}finish(e){const n=s=>({...s}),i={rank:e.rank,seed:e.seed,result:e.result,durationSec:e.durationSec,finishCause:_I(e.result,this.causes,this.firstDestroyed),playerWeapon:e.playerWeapon,rivalWeapon:e.rivalWeapon,rivalName:e.rivalName,volley:n(e.volley),shotsFired:n(this.shotsFired),projectileHits:n(this.projectileHits),nearMisses:n(this.nearMisses),missilesFired:n(this.missilesFired),missilesHit:n(this.missilesHit),missilesLost:n(this.missilesLost),meleeSwings:n(this.meleeSwings),meleeHits:n(this.meleeHits),evadeActions:n(this.evadeActions),shotsByTargetState:{player:Lm(this.shotsByTargetState.player),rival:Lm(this.shotsByTargetState.rival)},burstsByTargetState:{player:Pm(this.burstsByTargetState.player),rival:Pm(this.burstsByTargetState.rival)},tumbles:n(this.tumbles),leadErr:{...this.leadErr},latSpeed:{melee:{...this.latSpeed.melee},shooting:{...this.latSpeed.shooting}},missedBursts:this.bursts.filter(s=>!s.killed).length,firstShooter:this.firstShooter,firstShot:{...this.firstShotRec},rivalWeaponKind:Oe[e.rivalWeapon].kind,rivalBandShoot:{...this.rivalBandShoot},doubleKill:SI(e.result,this.causes),fireControlEngaged:this.fireControlEngagedFlag,lampsUsed:n(this.lampsUsed),lampsLeft:e.lampsLeft?n(e.lampsLeft):{player:Math.max(0,Fh-this.lampsUsed.player),rival:Math.max(0,Fh-this.lampsUsed.rival)},landings:{...this.landings},overheats:n(this.overheats),feints:n(this.feints),baits:n(this.baits),feintKill:this.feintKillFlag};return{...i,oneBurstKill:pI(i)}}}const EI=(t,e)=>({fired:t,hit:e,rate:t>0?e/t:null}),Ll=(t,e)=>({n:t,sum:e,mean:t>0?e/t:null}),TI=(t,e)=>({bursts:t,kills:e,rate:t>0?e/t:null});function AI(t){if(t.length===0)return null;const e=[...t].sort((i,s)=>i-s),n=Math.floor(e.length/2);return e.length%2===1?e[n]:(e[n-1]+e[n])/2}function wI(t,e){if(t.length===0)return null;const n=[...t].sort((s,r)=>s-r),i=Math.min(n.length,Math.max(1,Math.ceil(e/100*n.length)));return n[i-1]}function RI(t,e){const n=e.length;if(n===0)return null;const i=f=>e.filter(m=>m.result===f).length,s=f=>e.reduce((m,v)=>m+f(v),0),r=Object.fromEntries(nI.map(f=>[f,0]));for(const f of e)r[f.finishCause]+=1;const a=f=>Object.fromEntries(ga.map(m=>{const v=s(M=>f(M).reduce((w,R)=>w+R[m].fired,0)),T=s(M=>f(M).reduce((w,R)=>w+R[m].hit,0));return[m,EI(v,T)]})),o=f=>Object.fromEntries(ga.map(m=>{const v=s(M=>f(M).reduce((w,R)=>w+R[m].bursts,0)),T=s(M=>f(M).reduce((w,R)=>w+R[m].kills,0));return[m,TI(v,T)]})),l=e.filter(f=>f.result!=="timeout").map(f=>f.durationSec),c=i("win"),u=(f,m)=>e.filter(v=>v.firstShot.by===f).map(v=>m(v.firstShot)).filter(v=>v!==null),h=f=>{const m=e.filter(v=>v.rivalWeaponKind===f);return{player:m.filter(v=>v.firstShooter==="player").length,rival:m.filter(v=>v.firstShooter==="rival").length,none:m.filter(v=>v.firstShooter===null).length}},d=s(f=>f.rivalBandShoot.opportunities),p=s(f=>f.rivalBandShoot.choseShoot),g=(f,m)=>({player:s(v=>f(v).player)/m,rival:s(v=>f(v).rival)/m}),_=f=>({retreats:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].retreats)??0}),coolingRoutes:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].coolingRoutes)??0}),coverArrivals:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].coverArrivals)??0}),flanks:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].flanks)??0})});return{rank:t,battles:n,wins:c,losses:i("lose"),draws:i("draw"),timeouts:i("timeout"),winRate:c/n,avgDurationSec:s(f=>f.durationSec)/n,finishCauses:r,avgShotsFired:{player:s(f=>f.shotsFired.player)/n,rival:s(f=>f.shotsFired.rival)/n},avgNearMisses:{player:s(f=>f.nearMisses.player)/n,rival:s(f=>f.nearMisses.rival)/n},hitRateByTargetState:{player:a(f=>[f.shotsByTargetState.player]),rival:a(f=>[f.shotsByTargetState.rival]),all:a(f=>[f.shotsByTargetState.player,f.shotsByTargetState.rival])},oneBurstKills:e.filter(f=>f.oneBurstKill).length,duelTactics:{player:_("player"),rival:_("rival")},medianDurationSecDecided:AI(l),p90DurationSecDecided:wI(l,90),burstKillRateByTargetState:{player:o(f=>[f.burstsByTargetState.player]),rival:o(f=>[f.burstsByTargetState.rival]),all:o(f=>[f.burstsByTargetState.player,f.burstsByTargetState.rival])},avgTumbles:{player:s(f=>f.tumbles.player)/n,rival:s(f=>f.tumbles.rival)/n},leadErr:{all:Ll(s(f=>f.leadErr.n),s(f=>f.leadErr.sum)),rushing:Ll(s(f=>f.leadErr.rushingN),s(f=>f.leadErr.rushingSum))},latSpeed:{melee:Ll(s(f=>f.latSpeed.melee.n),s(f=>f.latSpeed.melee.sum)),shooting:Ll(s(f=>f.latSpeed.shooting.n),s(f=>f.latSpeed.shooting.sum))},missedBursts:s(f=>f.missedBursts),avgMissedBursts:s(f=>f.missedBursts)/n,firstShooter:{player:e.filter(f=>f.firstShooter==="player").length,rival:e.filter(f=>f.firstShooter==="rival").length,none:e.filter(f=>f.firstShooter===null).length},firstShotDistW:{player:u("player",f=>f.distW),rival:u("rival",f=>f.distW)},firstShotFlightSec:{player:u("player",f=>f.flightSec),rival:u("rival",f=>f.flightSec)},firstShotTargetWeaving:{player:e.filter(f=>f.firstShot.by==="player"&&f.firstShot.targetWeaving===!0).length,rival:e.filter(f=>f.firstShot.by==="rival"&&f.firstShot.targetWeaving===!0).length},firstShooterByRivalKind:{ranged:h("ranged"),melee:h("melee")},rivalBandShoot:{opportunities:d,choseShoot:p,rate:d>0?p/d:null},doubleKills:e.filter(f=>f.doubleKill).length,fireControlEngagedBattles:e.filter(f=>f.fireControlEngaged).length,lampsUsed:g(f=>f.lampsUsed,1),avgLampsUsed:g(f=>f.lampsUsed,n),lampsLeft:g(f=>f.lampsLeft,1),avgLampsLeft:g(f=>f.lampsLeft,n),overheats:g(f=>f.overheats??{player:0,rival:0},1),avgOverheats:g(f=>f.overheats??{player:0,rival:0},n),battlesWithOverheat:e.filter(f=>{var m,v;return(((m=f.overheats)==null?void 0:m.player)??0)+(((v=f.overheats)==null?void 0:v.rival)??0)>0}).length,landings:{light:s(f=>{var m;return((m=f.landings)==null?void 0:m.light)??0}),strong:s(f=>{var m;return((m=f.landings)==null?void 0:m.strong)??0}),heavy:s(f=>{var m;return((m=f.landings)==null?void 0:m.heavy)??0})},battlesWithStrongLanding:e.filter(f=>{var m,v;return(((m=f.landings)==null?void 0:m.strong)??0)+(((v=f.landings)==null?void 0:v.heavy)??0)>0}).length,feints:g(f=>f.feints??{player:0,rival:0},1),avgFeints:g(f=>f.feints??{player:0,rival:0},n),baits:g(f=>f.baits??{player:0,rival:0},1),avgBaits:g(f=>f.baits??{player:0,rival:0},n),feintKills:e.filter(f=>f.feintKill===!0).length}}function CI(t){return[...new Set(t.map(n=>n.rank))].sort((n,i)=>n-i).map(n=>RI(n,t.filter(i=>i.rank===n)))}class LI{constructor(){te(this,"group",new Nt);te(this,"weaponTip",new xt);te(this,"fallen",!1)}get isFallen(){return this.fallen}setExpression(){}setFlash(){}setBank(){}setLean(){}setThruster(){}triggerSwing(){}setFallen(e){this.fallen=e}setCelebrate(){}setLocomotion(){}update(){}}class PI extends Fg{add(...e){return this}remove(...e){return this}}function II(){return{shadowMap:{enabled:!1,type:no},setPixelRatio(){},setSize(){},render(){}}}const DI=.35,NI=2;function Im(t,e){return e||t<=0}function wx(){return{active:!1,used:0}}function UI(t,e,n=NI){return t.active?e?t:{active:!1,used:t.used}:e&&t.used<n?{active:!0,used:t.used+1}:t}function FI(t){return t.realNow<t.hitstopUntil||t.realNow<t.gambitStopUntil?0:t.realNow<t.koSlowUntil?t.koSlowRate:t.decisiveSlow?DI:1}const Dm=1800;function OI(t){return t>=1&&t<=20?String.fromCharCode(9312+t-1):`${t}.`}function zI(t,e){return`${OI(e)} ${G2(t)}`}function BI(t,e,n,i,s={x:0,y:0,visible:!1}){return s.x=Nm((t.x+1)/2*e,i.x,e-i.x),s.y=Nm((1-t.y)/2*n,i.y,n-i.y),s.visible=t.z<1,s}function Nm(t,e,n){return n<e?(e+n)/2:Math.max(e,Math.min(n,t))}function Rx(t,e,n){return Math.max(0,Math.min(1,(t-e)/Math.max(1,n-e)))}function kI(t){const e=Math.max(0,Math.min(1,t));return{width:.03+.12*e*e,opacity:.18+.72*e}}function HI(t,e,n,i,s){const r=Oe[t];return r.kind!=="ranged"?null:r.fire==="homing"&&r.volley>1?{x:n.x,y:n.y,z:n.z}:r.fire==="lob"?O_(e,n,Co(i,s)).aim:Zd(e,n,Co(i,s),r.projectileSpeed)}const Vh=hI(location.search,cr.length-1),mt=Vh!==null;let Um=0;function Cx(t){if(mt)return;const e=performance.now();if(!(e<Um)){Um=e+300;try{tI.impact({style:t?hc.Heavy:hc.Medium}).catch(()=>{})}catch{}}}const Lx="pocket-partner-save-v1",GI=["totalExp","level","training","trainingPool","energy","lastEnergyAt","bond"],Px=10;function Wl(t){const e=Cd(null);return{config:e,coins:100,noLevelMigrated:!0,owned:[],wins:0,streak:0,bestStreak:0,lastVisit:t,lastReview:null,battleHistory:[],gambits:Ph(),gambitOff:[],rangeBand:Gd(e.weapon)}}function VI(){const t=Date.now(),e=localStorage.getItem(Lx);if(!e)return Wl(t);try{const n=JSON.parse(e),i={...Wl(t),...n,config:Cd(n.config)};for(const r of GI)delete i[r];let s=n;return n.noLevelMigrated!==!0&&(s=x2(n,i.config.weapon),i.noLevelMigrated=!0),i.lastReview=ww(n.lastReview),i.battleHistory=Array.isArray(n.battleHistory)?n.battleHistory.slice(-Px):[],i.gambits=Ww(s.gambits),i.gambitOff=V2(n.gambitOff,i.gambits),i.rangeBand=$w(s.rangeBand,i.config.weapon),i.coins+=rw(t-i.lastVisit).coins,i.lastVisit=t,i}catch{return Wl(t)}}const ft=mt?Wl(Date.now()):VI();function Ix(){mt||(ft.lastVisit=Date.now(),localStorage.setItem(Lx,JSON.stringify(ft)))}function tn(t){const e=document.getElementById(t);if(!e)throw new Error(`要素 #${t} がありません`);return e}const Dx=()=>ur(ft.wins);function uf(t){document.body.dataset.phase=t}const na=Pd;function Xl(t,e){return cA(t.landTier,t.landAt,e)}const WI=600;let tt=null,ae=null,hf=null;const Nx=t=>t.destroyed?0:1,ot=t=>t.isPlayer?"player":"rival";function us(t,e,n){t.dashUntil=e+n,t.dashStartAt=e,t.dashFromRush=!1}const ho=1,XI=2.4,Wh=Math.round((ho-.62)*na),Ya=t=>t.range+26+Wh,Ws=ho/2,qo=Nh,$I=3,df=1.6,hi=1.5*1.4*df,Xh=1.6*1.5*df,Pl=1.4*df,qI=2.6,YI=55,_t=1.35,Ux=850,KI=2,ZI=.5,Fm=.16,JI=6,Om=.6,jI=mx(),QI=.12,eD=.0025,$h=600,ff=3.4*hi,Vs=t=>dn.clamp(t*2.1,3.2,6.4)*Xh,Mi=t=>t.loadMul*t.perf.move,tD=2.5,pf=3,nD=10;let Ce=null,dt=!1,gt=0,mf=!1,ia=null,sa=null,Tt=0,gf=0,zm=0,_f=0;const Lu=900,iD=.3;let $l=wx(),Ka=1;const xf=1200,qh=xf+400;let ms=!1,Fx=0,Gn=0,Sa=0;const sD=150,dc=tn("arena"),Sr=mt?II():new PT({canvas:dc,antialias:!0,powerPreference:"high-performance"}),Ox=[1.5,1.25,1];let Pu=0;const zx=t=>Math.min(window.devicePixelRatio,Ox[t]),rD=!mt&&!navigator.webdriver;Sr.setPixelRatio(zx(0));Sr.setSize(640,360,!1);const hr=mt?null:GC(Un,Sr.capabilities.getMaxAnisotropy()),Cn=hr?hr.scene:new PI,K=mt?null:new a3(Cn,Sr,"./",()=>gt),bt=new Bn(50,640/360,.3,1400),_i=new P(-55,0,jr.z);let fo=0;const Jt=new P(_i.x+4,1.4,_i.z+5),xn=new P(_i.x,1.5,_i.z);bt.position.copy(Jt);bt.lookAt(xn);let xr="immersive",Nn=Q_(0);const gn={meYaw:0,mePitch:0,foeYaw:0,foePitch:0};let ql=0,Il=bs.fovBase,Za=0,Ja=0,Yl=0,Xr="",$r=null,Bm=0,km=0,Yh=0;const Ha=new P;function Do(t){Nn=q2(Nn,t,Tt)}function Bx(){if(!Ce)return;const[t,e]=Ce,n=co(ri(t.pos),ri(e.pos)),i=co(ri(e.pos),ri(t.pos));gn.meYaw=n.yaw,gn.mePitch=n.pitch,gn.foeYaw=i.yaw,gn.foePitch=i.pitch,ql=Ti(t,e),Za=0,Ja=0,Yl=t.altitude-e.altitude}const vf=tn("fx-layer"),Kh=tn("ko-hud"),Iu=1800;let vs=0,or=null;function aD(t,e){return t.isPlayer?`ルール${e}`:"相手のルール"}function Gi(t,e,n){if(mt||Tt<vs)return;const i=document.createElement("div");i.className=`react-callout ${t.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=e;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${t.cfg.name}：${n}`;const a=document.createElement("span");a.className="rc-tag",a.textContent=wo[t.cfg.personality].label,r.appendChild(a),i.append(s,r),Mf(i)}function Mf(t){Tt<vs||(vs=Tt+Iu,t.style.animationDuration=`${Iu}ms`,or==null||or.remove(),vf.appendChild(t),or=t,window.setTimeout(()=>{t.remove(),or===t&&(or=null)},Iu))}let br=[],ys=[],ki=[];const oD=Go(3461207),kx=3531007,Hx=16751164,ai=t=>t.isPlayer?kx:Hx,vr=14207928;function At(t,e,n,i,s,r,a=!1,o){K&&(a?K.puffs(t,e,Math.max(1,Math.round(n*.6)),i,s*1.5,Math.max(.25,-r),1.1,.45):K.sparks(t,e,n,i*1.5,s*1.2,r+5))}function Hm(t,e,n,i,s,r){K==null||K.puffJet(t,e,n,i,s,r,vr)}function Ei(t,e,n,i,s,r,a,o){return K?K.flipbook(t,e,n,i,s,r,a,(o==null?void 0:o.opacity)??1,(o==null?void 0:o.riseSpeed)??0):!1}let Dc=[];const Hr=new P;function lD(t){t.brokenUp=!0,t.doll.group.visible=!1,t.flame&&(t.flame.group.visible=!1),t.guardMesh&&(t.guardMesh.visible=!1),Ss(t);const e=t.pos.clone();e.y+=1.2,K&&(K.flash(e,240,2,17,16773584,1),K.flipbook("explosion",e,1500,6.5,12,16777215,0)||K.flash(e,700,1.5,9,16742954,.9),K.flash(e,620,1.5,24,16767392,.85,.05),K.shock(t.pos.x,t.pos.z,900,3,30,16763274,.45),K.debris(e,14,t.vx*.3,t.vy*.3,t.vz*.3),K.sparks(e,16765562,36,13,900,9),K.puffs(e,1841689,8,3.2,2400,1.2,3.4,.7)),Dc.push({f:t,nextSparkAt:gt,landed:!1}),Gn=Math.max(Gn,.5),Sa=Tt,Pc()}function yf(t,e){let n=0;for(const i of t)e(i)&&(t[n++]=i);t.length=n}function cD(t){for(const e of Dc)!e.landed&&e.f.altitude<=0&&(e.landed=!0,Hr.set(e.f.pos.x,.3,e.f.pos.z),At(Hr,16751164,14,3.2,520,6),At(Hr,2762276,6,1.6,1400,-.8,!0),K==null||K.shock(e.f.pos.x,e.f.pos.z,520,1.5,9,16756848,.4)),t>=e.nextSparkAt&&(e.nextSparkAt=t+(e.landed?240:50),Hr.set(e.f.pos.x,e.f.pos.y+.3,e.f.pos.z),At(Hr,16752704,e.landed?1:2,.8,420,-1.5),e.landed||At(Hr,2762276,1,.4,900,-1,!0))}const Vi=(t,e)=>Math.hypot(t.pos.x-e.pos.x,t.pos.z-e.pos.z),Ti=(t,e)=>Math.hypot(t.pos.x-e.pos.x,t.altitude-e.altitude,t.pos.z-e.pos.z),uD=(t,e)=>Ti(t,e)*na,No=(t,e,n)=>jA(Vi(t,e)*na,n,t.altitude,e.altitude);function Ms(t,e,n=new P){return n.set(e.pos.x-t.pos.x,0,e.pos.z-t.pos.z),n.lengthSq()<1e-4?n.set(1,0,0):n.normalize()}const hD=new RegExp("\\p{Extended_Pictographic}\\p{Variation_Selector}?\\s*","gu");function We(t,e){var s;if(mt)return;const n=document.createElement("li");n.innerHTML=t.replace(hD,""),e&&(n.className=e);const i=tn("battle-log");for(i.prepend(n);i.children.length>40;)(s=i.lastChild)==null||s.remove()}const jn=t=>t.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function Yo(){if(mt)return;if(gc.length=0,Zl[0]=Zl[1]=null,Kl[0]=Kl[1]=null,!Ce){Ga.replaceChildren();return}Ga.innerHTML=Ce.map(i=>{const s=Array.from({length:X_},(r,a)=>`<i${a<i.lamp.lamps?' class="on"':""}></i>`).join("");return`<div class="unit ${i.isPlayer?"me":"foe"}${i.destroyed?" lost":""}"><div class="u-name"><span>${jn(i.cfg.name)}</span>${i.destroyed?"<b>撃破</b>":""}</div><div class="u-row"><span class="lamps" role="img" aria-label="灯 残り${i.lamp.lamps}">${s}</span><span class="heat" data-side="${ot(i)}" role="img"><span class="heat-bar"><i></i></span><span class="heat-val"></span></span></div><div class="u-arms" aria-label="武器"></div><div class="u-plan" aria-label="作戦"></div></div>`}).join("");const t=Ga.querySelectorAll(".heat"),e=Ga.querySelectorAll(".u-plan"),n=Ga.querySelectorAll(".u-arms");for(let i=0;i<Ce.length;i++){Zl[Ce[i].isPlayer?0:1]=e[i]??null,zo(Ce[i]),Kl[Ce[i].isPlayer?0:1]=n[i]??null,Sf(Ce[i]);const s=t[i],r=s.querySelector("i"),a=s.querySelector(".heat-val"),o={fighter:Ce[i],gauge:s,bar:r,value:a,heat:-1,hot:!1,overheated:!1};gc.push(o),hv(o)}}const Du=new P,Gm=new P;function Oi(t,e,n){if(!K)return;const i=Math.max(1.4,n*.3);Du.set(t.pos.x,t.pos.y+1.2,t.pos.z),Gm.copy(Du).addScaledVector(e,-i),K.streak(Du,Gm,1.5,ai(t),260,.3)}function Uo(t,e){t.destroyed||(t.destroyed=!0,ae==null||ae.destroyed(ot(t),e),t.doll.setFlash(!0),window.setTimeout(()=>t.doll.setFlash(!1),170),yx(!0),Cx(!0),Tt>=zm&&(gf=Tt+110,zm=Tt+450),Gn=Math.max(Gn,.32),Sa=Tt,Yo())}function Ai(t,e){return t.brokenUp||e<t.tumbleUntil||t.overheated}function Fo(t,e,n,i){if(!dt||e.destroyed)return!1;const s=e.pos.clone();s.y=e.altitude+_t;const r=Ms(t,e),a=2.8*KI;e.vx+=r.x*a,e.vz+=r.z*a,e.vy=Math.max(e.vy,2.4),K==null||K.flash(s,150,1.2,7,16777215,.95),Ei("impact",s,340,1.8,3.6,16769200),At(s,6285567,12,2.6,480,6),At(s,16757575,12,3.4,520,5);const o=gw(t.lastFeintCutAt,gt);if(o&&(ae==null||ae.feintKill()),tt){const l=e.lastDecision;tt.hits.push({tMs:Math.round(gt),attacker:ot(t),missedReaction:!!l&&l.trigger!==null&&!l.reacted&&gt-l.atMs<=WI,...o?{feintKill:!0}:{}})}return n(`${e.cfg.name} に命中 → <span class="dmg">撃破</span>`),Uo(e,i),!0}function Gx(t,e){t.nextActAt=Math.max(t.nextActAt,e)+h0(t.cfg.weapon)+Dh(t.cfg.weapon,t.volley),t.attackReadyAt=t.nextActAt,t.lampBusyUntil=e+h0(t.cfg.weapon)+Dh(t.cfg.weapon,t.volley)}const dD=1.75;function fc(t,e){return b2(t.pendingAttack!==null,t.lampBusyUntil,e)}function fD(t,e){if(t.destroyed||!T2(t.lamp,fc(t,e),e))return;Yo();const n=new P(t.pos.x,t.altitude+dD,t.pos.z);At(n,16771496,5,1,380,-.4),K==null||K.flash(n,420,2.6,.6,16767370,.7,.07)}function pc(t,e,n,i,s){var u,h;const r=gt;if(!E2(t.lamp,fc(t,r),r))return!1;const a=A2({center:qi(t),shotFrom:n,shotVel:i,vel:{x:t.vx,z:t.vz},altitude:t.altitude,bodyR:Ws}),o=new P(t.pos.x,t.altitude+_t,t.pos.z),l=Math.hypot(a.x-t.pos.x,a.z-t.pos.z);t.pos.x=a.x,t.pos.z=a.z,[t.vx,t.vz]=Jd(t.vx,t.vz,a.dirX,a.dirZ,y2);const c=qi(t);for(const d of br)d.target===t&&(d.tgtPrev=c);return ae==null||ae.lampUsed(ot(t)),Bo(t,r),Bo(e,r),At(o,16771496,10,2.2,420,2),K==null||K.flash(o,360,.8,4.2,16767370,.85,.07),Oi(t,new P(a.dirX,0,a.dirZ),l/.3),Gi(t,`${e.cfg.name}：${s}`,`灯を払って回避（残り${t.lamp.lamps}）`),(h=(u=t.doll).triggerEvade)==null||h.call(u,a.dirX,a.dirZ,r),lf(),We(`🏮 ${t.cfg.name} は灯を払って ${e.cfg.name} の${s}をかわした（灯 残り${t.lamp.lamps}）`,"lamp"),Yo(),ed(t,"lamp",r),!0}function Vx(t,e,n){if(t.doll.triggerSwing(n),!K)return;const i=Ms(t,e);K.slash(new P(t.pos.x+i.x*.3,t.pos.y+1.35,t.pos.z+i.z*.3),t.facing,t.isPlayer?12580095:16767408,240)}function Zh(t,e,n,i,s,r=null){var g;const a=Oe[t.cfg.weapon],o=Mr(t);if(o&&o.max>0&&o.left<=0)return;const l=Ld(t.cfg.weapon);Gx(t,n),ba=n,t.plan==="peek"&&(t.peekFired=!0),((g=t.engage)==null?void 0:g.kind)==="shoot"&&(t.engage=null);const c=s?"空中から":"",u=a.kind==="melee"?`${c}${a.label}の一撃`:`${c}${a.label}の射撃`,h=e.guarding&&!Ai(e,n),d=_=>We(`${t.cfg.name} の${u} → ${_} ${i}`),p=ae&&a.kind==="ranged"?ae.burstStart(ot(t),gv(e,n)):void 0;if(l==="homing")mD(t,e,i,p,r);else if(l==="lob")Wx(t,e,0,i,r,p),t.burst=t.volley>1?{foe:e,next:1,nextAt:n+a.volleyIntervalMs,guard:h,reasonHtml:i,airborne:s,lockVel:r,simBurst:p}:null;else if(a.kind==="ranged"&&a.volleyIntervalMs===0&&t.volley>1){for(let _=0;_<t.volley;_++)Jh(t,e,_,h,i,s,r,p);t.burst=null}else a.kind==="ranged"?(Jh(t,e,0,h,i,s,r,p),t.burst=t.volley>1?{foe:e,next:1,nextAt:n+a.volleyIntervalMs,guard:h,reasonHtml:i,airborne:s,lockVel:r,simBurst:p}:null):(DP(),Vx(t,e,n),ae==null||ae.meleeSwing(ot(t)),Fo(t,e,d,"melee")&&(ae==null||ae.meleeHit(ot(t))));e.guarding=!1,e.evading=!1,bD(t,n)}const qi=t=>({x:t.pos.x,y:t.altitude+_t,z:t.pos.z});function Jh(t,e,n,i,s,r,a,o){var w,R;const l=Oe[t.cfg.weapon],c=l.volleyIntervalMs===0&&t.volley>1,u=c||(l.hitBonus??0)>0;(!c||n===0)&&(u?bx(!c):Mx(),t.isPlayer&&Do("playerFire"),(R=(w=t.doll).notifyFire)==null||R.call(w,c?1.6:u?2.3:t.volley>1?.6:1));const h=new P;t.doll.weaponTip.parent?t.doll.weaponTip.getWorldPosition(h):h.set(t.pos.x,t.altitude+_t,t.pos.z);const d=qi(e),p=Co(a,{x:e.vx,y:e.vy,z:e.vz}),g=Zd(h,d,p,l.projectileSpeed),_=l.aim+t.perf.aim-iR(n,t.skill),f=IR(h,g,l.projectileSpeed,CR(_),Math.random);if(c&&l.fanDeg){const x=dn.degToRad(l.fanDeg)*(t.volley>1?2*n/(t.volley-1)-1:0),b=Math.cos(x),L=Math.sin(x),y=f.x*b-f.z*L;f.z=f.z*b+f.x*L,f.x=y}const m=t.isPlayer?10482175:16761466;if(!c||n===0){const x=c?1.6:u?2.2:1;Ei("muzzle",h,u?240:170,.9*x,1.8*x,m),K==null||K.flash(h,u?160:110,.8*x,2.6*x,m,.9),u&&!c&&(K==null||K.puffs(h,vr,4,2.4,620,.6,1.4,.4))}const v=t.volley>1?`（${n+1}/${t.volley}${c?"粒":"発"}目）`:"",T=`${r?"空中から":""}${l.label}の射撃${v}`,M=ae?gv(e,gt):void 0;ae&&M&&(wf(t,e,gt),ae.shot(ot(t),M),ae.shotKinematics({lockVel:a,targetVel:{x:e.vx,y:e.vy,z:e.vz},shotVel:f,state:M,targetWeapon:Oe[e.cfg.weapon].kind==="melee"?"melee":"shooting"})),br.push({pos:h,color:m,vel:f,traveled:0,owner:t,target:e,tgtPrev:d,guard:i,nearest:1/0,resolved:!1,label:T,reasonHtml:s,simState:M,simBurst:o,maxRange:l.maxRange??Kd,hitBonus:l.hitBonus??0,width:c?.7:u?2.4:1})}function pD(t,e){const n=t.burst;if(!n)return;if(!dt||t.destroyed||Ai(t,e)){t.burst=null;return}const i=Oe[t.cfg.weapon].volleyIntervalMs,s=Ld(t.cfg.weapon)==="lob";for(;t.burst&&e>=n.nextAt;)s?Wx(t,n.foe,n.next,n.reasonHtml,null,n.simBurst):Jh(t,n.foe,n.next,n.guard,n.reasonHtml,n.airborne,n.lockVel,n.simBurst),n.next+=1,n.nextAt+=i,n.next>=t.volley&&(t.burst=null)}function mD(t,e,n,i,s=null){var o,l;Mx(),(l=(o=t.doll).notifyFire)==null||l.call(o,1.3);const r=new P;t.doll.weaponTip.parent?t.doll.weaponTip.getWorldPosition(r):r.set(t.pos.x,t.altitude+_t,t.pos.z);const a={x:e.pos.x,y:e.altitude+_t,z:e.pos.z};if(Ei("muzzle",r,280,1.8,3.2,ai(t)),K==null||K.flash(r,160,1,4,ai(t),.9),wf(t,e,gt),t.cfg.weapon==="rocket"){const c=Oe.rocket.projectileSpeed,u={x:r.x,y:r.y,z:r.z},h=Zd(u,a,Co(s,{x:e.vx,y:e.vy,z:e.vz}),c),d=Math.atan2(h.y-u.y,Math.hypot(h.x-u.x,h.z-u.z));ae==null||ae.missileFired(ot(t)),ys.push({state:A0(u,h,0,d,c),owner:t,target:e,nextSmokeAt:gt,lostLogged:!1,reasonHtml:n,simBurst:i,kind:"rocket",spec:uR,label:"ロケット"}),K==null||K.puffs(r,12106948,3,2.2,520,.5,1.2,.45),We(`🚀 ${t.cfg.name} はロケットを撃った ${n}`),t.isPlayer&&Do("playerFire");return}for(const c of mR(t.volley))ae==null||ae.missileFired(ot(t)),ys.push({state:A0({x:r.x,y:r.y,z:r.z},a,c.yaw,c.pitch),owner:t,target:e,nextSmokeAt:gt,lostLogged:!1,reasonHtml:n,simBurst:i,kind:"missile",spec:$d,label:"ミサイル"});We(`🚀 ${t.cfg.name} はミサイル${t.volley}発を一斉発射！ ${n}`),t.isPlayer&&Do("playerFire")}function Wx(t,e,n,i,s,r){var u,h;bx(!1),(h=(u=t.doll).notifyFire)==null||h.call(u,1.5);const a=new P;t.doll.weaponTip.parent?t.doll.weaponTip.getWorldPosition(a):a.set(t.pos.x,t.altitude+_t,t.pos.z);const o={x:a.x,y:a.y,z:a.z},{aim:l,flightSec:c}=O_(o,qi(e),Co(s,{x:e.vx,y:e.vy,z:e.vz}));Ei("muzzle",a,260,1.4,2.8,ai(t)),K==null||K.flash(a,150,1,3.6,ai(t),.9),K==null||K.puffs(a,12106948,3,1.6,700,1.2,1.2,.45),n===0&&(wf(t,e,gt),We(`${t.cfg.name} は迫撃砲を撃ち上げた ${i}`),t.isPlayer&&Do("playerFire")),ae==null||ae.missileFired(ot(t)),ys.push({state:pR(o,l,c),owner:t,target:e,nextSmokeAt:gt,lostLogged:!0,reasonHtml:i,simBurst:r,kind:"shell",spec:hR,label:"迫撃弾",burstAt:l,fuseMs:c*1e3})}function gD(t){Ei("impact",t,420,1.8,3.8,16757575),K==null||K.flash(t,170,1,5.5,16769712,.85),At(t,16757575,8,3.2,360,6),At(t,10133158,4,1.2,600,-.8,!0)}const Fs=new P;function _D(t){K&&(Fs.set(t.x,t.y,t.z),K.flash(Fs,200,1.5,Fi*2.4,16773328,.95),K.flipbook("explosion",Fs,700,2.2,Fi*2,16777215,0)||K.flash(Fs,500,1,6,16742954,.9),K.flash(Fs,420,1,Fi*2,16767392,.8,.06),K.sparks(Fs,16757575,14,6,520,9),K.puffs(Fs,2762276,4,1.6,1500,.9,2.2,.55),t.y<Fi&&(K.shock(t.x,t.z,520,1.2,Fi*2.2,16763274,.5),K.puffs(Fs.set(t.x,.2,t.z),vr,5,2.6,900,.6,1.6,.45)),Pc())}const xD=new P;function vD(t,e){yf(ys,n=>{const i=n.target,s={x:i.pos.x,y:i.altitude+_t,z:i.pos.z},r=n.state.pos;n.state=xR(n.state,s,e,n.spec);const a=n.state.pos;!n.state.locked&&!n.lostLogged&&(n.lostLogged=!0,dt&&!i.destroyed&&We(`${i.cfg.name} は${n.label}を振り切った`));let o=w0(r,a,s,n.state.ageMs,jt,n.spec);if(o==="hit"&&dt&&!i.destroyed&&pc(i,n.owner,r,n.state.vel,n.label)&&(o=w0(r,a,qi(i),n.state.ageMs,jt,n.spec)),n.kind==="shell"&&(o!==null||n.state.ageMs>=(n.fuseMs??0))){const l={x:a.x,y:Math.max(.3,a.y),z:a.z};_D(l);const c=qi(i),u=Math.hypot(c.x-l.x,c.y-l.y,c.z-l.z),h=dt&&!i.destroyed&&u<=Fi&&Fn(l.x,l.y,l.z,c.x,c.y,c.z,0)===null,d=u>1e-6?{x:(c.x-l.x)/u,y:(c.y-l.y)/u,z:(c.z-l.z)/u}:{x:1,y:0,z:0};return h&&!pc(i,n.owner,l,d,n.label)?Fo(n.owner,i,g=>We(`${n.owner.cfg.name} の${n.label} → ${g} ${n.reasonHtml}`),"missile")&&(ae==null||ae.missileEnd(ot(n.owner),!0),n.simBurst!==void 0&&(ae==null||ae.burstKill(ot(n.owner),n.simBurst))):ae==null||ae.missileEnd(ot(n.owner),!1),!1}if(o){const l=new P(a.x,Math.max(.2,a.y),a.z);return gD(l),o==="hit"?Fo(n.owner,i,u=>We(`${n.owner.cfg.name} の${n.label} → ${u} ${n.reasonHtml}`),"missile")&&(ae==null||ae.missileEnd(ot(n.owner),!0),n.simBurst!==void 0&&(ae==null||ae.burstKill(ot(n.owner),n.simBurst))):(ae==null||ae.missileEnd(ot(n.owner),!1),o==="tower"&&dt&&We(`${n.owner.cfg.name} の${n.label}は塔に当たって爆発した`)),!1}return K&&n.kind!=="shell"&&t>=n.nextSmokeAt&&(n.nextSmokeAt=t+YI,K.puffs(xD.set(a.x,a.y,a.z),12106948,1,.25,620,.5,.75,.4)),!0})}const MD=260,Vm=220,Kl=[null,null];function Mr(t){for(const e of t.arms)if(!e.dropped&&e.id===t.cfg.weapon)return e;return null}function yD(t){for(const e of t.arms)if(!e.dropped&&e.id==="mine")return e;return null}function Xx(t){t.loadMul=Y_(t.cfg.weapon,K_(t.arms,t.cfg.weapon))}function Sf(t){if(mt)return;const e=Kl[t.isPlayer?0:1];if(!e)return;const n=r=>r.max>0?`<span class="pips">${Array.from({length:r.max},(a,o)=>`<i${o<r.left?' class="on"':""}></i>`).join("")}</span>`:"",i=[],s=Mr(t);s?i.push(`<span class="arm on"><b>${Qr[s.id].short}</b>${n(s)}</span>`):i.push(`<span class="arm on"><b>${Qr[t.cfg.weapon].short}</b></span>`);for(const r of t.arms)r.dropped||r===s||i.push(`<span class="arm"><b>${Qr[r.id].short}</b>${n(r)}</span>`);i.push(`<span class="arm-load">機動${Math.round(t.loadMul*100)}</span>`),e.innerHTML=i.join("")}function SD(t,e,n){var i,s;t.cfg.weapon=e,t.rangeBand=q_({isPlayer:t.isPlayer,saved:t.savedBand,main:t.mainWeapon,weapon:e,rankIndex:t.rankIndex}),t.fireBand=t.isPlayer?{...t.rangeBand}:W_(t.rangeBand,e),t.volley=t.isPlayer?cc(e):cc(e,t.rankIndex),t.dashStop=fr(e,t.rangeBand),t.manHold=Lo(e,t.rangeBand).hold,t.engage=null,t.burst=null,t.duelCover=null,t.duelFlanking=!1,t.jumpAttackPending=!1,t.counterUntil=0,t.conserveSaid=!1,Oe[e].kind==="melee"&&(t.plan==="kite"||t.plan==="peek"||t.plan==="high")&&(t.plan="duel",zo(t)),t.manAltAt=Math.min(t.manAltAt,n),Bo(t,n),Xx(t),(s=(i=t.doll).setWeapon)==null||s.call(i,e)}function Wm(t,e,n,i){t.dropAt>0&&t.dropAt<=e||(t.dropAt=e,t.dropWhy=n,t.dropEarly=i)}function bD(t,e){const n=Mr(t);if(!n||n.max===0)return;n.left=Math.max(0,n.left-1),Sf(t);const i=e+MD+Dh(t.cfg.weapon,t.volley);if(n.left===0){Wm(t,i,"弾切れ",!1);return}const s=U2({personality:t.cfg.personality,weapon:t.cfg.weapon,left:n.left,heat:t.heat,rand:t.cfg.personality==="free"&&n.left<=t.armHabit.dumpAt?Math.random():1});s&&Wm(t,i,s,!0)}const Dl=new P;function $x(t,e,n){if(!K)return;n&&t.doll.weaponTip.parent?t.doll.weaponTip.getWorldPosition(Dl):Dl.set(t.pos.x,t.altitude+(n?_t:1),t.pos.z);const i=n?Math.cos(t.facing):-Math.sin(t.facing),s=n?-Math.sin(t.facing):-Math.cos(t.facing);K.dropProp(Dl,t.vx*.6+i*3.2,Math.max(0,t.vy*.4)+2.6,t.vz*.6+s*3.2,Qr[e].size,t.isPlayer?2898500:4470058),K.sparks(Dl,16769712,4,1.6,260,6)}function ED(t,e,n){var _,f;const i=t.dropWhy,s=t.dropEarly;t.dropAt=0;const r=Mr(t);if(!r||r.max===0)return;Ss(t);const a=t.cfg.weapon,o=t.loadMul;$x(t,a,!0),r.dropped=!0,t.armStats.discards++,s&&t.armStats.early++;const l=I2(t.arms);SD(t,l,n);const c=Math.round((t.loadMul/o-1)*100);if((f=(_=t.doll).triggerDiscard)==null||f.call(_),mt||zP(Oe[a].move<1),K){const m=new P(t.pos.x,t.altitude+1.15,t.pos.z);K.flash(m,260,.8,3.4,ai(t),.7,.06)}t.nextActAt=Math.max(t.nextActAt,n+Vm),t.attackReadyAt=Math.max(t.attackReadyAt,n+Vm),t.lampBusyUntil=Math.min(t.lampBusyUntil,n);const u=Oe[a].label,h=l==="fist"?"素手で殴りに行く":`${Oe[l].label}に持ち替える`,d=c>0?`（機動+${c}%）`:"",p=s?`${t.cfg.name}：${i}`:`${t.cfg.name}：${u}が弾切れ`,g=`${u}を捨てて${h}${d}`;We(`<span class="trig">${jn(p)} →</span> ${jn(g)}`,"reaction"),Gi(t,p,g),tt==null||tt.decisions.push({tMs:Math.round(n),actor:ot(t),action:"approach",trigger:null,reacted:!1,reactionLine:g}),Bo(e,n),Yo()}function TD(t,e,n){return t.dropAt===0?!1:(n>=t.dropAt&&!t.burst&&ED(t,e,n),!0)}const os=new P;function AD(t,e,n){var f,m;if(n<t.nextMineAt||ki.length>=Bt.max)return;const i=yD(t);if(!i||i.left<=0||!t.manEngaged||t.pendingAttack||t.burst||t.guarding)return;const s=Ti(t,e),r=t.pos.x-e.pos.x,a=t.altitude-e.altitude,o=t.pos.z-e.pos.z,l=s>1e-6?((e.vx-t.vx)*r+(e.vy-t.vy)*a+(e.vz-t.vz)*o)/s:0,c=z2({plan:t.planSince>=0?t.plan:"duel",inCover:!!t.duelCover&&t.duelCover.waitUntil!==null,distWorld:s,foeClosing:l,ownLamps:t.lamp.lamps,stalledMs:n-Math.max(ba,t.planSince)});if(!c)return;const u=Ms(t,e),h=t.pos.x+u.x*Bt.ahead,d=t.pos.z+u.z*Bt.ahead,p=t.altitude<1.2?.3:t.altitude+1;for(const v of ki)if(v.owner===t&&Math.hypot(v.x-h,v.y-p,v.z-d)<Bt.gap)return;if(Math.hypot(h,d)>Un-1||Fn(t.pos.x,p,t.pos.z,h,p,d,.4)!==null)return;i.left-=1,t.nextMineAt=n+t.armHabit.mineGapMs,t.armStats.minesPlanted++,ki.push({owner:t,x:h,y:p,z:d,armedAt:n+Bt.armMs,fuseAt:0,seen:null,steered:!1,spin:ki.length*1.3}),(m=(f=t.doll).triggerPlant)==null||m.call(f),mt||BP(),K==null||K.flash(os.set(h,p,d),320,.4,2.2,ai(t),.8,.08);const g=`${t.cfg.name}：${c}`,_=`機雷を置く（残り${i.left}）`;We(`<span class="trig">${jn(g)} →</span> ${jn(_)}`,"reaction"),Gi(t,g,_),tt==null||tt.decisions.push({tMs:Math.round(n),actor:ot(t),action:"cover",trigger:null,reacted:!1,reactionLine:_}),i.left===0&&(i.dropped=!0,$x(t,"mine",!1),Xx(t),We(`${t.cfg.name} は機雷を撒き切り、空の束を落とした`)),Sf(t)}function wD(t){ki.length===0||!Ce||yf(ki,e=>{const n=Ce[0]===e.owner?Ce[1]:Ce[0],i=dt&&!n.destroyed,s=qi(n),r=Math.hypot(s.x-e.x,s.y-e.y,s.z-e.z);if(i&&e.seen===null&&r<=Bt.noticeDist&&(e.seen=!Ai(n,t)&&Math.random()<F2(n.skill)),i&&e.fuseAt===0&&t>=e.armedAt&&r<=Bt.triggerR&&(e.fuseAt=t+Bt.fuseMs,mt||kP(),!Ai(n,t)&&!n.pendingAttack&&Math.random()<O2(n.skill)?RD(n,e,t):We(`${n.cfg.name} は機雷の真上。離れるのが遅れた`,"reaction")),e.fuseAt===0||t<e.fuseAt)return!0;if(e.owner.armStats.minesBlown++,CD(e),i&&r<=Bt.blastR&&Fn(e.x,e.y,e.z,s.x,s.y,s.z,0)===null){const a=r>1e-6?{x:(s.x-e.x)/r,y:(s.y-e.y)/r,z:(s.z-e.z)/r}:{x:1,y:0,z:0};pc(n,e.owner,{x:e.x,y:e.y,z:e.z},a,"機雷")||Fo(e.owner,n,o=>We(`${e.owner.cfg.name} の機雷 → ${o}`),"mine")}else i&&We(`${e.owner.cfg.name} の機雷が起爆。${n.cfg.name} は爆発の外へ抜けた`);return!1})}function RD(t,e,n){var o,l;let i=t.pos.x-e.x,s=t.pos.z-e.z;const r=Math.hypot(i,s);if(r<.3){const c=Math.hypot(t.vx,t.vz);i=c>.5?t.vx/c:Math.cos(t.facing),s=c>.5?t.vz/c:-Math.sin(t.facing)}else i/=r,s/=r;const a=Mi(t);t.evadeWin=null,t.rushUntil=0,t.retreatUntil=0,t.guarding=!1,t.duelCover=null,t.vel.set(i,0,s).multiplyScalar(ef(a,fs(t.altitude))),[t.vx,t.vz]=Jd(t.vx,t.vz,i,s,Ro*a),us(t,n,320),t.dashStop=0,Oi(t,new P(i,0,s),Ro*a),(l=(o=t.doll).triggerEvade)==null||l.call(o,i,s,n),mt||lf(),ae==null||ae.evade(ot(t),n),We(`<span class="trig">機雷の秒読み →</span> ${jn(t.cfg.name)} は外へ跳ぶ`,"reaction"),Gi(t,`${e.owner.cfg.name}の機雷：秒読み`,"外へ跳んで離れる")}function CD(t){K&&(os.set(t.x,t.y,t.z),K.flash(os,220,1.5,Bt.blastR*2.6,16773584,1),K.flipbook("explosion",os,900,3,Bt.blastR*2.2,16777215,0)||K.flash(os,600,1.5,8,16742954,.9),K.flash(os,520,1.2,Bt.blastR*2,16767392,.85,.05),K.sparks(os,16765562,20,9,700,9),K.puffs(os,1841689,6,2.2,2600,1,2.8,.65),K.debris(os,5,0,1,0),t.y<Bt.blastR&&K.shock(t.x,t.z,700,1.5,Bt.blastR*2.4,16763274,.5),Gn=Math.max(Gn,.22),Sa=Tt,Pc())}function LD(t,e){for(const n of ki){if(n.owner===t||n.seen!==!0||Math.abs(n.y-(t.altitude+_t))>Bt.blastR||Math.abs(n.x-t.pos.x)>=Bt.avoidR||Math.abs(n.z-t.pos.z)>=Bt.avoidR)continue;const i=B2(t.pos,t.vel,n);i.x===t.vel.x&&i.z===t.vel.z||(t.vel.x=i.x,t.vel.z=i.z,n.steered||(n.steered=!0,We(`<span class="trig">${jn(n.owner.cfg.name)}の機雷 →</span> ${jn(t.cfg.name)} は見て迂回する`,"reaction"),Gi(t,`${n.owner.cfg.name}の機雷`,"見て迂回する"),tt==null||tt.decisions.push({tMs:Math.round(e),actor:ot(t),action:"strafe",trigger:null,reacted:!1,reactionLine:"機雷を見て迂回する"})))}}function dr(){!mt&&oD()<.55&&lf()}function PD(t,e,n){const i=Oe[e.cfg.weapon].kind,s=ys.some(a=>a.owner===e&&a.target===t&&(a.state.locked||a.kind==="shell")),r=e.pendingAttack!==null&&e.windupUntil>n||s;return{hpRatio:Nx(e),weaponKind:i,windingUp:r,windupKind:r?i:null,dashingToward:e.dashUntil>n&&e.rushUntil<=n&&e.vel.dot(Ms(e,t))>1,airborne:To(e.altitude),guarding:e.guarding,tumbling:Ai(e,n),overheated:e.overheated}}const ID=2400,Xm=.85,DD=300;function ND(t,e){return Fn(t.pos.x,t.altitude+_t,t.pos.z,e.pos.x,e.altitude+_t,e.pos.z,qo)===null}function qx(t,e,n){return Fn(e.pos.x,e.altitude+_t,e.pos.z,t.pos.x,n+_t,t.pos.z,0)}function Oo(t,e,n){const i=n===0?qx(t,e,n):null;return i&&Math.hypot(t.vx,t.vz)<=2?{point:{x:t.pos.x,z:t.pos.z},via:null,tower:i}:uC(t.pos,{x:e.pos.x,y:e.altitude+_t,z:e.pos.z},n+_t,Ws)}function UD(t,e,n){const i=e.pendingAttack;if(!i||n>=e.windupUntil||Oe[e.cfg.weapon].kind!=="ranged"||i.start===t.seenWindupAt||(t.seenWindupAt=i.start,t.duelCover||t.engage&&n<t.engage.until||n<t.explicitActionUntil))return null;const s=t.heatCooling?0:t.altitude,r=Oo(t,e,s),a=ur(ft.wins).index;return r&&Math.random()<lC(t.cfg.personality,a)?r:null}function jh(t,e,n,i,s,r){t.lastDecision={trigger:s,reacted:s!==null,atMs:n},tt==null||tt.decisions.push({tMs:Math.round(n),actor:ot(t),action:i,trigger:s,reacted:s!==null,reactionLine:r}),!t.isPlayer&&Oe[t.cfg.weapon].kind==="ranged"&&(ae==null||ae.rivalDecision(Ti(t,e),!1))}function Qh(t,e,n,i,s,r,a){if(t.duelCover={route:n,cooling:i,holdAltitude:t.altitude,arriveBy:r+ID,waitUntil:null,waitMs:t.habit.coverWaitMs+(a?DD:0)},t.duelFlanking=!1,t.guarding=!1,t.evading=!1,t.evadeWin=null,t.rushUntil=t.dashUntil=t.retreatUntil=0,t.jumpUntil=0,t.jumpAttackPending=!1,s&&t.duelTactics.retreats++,i&&t.duelTactics.coolingRoutes++,a==="in"){jh(t,e,r,"cover",null,"塔の陰へ入る");return}const o=a?"撃ち終わり":s?"射撃の構え":"飛行熱が上昇",l=a?"塔の陰へ戻る":i?"遮蔽へ移動し冷却":"遮蔽へ退避";jh(t,e,r,"cover",s?"windup_ranged":null,l),We(`${t.cfg.name}：${o} → ${l}`,"reaction"),Gi(t,s?`${e.cfg.name}：${o}`:o,l)}let ba=0;const Zl=[null,null];function zo(t){if(mt)return;const e=Zl[t.isPlayer?0:1];if(!e)return;const n=t.destroyed?"":t.planSince<0?"接近":dC[t.plan];e.textContent!==n&&(e.textContent=n)}function FD(t,e,n){return n===null?`${t.cfg.name}：作戦変更`:n.startsWith("相手")?n.replace("相手",e.cfg.name):n==="膠着"?n:`${t.cfg.name}：${n}`}function OD(t,e,n,i,s,r,a){t.plan=n,t.planUntil=r,t.planCounts[n]++,t.peekCovers=0,t.peekFired=!1;const o=Oe[t.cfg.weapon].kind==="ranged"?CC(n):null;if(o!==null?(t.manAltOffset=o,t.manAltAt=r):t.manAltAt=Math.min(t.manAltAt,s),zo(t),a){const l=FD(t,e,i);We(`<span class="trig">${jn(l)} →</span> ${jn(t.cfg.name)} は${W0[n]}`,"reaction"),(i!==null||n!=="duel")&&Gi(t,l,W0[n])}if(n==="peek"){const l=Oo(t,e,t.heatCooling?0:t.altitude);l&&(t.peekCovers=1,Qh(t,e,l,t.heatCooling,!1,s,"in"))}}function zD(t,e,n){if(!t.manEngaged){t.planSince>=0&&(t.planSince=-1,t.plan="duel",t.planUntil=0,t.manAltAt=Math.min(t.manAltAt,n),zo(t));return}if(t.planSince<0){t.planSince=n,t.planUntil=n+_C,zo(t);return}if(n<t.planUntil||t.pendingAttack||t.duelCover||t.engage&&n<t.engage.until)return;const i=Oe[t.cfg.weapon].kind==="melee",s=yC({personality:t.cfg.personality,skill:t.skill,melee:i,current:t.plan,ownLamps:t.lamp.lamps,foeLamps:e.lamp.lamps,ownHeat:t.heat,foeHeat:e.heat,foeOverheated:e.overheated,foeHidden:!ND(t,e),coverNear:!i&&Oo(t,e,t.heatCooling?0:t.altitude)!==null,stalledMs:n-Math.max(ba,t.planSince)},Math.random()),r=n+SC(s.plan,Math.random());OD(t,e,s.plan,s.reason,n,r,s.plan!==t.plan)}function Bo(t,e){t.planSince>=0&&(t.planUntil=Math.min(t.planUntil,e))}function BD(t,e,n){const i=t.duelCover;if(!i)return;const{route:s}=i;s.via&&Math.hypot(s.via.x-t.pos.x,s.via.z-t.pos.z)<=Xm&&(i.route={...s,via:null});const r=i.route.via??s.point,a=r.x-t.pos.x,o=r.z-t.pos.z,l=Math.hypot(a,o),c=!i.route.via&&l<=Xm&&qx(t,e,t.altitude)!==null,u=Math.hypot(t.vx,t.vz)<=2;if(i.waitUntil===null&&c&&u&&(i.waitUntil=n+i.waitMs,t.duelTactics.coverArrivals++),i.waitUntil===null?n>=i.arriveBy:n>=i.waitUntil&&(!i.cooling||!t.heatCooling||!c)){t.duelCover=null;return}if(i.waitUntil!==null||l<1e-6){t.vel.set(0,0,0);return}const h=fs(t.altitude),d=Math.sqrt(2*Vl(t.altitude)*l)*.8,p=Math.min(Vs(l)*Mi(t),d/h,l*pf/h);t.vel.set(a/l*p,0,o/l*p)}function $m(t,e,n,i){var ye,q;const s=Oe[t.cfg.weapon],r=n>=t.nextActAt&&t.pendingAttack===null;t.nextActAt=Math.max(t.nextActAt,n+kT(t.cfg.weapon));const a=uD(t,e),o=PD(t,e,n),l=Nx(t),c=r?Gw(t.gambits,{snap:o,distance:Ti(t,e),selfPos:{x:t.pos.x,z:t.pos.z},foePos:{x:e.pos.x,z:e.pos.z},selfAlt:t.altitude+_t,foeAlt:e.altitude+_t},t.gambitLastFired,n):null,u=c?t.gambitNo[c.rule.id]??t.gambits.indexOf(c.rule)+1:0;t.fireIntent=!c||c.action==="shoot",c&&(t.explicitActionUntil=t.nextActAt,t.duelCover=null,t.duelFlanking=!1,t.gambitLastFired[c.rule.id]=n,qN(t,c.rule,u));const h=c?L_(c.rule):null;if(t.engage&&n>=t.engage.until&&(t.engage=null),c&&t.engage&&t.engage.kind!=="shoot"&&(t.engage=null),c&&c.action==="shoot"&&h!==null&&(t.engage={kind:"shoot",range:h,until:n+pu}),!c&&!t.engage){if(t.duelCover)return;const Z=t.heatCooling?i??Oo(t,e,0):null,se=i??Z;if(se){Qh(t,e,se,Z!==null,i!==null,n);return}if(t.plan==="peek"&&t.peekFired&&t.peekCovers<wC){const oe=Oo(t,e,t.heatCooling?0:t.altitude);if(oe){t.peekFired=!1,t.peekCovers++,Qh(t,e,oe,t.heatCooling,!1,n,"back");return}}const he=e.guarding&&Ti(t,e)<=Xo(t.cfg.weapon,t.fireBand,null)?hC(t.pos,e.pos,e.facing,t.strafeDir):0;if(he){t.duelFlanking||(t.duelTactics.flanks++,jh(t,e,n,"strafe","foe_guard","側面へ回り込む"),We(`${t.cfg.name} はガードの側面へ回り込む`,"reaction"),Gi(t,`${e.cfg.name}：ガード`,"側面へ回り込む")),t.duelFlanking=!0,t.strafeDir=he,t.guarding=!1,t.evadeWin=null,t.rushUntil=t.dashUntil=t.retreatUntil=0,t.manHold=Lo(t.cfg.weapon,t.rangeBand,null).hold;return}}const d=!c&&t.duelFlanking&&e.guarding;t.duelFlanking=!1;const p=((ye=t.engage)==null?void 0:ye.kind)==="shoot"?t.engage.range:null,g=!c&&!t.engage?RC(t.rangeBand,t.planSince>=0?t.plan:"duel",t.habit.holdBias,s.kind==="melee"):null,_=(g==null?void 0:g.band)??t.rangeBand,f=Tw({distance:a,selfHpRatio:l,weapon:t.cfg.weapon,personality:t.cfg.personality,foe:o,rangeBand:_,engageRange:p,skillScale:t.skill},Math.random(),Math.random(),c?{gambit:c}:void 0),m=a/na,v=tR(f,{weapon:t.cfg.weapon,distWorld:m,band:t.fireBand,engageRange:p}),T=n<t.rushUntil;t.rushUntil=0;const w=!c&&s.kind==="ranged"&&J_(t.armHabit,Mr(t))&&n-ba<HD&&m>t.rangeBand.max,R=Jw(t.cfg.weapon,{inEnvelope:!w&&Zw(t.cfg.weapon,m,t.fireBand,p),losClear:Fn(t.pos.x,t.altitude+_t,t.pos.z,e.pos.x,e.altitude+_t,e.pos.z,qo)===null,cooldownReady:r}),x=Qw(v.decision,{weapon:t.cfg.weapon,fireReady:R,nowMs:n,counterUntil:t.counterUntil});t.counterUntil=x.counterUntil;const b=d&&(R||s.kind==="melee"&&No(t,e,Ya(s))),L=b?void 0:x.moveAlong,y=b?{action:"shoot",reacted:!1,trigger:null,reason:"ガードの側面を取った",reasonParts:{}}:x.decision;ae&&!t.isPlayer&&s.kind==="ranged"&&ae.rivalDecision(m,y.action==="shoot"),(y.action==="evade"||L==="evade")&&(ae==null||ae.evade(ot(t),n));const{action:A,reason:D}=y;A==="evade"||L==="evade"?ed(t,"evade",n):A==="guard"&&ed(t,"guard",n),A!=="guard"&&(t.guarding=!1),(A==="guard"||y.gambitLabel!==void 0&&A!=="evade"&&A!=="shoot")&&(t.evadeWin=null),t.lastDecision={trigger:y.trigger,reacted:y.reacted,atMs:n},tt==null||tt.decisions.push({tMs:Math.round(n),actor:ot(t),trigger:y.trigger,reacted:y.reacted,action:A,...y.reasonParts.reaction?{reactionLine:y.reasonParts.reaction}:{},...y.gambitLabel?{gambitLabel:y.gambitLabel}:{}});const F=`<span class="reason">― ${D}</span>`,I=Ms(t,e),X=c&&(A==="strafe"||A==="evade")?c.rule.side:void 0;X&&(t.strafeDir=X==="right"?1:-1,t.manFlipAt=n+Qd(Math.random()));const k=()=>new P(-I.z,0,I.x).multiplyScalar(t.strafeDir),$=y.gambitLabel??null,ie=!$&&y.reacted?y.trigger:null;ie&&y.reasonParts.reaction&&Gi(t,`${e.cfg.name}：${g0[ie]}`,y.reasonParts.reaction);const G=Z=>$?We(`<span class="trig">⚙ ${aD(t,u)}「${jn($)}」発動 →</span> ${Z}`,"gambit"):ie?We(`<span class="trig">${e.cfg.name}：${g0[ie]} →</span> ${Z}`,"reaction"):We(Z),z=Vi(t,e);A!=="guard"&&A!=="shoot"&&(t.retreatUntil=0);const B=Mi(t),ce=Lo(t.cfg.weapon,_,p);if(t.manHold=(g==null?void 0:g.hold)??ce.hold,A==="approach"&&v.rush)t.rushUntil=t.nextActAt+150,t.dashUntil=t.rushUntil,t.dashFromRush=!0,t.dashStop=fr(t.cfg.weapon,_,p,z),t.manHold=t.dashStop,t.vel.copy(I).multiplyScalar(Rh()*B),T||(Oi(t,I,Rh()*B),dr(),G(`${t.cfg.name} はブーストで一気に詰める ${F}`));else if(A==="approach"){const Z=Vs(z)*B;t.vel.copy(I).multiplyScalar(Z),us(t,n,260),t.dashStop=h??(g&&s.kind==="ranged"?g.hold:fr(t.cfg.weapon,_,p,z)),t.manHold=t.dashStop,Oi(t,I,Z),dr(),G(`${t.cfg.name} はダッシュで近づいた ${F}`)}else if(A==="strafe"){!X&&Math.random()<.3&&(t.strafeDir=t.strafeDir*-1);const Z=h===null?.8:dn.clamp((z-h)*1.6,-3.1,3.1);t.vel.copy(k().multiplyScalar(3.1*Pl*B).addScaledVector(I,Z*Pl*B)),us(t,n,200),t.dashStop=h??fr(t.cfg.weapon,_,p),h!==null&&(t.manHold=h),dr(),G(`${t.cfg.name} は横に回り込んだ ${F}`)}else if(A==="jump"){if(t.jumpUntil=n+Ux,t.vel.addScaledVector(I,(s.kind==="melee"?3.1:1.1)*Xh*B),t.jumpAttackPending=!0,us(t,n,200),t.dashStop=fr(t.cfg.weapon,_,p),t.altitude<.3){const Z=t.pos.clone();Z.y=.12,At(Z,15261394,6,1.2,380,-.6,!0)}G(`${t.cfg.name} は高く跳んだ！ ${F}`)}else if(A==="retreat")t.manHold=h??ce.far,h!==null&&z>=h?t.vel.copy(k().multiplyScalar(.9*hi*B)):(t.vel.copy(I).multiplyScalar(-3.4*hi*B).addScaledVector(k(),.9*hi*B),h!==null&&(t.retreatTo=h,t.retreatUntil=n+$h)),G(`${t.cfg.name} は後方へステップした ${F}`);else if(A==="cover"){const Z=h??QA,se=tw(t.pos,e.pos,Z);se?(t.engage={kind:"cover",range:Z,until:n+pu,point:se},Ym(t,se,n,0),G(`${t.cfg.name} は壁陰に隠れた ${F}`)):(t.vel.copy(I).multiplyScalar(-3.4*hi*B).addScaledVector(k(),.9*hi*B),G(`${t.cfg.name} は隠れる壁が無く、後方へステップした ${F}`))}else if(A==="corner"){const Z=Vd(t.rangeBand,t.cfg.weapon),se=h??(Z.min+Z.max)/2;t.engage={kind:"corner",range:se,until:n+pu},Ym(t,v_(e.pos,se),n,se),G(`${t.cfg.name} は${e.cfg.name}を壁際に追い込む ${F}`)}else if(A==="evade")qm(t,I,n,X),Math.random()<.5&&(t.vy=Math.max(t.vy,1.9)),t.evading=!0,G(`${t.cfg.name} は横っ跳びで射線を外す ${F}`);else if(A==="guard")t.facing=Math.atan2(I.x,I.z),t.guarding=!0,G(`${t.cfg.name} は防御態勢 ${F}`);else{const Z=p!==null?wc(t.cfg.weapon,p):null,se=Z!==null?Wo(t.cfg.weapon,t.fireBand,p):null;if(Z!==null&&(t.manHold=Z),s.kind==="melee"&&!No(t,e,Ya(s))){t.retreatUntil=0;const he=Vs(z)*B;t.vel.copy(I).multiplyScalar(he).addScaledVector(k(),.7*Xh*B),us(t,n,260),t.dashStop=Z!==null?Math.min(Z,da("melee")):da("melee");const oe=vw(Ya(s)/na,Oe[e.cfg.weapon].kind==="melee"?Ya(Oe[e.cfg.weapon])/na:null);z>oe&&Math.random()<t.feintRate&&(t.dashStop=oe,t.manHold=oe,t.feint={kind:"melee",start:n,cutAt:n+m0,cut:!1,baited:null,recIdx:-1},t.nextActAt=Math.max(t.nextActAt,n+m0)),Oi(t,I,he),G(`${t.cfg.name} は間合いを詰めた ${F}`)}else if(s.kind==="ranged"&&Z!==null&&se&&m>se.max){t.retreatUntil=0;const he=Vs(z)*B;t.vel.copy(I).multiplyScalar(he),us(t,n,260),t.dashStop=Z,Oi(t,I,he),dr(),G(`${t.cfg.name} は間合い${Z.toFixed(1)}mまで詰める ${F}`)}else if(s.kind==="ranged"&&Z!==null&&se&&m<se.min)t.vel.copy(I).multiplyScalar(-3.4*hi*B),t.retreatTo=Z,t.retreatUntil=n+$h,G(`${t.cfg.name} は間合い${Z.toFixed(1)}mまで下がる ${F}`);else if(w){t.retreatUntil=0;const he=Vs(z)*B;t.vel.copy(I).multiplyScalar(he),us(t,n,260),t.dashStop=Math.min(t.rangeBand.max*.9,(g==null?void 0:g.hold)??t.rangeBand.max),t.manHold=t.dashStop,Oi(t,I,he),dr();const oe=((q=Mr(t))==null?void 0:q.left)??0;G(`${t.cfg.name} は残り${oe}発を温存し、確実な距離まで詰める ${F}`),t.conserveSaid||(t.conserveSaid=!0,Gi(t,`${t.cfg.name}：${s.label} 残り${oe}発`,"確実な距離まで撃たない"))}else{if(L==="evade"?qm(t,I,n,void 0):L==="strafe"?t.vel.copy(k().multiplyScalar(3.1*Pl*B).addScaledVector(I,.8*Pl*B)):L==="retreat"&&(t.vel.copy(I).multiplyScalar(-3.4*hi*B).addScaledVector(k(),.9*hi*B),t.manHold=ce.far),ie||$||x.override||b){const he=L==="retreat"?"下がりながら狙いを定めた":L?"動きながら狙いを定めた":"狙いを定めた";G(`${t.cfg.name} は${s.kind==="melee"?"踏み込んで構えた":he} ${F}`)}Zx(t,e,n,F,To(t.altitude))}}g&&s.kind==="ranged"&&(A==="retreat"||L==="retreat")&&(t.manHold=Math.min(t.manHold,g.hold+kD))}const kD=4,HD=6e3;function GD(t,e,n){if(Oe[t.cfg.weapon].kind!=="ranged"||e.destroyed||bc(t.cfg.weapon)<1||J_(t.armHabit,Mr(t)))return!1;const i=n<t.rushUntil&&!t.manEngaged;if(!i)return!1;const s=Ti(t,e),r=e.pos.x-t.pos.x,a=e.altitude-t.altitude,o=e.pos.z-t.pos.z,l=s>1e-6?((t.vx-e.vx)*r+(t.vy-e.vy)*a+(t.vz-e.vz)*o)/s:0,c=l2(o2(t.rangeBand.max),l,rx(t.cfg.weapon));if(s>c||!c2({weapon:t.cfg.weapon,approaching:i,intent:t.fireIntent,windingUp:t.pendingAttack!==null,tumbling:Ai(t,n),cooldownReady:n>=t.attackReadyAt,distWorld:s,lockRange:c,losClear:Fn(t.pos.x,t.altitude+_t,t.pos.z,e.pos.x,e.altitude+_t,e.pos.z,qo)===null}))return!1;const h='<span class="reason">― 射程に入る瞬間に合わせて溜める</span>';return We(`${t.cfg.name} は詰めながら狙いを定めた ${h}`),Zx(t,e,n,h,To(t.altitude)),ae==null||ae.fireControlEngage(),!0}function qm(t,e,n,i){const s=i2(n,Math.random(),Math.random(),i);t.evadeWin=s;const r=Mi(t),a=new P(-e.z,0,e.x).multiplyScalar(s.side),o=LC(t.cfg.personality,Math.random());t.evadeLean=Ce&&o>0&&Vi(t,Ce[0]===t?Ce[1]:Ce[0])<PC?0:o;const l=ax(e.x,e.z,s.side,t.evadeLean);t.vel.set(l.x,0,l.z).multiplyScalar(ef(r,fs(t.altitude))),[t.vx,t.vz]=Jd(t.vx,t.vz,a.x,a.z,Ro*r),t.strafeDir=s.side===1?-1:1,t.manFlipAt=s.untilMs+Qd(Math.random())}function Ym(t,e,n,i){const s=new P(e.x-t.pos.x,0,e.z-t.pos.z),r=s.length();if(r<1e-6)return;s.divideScalar(r);const a=Mi(t);if(r>tD){const o=Vs(r)*a;t.vel.copy(s).multiplyScalar(o),us(t,n,260),t.dashStop=i,Oi(t,s,o),dr()}else t.vel.copy(s).multiplyScalar(Math.min(ff*a,r*pf))}function VD(t,e,n,i){const s=t.engage;if(!s||s.kind==="shoot")return;const r=s.kind==="cover"&&s.point?s.point:v_(e.pos,s.range),a=r.x-t.pos.x,o=r.z-t.pos.z,l=Math.hypot(a,o),c=(n<t.dashUntil?Vs(l):ff)*Mi(t),u=Math.min(c,l*pf),h=l>1e-6?a/l*u:0,d=l>1e-6?o/l*u:0,p=Math.min(1,i*nD);t.vel.x+=(h-t.vel.x)*p,t.vel.z+=(d-t.vel.z)*p}const Yx=450;function WD(t,e=1,n=Yx){K==null||K.shock(t.pos.x,t.pos.z,n,e*1.2,e*4.8,vr,.4)}const XD={0:{count:7,speed:1.3,ring:1,ringMs:Yx},1:{count:12,speed:1.9,ring:1.6,ringMs:520},2:{count:20,speed:2.8,ring:2.4,ringMs:650}},$D=.09,qD=.25,YD=5,KD=80,ZD=.82,JD=3,jD=50;function Km(t,e,n){const i=Vr(e);i===0||t.destroyed||Xl(t,n).tier>i||(t.landTier=i,t.landAt=n,!ae&&(UP(i),i===2&&(Gn=Math.max(Gn,$D),Sa=Tt)))}function Kx(t,e){const n=XD[Vr(e)],i=t.pos.clone();i.y=.12,At(i,vr,n.count,n.speed,420,-.6,!0),WD(t,n.ring,n.ringMs)}function QD(t,e){if(ae||t.altitude>qD||e<t.groundDustAt)return;const n=Math.hypot(t.vx,t.vz);if(n<JD)return;const i=fs(t.altitude),s=t.vel.x*i,r=t.vel.z*i,a=Math.hypot(s,r),o=t.pos.clone();if(o.y=.1,(a>.5?(t.vx*s+t.vz*r)/(n*a):-1)<ZD){let c=t.vx,u=t.vz;if(a>.5){const h=s/a,d=r/a,p=t.vx*h+t.vz*d,g=t.vx-p*h,_=t.vz-p*d;Math.hypot(g,_)>=.3*n&&(c=g,u=_)}Hm(o,c,u,3,2.2+n*.08,520),t.groundDustAt=e+jD;return}n<YD||(Hm(o,-t.vx,-t.vz,1,.9,380),t.groundDustAt=e+KD)}function Zx(t,e,n,i,s){t.pendingAttack={target:e,reasonHtml:i,airborne:s,start:n,lockVel:{x:e.vx,y:e.vy,z:e.vz}};const r=t.feint,a=r&&r.cut?xw({baited:r.baited!==null,cutAtMs:r.cutAt,startMs:n}):1;a!==1&&(t.feint=null);const o=rx(t.cfg.weapon)*a;t.windupUntil=n+o,Oe[t.cfg.weapon].kind==="ranged"&&Math.random()<t.feintRate&&(t.feint={kind:"ranged",start:n,cutAt:fw(n,o,Math.random()),cut:!1,baited:null,recIdx:-1}),IP(o),!t.isPlayer&&Oe[t.cfg.weapon].kind==="ranged"&&OP()}function Ss(t){t.feint&&t.feint.kind==="ranged"&&!t.feint.cut&&(t.feint=null),t.pendingAttack=null}function eN(t,e){const n=t.pendingAttack;if(Ss(t),!n||!dt||t.destroyed)return;const i=n.target,s=Oe[t.cfg.weapon];if(s.kind==="melee"&&!No(t,i,Ya(s))){Sx(),Vx(t,i,e),ae==null||ae.meleeSwing(ot(t)),Gx(t,e),ba=e,We(`${t.cfg.name} の${s.label}は空を切った ${n.reasonHtml}`);return}Zh(t,i,e,n.reasonHtml,n.airborne,n.lockVel)}const tN=5,nN=3,iN=1400;function sN(t,e,n){var a;const i=t.feint;if(!i||i.cut)return;i.cut=!0,t.lastFeintCutAt=n;let s="踏み込みを止めた";if(i.kind==="ranged"){Ss(t);const o=Ms(t,e),l=Vi(t,e),c=Mi(t),u=pw({distW:l,holdDist:t.manHold,losClear:Fn(t.pos.x,t.altitude+_t,t.pos.z,e.pos.x,e.altitude+_t,e.pos.z,qo)===null});t.rushUntil=0,t.evadeWin=null,t.retreatUntil=0;const h=Vs(l)*c,d=IC(t.cfg.personality,Math.random());if(d==="back"){const p=new P(-o.z,0,o.x).multiplyScalar(t.strafeDir);t.vel.copy(o).multiplyScalar(-3.4*hi*c).addScaledVector(p,.9*hi*c),t.dashStop=0,t.manHold=Lo(t.cfg.weapon,t.rangeBand,null).far,t.retreatTo=t.manHold,t.retreatUntil=n+$h,s="下がって誘う"}else if(u==="forward")t.vel.copy(o).multiplyScalar(h),t.dashStop=fr(t.cfg.weapon,t.rangeBand,((a=t.engage)==null?void 0:a.kind)==="shoot"?t.engage.range:null,l),Oi(t,o,h),s="間合いを詰め直す";else{t.strafeDir=t.strafeDir*-1;const p=new P(-o.z,0,o.x).multiplyScalar(t.strafeDir);t.vel.copy(p).multiplyScalar(h),t.dashStop=0,Oi(t,p,h),s="横へ切り返した"}d==="up"&&(t.vy=Math.max(t.vy,tN),t.manAltOffset=nN,t.manAltAt=n+iN,s+="、上へ抜けた"),us(t,n,260),dr(),t.nextActAt=Math.max(t.nextActAt,n+p0),t.attackReadyAt=Math.max(t.attackReadyAt,n+p0)}ae==null||ae.feint(ot(t)),tt&&(tt.feints??(tt.feints=[]),i.recIdx=tt.feints.length,tt.feints.push({tMs:Math.round(n),actor:ot(t),kind:i.kind,...i.baited?{baited:i.baited}:{}}));const r=i.kind==="ranged"?"溜め":"踏み込み";We(`🎭 ${t.cfg.name} の${r}はフェイントだった → ${s}`,"feint"),i.baited&&Jx(t,e,i.baited)}function ed(t,e,n){var a;if(!Ce)return;const i=Ce[0]===t?Ce[1]:Ce[0],s=i.feint;if(!s||s.baited||i.destroyed||!mw(s.start,s.cutAt,n)||(s.baited=e,ae==null||ae.bait(ot(i)),!s.cut))return;const r=(a=tt==null?void 0:tt.feints)==null?void 0:a[s.recIdx];r&&(r.baited=e),Jx(i,t,e)}function Jx(t,e,n){if(We(`<span class="trig">🎭 フェイント成立</span> ${e.cfg.name} の${_0[n]}を誘発`,"feint"),mt||Tt<vs)return;const i=document.createElement("div");i.className=`react-callout feint ${t.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=`${t.cfg.name}：フェイント成立`;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${e.cfg.name}の${_0[n]}を誘発`,i.append(s,r),Mf(i)}function rN(t){if(mt){dt=!1,hf=t;return}const e=t==="win",n=t==="draw";dt=!1;const i=tn("btn-battle");if(!Ce){i.hidden=!1;return}const[s,r]=Ce,a=e?s:r,o=e?r:s;mf=!0,ia=a,sa=o,Yh=Math.atan2(a.pos.x-o.pos.x,a.pos.z-o.pos.z)+.9,Do("ko"),Ss(s),Ss(r),_f=Tt+Lu,Kh.classList.add("show"),FP(),Cx(!0),a.guarding=!1,a.evading=!1,o.guarding=!1,o.evading=!1,n||a.doll.setCelebrate(!0);for(const u of n?[s,r]:[o])if(JA(u.altitude))We(`💥 ${u.cfg.name} は高度 ${u.altitude.toFixed(1)} で空中分解した！`,"impact"),lD(u);else{u.tumbleUntil=0,u.doll.setFallen(!0),u.doll.setExpression("serious");const h=u.pos.clone();h.y+=.9,At(h,16757575,22,5,700,6),At(h,1841689,8,1.6,1800,-1,!0),Ei("impact",h,520,2.4,5.2,16761466),K==null||K.flash(h,220,1.5,11,16773584,.95),K==null||K.shock(u.pos.x,u.pos.z,700,2,18,16763274,.45),Pc()}const l=d2(e,Dx().index);if(ft.coins+=l.coins,e){ft.wins+=1,ft.streak+=1,ft.bestStreak=Math.max(ft.bestStreak,ft.streak);const u=h2(ft.owned,Math.random());u.droppedId?ft.owned.push(u.droppedId):u.bonusCoins>0&&(ft.coins+=u.bonusCoins)}else ft.streak=0;const c=e?"勝利":n?"引き分け":"敗北";if(We(e?"バトル終了：勝利":n?"バトル終了： 相打ちで引き分け":"バトル終了： 敗北"),tt){tt.result=t,tt.durationMs=Math.round(gt);const u=Rw(tt);ft.lastReview=tt,ft.battleHistory=[...ft.battleHistory??[],{rivalName:tt.rivalName,result:tt.result,at:Date.now(),reactionsHit:u.reactionsHit,reactionsTotal:u.reactionsTotal}].slice(-Px),tt=null}Ix(),rv(),window.setTimeout(()=>{Kh.classList.remove("show");const u=tn("battle-result");u.textContent=c,u.dataset.outcome=t,uf("result"),HP(e),i.textContent="再戦",i.hidden=!1},xr==="immersive"?Lu+bs.killcamHoldMs:Lu)}const Zm=["#ff5a5a","#3fd0ff","#ffcf3a","#7cff6b","#c77dff","#ff8ad8"],Jm=["plain","stripe","dot","check"];function aN(t){let e=0;for(const n of t)e=e*31+n.charCodeAt(0)>>>0;return{eyeColor:Zm[e%Zm.length],outfitPattern:Jm[(e>>>3)%Jm.length]}}const ra=1.3,jx=1.35,Nl=4;function oN(t){const e=Array.from({length:Nl},()=>new Et(0,1,0,-1)),n={value:0},i={value:1},s={uTime:n,uCameraFade:i,uPhase:{value:t?0:Math.PI},uColor:{value:new Se(10474751)},uHits:{value:e}},r=`
    uniform float uTime;
    uniform float uPhase;
    uniform vec4 uHits[${Nl}];
  `,a=new Jn({uniforms:s,transparent:!0,blending:Ui,depthWrite:!1,side:ii,forceSinglePass:!0,vertexShader:`
      varying vec3 vDirection;
      varying vec3 vViewNormal;
      varying vec3 vViewPosition;

      void main() {
        vDirection = normal;
        vViewNormal = normalMatrix * normal;
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = viewPosition.xyz;
        gl_Position = projectionMatrix * viewPosition;
      }
    `,fragmentShader:`
      ${r}
      uniform vec3 uColor;
      uniform float uCameraFade;
      varying vec3 vDirection;
      varying vec3 vViewNormal;
      varying vec3 vViewPosition;

      void main() {
        vec3 dir = normalize(vDirection);
        float facing = clamp(abs(dot(normalize(vViewNormal), normalize(vViewPosition))), 0.0, 1.0);
        float rim = pow(1.0 - facing, 4.0);
        float flowTime = uTime * 0.65 + uPhase;
        float flow = 0.5 + 0.5 * sin(dot(dir, vec3(9.0, 13.0, 7.0)) - flowTime
          + 1.7 * sin(dot(dir, vec3(-15.0, 6.0, 11.0)) + flowTime * 0.7));
        float quiet = 0.06 * rim * mix(0.18, 0.53, flow) + 0.004 * flow;

        // 着弾点の閃光に続いて、角度距離で広がる輪を球面に描く。
        float light = 0.0;
        for (int i = 0; i < ${Nl}; i++) {
          vec4 hit = uHits[i];
          float age = uTime - hit.w;
          if (hit.w < 0.0 || age < 0.0 || age >= 0.6) continue;
          float angle = acos(clamp(dot(dir, hit.xyz), -1.0, 1.0));
          float wave = abs(angle - (0.04 + age * 3.9));
          float ring = 1.0 - smoothstep(0.018, 0.065 + 0.04 * age, wave);
          float tail = 1.0 - smoothstep(0.015, 0.06, abs(angle - age * 3.1));
          float fade = 1.0 - smoothstep(0.06, 0.6, age);
          float flash = (1.0 - smoothstep(0.025, 0.24, angle)) * (1.0 - smoothstep(0.0, 0.15, age));
          light += (0.85 * ring + 0.26 * tail) * fade + flash;
        }
        gl_FragColor = vec4(mix(uColor, vec3(1.0), clamp(light * 0.48, 0.0, 1.0)),
          clamp(quiet * (gl_FrontFacing ? 1.0 : 0.24) + light, 0.0, 1.0) * uCameraFade);
        #include <colorspace_fragment>
      }
    `}),o=new Ye(new hs(ra,24,16),a);o.visible=!1;const l=144,c=new Float32Array(l*3),u=Math.PI*(3-Math.sqrt(5));for(let p=0;p<l;p++){const g=1-2*(p+.5)/l,_=p*u,f=ra+.06*Math.sin(p*13.7),m=Math.sqrt(1-g*g)*f;c.set([Math.cos(_)*m,g*f,Math.sin(_)*m],p*3)}const h=new fn;h.setAttribute("position",new Hn(c,3)),h.boundingSphere=new wi(new P,ra+.5);const d=new Sd(h,new Jn({uniforms:s,transparent:!0,blending:Ui,depthWrite:!1,vertexShader:`
      ${r}
      varying float vOpacity;

      void main() {
        float motion = uTime * 0.23 + uPhase;
        float wobble = sin(dot(position, vec3(16.0, 23.0, 11.0)) + motion * 3.0);
        vec3 dir = normalize(position);
        dir.xz = mat2(cos(motion), sin(motion), -sin(motion), cos(motion)) * dir.xz;
        dir = normalize(dir + vec3(0.012 * wobble, 0.016 * wobble, 0.0));
        float scatter = 0.0;
        for (int i = 0; i < ${Nl}; i++) {
          vec4 hit = uHits[i];
          float age = uTime - hit.w;
          if (hit.w < 0.0 || age < 0.0 || age >= 0.38) continue;
          float nearHit = smoothstep(0.86, 0.995, dot(dir, hit.xyz));
          scatter = max(scatter, nearHit * smoothstep(0.0, 0.08, age) * (1.0 - smoothstep(0.08, 0.38, age)));
        }
        vec3 displaced = dir * (length(position) + 0.025 * wobble + scatter * (0.28 + 0.09 * wobble));
        vec4 viewPosition = modelViewMatrix * vec4(displaced, 1.0);
        gl_Position = projectionMatrix * viewPosition;
        gl_PointSize = clamp(16.0 / max(-viewPosition.z, 1.0), 1.2, 3.0);
        vOpacity = 0.10 + 0.045 * wobble + 0.55 * scatter;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uCameraFade;
      varying float vOpacity;

      void main() {
        float edge = length(gl_PointCoord * 2.0 - 1.0);
        gl_FragColor = vec4(uColor, vOpacity * (1.0 - smoothstep(0.05, 1.0, edge)) * uCameraFade);
        #include <colorspace_fragment>
      }
    `}));return o.add(d),{mesh:o,points:d,time:n,cameraFade:i,hits:e,nextHit:0}}function jm(t,e,n,i){var M,w,R;const s=ur(ft.wins).index,r=t.weapon,a=e?R2(r):L2(r,s,t.name),o=a.arms.map(x=>O0(x));a.mines&&o.push(O0("mine"));const l={...t,weapon:a.arms[0]},c=e?1:y_(ur(ft.wins).index),u=sw(l.personality,c),h=mt?new LI:new Hh;(M=h.applyConfig)==null||M.call(h,l),h.group.position.copy(n),h.group.rotation.y=i,Cn.add(h.group);const d=mt?null:oN(e),p=(d==null?void 0:d.mesh)??null;p&&Cn.add(p);const g=mt?null:ox();g&&(g.position.set(n.x,.012,n.z),Cn.add(g));const _=K?K.makeFlame(e?kx:Hx):null;_&&Cn.add(_.group),e||(w=h.setTeamTint)==null||w.call(h,16763304),(R=h.setTeamRim)==null||R.call(h,e?gx:pP);const f=q_({isPlayer:e,saved:ft.rangeBand,main:r,weapon:l.weapon,rankIndex:s}),m=e?{...f}:W_(f,l.weapon),v=e?W2(ft.gambits,ft.gambitOff).map(({rule:x,no:b})=>({rule:{...x},no:b})):Vw(ur(ft.wins).index).map((x,b)=>({rule:x,no:b+1})),T={cfg:l,perf:u,skill:c,destroyed:!1,isPlayer:e,guarding:!1,evading:!1,nextActAt:gt+(e?400:650),doll:h,guardMesh:p,guardField:d,pos:n.clone(),vel:new P,vx:0,vz:0,altitude:n.y,vy:0,thrust:0,tiltPitch:0,tiltRoll:0,flame:_,flameLen:0,facing:i,strafeDir:e?1:-1,jumpAttackPending:!1,jumpUntil:0,dashUntil:0,glow:0,contactShadow:g,windupUntil:0,pendingAttack:null,lastDecision:null,gambits:v.map(x=>x.rule),gambitNo:Object.fromEntries(v.map(x=>[x.rule.id,x.no])),gambitLastFired:{},rangeBand:f,fireBand:m,engage:null,dashStop:fr(l.weapon,f),retreatTo:0,retreatUntil:0,counterUntil:0,rushUntil:0,volley:e?cc(l.weapon):cc(l.weapon,ur(ft.wins).index),burst:null,tumbleUntil:0,tumbleSpin:0,brokenUp:!1,manEngaged:!1,manFlipAt:0,rushTiltIn:!1,manHold:Lo(l.weapon,f).hold,manBaseAlt:null,manAltOffset:0,manAltAt:0,evadeWin:null,dashStartAt:0,dashFromRush:!1,fireIntent:!0,attackReadyAt:0,lamp:S2(gt),lampBusyUntil:0,landTier:0,landAt:0,groundDustAt:0,heat:0,overheated:!1,heatCooling:!1,heatFxAt:0,duelCover:null,duelFlanking:!1,seenWindupAt:-1/0,explicitActionUntil:0,duelTactics:{retreats:0,coolingRoutes:0,coverArrivals:0,flanks:0},habit:nf[l.personality],plan:"duel",planUntil:0,planSince:-1,planCounts:{duel:0,press:0,kite:0,peek:0,orbit:0,high:0},peekCovers:0,peekFired:!1,evadeLean:0,feintRate:e?d0(l.personality):d0(l.personality,ur(ft.wins).index),feint:null,lastFeintCutAt:-1/0,startWeapon:l.weapon,startVolley:0,mainWeapon:r,rankIndex:s,savedBand:{...ft.rangeBand},arms:o,loadout:o.map(x=>x.id),armHabit:Z_[l.personality],loadMul:Y_(l.weapon,K_(o,l.weapon)),dropAt:0,dropWhy:"",dropEarly:!1,conserveSaid:!1,nextMineAt:0,armStats:{discards:0,early:0,minesPlanted:0,minesBlown:0}};return T.startVolley=T.volley,h instanceof Hh&&(h.onFail=()=>{if(T.doll!==h)return;Cn.remove(h.group);const x=new NC(l);x.group.visible=!T.brokenUp,x.group.position.copy(T.pos),x.group.rotation.y=T.facing,Cn.add(x.group),T.doll=x}),T}function Qx(){if(Ce)for(const t of Ce){if(Cn.remove(t.doll.group),t.guardField){const{mesh:e,points:n}=t.guardField;Cn.remove(e),e.material.dispose(),e.geometry.dispose(),n.material.dispose(),n.geometry.dispose()}t.contactShadow&&(Cn.remove(t.contactShadow),t.contactShadow.geometry.dispose(),t.contactShadow.material.dispose()),t.flame&&(Cn.remove(t.flame.group),t.flame.dispose()),Ss(t)}br=[],ys=[],ki=[],Dc=[],K==null||K.reset(),Ce=null,mf=!1,ia=null,sa=null,vf.innerHTML="",or=null,vs=0,Kh.classList.remove("show"),gf=0,_f=0,Gn=0,jN(),ms=!1}let ev=640,tv=360;function bf(){const t=dc.clientWidth,e=dc.clientHeight;t<2||e<2||(ev=t,tv=e,Sr.setSize(t,e,!1),bt.aspect=t/e,bt.updateProjectionMatrix())}mt||new ResizeObserver(bf).observe(dc);const Jl=tn("btn-cam-mode");function nv(){const t=xr==="immersive";Jl.textContent=t?"臨場感":"俯瞰",Jl.setAttribute("aria-pressed",String(t)),Jl.setAttribute("aria-label",t?"カメラ: 臨場感（タップで俯瞰に切替）":"カメラ: 俯瞰（タップで臨場感に切替）")}Jl.addEventListener("click",()=>{Ex(),xr=xr==="immersive"?"overview":"immersive",Bx(),Xr="",$r=null,Ce&&(fo=(Ce[0].pos.y+Ce[1].pos.y)/2),nv()});nv();const iv=tn("btn-mute");function sv(){const t=vx();iv.setAttribute("aria-pressed",String(t))}sv();iv.addEventListener("click",()=>{xx(),LP(!vx()),sv(),Ex()});let Xs=null,ks=null;function lN(){if(mt||Xs)return;const t=new Hh;t.applyConfig(ft.config),t.group.position.copy(_i),t.group.rotation.y=Math.PI/2,Cn.add(t.group),Xs=t,ks=ox(),ks.position.set(_i.x,.012,_i.z),Cn.add(ks)}function cN(){Xs&&Cn.remove(Xs.group),Xs=null,ks&&(Cn.remove(ks),ks.geometry.dispose(),ks.material.dispose(),ks=null)}function rv(){mt||(tn("stat-rank").textContent=Dx().rank.name,tn("stat-wins").textContent=String(ft.wins),tn("stat-streak").textContent=String(ft.streak),tn("stat-streak-cell").hidden=ft.streak<=1)}const Ul=tn("intro-banner");function uN(t,e){Ul.innerHTML=`<span class="me">${jn(t.cfg.name)}</span><i>VS</i><span class="foe">${jn(e.cfg.name)}</span>`,Ul.classList.remove("show"),Ul.offsetWidth,Ul.classList.add("show")}function av(){Qx(),gt=0,td=-1/0,ba=0;const{spec:t}=f2(Math.random()),e=Cd({name:t.name,personality:t.personality,weapon:t.weapon,hairStyle:t.hairStyle,hairColor:t.hairColor,outfitColor:t.outfitColor,ear:t.ear,back:t.back,...aN(t.name)});fo=0;const n=new P(-55,0,jr.z),i=new P(jr.x,0,-0),s=jm(ft.config,!0,n,Math.atan2(i.x-n.x,i.z-n.z)),r=jm(e,!1,i,Math.atan2(n.x-i.x,n.z-i.z));return Ce=[s,r],tt={version:1,playerName:s.cfg.name,rivalName:r.cfg.name,rivalPersonality:r.cfg.personality,playerPersonality:s.cfg.personality,result:"lose",durationMs:0,decisions:[],hits:[]},ms=!0,s.nextActAt=qh,r.nextActAt=qh,dt=!0,{me:s,rival:r}}const Nu=tn("btn-battle");Nu.addEventListener("click",()=>{if(mt||Nu.hidden)return;xx(),Nu.hidden=!0,cN();const{me:t,rival:e}=av();uf("battle"),uN(t,e),xr!=="immersive"&&(Jt.copy(dv(0)),xn.set(0,1.05,0)),Nn=Q_(Tt),Bx(),Xr="start",$r=null,tn("battle-log").innerHTML="",tn("battle-result").textContent="",Yo(),We("戦闘開始。自律戦闘モード。行動選択の根拠を記録。")});function ov(t,e,n=Qd){e<t.manFlipAt||(t.manFlipAt>0&&(t.strafeDir=t.strafeDir*-1),t.manFlipAt=e+n(Math.random()))}function hN(t,e,n){var r;const i=((r=t.engage)==null?void 0:r.kind)==="shoot"?t.engage.range:null,s=Vi(t,e);Ti(t,e)<=Xo(t.cfg.weapon,t.rangeBand,i)?t.manEngaged=!0:s>H_&&(t.manEngaged=!1),s>Dd?t.manBaseAlt=null:t.manBaseAlt===null&&(t.manBaseAlt=ZR(t.altitude,e.altitude)),t.manBaseAlt!==null&&n>=t.manAltAt&&(t.manAltOffset=JR(Math.random()),t.manAltAt=n+jR(Math.random())),t.evadeWin&&n>=t.evadeWin.untilMs&&(t.evadeWin=null)}function dN(t,e,n,i){!t.duelFlanking&&t.plan!=="orbit"&&ov(t,i);const s=Mi(t),r=fs(t.altitude),a=Math.max(Math.hypot(t.vx,t.vz),Uh*k_*s*r)*jd,o=-n.z*t.strafeDir,l=n.x*t.strafeDir;D0(t.pos.x,t.pos.z,o,l,a,t.altitude,Ws)&&!D0(t.pos.x,t.pos.z,-o,-l,a,t.altitude,Ws)&&(t.strafeDir=t.strafeDir*-1);const c=Oe[t.cfg.weapon].kind==="melee",u=kR({dirX:n.x,dirZ:n.z,side:t.strafeDir,distW:Vi(t,e),holdDist:t.manHold,moveMul:s,boostMul:r,melee:c});if(c&&t.pendingAttack){const h=u.x*n.x+u.z*n.z;t.vel.set(n.x*h,0,n.z*h)}else t.vel.set(u.x,0,u.z)}function lv(t,e){const n=dn.clamp(t.altitude/1.5,0,1);return t.pos.y+Math.sin(e*eD+(t.isPlayer?0:1.9))*QI*n}const Uu=new P,Fu=[];function cv(t){if(!(t>0))return jt;Fu.length=0;for(const e of jt)e.h>t&&Fu.push(e);return Fu}function Qm(t,e,n,i){var G,z,B,ce,ye,q,Z,se;const s=Math.max(1,Math.ceil(i/.025)),r=i/s,a=t.vx,o=t.vz;dt&&!Ai(t,n)&&hN(t,e,n);for(let he=0;he<s;he++){if(Ai(t,n)){t.thrust=0;const Ke=t.overheated&&!t.brokenUp&&n>=t.tumbleUntil,ut=Ke?wA(t.altitude,t.vy,r):KA(t.altitude,t.vy,r);t.altitude=ut.alt,t.vy=ut.vy,t.pos.y=t.altitude,ut.landedVy!==null&&(Ke&&!t.destroyed&&(ae==null||ae.landing(Vr(ut.landedVy)),(z=(G=t.doll).notifyLanding)==null||z.call(G,-ut.landedVy,Vr(ut.landedVy))),Km(t,ut.landedVy,n),ng(t,ut.landedVy,!0)),eg(t,n,r),t.altitude<=0&&([t.vx,t.vz]=g_(t.vx,t.vz,0,0,Vl(0),r)),t.pos.x+=t.vx*r,t.pos.z+=t.vz*r,mc(t),ko(t.pos),t.brokenUp||sg(t,e,r);continue}const oe=hA(Xl(t,n));oe&&(t.dashUntil=Math.min(t.dashUntil,n),t.rushUntil=0);const Ie=tf(t.evadeWin,n),Qe=Ms(t,e,Uu),Pe=!!t.engage&&t.engage.kind!=="shoot"&&n<t.engage.until,nt=dt&&!ms&&!t.destroyed&&Ie===0&&(t.manEngaged||t.duelFlanking)&&!Pe&&!t.duelCover&&n>=t.rushUntil&&n>=t.dashUntil&&!t.guarding;if(dt&&t.duelCover)BD(t,e,n);else if(Ie!==0){const Ke=ax(Qe.x,Qe.z,Ie,t.evadeLean);t.vel.set(Ke.x,0,Ke.z).multiplyScalar(ef(Mi(t),fs(t.altitude)))}else if(nt)dN(t,e,Qe,n);else{const Ke=Math.exp(-(n<t.dashUntil?RR:wR)*r);t.vel.multiplyScalar(Ke)}Ie===0&&t.engage&&t.engage.kind!=="shoot"&&(n>=t.engage.until?t.engage=null:VD(t,e,n,r));const et=Vi(t,e),Xe=n<t.jumpUntil,zt=!dt||t.destroyed||oe||t.overheated||t.heatCooling?0:t.duelCover?t.duelCover.holdAltitude:t.manBaseAlt!==null?QR(et,e.altitude,Xe,t.manBaseAlt,t.manAltOffset,Oe[t.cfg.weapon].kind==="melee"):d_(et,e.altitude,Xe);if(Ie===0&&n<t.rushUntil){const Ke=((B=t.engage)==null?void 0:B.kind)==="shoot"?t.engage.range:null,ut=((ce=Wo(e.cfg.weapon,e.fireBand))==null?void 0:ce.max)??null,O=G_(et,Xo(t.cfg.weapon,t.rangeBand,Ke),ut);O>0?(t.rushTiltIn||(t.rushTiltIn=!0,t.manFlipAt=n+WR(Math.random())),ov(t,n,XR)):t.rushTiltIn=!1;const qt=Rh()*Mi(t),vt=Math.cos(O),wt=Math.sin(O)*t.strafeDir;t.vel.set((Qe.x*vt-Qe.z*wt)*qt,0,(Qe.z*vt+Qe.x*wt)*qt)}if(Ie===0&&(n<t.rushUntil||nt)){const Ke=fs(t.altitude),ut=Math.max(Math.hypot(t.vx,t.vz),Math.hypot(t.vel.x,t.vel.z)*Ke)*jd,O=cv(t.altitude),qt=$R(t.pos,{x:t.vel.x,z:t.vel.z},O,ut,Ws);t.vel.x=qt.vx,t.vel.z=qt.vz}if(Ie===0&&ki.length>0&&dt&&!t.duelCover&&LD(t,n),Ie===0&&n<t.dashUntil){const Ke=Ms(t,e,Uu),ut=t.vel.dot(Ke),O=t.vx*Ke.x+t.vz*Ke.z,qt=-(e.vx*Ke.x+e.vz*Ke.z),vt=Math.min(Vl(t.altitude),Vl(zt));ut>0&&Vi(t,e)-IA(O,qt,vt)<=t.dashStop&&(t.vel.addScaledVector(Ke,-ut),t.rushUntil=0)}if(Ie===0&&n<t.retreatUntil){const Ke=Ms(e,t,Uu),ut=t.vel.dot(Ke),O=ff*Mi(t);Vi(t,e)>=t.retreatTo?(ut>0&&t.vel.addScaledVector(Ke,-ut),t.retreatUntil=0):ut<O&&t.vel.addScaledVector(Ke,O-ut)}const Vt=t.altitude,Sn=t.vy,Lt=mA(n,qh);t.thrust=Math.min(Lt,m_(t.altitude,t.vy,zt));const pn=t.vy+(t.thrust-Vo)*r;[t.altitude,t.vy]=gA(t.altitude,t.vy,zt,r,Lt),t.pos.y=t.altitude,Vt>0&&t.altitude<=0&&(t.destroyed||ae==null||ae.landing(Vr(pn)),Km(t,pn,n),RA(Vt,Sn,t.altitude)&&Kx(t,pn),ng(t,pn,!1),(q=(ye=t.doll).notifyLanding)==null||q.call(ye,-pn,Vr(pn))),eg(t,n,r);const Xt=fs(t.altitude),On=__(t.altitude)*uA(Xl(t,n).tier)*t.loadMul;if([t.vx,t.vz]=LA(t.vx,t.vz,t.vel.x*Xt,t.vel.z*Xt,On,r),t.pos.x+=t.vx*r,t.pos.z+=t.vz*r,mc(t),t.jumpAttackPending&&dt){const Ke=Oe[t.cfg.weapon];To(t.altitude)&&(Ke.kind==="ranged"||No(t,e,Ke.range+46+Wh))?(t.jumpAttackPending=!1,Zh(t,e,n,'<span class="reason">― 空中からの攻撃</span>',!0)):n>=t.jumpUntil&&(t.jumpAttackPending=!1,Ke.kind==="ranged"||No(t,e,Ke.range+70+Wh)?Zh(t,e,n,'<span class="reason">― 上昇の終わり際のジャンプ攻撃</span>',To(t.altitude)):We(`${t.cfg.name} のジャンプ攻撃は届かなかった`))}ko(t.pos),sg(t,e,r)}if(t.brokenUp){t.flame&&(t.flame.group.visible=!1),t.guardMesh&&(t.guardMesh.visible=!1),t.contactShadow&&(t.contactShadow.visible=!1),t.glow=0;return}const l=n<t.tumbleUntil,c=lv(t,n);t.doll.group.position.set(t.pos.x,c,t.pos.z);let h=Math.atan2(e.pos.x-t.pos.x,e.pos.z-t.pos.z)-t.facing;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;t.guarding||(t.facing+=h*Math.min(1,i*10));const d=Math.sin(t.facing),p=Math.cos(t.facing),g=-d,_=i>0?(t.vx-a)/i:0,f=i>0?(t.vz-o)/i:0,m=Fm+(ZI-Fm)*dn.clamp(t.altitude/1.2,0,1),v=dn.clamp((_*d+f*p)*.006+(t.vx*d+t.vz*p)*.008-t.vy*.02,-m,m),T=dn.clamp(-((_*p+f*g)*.006+(t.vx*p+t.vz*g)*.008),-m,m),M=t.doll.isFallen?1:Math.min(1,i*JI);t.tiltPitch+=((t.doll.isFallen?0:v)-t.tiltPitch)*M,t.tiltRoll+=((t.doll.isFallen?0:T)-t.tiltRoll)*M,l?t.tumbleSpin+=i*fN:t.tumbleSpin!==0&&(t.tumbleSpin=Math.atan2(Math.sin(t.tumbleSpin),Math.cos(t.tumbleSpin)),t.tumbleSpin*=1-Math.min(1,i*8),Math.abs(t.tumbleSpin)<.01&&(t.tumbleSpin=0)),t.doll.group.rotation.set(t.tiltPitch+t.tumbleSpin,t.facing,t.tiltRoll+t.tumbleSpin*.6,"YXZ"),t.doll.setBank(t.tiltRoll*Om),t.doll.setLean(t.tiltPitch*Om);const w=!t.doll.isFallen&&!l&&!t.overheated&&fs(t.altitude)>1,R=(t.thrust/fa)**2,x=w?Math.min(1,Math.hypot(t.vx,t.vz)*.02+Math.hypot(_,f)/p_):0,b=t.doll.isFallen||t.overheated?0:1.5*Math.max(R,x);if(MN(t,c,n),t.flameLen+=(b-t.flameLen)*Math.min(1,i*12),t.flame){TN(t.isPlayer,t.heat,t.flame.color);const he=t.flame.group;if(he.visible=t.flameLen>.03,he.visible){he.position.copy(t.doll.group.position),he.rotation.copy(t.doll.group.rotation);const oe=t.flameLen*(.9+Math.sin(n*.06+(t.isPlayer?0:2))*.1);t.flame.setFrame(n/22+(t.isPlayer?0:17));for(const Ie of he.children)Ie.scale.set(.5+t.flameLen*.18,oe*1.05,1)}}t.doll.setThruster(!t.doll.isFallen&&!l&&!t.overheated&&(n<t.dashUntil||t.altitude>.05));const L=w?dn.clamp(.1+Math.hypot(t.vel.x,t.vel.z)*.008,.1,.22):0;t.glow+=(L-t.glow)*Math.min(1,i*6);const y=Math.hypot(t.vel.x,t.vel.z);t.doll.setLocomotion(t.doll.isFallen?"idle":n<t.dashUntil?"dash":y>.7?"move":"idle");const A=!t.destroyed&&!t.doll.isFallen&&!l,D=Oe[t.cfg.weapon].kind,F=t.pendingAttack,I=(F==null?void 0:F.target)??e,X=Xl(t,n),k=jI;k.vx=t.vx,k.vy=t.vy,k.vz=t.vz,k.ax=_,k.az=f,k.altitude=t.altitude,k.thrust=t.thrust/fa,k.dashing=A&&n<t.dashUntil;const $=Ld(t.cfg.weapon);k.weapon=$==="melee"?"melee":$==="lob"?"lob":$==="homing"?"missile":t.cfg.weapon==="cannon"?"cannon":"beam",k.windup=A&&F?Rx(n,F.start,t.windupUntil):-1,k.aiming=A&&(F!==null||D==="ranged"&&n<t.lampBusyUntil),k.hasFoe=!0,k.foeX=I.pos.x,k.foeY=I.altitude+_t,k.foeZ=I.pos.z,k.guarding=A&&t.guarding,k.overheated=t.overheated&&!t.destroyed,k.tumbling=l,k.cover=!A||!t.duelCover?0:t.duelCover.waitUntil!==null?2:1;const ie=A&&t.planSince>=0?t.plan:"duel";if(k.stance=ie==="duel"||ie==="peek"?"none":ie,k.stanceSide=ie==="orbit"?t.strafeDir:0,k.impactTier=A?X.tier:0,k.impactRemaining=A?X.remaining:0,(se=(Z=t.doll).setMotion)==null||se.call(Z,k),A&&QD(t,n),t.doll.update(n),t.guardField){const{mesh:he,time:oe}=t.guardField;he.visible=t.guarding,t.guarding&&(he.position.set(t.pos.x,c+jx,t.pos.z),oe.value=n*.001)}t.contactShadow&&(t.contactShadow.position.set(t.pos.x,.012,t.pos.z),t.contactShadow.material.uniforms.opacity.value=.76/(1+t.altitude*.48),t.contactShadow.visible=!0)}function ko(t){const e=Math.hypot(t.x,t.z);e>Un&&(t.x*=Un/e,t.z*=Un/e)}function mc(t){const e=cv(t.altitude),{x:n,z:i}=c_(t.pos.x,t.pos.z,Ws,e),s=n-t.pos.x,r=i-t.pos.z,a=Math.hypot(s,r);if(a<1e-9)return;t.pos.x=n,t.pos.z=i;const o=(t.vel.x*s+t.vel.z*r)/a;o<0&&(t.vel.x-=s/a*o,t.vel.z-=r/a*o);const l=qA(t.vx,t.vz,s,r);if(l){if(t.vx=l.vx,t.vz=l.vz,dt&&!t.brokenUp&&!t.destroyed){const u=new P(t.pos.x-s/a*Ws,t.altitude+1.2,t.pos.z-r/a*Ws);At(u,16769696,12,4,450,8),l.destroys?(We(`🗼 ${t.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)} → <span class="dmg">撃破</span>`,"impact"),Uo(t,"tower-crash")):(We(`🗼 ${t.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)}`,"impact"),Ef(t),uv(t))}return}const c=(t.vx*s+t.vz*r)/a;c<0&&(t.vx-=s/a*c,t.vz-=r/a*c)}let td=-1/0;const fN=11;function Ef(t){var e,n;(n=(e=t.doll).notifyJolt)==null||n.call(e,1),t.doll.setFlash(!0),window.setTimeout(()=>t.doll.setFlash(!1),170),yx(!1),Gn=Math.max(Gn,.14),Sa=Tt}function uv(t){t.tumbleUntil=gt+BA,t.nextActAt=Math.max(t.nextActAt,t.tumbleUntil),Ss(t),t.jumpAttackPending=!1,t.jumpUntil=0,t.dashUntil=0,t.retreatUntil=0,t.rushUntil=0,t.burst=null,t.engage=null,t.duelCover=null,t.duelFlanking=!1,t.guarding=!1,t.evading=!1,t.evadeWin=null,t.vel.set(0,0,0),ae==null||ae.tumble(ot(t)),We(`🌀 ${t.cfg.name} は制御を失った！`,"impact")}function eg(t,e,n){t.heat=EA(t.heat,SA(t.altitude,t.thrust),n);const i=t.overheated,s=TA(i,t.heat);s&&!i?dt&&!t.destroyed&&!t.brokenUp&&pN(t,e):!s&&i&&mN(t),t.heatCooling=AA(t.heat,t.heatCooling,t.habit.heatLand)}function pN(t,e){if(t.overheated=!0,Ss(t),t.jumpAttackPending=!1,t.jumpUntil=0,t.dashUntil=0,t.retreatUntil=0,t.rushUntil=0,t.burst=null,t.engage=null,t.duelCover=null,t.duelFlanking=!1,t.guarding=!1,t.evading=!1,t.evadeWin=null,t.vel.set(0,0,0),t.heatFxAt=e,Ce&&Bo(Ce[0]===t?Ce[1]:Ce[0],e),ae==null||ae.overheat(ot(t)),We(`🔥 ${t.cfg.name}：過熱。推力停止`,"impact"),gN(t),!ae){const n=new P(t.pos.x,t.altitude+1.2,t.pos.z);At(n,16738874,8,2.2,380,4,!1),At(n,7040629,6,1,900,-.8,!0)}}function mN(t){t.overheated=!1,dt&&!t.destroyed&&We(`${t.cfg.name}：冷却完了。飛行可能`)}function gN(t){if(mt||Tt<vs)return;const e=document.createElement("div");e.className=`react-callout heat ${t.isPlayer?"me":"foe"}`;const n=document.createElement("div");n.className="rc-trigger",n.textContent=`${t.cfg.name}：過熱`;const i=document.createElement("div");i.className="rc-answer",i.textContent=t.isPlayer?"→ 飛行熱過多。冷却完了まで飛行不能":"→ 敵機推力停止。攻撃機会を検出",e.append(n,i),Mf(e)}const _N=90,xN=170,vN=8;function MN(t,e,n){if(ae||t.destroyed||t.brokenUp||n<t.heatFxAt)return;const i=-Math.sin(t.facing)*.35,s=-Math.cos(t.facing)*.35;if(t.overheated){t.heatFxAt=n+_N;const r=new P(t.pos.x+i,e+1.25,t.pos.z+s);Ei("smoke",r,1100,.7,2.2,2829360,void 0,{opacity:.6,riseSpeed:.8})||At(r,6119528,2,.6,950,-1.1,!0)}else if(t.altitude<=0&&t.thrust===0&&t.heat>vN){t.heatFxAt=n+xN;const r=new P(t.pos.x+i*.5,e+1.6,t.pos.z+s*.5);Ei("smoke",r,900,.45,1.2,14674160,void 0,{opacity:.35,riseSpeed:.6})||At(r,15002610,1,.3,650,-.9,!0)}}const yN=new Se(3531007),SN=new Se(16751164),bN=new Se(16747039),EN=new Se(16720916);function TN(t,e,n){const i=dn.clamp((e-40)/(oo-40),0,1),s=dn.clamp((e-oo)/(Ac-oo),0,1);n.copy(t?yN:SN).lerp(bN,i).lerp(EN,s)}const Ga=tn("battle-hp"),gc=[],AN=100;let tg=0;function wN(){if(!(gc.length===0||Tt<tg)){tg=Tt+AN;for(const t of gc)hv(t)}}function hv(t){const{fighter:e,gauge:n,bar:i,value:s}=t,r=Math.round(e.heat),a=!e.overheated&&e.heat>=oo,o=t.heat!==r,l=t.overheated!==e.overheated;o&&(t.heat=r,i.style.width=`${Math.round(r/Ac*100)}%`),t.hot!==a&&(t.hot=a,n.classList.toggle("hot",a)),l&&(t.overheated=e.overheated,n.classList.toggle("oh",e.overheated)),(l||o&&!e.overheated)&&(s.textContent=e.overheated?"OH":String(r),n.setAttribute("aria-label",e.overheated?`熱 オーバーヒート(${Ud}以下で回復)`:`熱 ${r}`))}function ng(t,e,n){if(t.brokenUp)return;const i=t.pos.clone();i.y=.12,n&&e<f_&&Kx(t,e);const s=YA(e);!s||!dt||t.destroyed||(At(i,15261394,12,2.6,600,-.6,!0),At(i,16757575,8,3,380,8),s==="destroyed"?(We(`🪨 ${t.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)} → <span class="dmg">撃破</span>`,"impact"),Uo(t,"ground-crash")):(We(`🪨 ${t.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)}`,"impact"),Ef(t)))}const RN=new P,CN=new P,LN=new P,PN=new P;function IN(t,e,n,i){if(!dt||ms||t.brokenUp||e.brokenUp)return;const s=LN.set(t.pos.x,t.altitude,t.pos.z),r=PN.set(e.pos.x,e.altitude,e.pos.z),{dist:a,t:o,closing:l}=Od(n,s,i,r),c={x:t.vx,y:t.vy,z:t.vz},u={x:e.vx,y:e.vy,z:e.vz},h=Math.hypot(c.x-u.x,c.y-u.y,c.z-u.z);if(!WA(a,h,l,gt,td))return;td=gt;const d=zd(n,s,i,r,Fd)??o,p=(v,T)=>({x:v.x+(T.x-v.x)*d,y:v.y+(T.y-v.y)*d,z:v.z+(T.z-v.z)*d}),g=p(n,s),_=p(i,r),f=$A(g,c,_,u);for(const[v,T,M]of[[t,f.pa,f.va],[e,f.pb,f.vb]])v.pos.x=T.x,v.pos.z=T.z,v.altitude=Math.max(0,T.y),v.pos.y=v.altitude,v.vx=M.x,v.vy=M.y,v.vz=M.z,ko(v.pos);const m=new P((g.x+_.x)/2,(g.y+_.y)/2+1.2,(g.z+_.z)/2);if(At(m,16769696,18,5,520,8),At(m,6285567,10,3.5,420,6),XA(h))We(`💥 高速衝突！ 相対速度 ${Math.round(h)} → <span class="dmg">両機撃破</span>`,"impact"),Uo(t,"mutual-crash"),Uo(e,"mutual-crash");else{We(`💥 衝突！ 相対速度 ${Math.round(h)} → 両機とも制御を失った`,"impact");for(const v of[t,e])Ef(v),uv(v)}}function ig(t){if(!dt||!Ce)return;const e=ZA(Ce[0].destroyed,Ce[1].destroyed);e&&(Fx=t,rN(e))}function sg(t,e,n){let i=t.pos.x-e.pos.x,s=t.pos.z-e.pos.z,r=Math.hypot(i,s);if(r>=ho)return;r<1e-4?(i=Math.cos(t.facing),s=-Math.sin(t.facing),r=0):(i/=r,s/=r);const a=Math.min((ho-r)/2,XI*n);if(t.pos.x+=i*a,t.pos.z+=s*a,e.pos.x-=i*a,e.pos.z-=s*a,t.pos.y<=.3&&e.pos.y<=.3){const o=t.vel.x*i+t.vel.z*s;o<0&&(t.vel.x-=i*o,t.vel.z-=s*o);const l=e.vel.x*i+e.vel.z*s;l>0&&(e.vel.x-=i*l,e.vel.z-=s*l);const c=t.vx*i+t.vz*s;c<0&&(t.vx-=i*c,t.vz-=s*c);const u=e.vx*i+e.vz*s;u>0&&(e.vx-=i*u,e.vz-=s*u);const h=Math.max(0,(ho-(r+a*2))/2);t.pos.x+=i*h,t.pos.z+=s*h,e.pos.x-=i*h,e.pos.z-=s*h}ko(t.pos),ko(e.pos),mc(t),mc(e)}function dv(t,e=new P){const n=t*t*(3-2*t),i=-.55+n*1.25,s=80-n*11,r=18+n*17;return e.set(Math.sin(i)*s,r,Math.cos(i)*s)}const fv=[.3,1.3,2.35],nd=[.8,1.5,2],DN=[0,1].map(()=>{const t=fv.map(()=>new P);return{standing:t,all:[...t,...nd.map(()=>new P)]}}),NN=new P,UN=new P,FN=new P,ON=new P,zN=new P;function lr(t){const{standing:e,all:n}=DN[t.isPlayer?0:1];for(let r=0;r<e.length;r++)e[r].copy(t.pos),e[r].y+=fv[r];if(!t.doll.isFallen)return e;const i=-Math.sin(t.facing),s=-Math.cos(t.facing);for(let r=0;r<nd.length;r++){const a=nd[r];n[e.length+r].set(t.pos.x+i*a,t.pos.y+.35,t.pos.z+s*a)}return n}function Tf(t,e){Il+=(t-Il)*(1-Math.exp(-4*e)),Math.abs(bt.fov-Il)>.01&&(bt.fov=Il,bt.updateProjectionMatrix())}function BN(t){if(!Ce)return;const[e,n]=Ce,i=Tt,s=bs,r=bt.aspect;let a=null,o=1/0;for(const L of ys){if(L.owner!==n||L.target!==e||!L.state.locked)continue;const y=Math.hypot(L.state.pos.x-e.pos.x,L.state.pos.y-e.altitude-_t,L.state.pos.z-e.pos.z);y<o&&(o=y,a=L)}Nn=Y2(Nn,i,a!==null);const l=Nn.shot==="foeCut"?n:e;Ja=aC(Ja,l.pendingAttack!==null,t);const c=Ti(e,n);ql+=(c-ql)*(1-Math.exp(-1.5*t));const u=ri(e.pos),h=ri(n.pos),d=Z2(c,t),p=co(u,h),g=co(h,u);gn.meYaw=H0(gn.meYaw,p.yaw,d),gn.mePitch+=(p.pitch-gn.mePitch)*d,gn.foeYaw=H0(gn.foeYaw,g.yaw,d),gn.foePitch+=(g.pitch-gn.foePitch)*d;let _=Nn.shot,f,m=s.fovBase,v=[...lr(e),...lr(n)],T=[u,h];const M=ia,w=sa;if(Nn.shot==="killcam"&&M&&w)if(M.destroyed&&w.destroyed){_="killcam-draw";const L={x:(e.pos.x+n.pos.x)/2,y:(e.pos.y+n.pos.y)/2,z:(e.pos.z+n.pos.z)/2},y=dn.clamp(6+c*.9,7,120);f=G0(L,Yh+(i-Nn.since)/5200,y,2+c*.15),v=[u,h],T=void 0}else{const L=ri(M.pos),y=ri(w.pos),A=K2(Nn,i,w.brokenUp);if(_=`killcam-${A}`,A==="follow"){const D=co(L,y);T=[L,y],f=_u(M.pos,w.pos,D.yaw,D.pitch,gu(X2,r),T),v=[...lr(M),...w.brokenUp?[y]:lr(w)]}else f=G0(M.pos,Yh+(i-Nn.since)/5200,4.7,-.45),v=lr(M),T=void 0}else if(Nn.shot==="missileCut"&&a)Xr!==_?Ha.set(a.state.pos.x,a.state.pos.y,a.state.pos.z):Ha.lerp(a.state.pos,1-Math.exp(-10*t)),T=[{x:Ha.x,y:Ha.y,z:Ha.z},u],f=_u(n.pos,e.pos,gn.foeYaw,gn.foePitch,gu(z0,r),T),v=[T[0],...lr(e)];else if(Nn.shot==="foeCut"||Nn.shot==="missileCut"){_="foeCut",T=[h,u];const L=gu(z0,r);L.back*=1-s.dollyAmount*Ja,f=_u(n.pos,e.pos,gn.foeYaw,gn.foePitch,L,T)}else{_="base";const L=Math.max(Ja,$2(Nn,i));Yl+=(e.altitude-n.altitude-Yl)*(1-Math.exp(-3*t));const y=j2({dist:ql,above:Yl,dolly:L,aspect:r});m=y.fov,f=eC(e.pos,n.pos,gn.meYaw,y.params),T=void 0}const R=rC(f,v,m,r,T);Za+=(R-Za)*(1-Math.exp(-(R>Za?10:1.2)*t));const x=nx(f,Za,T);if(_!==Xr){const L={pos:{x:Jt.x,y:Jt.y,z:Jt.z},look:{x:xn.x,y:xn.y,z:xn.z}};$r=Xr&&!nC(L,x)?L:null,Bm=i,km=_.startsWith("killcam")?s.killcamBlendMs:s.blendMs,Xr=_}let b=x;if($r){const L=tC(i,Bm,km);L>=1?$r=null:b=iC($r,x,L)}Jt.set(b.pos.x,b.pos.y,b.pos.z),xn.set(b.look.x,b.look.y,b.look.z),Tf(m,t),bt.position.copy(Jt),bt.lookAt(xn),bt.updateMatrixWorld()}function kN(t,e){const n=xr==="immersive"&&Ce!==null;Ce?n?BN(e):GN(t,e):HN(e);let i=Jt.distanceTo(xn);if(n&&Ce)for(const s of Ce)i=Math.max(i,Jt.distanceTo(s.pos));if(hr&&(hr.fog.near=26+i*.55,hr.fog.far=hr.fog.near+190,hr.update(Jt,xn,Tt/1e3)),Gn>0){const s=1-(Tt-Sa)/sD;if(s<=0)Gn=0;else{const r=Gn*s,a=new P().setFromMatrixColumn(bt.matrixWorld,0),o=new P().setFromMatrixColumn(bt.matrixWorld,1),l=a.multiplyScalar(Math.sin(Tt*.09)*r).addScaledVector(o,Math.cos(Tt*.13)*r*.7);bt.position.copy(Jt).add(l),bt.lookAt(xn.clone().add(l))}}if(Ce)for(const{guardField:s}of Ce){if(!(s!=null&&s.mesh.visible))continue;const r=bt.position.distanceTo(s.mesh.position);s.cameraFade.value=dn.smoothstep(r,2.5,6)}}function HN(t){Tf(40,t);const e=Tt/9e3+.9;xn.set(_i.x,1.55,_i.z),Jt.set(_i.x+Math.sin(e)*6.6,1.15+Math.sin(Tt/5200)*.25,_i.z+Math.cos(e)*6.6),bt.position.copy(Jt),bt.lookAt(xn),bt.updateMatrixWorld()}function GN(t,e){Tf(bs.fovBase,e);const n=ON,i=zN;let s=2.4;if(Ce){const[r,a]=Ce,o=FN.copy(r.pos).add(a.pos).multiplyScalar(.5);fo+=(o.y-fo)*(1-Math.exp(-1.5*e)),o.y=fo;const l=Ti(r,a);if(mf&&ia){const u=(sa?Math.atan2(ia.pos.x-sa.pos.x,ia.pos.z-sa.pos.z):0)+.9+t/5200,h=Math.min(1,Math.max(0,(t-Fx)/6e3)),d=dn.clamp(8+l*.9-h*.8,7,120);n.set(Math.sin(u)*d,3+l*.15,Math.cos(u)*d).add(o),i.copy(o),i.y+=.95}else if(ms)dv(Math.min(1,t/xf),n).add(o),i.copy(o),i.y+=1.05,s=7;else{const c=Math.sin(t/11e3)*.75+Math.sin(t/4700)*.18+.65,u=dn.clamp(18+l*.55,24,120),h=u*.88,d=u*.45;n.set(Math.sin(c)*h,d,Math.cos(c)*h).add(o),n.y+=Math.sin(t/1900)*.06,i.copy(o),i.y+=1.05}}else n.copy(Jt),i.copy(xn);if(Jt.lerp(n,1-Math.exp(-s*e)),xn.lerp(i,1-Math.exp(-3.2*e)),bt.position.copy(Jt),bt.lookAt(xn),Ce){bt.updateMatrixWorld();for(let r=0;r<6;r++){let a=!1;for(const l of Ce){for(const c of lr(l)){const u=NN.copy(c).project(bt);if(Math.abs(u.x)>.82||u.y>.82||u.y<-.88||u.z>1){a=!0;break}}if(a)break}if(!a)break;const o=UN.copy(Jt).sub(xn).normalize();Jt.addScaledVector(o,1.6),Jt.y+=.2,bt.position.copy(Jt),bt.lookAt(xn),bt.updateMatrixWorld()}}}function rg(t){if(t.resolved)return;t.resolved=!0;const e=t.target;if(!dt||e.destroyed)return;const n=s=>We(`${t.owner.cfg.name} の${t.label} → ${s} ${t.reasonHtml}`),i=new P(e.pos.x,e.altitude+_t,e.pos.z);if(t.guard&&t.nearest<=Yd)At(i,10482175,4,1.2,300,3),NP(),n(`${e.cfg.name} はガードで受け流した`);else if(t.nearest<=$I){Sx();const s=Math.hypot(e.vx,e.vz)>3;n(s?`${e.cfg.name} は動いて射線を外した`:"わずかに逸れた")}else n("外れた")}function VN(t,e,n,i,s){const r=t.target,a=r.guardField;if(!a||t.guardImpactShown||!r.guarding||r.brokenUp)return;const o={x:r.pos.x,y:lv(r,gt)+jx,z:r.pos.z},l=e.x-o.x,c=e.y-o.y,u=e.z-o.z;if(l*l+c*c+u*u<ra*ra)return;const h=zd(e,n,o,o,ra);if(h===null||h>i)return;const d=new P(e.x+(n.x-e.x)*h,e.y+(n.y-e.y)*h,e.z+(n.z-e.z)*h);if(s&&Fn(e.x,e.y,e.z,d.x,d.y,d.z,qo))return;const p=new P(d.x-o.x,d.y-o.y,d.z-o.z).normalize();p.x*t.vel.x+p.y*t.vel.y+p.z*t.vel.z>=0||(t.guardImpactShown=!0,a.hits[a.nextHit].set(p.x,p.y,p.z,gt*.001),a.nextHit=(a.nextHit+1)%a.hits.length,Ei("impact",d,260,.9,1.7,12576511),K==null||K.flash(d,140,.5,2.2,12576511,.8))}function WN(t,e){if(e<=0)return!0;const n=t.target,i={x:t.pos.x,y:t.pos.y,z:t.pos.z},s={x:i.x+t.vel.x*e,y:i.y+t.vel.y*e,z:i.z+t.vel.z*e};t.traveled+=Math.hypot(t.vel.x,t.vel.y,t.vel.z)*e;let r=qi(n);const a=dt&&!n.destroyed,o=DR(t.guard&&!Ai(n,gt),n.facing,t.vel),l=o>=Yd?o+t.hitBonus:o,c=t.traveled+(Kd-t.maxRange);let u=C0(i,s,t.tgtPrev,r,a?l:-1,c);if(t.nearest=Math.min(t.nearest,Od(i,s,t.tgtPrev,r).dist),t.tgtPrev=r,(u==null?void 0:u.kind)==="hit"&&pc(n,t.owner,i,t.vel,t.label)&&(r=qi(n),t.tgtPrev=r,t.resolved=!0,u=C0(i,s,r,r,l,c)),a&&n.guardField){const h=(u==null?void 0:u.kind)==="hit"?u.t:s.y<=0&&i.y>0?i.y/(i.y-s.y):1;VN(t,i,s,h,(u==null?void 0:u.kind)==="tower")}if((u==null?void 0:u.kind)==="hit"){t.resolved=!0;const h=Fo(t.owner,n,d=>We(`${t.owner.cfg.name} の${t.label} → ${d} ${t.reasonHtml}`),"projectile");return ae==null||ae.projectileEnd(ot(t.owner),t.simState,h,t.nearest),h&&t.simBurst!==void 0&&(ae==null||ae.burstKill(ot(t.owner),t.simBurst)),!1}if(u&&(ae==null||ae.projectileEnd(ot(t.owner),t.simState,!1,t.nearest)),(u==null?void 0:u.kind)==="tower"){const h=u.obstacle,d=Math.hypot(i.x-h.x,i.z-h.z)||1,p=new P(h.x+(i.x-h.x)/d*h.r,i.y,h.z+(i.z-h.z)/d*h.r);return Ei("impact",p,360,1.3,2.6,16764826),At(p,t.color,8,2.4,320,4),At(p,vr,3,.9,700,-.4,!0),!t.resolved&&dt&&We(`${t.owner.cfg.name} の${t.label}は障害物に阻まれた`),t.resolved=!0,!1}if(u){if(u.kind==="ground"){const h=new P(s.x,.05,s.z);Ei("impact",h,320,1.1,2.2,16764826),At(h,t.color,5,1.8,280,4),At(h,vr,3,1,700,-.4,!0)}return rg(t),!1}return!t.resolved&&(s.x-r.x)*t.vel.x+(s.y-r.y)*t.vel.y+(s.z-r.z)*t.vel.z>0&&rg(t),t.pos.set(s.x,s.y,s.z),!0}function XN(t,e){vD(t,e),yf(br,n=>WN(n,e)),e>0&&wD(t)}function $N(){if(!dt||!Ce)return!1;for(const t of br){const e=t.target;if(!t.resolved&&!e.destroyed&&Im(e.lamp.lamps,fc(e,gt)))return!0}for(const t of ys){const e=t.target;if(t.state.locked&&!e.destroyed&&Im(e.lamp.lamps,fc(e,gt)))return!0}return!1}let pr=null;const aa=mt?null:new ResizeObserver(([t])=>{var i;const e=pr;if(!e||(t==null?void 0:t.target)!==e.el)return;const n=(i=t.borderBoxSize)==null?void 0:i[0];n?(e.margin.x=n.inlineSize/2+6,e.margin.y=n.blockSize+6):(e.margin.x=e.el.offsetWidth/2+6,e.margin.y=e.el.offsetHeight+6)});function Af(){pr&&(aa==null||aa.unobserve(pr.el),pr.el.remove(),pr=null)}function qN(t,e,n){if(mt||Tt<vs)return;Af(),vs=Tt+Dm;const i=document.createElement("div");i.className=`gambit-card ${t.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="gc-who",s.textContent=`${t.isPlayer?"":"相手 "}${t.cfg.name}`;const r=document.createElement("div");r.className="gc-text",r.textContent=zI(e,n),i.append(s,r),i.style.visibility="hidden",i.style.animationDuration=`${Dm}ms`,vf.appendChild(i),pr={fighter:t,el:i,until:vs,margin:{x:0,y:0},x:NaN,y:NaN},aa==null||aa.observe(i,{box:"border-box"})}const ag=new P,YN={x:0,y:0,visible:!1};function KN(){const t=pr;if(!t)return;if(Tt>=t.until){Af();return}if(t.margin.x===0)return;const e=t.fighter;ag.set(e.pos.x,e.altitude+_t+1.6,e.pos.z).project(bt);const n=BI(ag,ev,tv,t.margin,YN),i=n.visible?"visible":"hidden";if(t.el.style.visibility!==i&&(t.el.style.visibility=i),!n.visible)return;const s=Math.round(n.x),r=Math.round(n.y);s===t.x&&r===t.y||(t.x=s,t.y=r,t.el.style.translate=`${s}px ${r}px`)}const as=new P;function ZN(t,e){const n=t.pendingAttack;if(!K||!n||!dt||t.destroyed)return;const i=ai(t),s=Rx(e,n.start,t.windupUntil);t.doll.weaponTip.parent?t.doll.weaponTip.getWorldPosition(as):as.set(t.pos.x,t.altitude+_t,t.pos.z),K.glow(as.x,as.y,as.z,.5+s*1.6,i,.35+s*.6);const r=n.target,a=HI(t.cfg.weapon,as,qi(r),n.lockVel,{x:r.vx,y:r.vy,z:r.vz});if(!a)return;const o=kI(s);K.beam(a.x,a.y,a.z,as.x,as.y,as.z,o.width*2.4,i,o.opacity*.8,1),K.glow(a.x,a.y,a.z,.3+o.width*5,i,o.opacity);const l=r.altitude+_t;K.glow(r.pos.x,l,r.pos.z,5.4-s*3.5,i,.22+s*.7,.05),s>.6&&K.glow(r.pos.x,l,r.pos.z,1.9+(1-s)*2,16777215,(s-.6)*1.6,.08)}function JN(t){if(K){for(const e of br){const n=Math.hypot(e.vel.x,e.vel.y,e.vel.z)||1,i=qI/n,s=e.pos.x-e.vel.x*i,r=e.pos.y-e.vel.y*i,a=e.pos.z-e.vel.z*i;K.beam(e.pos.x,e.pos.y,e.pos.z,s,r,a,.42*e.width,e.color,.6),K.beam(e.pos.x,e.pos.y,e.pos.z,s,r,a,.13*e.width,16777215,.95),K.glow(e.pos.x,e.pos.y,e.pos.z,1*e.width,e.color,.9)}for(const e of ys){const{pos:n,vel:i}=e.state,s=Math.hypot(i.x,i.y,i.z)||1,r=e.owner.isPlayer?14678271:16769216;if(e.kind==="shell"){const o=.5/s;K.beam(n.x,n.y,n.z,n.x-i.x*o,n.y-i.y*o,n.z-i.z*o,.34,r,.9,.3),K.glow(n.x,n.y,n.z,.8,16760944,.9);const l=e.burstAt;if(l&&e.fuseMs){const c=dn.clamp(e.state.ageMs/e.fuseMs,0,1),u=ai(e.owner);K.glow(l.x,l.y,l.z,Fi*2,u,.25+c*.5,.04),K.glow(l.x,l.y,l.z,Fi*2*(1-c)+.4,16777215,.2+c*.6,.08),l.y<Fi+2&&K.groundRing(l.x,l.z,Fi*2,u,.2+c*.45,.86)}continue}const a=(e.kind==="rocket"?2.4:1.1)/s;K.beam(n.x,n.y,n.z,n.x-i.x*a,n.y-i.y*a,n.z-i.z*a,e.kind==="rocket"?.3:.22,r,.95,.5),K.glow(n.x-i.x*a,n.y-i.y*a,n.z-i.z*a,e.kind==="rocket"?1.4:.9,16752704,.85)}for(const e of ki){const n=ai(e.owner);if(K.solid(e.x,e.y,e.z,e.spin+t*.0012,.5,.22,.5,1908774),e.fuseAt>0){const i=dn.clamp(1-(e.fuseAt-t)/Bt.fuseMs,0,1),s=Math.sin(t*.09)>0?1:.35;K.glow(e.x,e.y+.2,e.z,1.6,16777215,s),K.glow(e.x,e.y,e.z,Bt.blastR*2*(1-i*.6),16734778,.5+i*.4,.05),e.y<1.5&&K.groundRing(e.x,e.z,Bt.blastR*2,16734778,.5,.9)}else if(t>=e.armedAt){const i=(t-e.armedAt)%900<140?1:.3;K.glow(e.x,e.y+.2,e.z,.7,n,i),e.y<1.5?K.groundRing(e.x,e.z,Bt.triggerR*2,n,.16,.93):K.glow(e.x,e.y,e.z,Bt.triggerR*2,n,.14,.03)}else K.glow(e.x,e.y+.2,e.z,.5,n,.25)}if(Ce){for(const e of Ce){if(e.brokenUp)continue;const n=ai(e);e.glow>.01&&K.glow(e.pos.x,e.pos.y+1.2,e.pos.z,2.8,n,e.glow),ZN(e,t)}if(dt)for(const e of Ce){if(e.destroyed||e.brokenUp||e.isPlayer&&xr==="immersive")continue;const n=bt.position.distanceTo(e.pos);K.glow(e.pos.x,e.pos.y+3.2,e.pos.z,Math.max(.22,n*.015),ai(e),.9)}}for(const e of Dc){const n=.85+Math.sin(t*.05)*.15;K.glow(e.f.pos.x,e.f.pos.y+.3,e.f.pos.z,(e.landed?1.3:2.2)*n,16747066,.9)}}}function jN(){$l=wx(),Ka=1,Af()}const og=tn("fps-display");let ja=null,Ou=0,Qa=0,eo=0,to=0;const QN=19;mt||document.addEventListener("visibilitychange",()=>{ja=null,Qa=0,eo=0,to=0});function eU(t){if(ja===null){ja=Ou=t;return}Qa++,eo=Math.max(eo,t-Ou),Ou=t;const e=t-ja;if(e<1e3)return;const n=`FPS ${Math.round(Qa*1e3/e)} · 最悪 ${eo.toFixed(1)} ms`;og.textContent!==n&&(og.textContent=n),rD&&t>6e3&&e/Qa>QN?(to++,to>=2&&Pu<Ox.length-1&&(Pu++,to=0,Sr.setPixelRatio(zx(Pu)),bf())):to=0,ja=t,Qa=0,eo=0}let zu=0;function pv(t){requestAnimationFrame(pv),eU(t);const e=Math.min(.1,zu>0?(t-zu)/1e3:.016);zu=t,Tt=t,$l=UI($l,$N());const n=FI({realNow:t,hitstopUntil:gf,gambitStopUntil:0,koSlowUntil:_f,koSlowRate:iD,decisiveSlow:$l.active});Ka=n===0?0:Ka+(n-Ka)*(1-Math.exp(-e*12));const i=e*Ka;K==null||K.begin(),mv(i),K==null||K.update(i),JN(gt),K==null||K.commit(),Xs==null||Xs.update(t),wN(),kN(gt,e),KN(),Sr.render(Cn,bt)}function mv(t){gt+=t*1e3;const e=gt;if(ms&&e>=xf&&(ms=!1),dt&&Ce&&!ms){for(let n=0;n<Ce.length;n++){const i=Ce[n];if(fD(i,e),pD(i,e),i.feint&&!i.feint.cut&&e>=i.feint.cutAt&&!i.destroyed){sN(i,Ce[1-n],e);continue}if(i.pendingAttack){e>=i.windupUntil&&eN(i,e);continue}if(i.destroyed||Ai(i,e))continue;const s=Ce[1-n];if(TD(i,s,e))continue;zD(i,s,e),AD(i,s,e);const r=UD(i,s,e);if(r){$m(i,s,e,r);continue}!i.duelCover&&!i.duelFlanking&&!i.heatCooling&&GD(i,s,e)||e>=i.nextActAt&&$m(i,s,e,null)}ig(e)}if(XN(e,t),Ce){const[n,i]=Ce,s=RN.set(n.pos.x,n.altitude,n.pos.z),r=CN.set(i.pos.x,i.altitude,i.pos.z);Qm(n,i,e,t),Qm(i,n,e,t),IN(n,i,s,r),ms||ig(e)}cD(e)}mt||requestAnimationFrame(pv);function gv(t,e){const n=t.evadeWin,i=e<t.rushUntil||t.dashFromRush&&e<t.dashUntil;return dI({speed:Math.hypot(t.vx,t.vy,t.vz),evadeElapsedMs:tf(n,e)!==0&&n?e-n.startMs:null,jumpElapsedMs:e<t.jumpUntil?e-(t.jumpUntil-Ux):null,dashElapsedMs:!t.dashFromRush&&e<t.dashUntil?e-t.dashStartAt:null,guarding:t.guarding&&!Ai(t,e),rushing:i})}function wf(t,e,n){var u,h;if(!ae||ae.hasFirstShot)return;const i=Ti(t,e),s=t.pos.x-e.pos.x,r=t.altitude-e.altitude,a=t.pos.z-e.pos.z,o=i>1e-6?(e.vx*s+e.vy*r+e.vz*a)/i:0,l=n<e.rushUntil||e.dashFromRush&&n<e.dashUntil;let c=0;if(n<e.rushUntil&&tf(e.evadeWin,n)===0){const d=((u=e.engage)==null?void 0:u.kind)==="shoot"?e.engage.range:null,p=((h=Wo(t.cfg.weapon,t.fireBand))==null?void 0:h.max)??null;c=G_(Vi(e,t),Xo(e.cfg.weapon,e.rangeBand,d),p)}ae.firstShotKinematics({by:ot(t),distW:i,projectileSpeed:Oe[t.cfg.weapon].projectileSpeed,targetClosingSpeed:o,targetRushing:l,targetTiltAngle:c})}function tU(){return hf}function nU(t,e){const n=Math.random;Math.random=Go(e);const i=new bI;try{ft.wins=cr[t].minWins,ae=i,hf=null;const{me:s,rival:r}=av();for(;dt&&gt<Ax;)mv(Tx);const a=dt?null:tU();dt=!1;for(const c of br)i.projectileEnd(ot(c.owner),c.simState,!1,c.nearest);const o=i.finish({rank:t,seed:e,result:a??"timeout",durationSec:Math.round(gt)/1e3,playerWeapon:s.startWeapon,rivalWeapon:r.startWeapon,rivalName:r.cfg.name,volley:{player:s.startVolley,rival:r.startVolley},lampsLeft:{player:s.lamp.lamps,rival:r.lamp.lamps}});o.duelTactics={player:s.duelTactics,rival:r.duelTactics},o.plans={player:s.planCounts,rival:r.planCounts};const l=c=>({loadout:[...c.loadout],final:c.cfg.weapon,...c.armStats});return o.arms={player:l(s),rival:l(r)},tt&&(o.timeline={decisions:tt.decisions,hits:tt.hits}),o}finally{ae=null,Qx(),Math.random=n}}function lg(t){const e=document.createElement("pre");e.id="sim-results",e.textContent=JSON.stringify(t,null,2),document.body.prepend(e),window.__simResults=t,window.__simDone=!0}function iU(t){if(!t.ok){lg({version:1,params:null,error:t.error,battles:[],summary:[]});return}const e=t.params,n=document.createElement("pre");n.id="sim-progress",document.body.prepend(n);const i=[],s=r=>{if(r>=e.battles){n.textContent=`計測完了 ${e.battles}/${e.battles}`,lg({version:1,params:{...e,dtSec:Tx,timeLimitSec:Ax/1e3},battles:i,summary:CI(i)});return}i.push(nU(e.rank,e.seed+r>>>0)),n.textContent=`計測中 ${r+1}/${e.battles}`,window.setTimeout(()=>s(r+1),0)};n.textContent=`計測中 0/${e.battles}`,window.setTimeout(()=>s(0),0)}Vh?(tn("app").hidden=!0,document.body.classList.add("sim-mode"),iU(Vh)):(bf(),uf("idle"),rv(),lN(),Ix());export{hc as I,wm as N,cf as W};
